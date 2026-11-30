<?php

declare(strict_types=1);

namespace BancoVirtual\Repositorio;

use BancoVirtual\Dominio\Conta;

/**
 * Contrato de persistência. O domínio não sabe se os dados ficam
 * em memória, em JSON ou num banco SQL — basta trocar a implementação.
 */
interface RepositorioConta
{
    public function buscar(string $numero): ?Conta;

    /** @return list<Conta> */
    public function listar(): array;

    public function salvar(Conta $conta): void;

    public function remover(string $numero): void;

    /**
     * Executa a operação de forma atômica: ninguém mais altera os dados
     * enquanto ela roda. Resolve o problema de saldo divergente em
     * transações simultâneas.
     *
     * @template T
     * @param callable(RepositorioConta): T $operacao
     * @return T
     */
    public function transacionar(callable $operacao): mixed;
}
