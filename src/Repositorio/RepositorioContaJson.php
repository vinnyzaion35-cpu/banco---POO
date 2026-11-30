<?php

declare(strict_types=1);

namespace BancoVirtual\Repositorio;

use BancoVirtual\Dominio\Conta;
use RuntimeException;

/**
 * Persistência em arquivo JSON com bloqueio de arquivo (flock).
 *
 * - Leituras usam LOCK_SH (várias ao mesmo tempo).
 * - transacionar() usa LOCK_EX: lê o estado mais recente, aplica a
 *   operação e grava, tudo enquanto segura o bloqueio exclusivo.
 *   Se a operação lançar exceção, nada é gravado (rollback).
 */
final class RepositorioContaJson implements RepositorioConta
{
    /** @var array<string, Conta>|null */
    private ?array $emTransacao = null;

    public function __construct(private readonly string $caminhoArquivo)
    {
        $diretorio = dirname($caminhoArquivo);

        if (!is_dir($diretorio) && !mkdir($diretorio, 0775, true) && !is_dir($diretorio)) {
            throw new RuntimeException("Não foi possível criar o diretório {$diretorio}.");
        }

        if (!is_file($caminhoArquivo)) {
            file_put_contents($caminhoArquivo, '{}', LOCK_EX);
        }
    }

    public function buscar(string $numero): ?Conta
    {
        return $this->contasAtuais()[$numero] ?? null;
    }

    public function listar(): array
    {
        $contas = array_values($this->contasAtuais());
        usort($contas, static fn (Conta $a, Conta $b): int => $a->abertaEm() <=> $b->abertaEm());

        return $contas;
    }

    public function salvar(Conta $conta): void
    {
        if ($this->emTransacao !== null) {
            $this->emTransacao[$conta->numero()] = $conta;

            return;
        }

        $this->transacionar(static fn (RepositorioConta $repositorio) => $repositorio->salvar($conta));
    }

    public function remover(string $numero): void
    {
        if ($this->emTransacao !== null) {
            unset($this->emTransacao[$numero]);

            return;
        }

        $this->transacionar(static fn (RepositorioConta $repositorio) => $repositorio->remover($numero));
    }

    public function transacionar(callable $operacao): mixed
    {
        if ($this->emTransacao !== null) {
            return $operacao($this); // transação aninhada reaproveita o bloqueio
        }

        $ponteiro = $this->abrir('c+');
        flock($ponteiro, LOCK_EX);

        try {
            $this->emTransacao = $this->ler($ponteiro);
            $resultado = $operacao($this);
            $this->gravar($ponteiro, $this->emTransacao);

            return $resultado;
        } finally {
            $this->emTransacao = null;
            flock($ponteiro, LOCK_UN);
            fclose($ponteiro);
        }
    }

    /** @return array<string, Conta> */
    private function contasAtuais(): array
    {
        if ($this->emTransacao !== null) {
            return $this->emTransacao;
        }

        $ponteiro = $this->abrir('r');
        flock($ponteiro, LOCK_SH);

        try {
            return $this->ler($ponteiro);
        } finally {
            flock($ponteiro, LOCK_UN);
            fclose($ponteiro);
        }
    }

    /** @return resource */
    private function abrir(string $modo)
    {
        $ponteiro = fopen($this->caminhoArquivo, $modo);

        if ($ponteiro === false) {
            throw new RuntimeException("Não foi possível abrir {$this->caminhoArquivo}.");
        }

        return $ponteiro;
    }

    /**
     * @param resource $ponteiro
     * @return array<string, Conta>
     */
    private function ler($ponteiro): array
    {
        rewind($ponteiro);
        $conteudo = stream_get_contents($ponteiro);
        $dados = json_decode($conteudo !== false && $conteudo !== '' ? $conteudo : '{}', true);

        if (!is_array($dados)) {
            return [];
        }

        $contas = [];

        foreach ($dados as $numero => $item) {
            $contas[(string) $numero] = Conta::deArray($item);
        }

        return $contas;
    }

    /**
     * @param resource $ponteiro
     * @param array<string, Conta> $contas
     */
    private function gravar($ponteiro, array $contas): void
    {
        $dados = array_map(static fn (Conta $conta): array => $conta->paraArray(), $contas);
        $json = json_encode($dados, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);

        ftruncate($ponteiro, 0);
        rewind($ponteiro);
        fwrite($ponteiro, $json);
        fflush($ponteiro);
    }
}
