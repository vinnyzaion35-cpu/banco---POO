<?php

declare(strict_types=1);

namespace BancoVirtual\Dominio;

use BancoVirtual\Excecoes\SaldoInsuficienteException;
use BancoVirtual\Excecoes\TitularInvalidoException;
use BancoVirtual\Excecoes\ValorInvalidoException;
use BancoVirtual\Suporte\FormatadorMonetario;
use DateTimeImmutable;

/**
 * Entidade central do domínio: a conta bancária.
 *
 * O saldo é privado e só muda pelos métodos depositar() e sacar(),
 * que aplicam as regras de negócio. Assim é impossível deixar a conta
 * em um estado inválido (encapsulamento).
 */
final class Conta
{
    private int $saldoEmCentavos = 0;

    /** @var list<Transacao> */
    private array $transacoes = [];

    private function __construct(
        private readonly string $numero,
        private readonly string $titular,
        private readonly DateTimeImmutable $abertaEm,
    ) {
    }

    /**
     * RF-01 — Abertura de conta com titular e saldo inicial opcional.
     */
    public static function abrir(string $titular, int $saldoInicialEmCentavos = 0, ?string $numero = null): self
    {
        $titular = self::normalizarTitular($titular);

        if ($saldoInicialEmCentavos < 0) {
            throw ValorInvalidoException::saldoInicialNegativo();
        }

        $conta = new self($numero ?? self::gerarNumero(), $titular, new DateTimeImmutable());
        $conta->saldoEmCentavos = $saldoInicialEmCentavos;
        $conta->transacoes[] = Transacao::registrar(
            TipoTransacao::Abertura,
            $saldoInicialEmCentavos,
            $saldoInicialEmCentavos
        );

        return $conta;
    }

    /**
     * RF-02 — Depósito: o valor deve ser estritamente maior que zero.
     */
    public function depositar(int $valorEmCentavos, string $descricao = ''): Transacao
    {
        $this->validarValorPositivo($valorEmCentavos, 'depósito');

        return $this->creditar($valorEmCentavos, TipoTransacao::Deposito, $descricao);
    }

    /**
     * RF-03 — Saque: valor > 0 e <= saldo disponível.
     */
    public function sacar(int $valorEmCentavos, string $descricao = ''): Transacao
    {
        $this->validarValorPositivo($valorEmCentavos, 'saque');

        return $this->debitar($valorEmCentavos, TipoTransacao::Saque, $descricao);
    }

    public function enviarTransferencia(int $valorEmCentavos, Conta $destino): Transacao
    {
        $this->validarValorPositivo($valorEmCentavos, 'transferência');

        return $this->debitar(
            $valorEmCentavos,
            TipoTransacao::TransferenciaEnviada,
            'Para ' . $destino->titular() . ' (' . $destino->numero() . ')'
        );
    }

    public function receberTransferencia(int $valorEmCentavos, Conta $origem): Transacao
    {
        $this->validarValorPositivo($valorEmCentavos, 'transferência');

        return $this->creditar(
            $valorEmCentavos,
            TipoTransacao::TransferenciaRecebida,
            'De ' . $origem->titular() . ' (' . $origem->numero() . ')'
        );
    }

    /**
     * RF-04 — Extrato com titular e saldo formatado.
     */
    public function extrato(): string
    {
        $linhas = [
            str_repeat('=', 58),
            ' EXTRATO — BANCO VIRTUAL',
            str_repeat('=', 58),
            ' Titular: ' . $this->titular,
            ' Conta:   ' . $this->numero,
            str_repeat('-', 58),
        ];

        foreach ($this->transacoes as $transacao) {
            $sinal = $transacao->tipo()->ehCredito() ? '+' : '-';
            $descricao = mb_strimwidth($transacao->descricao(), 0, 24, '…');
            $linhas[] = sprintf(
                ' %s  %s%s %15s',
                $transacao->dataHora()->format('d/m H:i'),
                $descricao,
                str_repeat(' ', 24 - mb_strwidth($descricao)),
                $sinal . FormatadorMonetario::formatar($transacao->valorEmCentavos())
            );
        }

        $linhas[] = str_repeat('-', 58);
        $linhas[] = ' Saldo atual: ' . $this->saldoFormatado();
        $linhas[] = str_repeat('=', 58);

        return implode(PHP_EOL, $linhas);
    }

