<?php

declare(strict_types=1);

// Versão web. Rode com: php -S localhost:8000   e abra http://localhost:8000

require 'Conta.php';

session_start(); // a sessão guarda a conta enquanto o navegador estiver aberto

$mensagem = '';
$tipoMensagem = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $acao = $_POST['acao'] ?? '';
    $valor = (float) str_replace(',', '.', $_POST['valor'] ?? '0');

    try {
        if ($acao === 'abrir') {
            $_SESSION['conta'] = new Conta($_POST['titular'] ?? '', $valor);
            $mensagem = 'Conta aberta com sucesso!';
        } elseif ($acao === 'depositar' && isset($_SESSION['conta'])) {
            $_SESSION['conta']->depositar($valor);
            $mensagem = 'Depósito realizado!';
        } elseif ($acao === 'sacar' && isset($_SESSION['conta'])) {
            $_SESSION['conta']->sacar($valor);
            $mensagem = 'Saque realizado!';
        } elseif ($acao === 'sair') {
            unset($_SESSION['conta']);
            $mensagem = 'Conta encerrada.';
        }

        $tipoMensagem = 'sucesso';
    } catch (Exception $erro) {
        $mensagem = $erro->getMessage();
        $tipoMensagem = 'erro';
    }
}

$conta = $_SESSION['conta'] ?? null;
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Banco Virtual</title>
    <link rel="stylesheet" href="estilo.css">
</head>
<body>
<main class="caixa">
    <h1>🏦 Banco Virtual</h1>

    <?php if ($mensagem !== ''): ?>
        <p class="mensagem <?= $tipoMensagem ?>"><?= htmlspecialchars($mensagem) ?></p>
    <?php endif; ?>

    <?php if ($conta === null): ?>
        <h2>Abrir conta</h2>
        <form method="post">
            <input type="hidden" name="acao" value="abrir">
            <label>Nome do titular
                <input type="text" name="titular" required>
            </label>
            <label>Saldo inicial (opcional)
                <input type="number" name="valor" step="0.01" placeholder="0,00">
            </label>
            <button type="submit">Abrir conta</button>
        </form>
    <?php else: ?>
        <div class="saldo">
            <span>Olá, <?= htmlspecialchars($conta->getTitular()) ?></span>
            <strong><?= $conta->getSaldoFormatado() ?></strong>
        </div>

        <form method="post" class="operacao">
            <input type="number" name="valor" step="0.01" placeholder="Valor (R$)" required>
            <button type="submit" name="acao" value="depositar" class="verde">Depositar</button>
            <button type="submit" name="acao" value="sacar" class="vermelho">Sacar</button>
        </form>

        <h2>Extrato</h2>
        <ul class="extrato">
            <?php foreach (array_reverse($conta->getHistorico()) as $linha): ?>
                <li><?= htmlspecialchars($linha) ?></li>
            <?php endforeach; ?>
        </ul>

        <form method="post">
            <button type="submit" name="acao" value="sair" class="link">Encerrar conta</button>
        </form>
    <?php endif; ?>
</main>
</body>
</html>
