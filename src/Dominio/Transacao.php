<?php

declare(strict_types=1);

namespace BancoVirtual\Dominio;

use DateTimeImmutable;

/**
 * Registro imutável de uma movimentação na conta (linha do extrato).
 */
final class Transacao
{
    public function __construct(
        private readonly string $id,
        private readonly TipoTransacao $tipo,
        private readonly int $valorEmCentavos,
        private readonly int $saldoAposEmCentavos,
        private readonly DateTimeImmutable $dataHora,
        private readonly string $descricao = '',
    ) {
    }

    public static function registrar(
        TipoTransacao $tipo,
        int $valorEmCentavos,
        int $saldoAposEmCentavos,
        string $descricao = ''
    ): self {
        return new self(
            self::gerarId(),
            $tipo,
            $valorEmCentavos,
            $saldoAposEmCentavos,
            new DateTimeImmutable(),
            $descricao !== '' ? $descricao : $tipo->rotulo()
        );
    }

    private static function gerarId(): string
    {
        return strtoupper(bin2hex(random_bytes(6)));
    }

    public function id(): string
    {
        return $this->id;
    }

    public function tipo(): TipoTransacao
    {
        return $this->tipo;
    }

    public function valorEmCentavos(): int
    {
        return $this->valorEmCentavos;
    }

    public function saldoAposEmCentavos(): int
    {
        return $this->saldoAposEmCentavos;
    }

    public function dataHora(): DateTimeImmutable
    {
        return $this->dataHora;
    }

    public function descricao(): string
    {
        return $this->descricao;
    }

    /** @return array<string, mixed> */
    public function paraArray(): array
    {
        return [
            'id' => $this->id,
            'tipo' => $this->tipo->value,
            'valor_centavos' => $this->valorEmCentavos,
            'saldo_apos_centavos' => $this->saldoAposEmCentavos,
            'data_hora' => $this->dataHora->format(DATE_ATOM),
            'descricao' => $this->descricao,
        ];
    }

    /** @param array<string, mixed> $dados */
    public static function deArray(array $dados): self
    {
        return new self(
            (string) $dados['id'],
            TipoTransacao::from((string) $dados['tipo']),
            (int) $dados['valor_centavos'],
            (int) $dados['saldo_apos_centavos'],
            new DateTimeImmutable((string) $dados['data_hora']),
            (string) ($dados['descricao'] ?? '')
        );
    }
}
