<?php

declare(strict_types=1);

/**
 * Representa uma conta do Banco Virtual.
 *
 * O saldo é "private": ninguém fora da classe consegue alterá-lo diretamente.
 * A única forma de mudar o saldo é pelos métodos depositar() e sacar(),
 * que conferem as regras antes de mexer no valor (encapsulamento).
 */
class Conta
{
    private string $titular;
    private float $saldo;

    /** @var string[] Lista das operações realizadas, usada no extrato. */
    private array $historico = [];

    // RF-01: abrir a conta com o nome do titular e, opcionalmente, um saldo inicial.
    public function __construct(string $titular, float $saldoInicial = 0)
    {
        if (trim($titular) === '') {
            throw new Exception('O nome do titular é obrigatório.');
        }

        if ($saldoInicial < 0) {
            throw new Exception('O saldo inicial não pode ser negativo.');
        }

        $this->titular = trim($titular);
        $this->saldo = $saldoInicial;
        $this->historico[] = 'Abertura de conta: ' . $this->formatar($saldoInicial);
    }

    // RF-02: o depósito precisa ser maior que zero.
    public function depositar(float $valor): void
    {
        if ($valor <= 0) {
            throw new Exception('O valor do depósito deve ser maior que zero.');
        }

        $this->saldo += $valor;
        $this->historico[] = 'Depósito: +' . $this->formatar($valor);
    }

    // RF-03: o saque precisa ser maior que zero e não pode passar do saldo.
    public function sacar(float $valor): void
    {
        if ($valor <= 0) {
            throw new Exception('O valor do saque deve ser maior que zero.');
        }

        if ($valor > $this->saldo) {
            throw new Exception('Saldo insuficiente. Saldo disponível: ' . $this->getSaldoFormatado());
        }

        $this->saldo -= $valor;
        $this->historico[] = 'Saque: -' . $this->formatar($valor);
    }

    public function getTitular(): string
    {
        return $this->titular;
    }

    public function getSaldo(): float
    {
        return $this->saldo;
    }

    // RF-04: saldo no formato monetário brasileiro (ex.: R$ 1.500,00).
    public function getSaldoFormatado(): string
    {
        return $this->formatar($this->saldo);
    }

    /** @return string[] */
    public function getHistorico(): array
    {
        return $this->historico;
    }

    private function formatar(float $valor): string
    {
        return 'R$ ' . number_format($valor, 2, ',', '.');
    }
}
