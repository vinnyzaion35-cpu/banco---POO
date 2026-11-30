<?php

declare(strict_types=1);

/**
 * Executor de testes minimalista (sem dependências).
 * Uso: php tests/executar.php
 */

use BancoVirtual\Dominio\Conta;
use BancoVirtual\Excecoes\SaldoInsuficienteException;
use BancoVirtual\Excecoes\TitularInvalidoException;
use BancoVirtual\Excecoes\ValorInvalidoException;
use BancoVirtual\Http\ApiBancaria;
use BancoVirtual\Http\Requisicao;
use BancoVirtual\Repositorio\RepositorioContaJson;
use BancoVirtual\Repositorio\RepositorioContaMemoria;
use BancoVirtual\Servico\ServicoBancario;
use BancoVirtual\Suporte\FormatadorMonetario;

require dirname(__DIR__) . '/src/autoload.php';

$testes = [];
$teste = static function (string $nome, callable $corpo) use (&$testes): void {
    $testes[$nome] = $corpo;
};

function afirmar(bool $condicao, string $mensagem = 'Afirmação falhou'): void
{
    if (!$condicao) {
        throw new AssertionError($mensagem);
    }
}

function afirmarIgual(mixed $esperado, mixed $obtido): void
{
    afirmar($esperado === $obtido, 'Esperado ' . var_export($esperado, true) . ', obtido ' . var_export($obtido, true));
}

function esperarExcecao(string $classe, callable $corpo): void
{
    try {
        $corpo();
    } catch (Throwable $erro) {
        afirmar($erro instanceof $classe, 'Esperava ' . $classe . ', veio ' . $erro::class);

        return;
    }

    throw new AssertionError("Esperava a exceção {$classe}");
}

// ---------- RF-01 ----------
$teste('RF-01 abre conta com saldo inicial', function (): void {
    $conta = Conta::abrir('Maria Oliveira', 150000);
    afirmarIgual('Maria Oliveira', $conta->titular());
    afirmarIgual(150000, $conta->saldoEmCentavos());
});
$teste('RF-01 saldo inicial é opcional', function (): void {
    afirmarIgual(0, Conta::abrir('João Souza')->saldoEmCentavos());
});
$teste('RF-01 rejeita titular vazio', fn () => esperarExcecao(TitularInvalidoException::class, fn () => Conta::abrir('   ')));
$teste('RF-01 rejeita saldo inicial negativo', fn () => esperarExcecao(ValorInvalidoException::class, fn () => Conta::abrir('Ana Lima', -1)));

// ---------- RF-02 ----------
$teste('RF-02 depósito credita o saldo', function (): void {
    $conta = Conta::abrir('Ana Lima', 1000);
    $conta->depositar(2550);
    afirmarIgual(3550, $conta->saldoEmCentavos());
});
$teste('RF-02 depósito zero é rejeitado', fn () => esperarExcecao(ValorInvalidoException::class, fn () => Conta::abrir('Ana Lima')->depositar(0)));
$teste('RF-02 depósito negativo é rejeitado', fn () => esperarExcecao(ValorInvalidoException::class, fn () => Conta::abrir('Ana Lima')->depositar(-10)));

// ---------- RF-03 ----------
$teste('RF-03 saque debita o saldo', function (): void {
    $conta = Conta::abrir('Ana Lima', 10000);
    $conta->sacar(2500);
    afirmarIgual(7500, $conta->saldoEmCentavos());
});
$teste('RF-03 saque de todo o saldo é permitido (<= saldo)', function (): void {
    $conta = Conta::abrir('Ana Lima', 10000);
    $conta->sacar(10000);
    afirmarIgual(0, $conta->saldoEmCentavos());
});
$teste('RF-03 saque acima do saldo é rejeitado e saldo não muda', function (): void {
    $conta = Conta::abrir('Ana Lima', 10000);
    esperarExcecao(SaldoInsuficienteException::class, fn () => $conta->sacar(10001));
    afirmarIgual(10000, $conta->saldoEmCentavos());
});
$teste('RF-03 saque zero é rejeitado', fn () => esperarExcecao(ValorInvalidoException::class, fn () => Conta::abrir('Ana Lima', 100)->sacar(0)));

