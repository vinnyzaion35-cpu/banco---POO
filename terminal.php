<?php

declare(strict_types=1);

// Demonstração no terminal (RNF-01). Rode com: php terminal.php

require 'Conta.php';

// Mostra a mensagem de erro sem parar o programa (RNF-03).
function tentar(string $descricao, callable $operacao): void
{
    try {
        $operacao();
        echo "[OK]   {$descricao}" . PHP_EOL;
    } catch (Exception $erro) {
        echo "[ERRO] {$descricao} -> {$erro->getMessage()}" . PHP_EOL;
    }
}

// RF-01: abertura de conta
$conta = new Conta('Maria Oliveira', 1500);
echo "Conta aberta para {$conta->getTitular()} com saldo de {$conta->getSaldoFormatado()}" . PHP_EOL . PHP_EOL;

// RF-02: depósitos
tentar('Depositar R$ 250,00', fn () => $conta->depositar(250));
tentar('Depositar R$ 0,00', fn () => $conta->depositar(0));
tentar('Depositar R$ -50,00', fn () => $conta->depositar(-50));

// RF-03: saques
tentar('Sacar R$ 300,00', fn () => $conta->sacar(300));
tentar('Sacar R$ 10.000,00', fn () => $conta->sacar(10000));

// RF-04: extrato
echo PHP_EOL . '===== EXTRATO =====' . PHP_EOL;
echo 'Titular: ' . $conta->getTitular() . PHP_EOL;

foreach ($conta->getHistorico() as $linha) {
    echo '- ' . $linha . PHP_EOL;
}

echo 'Saldo atual: ' . $conta->getSaldoFormatado() . PHP_EOL;
