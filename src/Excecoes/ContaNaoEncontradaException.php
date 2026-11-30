<?php

declare(strict_types=1);

namespace BancoVirtual\Excecoes;

final class ContaNaoEncontradaException extends OperacaoBancariaException
{
    public static function comNumero(string $numero): self
    {
        return new self("Conta {$numero} não encontrada.");
    }

    public function codigo(): string
    {
        return 'CONTA_NAO_ENCONTRADA';
    }
}
