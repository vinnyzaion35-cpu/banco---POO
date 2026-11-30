<?php

declare(strict_types=1);

namespace BancoVirtual\Excecoes;

use DomainException;

/**
 * Exceção base de todas as regras de negócio do banco.
 * Capturar esta classe permite tratar qualquer falha de operação
 * sem interromper a execução do sistema (RNF-03).
 */
abstract class OperacaoBancariaException extends DomainException
{
    abstract public function codigo(): string;
}
