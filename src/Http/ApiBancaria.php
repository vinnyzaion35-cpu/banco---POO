<?php

declare(strict_types=1);

namespace BancoVirtual\Http;

use BancoVirtual\Excecoes\OperacaoBancariaException;
use BancoVirtual\Servico\ResultadoOperacao;
use BancoVirtual\Servico\ServicoBancario;
use BancoVirtual\Suporte\FormatadorMonetario;
use Throwable;

/**
 * Controlador REST da API do Banco Virtual.
 *
 *  GET    /contas                       lista contas
 *  POST   /contas                       abre conta            (RF-01)
 *  GET    /contas/{numero}              saldo + extrato       (RF-04)
 *  POST   /contas/{numero}/deposito     deposita              (RF-02)
 *  POST   /contas/{numero}/saque        saca                  (RF-03)
 *  POST   /contas/{numero}/transferencia transfere
 *  DELETE /contas/{numero}              encerra conta
 */
final class ApiBancaria
{
    private const PADRAO_CONTA = '(?<numero>\d{5}-\d)';

    public function __construct(private readonly ServicoBancario $servico)
    {
    }

    public function atender(Requisicao $requisicao): Resposta
    {
        try {
            return $this->rotear($requisicao);
        } catch (OperacaoBancariaException $erro) {
            return Resposta::erro($erro->getMessage(), $erro->codigo());
        } catch (Throwable $erro) {
            error_log((string) $erro);

            return Resposta::erro('Erro interno ao processar a operação.', 'ERRO_INTERNO', 500);
        }
    }

    private function rotear(Requisicao $requisicao): Resposta
    {
        $metodo = $requisicao->metodo();
        $caminho = $requisicao->caminho();
        $conta = self::PADRAO_CONTA;

        return match (true) {
            $metodo === 'GET' && $caminho === '/contas' => $this->listar(),
            $metodo === 'POST' && $caminho === '/contas' => $this->abrir($requisicao),
            $metodo === 'GET' && $this->casar("#^/contas/{$conta}$#", $caminho, $p) => $this->consultar($p['numero']),
            $metodo === 'DELETE' && $this->casar("#^/contas/{$conta}$#", $caminho, $p) => $this->encerrar($p['numero']),
            $metodo === 'POST' && $this->casar("#^/contas/{$conta}/deposito$#", $caminho, $p) => $this->depositar($p['numero'], $requisicao),
            $metodo === 'POST' && $this->casar("#^/contas/{$conta}/saque$#", $caminho, $p) => $this->sacar($p['numero'], $requisicao),
            $metodo === 'POST' && $this->casar("#^/contas/{$conta}/transferencia$#", $caminho, $p) => $this->transferir($p['numero'], $requisicao),
            default => Resposta::erro("Rota {$metodo} {$caminho} não encontrada.", 'ROTA_NAO_ENCONTRADA', 404),
        };
    }

    /** @param array<string, string>|null $parametros */
    private function casar(string $padrao, string $caminho, ?array &$parametros): bool
    {
        $parametros = null;

        if (preg_match($padrao, $caminho, $encontrados) !== 1) {
            return false;
        }

        $parametros = $encontrados;

        return true;
    }

    private function listar(): Resposta
    {
        $contas = array_map(
            static fn ($conta): array => ApresentadorConta::resumo($conta),
            $this->servico->listarContas()
        );

        return Resposta::ok(['contas' => $contas]);
    }

    private function abrir(Requisicao $requisicao): Resposta
    {
        $saldoInicial = $requisicao->campo('saldo_inicial', 0);
        $centavos = ($saldoInicial === '' || $saldoInicial === null) ? 0 : FormatadorMonetario::interpretar($saldoInicial);

        return $this->responder($this->servico->abrirConta((string) $requisicao->campo('titular', ''), $centavos), 201);
    }

    private function consultar(string $numero): Resposta
    {
        return $this->responder($this->servico->consultar($numero), 200, 404);
    }

    private function depositar(string $numero, Requisicao $requisicao): Resposta
    {
        return $this->responder($this->servico->depositar(
            $numero,
            $this->valor($requisicao),
            trim((string) $requisicao->campo('descricao', ''))
        ));
    }

    private function sacar(string $numero, Requisicao $requisicao): Resposta
    {
        return $this->responder($this->servico->sacar(
            $numero,
            $this->valor($requisicao),
            trim((string) $requisicao->campo('descricao', ''))
        ));
    }

    private function transferir(string $numero, Requisicao $requisicao): Resposta
    {
        return $this->responder($this->servico->transferir(
            $numero,
            (string) $requisicao->campo('destino', ''),
            $this->valor($requisicao)
        ));
    }

    private function encerrar(string $numero): Resposta
    {
        return $this->responder($this->servico->encerrarConta($numero));
    }

    private function valor(Requisicao $requisicao): int
    {
        $valor = $requisicao->campo('valor');

        return FormatadorMonetario::interpretar(is_scalar($valor) ? $valor : '');
    }

    private function responder(ResultadoOperacao $resultado, int $statusSucesso = 200, int $statusFalha = 422): Resposta
    {
        if (!$resultado->foiSucesso()) {
            $status = $resultado->codigoErro() === 'CONTA_NAO_ENCONTRADA' ? 404 : $statusFalha;

            return Resposta::erro($resultado->mensagem(), (string) $resultado->codigoErro(), $status);
        }

        $dados = ['mensagem' => $resultado->mensagem()];

        if ($resultado->conta() !== null) {
            $dados['conta'] = ApresentadorConta::completo($resultado->conta());
        }

        if ($resultado->transacao() !== null) {
            $dados['transacao'] = ApresentadorConta::transacao($resultado->transacao());
        }

        return Resposta::ok($dados, $statusSucesso);
    }
}
