<?php

/**
 * ⚠️ SCRIPT LEGADO (Programação Estruturada) — mantido apenas para comparação.
 *
 * Problemas que motivaram a refatoração para POO:
 *  - Saldo é uma variável global: qualquer trecho do código pode alterá-lo.
 *  - Nenhuma validação: depósito negativo e saque sem saldo são aceitos.
 *  - Lógica de negócio, apresentação e "armazenamento" misturados.
 *  - Uso de float para dinheiro gera erros de arredondamento.
 *
 * Compare com src/Dominio/Conta.php.
 */

$titular = 'Maria Oliveira';
$saldo = 1500;

function depositar($valor)
{
    global $saldo;
    $saldo = $saldo + $valor; // aceita valor negativo!
}

function sacar($valor)
{
    global $saldo;
    $saldo = $saldo - $valor; // deixa o saldo negativo!
}

depositar(-200);
sacar(5000);
$saldo = $saldo + 0.1 + 0.2;

echo "Titular: " . $titular . "\n";
echo "Saldo: " . $saldo . "\n"; // sem formatação monetária e com valor incorreto
