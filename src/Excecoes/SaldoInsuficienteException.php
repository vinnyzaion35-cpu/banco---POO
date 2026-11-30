<?php

declare(strict_types=1);

namespace BancoVirtual\Excecoes;

use BancoVirtual\Suporte\FormatadorMonetario;

final class SaldoInsuficienteException extends OperacaoBancariaException
{
    public static function paraSaque(int $valorEmCentavos, int $saldoEmCentavos): self
    {
        return new self(sprintf(
            'Saldo insuficiente: o valor solicitado (%s) é maior que o saldo disponível (%s).',
            FormatadorMonetario::formatar($valorEmCentavos),
            FormatadorMonetario::formatar($saldoEmCentavos)
        ));
    }

    public function codigo(): string
    {
        return 'SALDO_INSUFICIENTE';
    }
}