// ---------- RF-04 ----------
$teste('RF-04 formatação monetária padrão brasileiro', function (): void {
    afirmarIgual('R$ 1.500,00', FormatadorMonetario::formatar(150000));
    afirmarIgual('R$ 0,05', FormatadorMonetario::formatar(5));
    afirmarIgual('R$ 1.234.567,89', FormatadorMonetario::formatar(123456789));
});
$teste('RF-04 extrato exibe titular e saldo', function (): void {
    $extrato = Conta::abrir('Maria Oliveira', 150000)->extrato();
    afirmar(str_contains($extrato, 'Maria Oliveira'));
    afirmar(str_contains($extrato, 'R$ 1.500,00'));
});

// ---------- Suporte ----------
$teste('Interpreta valores digitados', function (): void {
    afirmarIgual(150050, FormatadorMonetario::interpretar('1.500,50'));
    afirmarIgual(150050, FormatadorMonetario::interpretar('R$ 1500.50'));
    afirmarIgual(30, FormatadorMonetario::interpretar(0.1 + 0.2));
    esperarExcecao(ValorInvalidoException::class, fn () => FormatadorMonetario::interpretar('abc'));
});

// ---------- RNF-03 ----------
$teste('RNF-03 serviço devolve falha sem lançar exceção', function (): void {
    $banco = new ServicoBancario(new RepositorioContaMemoria());
    $numero = $banco->abrirConta('Maria Oliveira', 1000)->conta()->numero();
    $resultado = $banco->sacar($numero, 5000);
    afirmar(!$resultado->foiSucesso());
    afirmarIgual('SALDO_INSUFICIENTE', $resultado->codigoErro());
    afirmarIgual(1000, $banco->consultar($numero)->conta()->saldoEmCentavos());
});

// ---------- Transferência ----------
$teste('Transferência movimenta as duas contas', function (): void {
    $banco = new ServicoBancario(new RepositorioContaMemoria());
    $a = $banco->abrirConta('Conta A', 10000)->conta()->numero();
    $b = $banco->abrirConta('Conta B')->conta()->numero();
    afirmar($banco->transferir($a, $b, 4000)->foiSucesso());
    afirmarIgual(6000, $banco->consultar($a)->conta()->saldoEmCentavos());
    afirmarIgual(4000, $banco->consultar($b)->conta()->saldoEmCentavos());
});
$teste('Transferência sem saldo não altera nenhuma conta', function (): void {
    $banco = new ServicoBancario(new RepositorioContaMemoria());
    $a = $banco->abrirConta('Conta A', 100)->conta()->numero();
    $b = $banco->abrirConta('Conta B')->conta()->numero();
    afirmar(!$banco->transferir($a, $b, 500)->foiSucesso());
    afirmarIgual(100, $banco->consultar($a)->conta()->saldoEmCentavos());
    afirmarIgual(0, $banco->consultar($b)->conta()->saldoEmCentavos());
});

$teste('Encerramento exige saldo zerado', function (): void {
    $banco = new ServicoBancario(new RepositorioContaMemoria());
    $numero = $banco->abrirConta('Conta A', 500)->conta()->numero();
    afirmarIgual('CONTA_COM_SALDO', $banco->encerrarConta($numero)->codigoErro());
    $banco->sacar($numero, 500);
    afirmar($banco->encerrarConta($numero)->foiSucesso());
    afirmar(!$banco->consultar($numero)->foiSucesso());
});

