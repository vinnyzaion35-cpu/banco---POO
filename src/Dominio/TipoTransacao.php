<?php

declare(strict_types=1);

namespace BancoVirtual\Dominio;

enum TipoTransacao: string
{
    case Abertura = 'abertura';
    case Deposito = 'deposito';
    case Saque = 'saque';
    case TransferenciaEnviada = 'transferencia_enviada';
    case TransferenciaRecebida = 'transferencia_recebida';

    public function rotulo(): string
    {
        return match ($this) {
            self::Abertura => 'Abertura de conta',
            self::Deposito => 'Depósito',
            self::Saque => 'Saque',
            self::TransferenciaEnviada => 'Transferência enviada',
            self::TransferenciaRecebida => 'Transferência recebida',
        };
    }

    public function ehCredito(): bool
    {
        return match ($this) {
            self::Abertura, self::Deposito, self::TransferenciaRecebida => true,
            self::Saque, self::TransferenciaEnviada => false,
        };
    }
}
