<?php

declare(strict_types=1);

namespace BancoVirtual\Servico;

use BancoVirtual\Dominio\Conta;
use BancoVirtual\Excecoes\ContaComSaldoException;
use BancoVirtual\Excecoes\ContaNaoEncontradaException;
use BancoVirtual\Excecoes\OperacaoBancariaException;
use BancoVirtual\Excecoes\TransferenciaInvalidaException;
use BancoVirtual\Repositorio\RepositorioConta;
use BancoVirtual\Suporte\FormatadorMonetario;

/**
 * Camada de aplicação: orquestra domínio + persistência.
 *
 * Cada operação roda dentro de uma transação atômica do repositório e
 * converte exceções de negócio em ResultadoOperacao, para que a execução
 * nunca seja interrompida abruptamente (RNF-03).
 */
final class ServicoBancario
{
    public function __construct(private readonly RepositorioConta $repositorio)
    {
    }

    public function abrirConta(string $titular, int $saldoInicialEmCentavos = 0): ResultadoOperacao
    {
        return $this->executar(function (RepositorioConta $repositorio) use ($titular, $saldoInicialEmCentavos) {
            do {
                $conta = Conta::abrir($titular, $saldoInicialEmCentavos);
            } while ($repositorio->buscar($conta->numero()) !== null);

            $repositorio->salvar($conta);

            return ResultadoOperacao::sucesso(
                "Conta {$conta->numero()} aberta para {$conta->titular()} com saldo de {$conta->saldoFormatado()}.",
                $conta,
                $conta->transacoes()[0]
            );
        });
    }

    public function depositar(string $numeroConta, int $valorEmCentavos, string $descricao = ''): ResultadoOperacao
    {
        return $this->executar(function (RepositorioConta $repositorio) use ($numeroConta, $valorEmCentavos, $descricao) {
            $conta = $this->obterConta($repositorio, $numeroConta);
            $transacao = $conta->depositar($valorEmCentavos, $descricao);
            $repositorio->salvar($conta);

            return ResultadoOperacao::sucesso(
                'Depósito de ' . FormatadorMonetario::formatar($valorEmCentavos) . ' realizado com sucesso.',
                $conta,
                $transacao
            );
        }, $numeroConta);
    }

    public function sacar(string $numeroConta, int $valorEmCentavos, string $descricao = ''): ResultadoOperacao
    {
        return $this->executar(function (RepositorioConta $repositorio) use ($numeroConta, $valorEmCentavos, $descricao) {
            $conta = $this->obterConta($repositorio, $numeroConta);
            $transacao = $conta->sacar($valorEmCentavos, $descricao);
            $repositorio->salvar($conta);

            return ResultadoOperacao::sucesso(
                'Saque de ' . FormatadorMonetario::formatar($valorEmCentavos) . ' realizado com sucesso.',
                $conta,
                $transacao
            );
        }, $numeroConta);
    }

    public function transferir(string $numeroOrigem, string $numeroDestino, int $valorEmCentavos): ResultadoOperacao
    {
        return $this->executar(function (RepositorioConta $repositorio) use ($numeroOrigem, $numeroDestino, $valorEmCentavos) {
            if ($numeroOrigem === $numeroDestino) {
                throw TransferenciaInvalidaException::mesmaConta();
            }

            $origem = $this->obterConta($repositorio, $numeroOrigem);
            $destino = $this->obterConta($repositorio, $numeroDestino);

            $transacao = $origem->enviarTransferencia($valorEmCentavos, $destino);
            $destino->receberTransferencia($valorEmCentavos, $origem);

            $repositorio->salvar($origem);
            $repositorio->salvar($destino);

            return ResultadoOperacao::sucesso(
                'Transferência de ' . FormatadorMonetario::formatar($valorEmCentavos)
                    . " para {$destino->titular()} realizada com sucesso.",
                $origem,
                $transacao
            );
        }, $numeroOrigem);
    }

    public function consultar(string $numeroConta): ResultadoOperacao
    {
        try {
            $conta = $this->obterConta($this->repositorio, $numeroConta);

            return ResultadoOperacao::sucesso(
                "Titular: {$conta->titular()} | Saldo: {$conta->saldoFormatado()}",
                $conta
            );
        } catch (OperacaoBancariaException $erro) {
            return ResultadoOperacao::falha($erro->getMessage(), $erro->codigo());
        }
    }

    /** @return list<Conta> */
    public function listarContas(): array
    {
        return $this->repositorio->listar();
    }

    public function encerrarConta(string $numeroConta): ResultadoOperacao
    {
        return $this->executar(function (RepositorioConta $repositorio) use ($numeroConta) {
            $conta = $this->obterConta($repositorio, $numeroConta);

            if ($conta->saldoEmCentavos() > 0) {
                throw ContaComSaldoException::paraEncerramento($conta->saldoEmCentavos());
            }

            $repositorio->remover($numeroConta);

            return ResultadoOperacao::sucesso("Conta {$conta->numero()} encerrada.", $conta);
        }, $numeroConta);
    }

    /**
     * @param callable(RepositorioConta): ResultadoOperacao $operacao
     */
    private function executar(callable $operacao, ?string $numeroConta = null): ResultadoOperacao
    {
        try {
            return $this->repositorio->transacionar($operacao);
        } catch (OperacaoBancariaException $erro) {
            $conta = $numeroConta !== null ? $this->repositorio->buscar($numeroConta) : null;

            return ResultadoOperacao::falha($erro->getMessage(), $erro->codigo(), $conta);
        }
    }

    private function obterConta(RepositorioConta $repositorio, string $numero): Conta
    {
        return $repositorio->buscar($numero) ?? throw ContaNaoEncontradaException::comNumero($numero);
    }
}
