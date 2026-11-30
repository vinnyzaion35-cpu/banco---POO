<?php

declare(strict_types=1);

/**
 * Demonstração dos requisitos do estudo de caso via CLI (RNF-01).
 *
 * Uso: php bin/demo.php
 */

use BancoVirtual\Repositorio\RepositorioContaMemoria;
use BancoVirtual\Servico\ResultadoOperacao;
use BancoVirtual\Servico\ServicoBancario;
use BancoVirtual\Suporte\FormatadorMonetario;

require dirname(__DIR__) . '/src/autoload.php';

function exibir(string $titulo, ResultadoOperacao $resultado): void
{
    $icone = $resultado->foiSucesso() ? "\033[32m✔\033[0m" : "\033[31m✘\033[0m";
    echo PHP_EOL . "\033[1m{$titulo}\033[0m" . PHP_EOL;
    echo "  {$icone} {$resultado->mensagem()}" . PHP_EOL;
}

$banco = new ServicoBancario(new RepositorioContaMemoria());
$reais = static fn (float $valor): int => FormatadorMonetario::paraCentavos($valor);

echo "\033[1;36m╔════════════════════════════════════════════════╗\033[0m" . PHP_EOL;
echo "\033[1;36m║      BANCO VIRTUAL — Core Banking System       ║\033[0m" . PHP_EOL;
echo "\033[1;36m╚════════════════════════════════════════════════╝\033[0m" . PHP_EOL;

// RF-01 — Abertura de conta
$abertura = $banco->abrirConta('Maria Oliveira', $reais(1500));
exibir('RF-01 · Abertura de conta com saldo inicial', $abertura);
$numero = $abertura->conta()->numero();

$semSaldo = $banco->abrirConta('João Souza');
exibir('RF-01 · Abertura de conta sem saldo inicial', $semSaldo);

// RF-02 — Depósito
exibir('RF-02 · Depósito válido de R$ 250,75', $banco->depositar($numero, $reais(250.75)));
exibir('RF-02 · Depósito de valor zero (deve falhar)', $banco->depositar($numero, 0));
exibir('RF-02 · Depósito negativo (deve falhar)', $banco->depositar($numero, $reais(-50)));

// RF-03 — Saque
exibir('RF-03 · Saque válido de R$ 300,00', $banco->sacar($numero, $reais(300)));
exibir('RF-03 · Saque acima do saldo (deve falhar)', $banco->sacar($numero, $reais(10000)));
exibir('RF-03 · Saque negativo (deve falhar)', $banco->sacar($numero, $reais(-1)));

// Extra — Transferência
exibir(
    'Extra · Transferência de R$ 100,00 para João',
    $banco->transferir($numero, $semSaldo->conta()->numero(), $reais(100))
);

// RF-04 — Extrato
exibir('RF-04 · Consulta de saldo', $banco->consultar($numero));
echo PHP_EOL . $banco->consultar($numero)->conta()->extrato() . PHP_EOL;

echo PHP_EOL . "\033[32mO script chegou ao fim sem interrupções, mesmo com operações inválidas (RNF-03).\033[0m" . PHP_EOL;
