<?php

declare(strict_types=1);

namespace BancoVirtual\Http;

final class Requisicao
{
    /** @param array<string, mixed> $corpo */
    public function __construct(
        private readonly string $metodo,
        private readonly string $caminho,
        private readonly array $corpo = [],
    ) {
    }

    public static function capturarGlobais(): self
    {
        $caminho = $_SERVER['PATH_INFO'] ?? ($_GET['rota'] ?? '/');
        $bruto = file_get_contents('php://input');
        $corpo = json_decode($bruto !== false && $bruto !== '' ? $bruto : '[]', true);

        return new self(
            strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET')),
            '/' . trim((string) $caminho, '/'),
            is_array($corpo) ? $corpo : []
        );
    }

    public function metodo(): string
    {
        return $this->metodo;
    }

    public function caminho(): string
    {
        return $this->caminho;
    }

    public function campo(string $nome, mixed $padrao = null): mixed
    {
        return $this->corpo[$nome] ?? $padrao;
    }
}