// ---------- Persistência e concorrência ----------
$teste('Repositório JSON persiste e reidrata a conta', function (): void {
    $arquivo = sys_get_temp_dir() . '/bv_teste_' . uniqid() . '.json';
    $banco = new ServicoBancario(new RepositorioContaJson($arquivo));
    $numero = $banco->abrirConta('Maria Oliveira', 5000)->conta()->numero();
    $banco->depositar($numero, 2500);

    $outraInstancia = new ServicoBancario(new RepositorioContaJson($arquivo));
    $conta = $outraInstancia->consultar($numero)->conta();
    afirmarIgual(7500, $conta->saldoEmCentavos());
    afirmarIgual(2, count($conta->transacoes()));
    unlink($arquivo);
});
$teste('Saldo consistente com processos simultâneos (flock)', function (): void {
    if (!function_exists('pcntl_fork')) {
        echo '      (pcntl indisponível — teste de concorrência ignorado)' . PHP_EOL;

        return;
    }

    $arquivo = sys_get_temp_dir() . '/bv_conc_' . uniqid() . '.json';
    $numero = (new ServicoBancario(new RepositorioContaJson($arquivo)))->abrirConta('Concorrência', 0)->conta()->numero();
    $processos = 8;
    $depositosPorProcesso = 25;
    $filhos = [];

    for ($i = 0; $i < $processos; $i++) {
        $pid = pcntl_fork();

        if ($pid === 0) {
            $banco = new ServicoBancario(new RepositorioContaJson($arquivo));
            for ($j = 0; $j < $depositosPorProcesso; $j++) {
                $banco->depositar($numero, 100);
            }
            exit(0);
        }

        $filhos[] = $pid;
    }

    foreach ($filhos as $pid) {
        pcntl_waitpid($pid, $status);
    }

    $saldo = (new ServicoBancario(new RepositorioContaJson($arquivo)))->consultar($numero)->conta()->saldoEmCentavos();
    unlink($arquivo);
    afirmarIgual($processos * $depositosPorProcesso * 100, $saldo);
});

// ---------- API ----------
$teste('API: fluxo completo e erros com status HTTP corretos', function (): void {
    $api = new ApiBancaria(new ServicoBancario(new RepositorioContaMemoria()));

    $abertura = $api->atender(new Requisicao('POST', '/contas', ['titular' => 'Maria', 'saldo_inicial' => '1.500,00']));
    afirmarIgual(201, $abertura->status());
    $numero = $abertura->dados()['conta']['numero'];
    afirmarIgual('R$ 1.500,00', $abertura->dados()['conta']['saldo_formatado']);

    afirmarIgual(200, $api->atender(new Requisicao('POST', "/contas/{$numero}/deposito", ['valor' => 10]))->status());
    $saque = $api->atender(new Requisicao('POST', "/contas/{$numero}/saque", ['valor' => 99999]));
    afirmarIgual(422, $saque->status());
    afirmarIgual('SALDO_INSUFICIENTE', $saque->dados()['erro']['codigo']);
    afirmarIgual(422, $api->atender(new Requisicao('POST', "/contas/{$numero}/deposito", ['valor' => -5]))->status());
    afirmarIgual(404, $api->atender(new Requisicao('GET', '/contas/00000-0'))->status());
    afirmarIgual(404, $api->atender(new Requisicao('GET', '/rota-inexistente'))->status());
});

// ---------- Execução ----------
$falhas = 0;
foreach ($testes as $nome => $corpo) {
    try {
        $corpo();
        echo "  \033[32m✔\033[0m {$nome}" . PHP_EOL;
    } catch (Throwable $erro) {
        $falhas++;
        echo "  \033[31m✘ {$nome}\033[0m" . PHP_EOL . "      {$erro->getMessage()}" . PHP_EOL;
    }
}

$total = count($testes);
echo PHP_EOL . ($falhas === 0
    ? "\033[32m{$total} testes passaram.\033[0m"
    : "\033[31m{$falhas} de {$total} testes falharam.\033[0m") . PHP_EOL;

exit($falhas === 0 ? 0 : 1);
