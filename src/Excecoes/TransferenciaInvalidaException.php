<?php

declare(strict_types=1);

namespace BancoVirtual\Excecoes;

final class TransferenciaInvalidaException extends OperacaoBancariaException
{
    public static function mesmaConta(): self
    {
        return new self('Não é possível transferir para a mesma conta.');
    }

    public function codigo(): string
    {
        return 'TRANSFERENCIA_INVALIDA';
    }
}
