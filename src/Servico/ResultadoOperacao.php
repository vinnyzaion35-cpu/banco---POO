<?php

declare(strict_types=1);

namespace BancoVirtual\Servico;

use BancoVirtual\Dominio\Conta;
use BancoVirtual\Dominio\Transacao;

/**
 * Objeto de retorno das operações: deixa explícito se deu certo ou não,
 * sem que o chamador precise lidar com exceções (RNF-03).
 */
final class ResultadoOperacao
{
    private function __construct(
        private readonly bool $sucesso,
        private readonly string $mensagem,
        private readonly ?Conta $conta = null,
        private readonly ?Transacao $transacao = null,
        private readonly ?string $codigoErro = null,
    ) {
    }

    public static function sucesso(string $mensagem, Conta $conta, ?Transacao $transacao = null): self
    {
        return new self(true, $mensagem, $conta, $transacao);
    }

    public static function falha(string $mensagem, string $codigoErro, ?Conta $conta = null): self
    {
        return new self(false, $mensagem, $conta, null, $codigoErro);
    }

    public function foiSucesso(): bool
    {
        return $this->sucesso;
    }

    public function mensagem(): string
    {
        return $this->mensagem;
    }

    public function conta(): ?Conta
    {
        return $this->conta;
    }

    public function transacao(): ?Transacao
    {
        return $this->transacao;
    }

    public function codigoErro(): ?string
    {
        return $this->codigoErro;
    }
}
