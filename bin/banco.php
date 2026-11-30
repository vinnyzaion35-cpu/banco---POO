<?php

declare(strict_types=1);

/**
 * Terminal interativo do Banco Virtual.
 *
 * Uso: php bin/banco.php
 * Os dados são gravados em storage/contas.json (os mesmos da interface web).
 */

use BancoVirtual\Excecoes\OperacaoBancariaException;
use BancoVirtual\Repositorio\RepositorioContaJson;
use BancoVirtual\Servico\ResultadoOperacao;
use BancoVirtual\Servico\ServicoBancario;
use BancoVirtual\Suporte\FormatadorMonetario;

require dirname(__DIR__) . '/src/autoload.php';

final class TerminalBancario
{
    private ?string $contaAtual = null;

    public function __construct(private readonly ServicoBancario $banco)
    {
    }

    public function iniciar(): void
    {
        $this->escrever("\n\033[1;36m=== BANCO VIRTUAL — Terminal de Atendimento ===\033[0m");

        while (true) {
            $this->exibirMenu();
            $opcao = $this->perguntar('Escolha uma opção');

            match ($opcao) {
                '1' => $this->abrirConta(),
                '2' => $this->selecionarConta(),
                '3' => $this->operar('depósito', fn (string $n, int $v) => $this->banco->depositar($n, $v)),
                '4' => $this->operar('saque', fn (string $n, int $v) => $this->banco->sacar($n, $v)),
                '5' => $this->transferir(),
                '6' => $this->extrato(),
                '0' => exit("\nAté logo! 👋\n"),
                default => $this->escrever("\033[33mOpção inválida.\033[0m"),
            };
        }
    }

    private function exibirMenu(): void
    {
        $ativa = 'nenhuma';

        if ($this->contaAtual !== null) {
            $conta = $this->banco->consultar($this->contaAtual)->conta();
            $ativa = $conta !== null ? "{$conta->numero()} · {$conta->titular()} · {$conta->saldoFormatado()}" : 'nenhuma';
        }

        $this->escrever("\nConta ativa: \033[1m{$ativa}\033[0m");
        $this->escrever('[1] Abrir conta  [2] Selecionar conta  [3] Depositar  [4] Sacar');
        $this->escrever('[5] Transferir   [6] Extrato           [0] Sair');
    }

    private function abrirConta(): void
    {
        $titular = $this->perguntar('Nome do titular');
        $saldo = $this->perguntar('Saldo inicial (Enter para R$ 0,00)');

        try {
            $centavos = $saldo === '' ? 0 : FormatadorMonetario::interpretar($saldo);
        } catch (OperacaoBancariaException $erro) {
            $this->mostrar(ResultadoOperacao::falha($erro->getMessage(), $erro->codigo()));

            return;
        }

        $resultado = $this->banco->abrirConta($titular, $centavos);
        $this->mostrar($resultado);

        if ($resultado->foiSucesso()) {
            $this->contaAtual = $resultado->conta()?->numero();
        }
    }

    private function selecionarConta(): void
    {
        $contas = $this->banco->listarContas();

        if ($contas === []) {
            $this->escrever('Nenhuma conta cadastrada.');

            return;
        }

        foreach ($contas as $indice => $conta) {
            $this->escrever(sprintf(' %2d) %s  %-25s %s', $indice + 1, $conta->numero(), $conta->titular(), $conta->saldoFormatado()));
        }

        $escolha = (int) $this->perguntar('Número da opção');
        $this->contaAtual = isset($contas[$escolha - 1]) ? $contas[$escolha - 1]->numero() : $this->contaAtual;
    }

    /** @param callable(string, int): ResultadoOperacao $acao */
    private function operar(string $nome, callable $acao): void
    {
        if (!$this->exigirConta()) {
            return;
        }

        try {
            $valor = FormatadorMonetario::interpretar($this->perguntar("Valor do {$nome}"));
            $this->mostrar($acao($this->contaAtual, $valor));
        } catch (OperacaoBancariaException $erro) {
            $this->mostrar(ResultadoOperacao::falha($erro->getMessage(), $erro->codigo()));
        }
    }

    private function transferir(): void
    {
        if (!$this->exigirConta()) {
            return;
        }

        $destino = $this->perguntar('Número da conta de destino (ex.: 12345-6)');
        $this->operar('transferência', fn (string $n, int $v) => $this->banco->transferir($n, $destino, $v));
    }

    private function extrato(): void
    {
        if ($this->exigirConta()) {
            $this->escrever($this->banco->consultar($this->contaAtual)->conta()?->extrato() ?? '');
        }
    }

    private function exigirConta(): bool
    {
        if ($this->contaAtual === null) {
            $this->escrever("\033[33mSelecione ou abra uma conta primeiro.\033[0m");

            return false;
        }

        return true;
    }

    private function mostrar(ResultadoOperacao $resultado): void
    {
        $cor = $resultado->foiSucesso() ? '32' : '31';
        $this->escrever("\033[{$cor}m{$resultado->mensagem()}\033[0m");
    }

    private function perguntar(string $rotulo): string
    {
        $resposta = readline("{$rotulo}: ");

        return $resposta === false ? '0' : trim($resposta);
    }

    private function escrever(string $texto): void
    {
        echo $texto . PHP_EOL;
    }
}

$terminal = new TerminalBancario(new ServicoBancario(new RepositorioContaJson(dirname(__DIR__) . '/storage/contas.json')));
$terminal->iniciar();
