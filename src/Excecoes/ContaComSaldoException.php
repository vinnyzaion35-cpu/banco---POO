<?php

declare(strict_types=1);

namespace BancoVirtual\Excecoes;

use BancoVirtual\Suporte\FormatadorMonetario;

final class ContaComSaldoException extends OperacaoBancariaException
{
    public static function paraEncerramento(int $saldoEmCentavos): self
    {
        return new self(sprintf(
            'A conta ainda possui saldo de %s. Saque ou transfira o valor antes de encerrá-la.',
            FormatadorMonetario::formatar($saldoEmCentavos)
        ));
    }

    public function codigo(): string
    {
        return 'CONTA_COM_SALDO';
    }
}
