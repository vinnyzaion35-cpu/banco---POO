<?php

declare(strict_types=1);

namespace BancoVirtual\Suporte;

use BancoVirtual\Excecoes\ValorInvalidoException;

/**
 * Converte e formata valores monetários.
 *
 * Internamente o sistema trabalha com centavos (inteiros) para evitar
 * erros de arredondamento de ponto flutuante (ex.: 0.1 + 0.2 != 0.3).
 */
final class FormatadorMonetario
{
    /** Formata centavos no padrão brasileiro: 150000 -> "R$ 1.500,00" (RF-04). */
    public static function formatar(int $centavos): string
    {
        $sinal = $centavos < 0 ? '-' : '';
        $reais = abs($centavos) / 100;

        return $sinal . 'R$ ' . number_format($reais, 2, ',', '.');
    }

    /** Converte reais (float) para centavos (int) com arredondamento correto. */
    public static function paraCentavos(float $reais): int
    {
        return (int) round($reais * 100);
    }

    public static function paraReais(int $centavos): float
    {
        return $centavos / 100;
    }

    /**
     * Interpreta entradas como "1.500,50", "1500.50", "R$ 20" ou 20.5.
     */
    public static function interpretar(string|int|float $entrada): int
    {
        if (is_int($entrada) || is_float($entrada)) {
            return self::paraCentavos((float) $entrada);
        }

        $texto = trim(str_replace(['R$', ' ', "\u{00A0}"], '', $entrada));

        if ($texto === '') {
            throw ValorInvalidoException::formatoInvalido();
        }

        if (str_contains($texto, ',')) {
            $texto = str_replace('.', '', $texto);
            $texto = str_replace(',', '.', $texto);
        }

        if (!is_numeric($texto)) {
            throw ValorInvalidoException::formatoInvalido();
        }

        return self::paraCentavos((float) $texto);
    }
}