    public function numero(): string
    {
        return $this->numero;
    }

    public function titular(): string
    {
        return $this->titular;
    }

    public function saldoEmCentavos(): int
    {
        return $this->saldoEmCentavos;
    }

    public function saldo(): float
    {
        return FormatadorMonetario::paraReais($this->saldoEmCentavos);
    }

    public function saldoFormatado(): string
    {
        return FormatadorMonetario::formatar($this->saldoEmCentavos);
    }

    public function abertaEm(): DateTimeImmutable
    {
        return $this->abertaEm;
    }

    /** @return list<Transacao> */
    public function transacoes(): array
    {
        return $this->transacoes;
    }

    /** @return array<string, mixed> */
    public function paraArray(): array
    {
        return [
            'numero' => $this->numero,
            'titular' => $this->titular,
            'saldo_centavos' => $this->saldoEmCentavos,
            'aberta_em' => $this->abertaEm->format(DATE_ATOM),
            'transacoes' => array_map(
                static fn (Transacao $transacao): array => $transacao->paraArray(),
                $this->transacoes
            ),
        ];
    }

    /**
     * Reconstrói a conta a partir do armazenamento (hidratação).
     *
     * @param array<string, mixed> $dados
     */
    public static function deArray(array $dados): self
    {
        $conta = new self(
            (string) $dados['numero'],
            (string) $dados['titular'],
            new DateTimeImmutable((string) $dados['aberta_em'])
        );
        $conta->saldoEmCentavos = (int) $dados['saldo_centavos'];
        $conta->transacoes = array_map(
            static fn (array $item): Transacao => Transacao::deArray($item),
            array_values($dados['transacoes'] ?? [])
        );

        return $conta;
    }

    private function creditar(int $valorEmCentavos, TipoTransacao $tipo, string $descricao): Transacao
    {
        $this->saldoEmCentavos += $valorEmCentavos;

        return $this->registrar($tipo, $valorEmCentavos, $descricao);
    }

    private function debitar(int $valorEmCentavos, TipoTransacao $tipo, string $descricao): Transacao
    {
        if ($valorEmCentavos > $this->saldoEmCentavos) {
            throw SaldoInsuficienteException::paraSaque($valorEmCentavos, $this->saldoEmCentavos);
        }

        $this->saldoEmCentavos -= $valorEmCentavos;

        return $this->registrar($tipo, $valorEmCentavos, $descricao);
    }

    private function registrar(TipoTransacao $tipo, int $valorEmCentavos, string $descricao): Transacao
    {
        $transacao = Transacao::registrar($tipo, $valorEmCentavos, $this->saldoEmCentavos, $descricao);
        $this->transacoes[] = $transacao;

        return $transacao;
    }

    private function validarValorPositivo(int $valorEmCentavos, string $operacao): void
    {
        if ($valorEmCentavos <= 0) {
            throw ValorInvalidoException::naoPositivo($operacao);
        }
    }

    private static function normalizarTitular(string $titular): string
    {
        $titular = trim((string) preg_replace('/\s+/u', ' ', $titular));

        if ($titular === '') {
            throw TitularInvalidoException::nomeVazio();
        }

        if (mb_strlen($titular) < 3) {
            throw TitularInvalidoException::nomeCurto();
        }

        return $titular;
    }

    private static function gerarNumero(): string
    {
        $base = (string) random_int(10000, 99999);
        $digito = array_sum(str_split($base)) % 10;

        return $base . '-' . $digito;
    }
}
