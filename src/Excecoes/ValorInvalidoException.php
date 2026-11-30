<?php

declare(strict_types=1);

namespace BancoVirtual\Excecoes;

final class ValorInvalidoException extends OperacaoBancariaException
{
    public static function naoPositivo(string $operacao): self
    {
        return new self("O valor do {$operacao} deve ser maior que zero.");
    }

    public static function saldoInicialNegativo(): self
    {
        return new self('O saldo inicial não pode ser negativo.');
    }

    public static function formatoInvalido(): self
    {
        return new self('O valor informado não é um número válido.');
    }

    public function codigo(): string
    {
        return 'VALOR_INVALIDO';
    }
}
