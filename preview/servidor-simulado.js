/* Servidor simulado: reproduz no navegador as regras da API PHP (src/), para a pré-visualização. */
const ServidorSimulado = (() => {
    const CHAVE = 'bv:previa:contas';
    const fmt = (c) => (c < 0 ? '-' : '') + 'R$ ' + (Math.abs(c) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const ROTULOS = { abertura: 'Abertura de conta', deposito: 'Depósito', saque: 'Saque', transferencia_enviada: 'Transferência enviada', transferencia_recebida: 'Transferência recebida' };
    const CREDITO = { abertura: true, deposito: true, transferencia_recebida: true, saque: false, transferencia_enviada: false };
    class ErroNegocio extends Error { constructor(m, c) { super(m); this.codigo = c; } }
    const id = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    const gerarNumero = () => { const b = String(10000 + Math.floor(Math.random() * 90000)); return `${b}-${[...b].reduce((s, d) => s + +d, 0) % 10}`; };

    function interpretar(v) {
        if (typeof v === 'number') return Math.round(v * 100);
        let t = String(v ?? '').replace(/R\$|\s| /g, '');
        if (t === '') throw new ErroNegocio('O valor informado não é um número válido.', 'VALOR_INVALIDO');
        if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
        if (!/^-?\d+(\.\d+)?$/.test(t)) throw new ErroNegocio('O valor informado não é um número válido.', 'VALOR_INVALIDO');
        return Math.round(parseFloat(t) * 100);
    }

    function registrar(conta, tipo, valor, descricao, data = new Date()) {
        conta.transacoes.push({ id: id(), tipo, valor, saldo_apos: conta.saldo, data: data.toISOString(), descricao: descricao || ROTULOS[tipo] });
    }
    function positivo(v, op) { if (v <= 0) throw new ErroNegocio(`O valor do ${op} deve ser maior que zero.`, 'VALOR_INVALIDO'); }
    function debitar(conta, v) {
        if (v > conta.saldo) throw new ErroNegocio(`Saldo insuficiente: o valor solicitado (${fmt(v)}) é maior que o saldo disponível (${fmt(conta.saldo)}).`, 'SALDO_INSUFICIENTE');
        conta.saldo -= v;
    }
    function abrir(contas, titular, saldo, data = new Date(), numero = null) {
        titular = String(titular ?? '').trim().replace(/\s+/g, ' ');
        if (!titular) throw new ErroNegocio('O nome do titular é obrigatório.', 'TITULAR_INVALIDO');
        if (titular.length < 3) throw new ErroNegocio('O nome do titular deve ter pelo menos 3 caracteres.', 'TITULAR_INVALIDO');
        if (saldo < 0) throw new ErroNegocio('O saldo inicial não pode ser negativo.', 'VALOR_INVALIDO');
        do { numero ??= gerarNumero(); } while (!numero || (contas[numero] && (numero = null) === null));
        const conta = { numero, titular, saldo, aberta_em: data.toISOString(), transacoes: [] };
        registrar(conta, 'abertura', saldo, '', data);
        contas[numero] = conta;
        return conta;
    }

    function semente() {
        const c = {};
        const dias = (n, h = 10) => { const d = new Date(); d.setDate(d.getDate() - n); d.setHours(h, Math.floor(Math.random() * 59)); return d; };
        const maria = abrir(c, 'Maria Oliveira', 120000, dias(40), '48213-8');
        const joao = abrir(c, 'João Souza', 35000, dias(30), '71530-6');
        abrir(c, 'Ana Lima', 0, dias(3), '20964-1');
        const mov = [
            [maria, 'deposito', 45000, 'Venda de bolos — encomenda', 34, 15],
            [maria, 'saque', 18000, 'Compra de insumos', 28, 9],
            [maria, 'deposito', 32050, 'Feira do bairro', 21, 17],
            [maria, 'saque', 9990, 'Embalagens', 14, 11],
            [maria, 'deposito', 76000, 'Buffet de aniversário', 9, 19],
            [maria, 'saque', 25000, 'Aluguel do ponto', 5, 8],
            [maria, 'deposito', 15890, 'PIX de cliente', 2, 14],
            [maria, 'saque', 6000, '', 1, 12],
            [joao, 'deposito', 50000, 'Bolsa de estágio', 6, 10],
        ];
        mov.forEach(([conta, tipo, v, desc, d, h]) => {
            if (tipo === 'deposito') conta.saldo += v; else debitar(conta, v);
            registrar(conta, tipo, v, desc, dias(d, h));
        });
        // transferência João -> Maria
        const dt = dias(4, 16);
        debitar(joao, 12000); registrar(joao, 'transferencia_enviada', 12000, 'Para Maria Oliveira (48213-8)', dt);
        maria.saldo += 12000; registrar(maria, 'transferencia_recebida', 12000, 'De João Souza (71530-6)', dt);
        Object.values(c).forEach((x) => x.transacoes.sort((a, b) => a.data.localeCompare(b.data)));
        // recalcula saldo_apos na ordem cronológica
        Object.values(c).forEach((x) => { let s = 0; x.transacoes.forEach((t) => { s += (CREDITO[t.tipo] ? 1 : -1) * t.valor; t.saldo_apos = s; }); x.saldo = s; });
        return c;
    }

    let contas;
    try { contas = JSON.parse(localStorage.getItem(CHAVE)) || null; } catch { contas = null; }
    contas ??= semente();
    const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(contas)); } catch { /* sem armazenamento */ } };
    salvar();

    const apresentarT = (t) => ({
        id: t.id, tipo: t.tipo, rotulo: ROTULOS[t.tipo], credito: CREDITO[t.tipo],
        valor: t.valor / 100, valor_formatado: fmt(t.valor), saldo_apos: t.saldo_apos / 100, saldo_apos_formatado: fmt(t.saldo_apos),
        data_hora: t.data, descricao: t.descricao,
    });
    const resumo = (c) => ({ numero: c.numero, titular: c.titular, saldo: c.saldo / 100, saldo_formatado: fmt(c.saldo), aberta_em: c.aberta_em, total_transacoes: c.transacoes.length });
    const completo = (c) => ({ ...resumo(c), transacoes: c.transacoes.map(apresentarT).reverse() });
    const ok = (dados, status = 200) => ({ status, dados: { sucesso: true, ...dados } });
    const erro = (m, c, status = 422) => ({ status, dados: { sucesso: false, erro: { codigo: c, mensagem: m } } });
    const obter = (n) => contas[n] ?? (() => { throw new ErroNegocio(`Conta ${n} não encontrada.`, 'CONTA_NAO_ENCONTRADA'); })();

    function transacionar(fn) {
        const copia = JSON.stringify(contas);
        try { const r = fn(); salvar(); return r; } catch (e) { contas = JSON.parse(copia); throw e; }
    }

    function atender(metodo, rota, corpo = {}) {
        try {
            if (metodo === 'GET' && rota === '/contas') return ok({ contas: Object.values(contas).sort((a, b) => a.aberta_em.localeCompare(b.aberta_em)).map(resumo) });
            if (metodo === 'POST' && rota === '/contas') {
                const s = corpo.saldo_inicial === '' || corpo.saldo_inicial == null ? 0 : interpretar(corpo.saldo_inicial);
                const c = transacionar(() => abrir(contas, corpo.titular, s));
                return ok({ mensagem: `Conta ${c.numero} aberta para ${c.titular} com saldo de ${fmt(c.saldo)}.`, conta: completo(c), transacao: apresentarT(c.transacoes[0]) }, 201);
            }
            const m = rota.match(/^\/contas\/(\d{5}-\d)(?:\/(deposito|saque|transferencia))?$/);
            if (!m) return erro(`Rota ${metodo} ${rota} não encontrada.`, 'ROTA_NAO_ENCONTRADA', 404);
            const [, numero, acao] = m;
            if (metodo === 'GET' && !acao) { const c = obter(numero); return ok({ mensagem: `Titular: ${c.titular} | Saldo: ${fmt(c.saldo)}`, conta: completo(c) }); }
            if (metodo === 'DELETE' && !acao) {
                const c = transacionar(() => {
                    const c = obter(numero);
                    if (c.saldo > 0) throw new ErroNegocio(`A conta ainda possui saldo de ${fmt(c.saldo)}. Saque ou transfira o valor antes de encerrá-la.`, 'CONTA_COM_SALDO');
                    delete contas[numero]; return c;
                });
                return ok({ mensagem: `Conta ${c.numero} encerrada.`, conta: completo(c) });
            }
            const valor = interpretar(corpo.valor);
            const desc = String(corpo.descricao ?? '').trim();
            if (acao === 'deposito') {
                const c = transacionar(() => { const c = obter(numero); positivo(valor, 'depósito'); c.saldo += valor; registrar(c, 'deposito', valor, desc); return c; });
                return ok({ mensagem: `Depósito de ${fmt(valor)} realizado com sucesso.`, conta: completo(c), transacao: apresentarT(c.transacoes.at(-1)) });
            }
            if (acao === 'saque') {
                const c = transacionar(() => { const c = obter(numero); positivo(valor, 'saque'); debitar(c, valor); registrar(c, 'saque', valor, desc); return c; });
                return ok({ mensagem: `Saque de ${fmt(valor)} realizado com sucesso.`, conta: completo(c), transacao: apresentarT(c.transacoes.at(-1)) });
            }
            if (acao === 'transferencia') {
                const [o, d] = transacionar(() => {
                    if (numero === corpo.destino) throw new ErroNegocio('Não é possível transferir para a mesma conta.', 'TRANSFERENCIA_INVALIDA');
                    const o = obter(numero); const d = obter(String(corpo.destino ?? ''));
                    positivo(valor, 'transferência');
                    debitar(o, valor); registrar(o, 'transferencia_enviada', valor, `Para ${d.titular} (${d.numero})`);
                    d.saldo += valor; registrar(d, 'transferencia_recebida', valor, `De ${o.titular} (${o.numero})`);
                    return [o, d];
                });
                return ok({ mensagem: `Transferência de ${fmt(valor)} para ${d.titular} realizada com sucesso.`, conta: completo(o), transacao: apresentarT(o.transacoes.at(-1)) });
            }
            return erro(`Rota ${metodo} ${rota} não encontrada.`, 'ROTA_NAO_ENCONTRADA', 404);
        } catch (e) {
            if (e instanceof ErroNegocio) return erro(e.message, e.codigo, e.codigo === 'CONTA_NAO_ENCONTRADA' ? 404 : 422);
            return erro('Erro interno ao processar a operação.', 'ERRO_INTERNO', 500);
        }
    }

    return {
        async requisitar(metodo, rota, corpo) {
            await new Promise((r) => setTimeout(r, 120 + Math.random() * 180));
            return atender(metodo, rota, corpo ?? {});
        },
        restaurar() { contas = semente(); salvar(); },
    };
})();
