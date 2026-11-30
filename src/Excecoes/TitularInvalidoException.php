<?php

declare(strict_types=1);

namespace BancoVirtual\Excecoes;

final class TitularInvalidoException extends OperacaoBancariaException
{
    public static function nomeVazio(): self
    {
        return new self('O nome do titular é obrigatório.');
    }

    public static function nomeCurto(): self
    {
        return new self('O nome do titular deve ter pelo menos 3 caracteres.');
    }

    public function codigo(): string
    {
        return 'TITULAR_INVALIDO';
    }
}
