<?php

declare(strict_types=1);

namespace BancoVirtual\Http;

final class Resposta
{
    /** @param array<string, mixed> $dados */
    public function __construct(
        private readonly array $dados,
        private readonly int $status = 200,
    ) {
    }

    /** @param array<string, mixed> $dados */
    public static function ok(array $dados, int $status = 200): self
    {
        return new self(['sucesso' => true] + $dados, $status);
    }

    public static function erro(string $mensagem, string $codigo, int $status = 422): self
    {
        return new self(['sucesso' => false, 'erro' => ['codigo' => $codigo, 'mensagem' => $mensagem]], $status);
    }

    public function status(): int
    {
        return $this->status;
    }

    /** @return array<string, mixed> */
    public function dados(): array
    {
        return $this->dados;
    }

    public function enviar(): void
    {
        http_response_code($this->status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        echo json_encode($this->dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
}
