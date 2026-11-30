<?php

declare(strict_types=1);

namespace BancoVirtual\Http;

use BancoVirtual\Dominio\Conta;
use BancoVirtual\Dominio\Transacao;
use BancoVirtual\Suporte\FormatadorMonetario;

/**
 * Converte objetos de domínio no formato JSON consumido pelo front-end.
 */
final class ApresentadorConta
{
    /** @return array<string, mixed> */
    public static function resumo(Conta $conta): array
    {
        return [
            'numero' => $conta->numero(),
            'titular' => $conta->titular(),
            'saldo' => $conta->saldo(),
            'saldo_formatado' => $conta->saldoFormatado(),
            'aberta_em' => $conta->abertaEm()->format(DATE_ATOM),
            'total_transacoes' => count($conta->transacoes()),
        ];
    }

    /** @return array<string, mixed> */
    public static function completo(Conta $conta): array
    {
        $transacoes = array_reverse(array_map(
            static fn (Transacao $transacao): array => self::transacao($transacao),
            $conta->transacoes()
        ));

        return self::resumo($conta) + ['transacoes' => $transacoes];
    }

    /** @return array<string, mixed> */
    public static function transacao(Transacao $transacao): array
    {
        return [
            'id' => $transacao->id(),
            'tipo' => $transacao->tipo()->value,
            'rotulo' => $transacao->tipo()->rotulo(),
            'credito' => $transacao->tipo()->ehCredito(),
            'valor' => FormatadorMonetario::paraReais($transacao->valorEmCentavos()),
            'valor_formatado' => FormatadorMonetario::formatar($transacao->valorEmCentavos()),
            'saldo_apos' => FormatadorMonetario::paraReais($transacao->saldoAposEmCentavos()),
            'saldo_apos_formatado' => FormatadorMonetario::formatar($transacao->saldoAposEmCentavos()),
            'data_hora' => $transacao->dataHora()->format(DATE_ATOM),
            'descricao' => $transacao->descricao(),
        ];
    }
}
