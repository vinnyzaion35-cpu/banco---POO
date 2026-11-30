<?php

declare(strict_types=1);

namespace BancoVirtual\Repositorio;

use BancoVirtual\Dominio\Conta;

/**
 * Implementação volátil, ideal para testes e para a demonstração via CLI.
 */
final class RepositorioContaMemoria implements RepositorioConta
{
    /** @var array<string, Conta> */
    private array $contas = [];

    public function buscar(string $numero): ?Conta
    {
        return $this->contas[$numero] ?? null;
    }

    public function listar(): array
    {
        return array_values($this->contas);
    }

    public function salvar(Conta $conta): void
    {
        $this->contas[$conta->numero()] = $conta;
    }

    public function remover(string $numero): void
    {
        unset($this->contas[$numero]);
    }

    public function transacionar(callable $operacao): mixed
    {
        $copia = array_map(static fn (Conta $conta): Conta => Conta::deArray($conta->paraArray()), $this->contas);

        try {
            return $operacao($this);
        } catch (\Throwable $erro) {
            $this->contas = $copia; // rollback
            throw $erro;
        }
    }
}
