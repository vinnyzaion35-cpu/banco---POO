/* =========================================================
   BANCO VIRTUAL — Front-end (JavaScript puro, sem build)
   Consome a API REST em api.php
   ========================================================= */

/* ---------------------- Ícones ---------------------- */
const ICONES = {
    mais: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    lupa: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    casa: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    lista: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    setas: '<path d="M7 7h13l-4-4M17 17H4l4 4"/>',
    usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    teclado: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    sair: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    lua: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    sino: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    olho: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    'olho-fechado': '<path d="M9.9 4.2A9.6 9.6 0 0 1 12 4c6.5 0 10 8 10 8a17 17 0 0 1-2.2 3.2M6.6 6.6A17 17 0 0 0 2 12s3.5 8 10 8a9.7 9.7 0 0 0 5.4-1.6M2 2l20 20M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    'seta-baixo': '<path d="M12 5v14M5 12l7 7 7-7"/>',
    'seta-cima': '<path d="M12 19V5M5 12l7-7 7 7"/>',
    'seta-direita': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    'seta-esquerda': '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    impressora: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    copiar: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    lixeira: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    escudo: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    raio: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    grafico: '<path d="M3 3v18h18"/><path d="m7 14 4-4 4 4 5-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alerta: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    apagar: '<path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM18 9l-6 6M12 9l6 6"/>',
    compartilhar: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    carteira: '<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
};

function icone(nome) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONES[nome] ?? ''}</svg>`;
}

function hidratarIcones(raiz = document) {
    raiz.querySelectorAll('i[data-icone]').forEach((el) => {
        if (el.dataset.renderizado !== el.dataset.icone) {
            el.innerHTML = icone(el.dataset.icone);
            el.dataset.renderizado = el.dataset.icone;
        }
    });
}

/* ---------------------- Utilitários ---------------------- */
const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];
const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const formatar = (reais) => moeda.format(reais).replace(/ /g, ' ');
const formatarCentavos = (centavos) => formatar(centavos / 100);
const paraCentavos = (reais) => Math.round(reais * 100);

function escapar(texto) {
    const div = document.createElement('div');
    div.textContent = String(texto ?? '');
    return div.innerHTML;
}

function iniciais(nome) {
    const partes = nome.trim().split(/\s+/);
    return ((partes[0]?.[0] ?? '') + (partes.length > 1 ? partes.at(-1)[0] : '')).toUpperCase();
}

function matiz(texto) {
    let hash = 0;
    for (const char of texto) hash = (hash * 31 + char.charCodeAt(0)) % 360;
    return hash;
}

function avatar(nome, classe = '') {
    return `<span class="avatar ${classe}" style="--matiz:${matiz(nome)}">${escapar(iniciais(nome))}</span>`;
}

function primeiroNome(nome) {
    return nome.split(' ')[0];
}

function dataHora(iso, opcoes = { dateStyle: 'short', timeStyle: 'short' }) {
    return new Intl.DateTimeFormat('pt-BR', opcoes).format(new Date(iso));
}

function rotuloDia(iso) {
    const data = new Date(iso);
    const hoje = new Date();
    const ontem = new Date();
    ontem.setDate(hoje.getDate() - 1);
    if (data.toDateString() === hoje.toDateString()) return 'Hoje';
    if (data.toDateString() === ontem.toDateString()) return 'Ontem';
    return new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' }).format(data);
}

function tempoRelativo(iso) {
    const segundos = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
    if (segundos < 45) return 'agora mesmo';
    const minutos = Math.round(segundos / 60);
    if (minutos < 60) return `há ${minutos} min`;
    const horas = Math.round(minutos / 60);
    if (horas < 24) return `há ${horas} h`;
    return dataHora(iso, { dateStyle: 'short' });
}

const armazenamento = {
    ler(chave, padrao) {
        try {
            const valor = localStorage.getItem(`bv:${chave}`);
            return valor === null ? padrao : JSON.parse(valor);
        } catch {
            return padrao;
        }
    },
    gravar(chave, valor) {
        try {
            localStorage.setItem(`bv:${chave}`, JSON.stringify(valor));
        } catch { /* modo privado */ }
    },
    remover(chave) {
        try {
            localStorage.removeItem(`bv:${chave}`);
        } catch { /* modo privado */ }
    },
};

/* ---------------------- Cliente da API ---------------------- */
class ErroApi extends Error {
    constructor(mensagem, codigo = 'ERRO', status = 0) {
        super(mensagem);
        this.codigo = codigo;
        this.status = status;
    }
}

const api = {
    async requisitar(metodo, rota, corpo) {
        let resposta;
        try {
            resposta = await fetch(`api.php${rota}`, {
                method: metodo,
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: corpo ? JSON.stringify(corpo) : undefined,
            });
        } catch {
            definirConexao('offline');
            throw new ErroApi('Não foi possível falar com o servidor. Verifique sua conexão.', 'OFFLINE');
        }

        const dados = await resposta.json().catch(() => null);
        definirConexao('online');

        if (!dados) throw new ErroApi('Resposta inválida do servidor.', 'RESPOSTA_INVALIDA', resposta.status);
        if (!dados.sucesso) throw new ErroApi(dados.erro.mensagem, dados.erro.codigo, resposta.status);
        return dados;
    },
    listar: () => api.requisitar('GET', '/contas'),
    consultar: (numero) => api.requisitar('GET', `/contas/${numero}`),
    abrir: (titular, saldoInicial) => api.requisitar('POST', '/contas', { titular, saldo_inicial: saldoInicial }),
    depositar: (numero, valor, descricao) => api.requisitar('POST', `/contas/${numero}/deposito`, { valor, descricao }),
    sacar: (numero, valor, descricao) => api.requisitar('POST', `/contas/${numero}/saque`, { valor, descricao }),
    transferir: (numero, destino, valor) => api.requisitar('POST', `/contas/${numero}/transferencia`, { destino, valor }),
    encerrar: (numero) => api.requisitar('DELETE', `/contas/${numero}`),
};

/* ---------------------- Estado ---------------------- */
const estado = {
    contas: [],
    conta: null,
    visao: 'inicio',
    filtro: 'todos',
    busca: '',
    saldoExibido: 0,
    saldoOculto: armazenamento.ler('ocultar', false),
    som: armazenamento.ler('som', true),
    notificacoes: [],
    ocupado: false,
};

/* ---------------------- Feedback: toasts, som, confete, onda ---------------------- */
function toast(titulo, mensagem = '', tipo = 'sucesso', duracao = 4200) {
    const nomeIcone = { sucesso: 'check', erro: 'alerta', info: 'info' }[tipo];
    const el = document.createElement('div');
    el.className = `toast ${tipo}`;
    el.setAttribute('role', tipo === 'erro' ? 'alert' : 'status');
    el.innerHTML = `<span class="toast-icone">${icone(nomeIcone)}</span>
        <div><strong>${escapar(titulo)}</strong>${mensagem ? `<p>${escapar(mensagem)}</p>` : ''}</div>
        <span class="toast-tempo" style="animation-duration:${duracao}ms"></span>`;
    $('#toasts').prepend(el);

    const remover = () => {
        el.classList.add('saindo');
        el.addEventListener('animationend', () => el.remove(), { once: true });
    };
    el.querySelector('.toast-tempo').addEventListener('animationend', remover);
    el.addEventListener('click', remover);
}

let audio;
function tocar(tipo = 'sucesso') {
    if (!estado.som) return;
    try {
        audio ??= new (window.AudioContext || window.webkitAudioContext)();
        const notas = tipo === 'sucesso' ? [659.25, 987.77] : [311.13, 233.08];
        notas.forEach((frequencia, i) => {
            const osc = audio.createOscillator();
            const ganho = audio.createGain();
            const inicio = audio.currentTime + i * 0.11;
            osc.type = 'sine';
            osc.frequency.value = frequencia;
            ganho.gain.setValueAtTime(0.0001, inicio);
            ganho.gain.exponentialRampToValueAtTime(0.12, inicio + 0.02);
            ganho.gain.exponentialRampToValueAtTime(0.0001, inicio + 0.35);
            osc.connect(ganho).connect(audio.destination);
            osc.start(inicio);
            osc.stop(inicio + 0.4);
        });
    } catch { /* áudio indisponível */ }
}

function vibrar(padrao) {
    navigator.vibrate?.(padrao);
}

function confete() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = $('#confete');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.scale(dpr, dpr);
    const cores = ['#8b6dff', '#2ed39a', '#ff6fb5', '#ffb86b', '#5aa2ff', '#ffe066'];
    const pecas = Array.from({ length: 160 }, () => ({
        x: innerWidth / 2 + (Math.random() - 0.5) * 200,
        y: innerHeight / 2.4,
        vx: (Math.random() - 0.5) * 16,
        vy: -Math.random() * 16 - 4,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        cor: cores[Math.floor(Math.random() * cores.length)],
    }));
    const inicio = performance.now();
    (function quadro(agora) {
        const t = agora - inicio;
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        pecas.forEach((p) => {
            p.vy += 0.45;
            p.vx *= 0.99;
            p.x += p.vx;
            p.y += p.vy;
            p.r += p.vr;
            ctx.save();
            ctx.globalAlpha = Math.max(0, 1 - t / 2600);
            ctx.translate(p.x, p.y);
            ctx.rotate(p.r);
            ctx.fillStyle = p.cor;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.cos(t / 120 + p.r));
            ctx.restore();
        });
        if (t < 2600) requestAnimationFrame(quadro);
        else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })(inicio);
}

document.addEventListener('pointerdown', (evento) => {
    const alvo = evento.target.closest('.botao, .acao-rapida, .tecla, .conta-item');
    if (!alvo) return;
    const ret = alvo.getBoundingClientRect();
    const tamanho = Math.max(ret.width, ret.height);
    const onda = document.createElement('span');
    onda.className = 'onda';
    onda.style.cssText = `width:${tamanho}px;height:${tamanho}px;left:${evento.clientX - ret.left - tamanho / 2}px;top:${evento.clientY - ret.top - tamanho / 2}px`;
    alvo.append(onda);
    onda.addEventListener('animationend', () => onda.remove());
});

/* ---------------------- Tema ---------------------- */
function aplicarTema(tema) {
    document.documentElement.dataset.theme = tema;
    armazenamento.gravar('tema', tema);
    const botao = $('[data-acao="tema"] i');
    if (botao) {
        botao.dataset.icone = tema === 'dark' ? 'sol' : 'lua';
        hidratarIcones(botao.parentElement);
    }
    const pref = $('#pref-tema');
    if (pref) pref.checked = tema === 'dark';
    if (estado.conta) desenharGrafico(false);
}

/* ---------------------- Conexão ---------------------- */
function definirConexao(status) {
    const el = $('#status-conexao');
    if (!el) return;
    el.classList.toggle('offline', status === 'offline');
    el.classList.toggle('sincronizando', status === 'sincronizando');
    el.querySelector('.rotulo').textContent = { online: 'Sincronizado', offline: 'Offline', sincronizando: 'Sincronizando' }[status];
}

/* =========================================================
   TELA DE ENTRADA
   ========================================================= */
async function mostrarEntrada() {
    estado.conta = null;
    armazenamento.remover('conta');
    $('#tela-app').hidden = true;
    $('#tela-entrada').hidden = false;
    renderizarEsqueletoContas();
    try {
        estado.contas = (await api.listar()).contas;
    } catch (erro) {
        estado.contas = [];
        toast('Falha ao carregar contas', erro.message, 'erro');
    }
    renderizarListaContas();
}

function renderizarEsqueletoContas() {
    $('#lista-contas').innerHTML = Array.from({ length: 3 }, () => `
        <li class="esqueleto-linha">
            <span class="esqueleto" style="width:42px;height:42px;border-radius:50%"></span>
            <span style="flex:1;display:grid;gap:6px"><span class="esqueleto" style="height:14px;width:60%"></span><span class="esqueleto" style="height:11px;width:30%"></span></span>
        </li>`).join('');
}

function renderizarListaContas() {
    const termo = $('#busca-contas').value.trim().toLowerCase();
    const contas = estado.contas.filter((c) => !termo || c.titular.toLowerCase().includes(termo) || c.numero.includes(termo));
    const lista = $('#lista-contas');

    if (estado.contas.length === 0) {
        lista.innerHTML = `<li class="vazio">
            <div class="vazio-ilustracao">${icone('carteira')}</div>
            <strong>Nenhuma conta por aqui ainda</strong>
            Abra a primeira conta do Banco Virtual em poucos segundos.
        </li>`;
        return;
    }

    if (contas.length === 0) {
        lista.innerHTML = `<li class="vazio"><strong>Nenhum resultado</strong>Nenhuma conta corresponde a “${escapar(termo)}”.</li>`;
        return;
    }

    lista.innerHTML = contas.map((c, i) => `
        <li style="--i:${i}">
            <button class="conta-item" data-entrar="${c.numero}">
                ${avatar(c.titular)}
                <span class="conta-info"><strong>${escapar(c.titular)}</strong><small>Ag. 0001 · Conta ${c.numero}</small></span>
                <span class="conta-saldo">${estado.saldoOculto ? 'R$ ••••' : c.saldo_formatado}</span>
                <i data-icone="seta-direita" class="seta"></i>
            </button>
        </li>`).join('');
    hidratarIcones(lista);
}

/* =========================================================
   APLICAÇÃO
   ========================================================= */
async function entrar(numero, { silencioso = false } = {}) {
    try {
        const { conta } = await api.consultar(numero);
        estado.conta = conta;
        estado.saldoExibido = 0;
        estado.notificacoes = armazenamento.ler(`notificacoes:${numero}`, []);
        armazenamento.gravar('conta', numero);
        $('#tela-entrada').hidden = true;
        $('#tela-app').hidden = false;
        trocarVisao('inicio', false, false);
        renderizarConta({ animar: true });
        renderizarNotificacoes();
        if (!silencioso) toast(`Bem-vindo(a), ${primeiroNome(conta.titular)}!`, 'Sessão iniciada com segurança.', 'info', 2800);
    } catch (erro) {
        armazenamento.remover('conta');
        if (!silencioso) toast('Não foi possível entrar', erro.message, 'erro');
        await mostrarEntrada();
    }
}

function trocarVisao(visao, rolar = true, redesenhar = true) {
    estado.visao = visao;
    $$('[data-visao-conteudo]').forEach((el) => { el.hidden = el.dataset.visaoConteudo !== visao; });
    $$('.nav-item[data-visao]').forEach((el) => el.classList.toggle('ativo', el.dataset.visao === visao));
    if (visao === 'extrato') {
        renderizarExtrato();
        requestAnimationFrame(posicionarIndicador);
    }
    if (visao === 'perfil') renderizarPerfil();
    if (visao === 'inicio' && redesenhar) requestAnimationFrame(() => desenharGrafico(false));
    if (rolar) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function saudacao() {
    const hora = new Date().getHours();
    if (hora < 12) return 'Bom dia';
    if (hora < 18) return 'Boa tarde';
    return 'Boa noite';
}

function renderizarConta({ animar = false, destacarId = null } = {}) {
    const conta = estado.conta;
    if (!conta) return;

    $('#saudacao').textContent = `${saudacao()},`;
    $('#nome-titular').textContent = primeiroNome(conta.titular);
    const avatarTopo = $('#avatar-topo');
    avatarTopo.textContent = iniciais(conta.titular);
    avatarTopo.style.setProperty('--matiz', matiz(conta.titular));

    renderizarCartao($('#cartao'), conta.titular, conta.numero);
    animarSaldo(conta.saldo);
    renderizarVariacao();
    desenharGrafico(animar);
    renderizarResumoMes();
    renderizarRecentes(destacarId);
    if (estado.visao === 'extrato') renderizarExtrato(destacarId);
    if (estado.visao === 'perfil') renderizarPerfil();
}

function numeroCartao(numeroConta) {
    const digitos = numeroConta.replace(/\D/g, '').padEnd(6, '0');
    return `5274 •••• •••• ${digitos.slice(-4)}`;
}

function renderizarCartao(cartao, titular, numero) {
    $('.cartao-numero', cartao).textContent = numero ? numeroCartao(numero) : '•••• •••• •••• ••••';
    $('.cartao-rodape div:nth-child(1) strong', cartao).textContent = titular || 'Seu nome aqui';
    $('.cartao-rodape div:nth-child(2) strong', cartao).textContent = numero || '00000-0';
    const assinatura = $('.assinatura span', cartao);
    if (assinatura) assinatura.textContent = titular;
    const cvv = $('.assinatura b', cartao);
    if (cvv) cvv.textContent = String(matiz(numero || '0') * 7 % 900 + 100);
}

let animacaoSaldo;
function animarSaldo(destino) {
    const el = $('#saldo-valor');
    const origem = estado.saldoExibido;
    el.classList.toggle('oculto', estado.saldoOculto);
    atualizarIconeOlho();
    cancelAnimationFrame(animacaoSaldo);

    if (origem !== destino && origem !== 0) {
        el.classList.remove('piscar-verde', 'piscar-vermelho');
        void el.offsetWidth;
        el.classList.add(destino > origem ? 'piscar-verde' : 'piscar-vermelho');
    }

    const inicio = performance.now();
    const duracao = 1100;
    (function quadro(agora) {
        const p = Math.min(1, (agora - inicio) / duracao);
        const suavizado = 1 - Math.pow(1 - p, 4);
        el.textContent = formatar(origem + (destino - origem) * suavizado);
        if (p < 1) animacaoSaldo = requestAnimationFrame(quadro);
    })(inicio);
    estado.saldoExibido = destino;
}

function atualizarIconeOlho() {
    const i = $('[data-acao="ocultar-saldo"] i');
    i.dataset.icone = estado.saldoOculto ? 'olho-fechado' : 'olho';
    hidratarIcones(i.parentElement);
}

function cronologia() {
    return [...(estado.conta?.transacoes ?? [])].reverse();
}

function transacoesDoMes() {
    const agora = new Date();
    return estado.conta.transacoes.filter((t) => {
        const d = new Date(t.data_hora);
        return d.getMonth() === agora.getMonth() && d.getFullYear() === agora.getFullYear();
    });
}

function renderizarVariacao() {
    const doMes = transacoesDoMes();
    const el = $('#saldo-variacao');
    if (doMes.length === 0) {
        el.textContent = 'Sem movimentações este mês';
        return;
    }
    const inicioMes = new Date();
    inicioMes.setDate(1);
    inicioMes.setHours(0, 0, 0, 0);
    const anteriores = cronologia().filter((t) => new Date(t.data_hora) < inicioMes);
    const saldoInicial = anteriores.length ? anteriores.at(-1).saldo_apos : 0;
    const diferenca = estado.conta.saldo - saldoInicial;
    const percentual = saldoInicial > 0 ? ` (${diferenca >= 0 ? '+' : ''}${((diferenca / saldoInicial) * 100).toFixed(1).replace('.', ',')}%)` : '';
    const classe = diferenca >= 0 ? 'positivo' : 'negativo';
    el.innerHTML = `<b class="${classe}">${diferenca >= 0 ? '▲ +' : '▼ '}${formatar(diferenca)}${percentual}</b> desde o início do mês`;
}

/* ---------------------- Gráfico de evolução do saldo ---------------------- */
let pontosGrafico = [];
let larguraGrafico = 0;
function desenharGrafico(animar) {
    const svg = $('#grafico-svg');
    if (!svg || !estado.conta || svg.clientWidth === 0) return;
    const largura = svg.clientWidth;
    const altura = svg.clientHeight;
    const serie = cronologia().map((t) => ({ valor: t.saldo_apos, data: t.data_hora, rotulo: t.rotulo }));
    if (serie.length === 1) serie.unshift({ ...serie[0], valor: 0 });

    const valores = serie.map((p) => p.valor);
    const max = Math.max(...valores, 1);
    const min = Math.min(...valores) * 0.8;
    const faixa = Math.max(max - min, 1);
    const margem = 10;
    pontosGrafico = serie.map((p, i) => ({
        ...p,
        x: (i / (serie.length - 1)) * largura,
        y: altura - margem - ((p.valor - min) / faixa) * (altura - margem * 4),
    }));

    let caminho = `M ${pontosGrafico[0].x} ${pontosGrafico[0].y}`;
    for (let i = 1; i < pontosGrafico.length; i++) {
        const a = pontosGrafico[i - 1];
        const b = pontosGrafico[i];
        const meio = (a.x + b.x) / 2;
        caminho += ` C ${meio} ${a.y}, ${meio} ${b.y}, ${b.x} ${b.y}`;
    }
    const area = `${caminho} L ${largura} ${altura} L 0 ${altura} Z`;

    svg.setAttribute('viewBox', `0 0 ${largura} ${altura}`);
    svg.innerHTML = `
        <defs><linearGradient id="grad-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style="stop-color:var(--primaria);stop-opacity:.35"/>
            <stop offset="100%" style="stop-color:var(--primaria);stop-opacity:0"/>
        </linearGradient></defs>
        <path class="area" d="${area}" fill="url(#grad-area)" ${animar ? '' : 'style="opacity:1;animation:none"'}/>
        <path class="linha" d="${caminho}"/>
        <line class="guia" x1="0" x2="0" y1="0" y2="${altura}" visibility="hidden"/>`;

    const linha = svg.querySelector('.linha');
    if (animar) {
        const comprimento = linha.getTotalLength();
        linha.style.setProperty('--comp', comprimento);
        linha.classList.add('animar');
        linha.addEventListener('animationend', () => linha.classList.remove('animar'), { once: true });
    }
    larguraGrafico = largura;
}

function configurarInteracaoGrafico() {
    const caixa = $('#grafico');
    const dica = $('#grafico-dica');
    const ponto = document.createElement('div');
    ponto.className = 'grafico-ponto';
    ponto.hidden = true;
    caixa.append(ponto);

    caixa.addEventListener('pointermove', (evento) => {
        if (!pontosGrafico.length) return;
        const x = evento.clientX - caixa.getBoundingClientRect().left;
        const maisProximo = pontosGrafico.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a));
        const guia = $('#grafico-svg .guia');
        guia.setAttribute('x1', maisProximo.x);
        guia.setAttribute('x2', maisProximo.x);
        guia.setAttribute('visibility', 'visible');
        ponto.hidden = false;
        ponto.style.left = `${maisProximo.x}px`;
        ponto.style.top = `${maisProximo.y}px`;
        dica.hidden = false;
        dica.style.left = `${Math.min(Math.max(maisProximo.x, 90), caixa.clientWidth - 90)}px`;
        dica.style.top = `${maisProximo.y}px`;
        dica.innerHTML = `<strong>${estado.saldoOculto ? 'R$ ••••' : formatar(maisProximo.valor)}</strong>${escapar(maisProximo.rotulo)} · ${dataHora(maisProximo.data)}`;
    });
    new ResizeObserver(() => {
        if (caixa.clientWidth && Math.abs(caixa.clientWidth - larguraGrafico) > 1) desenharGrafico(false);
    }).observe(caixa);
    caixa.addEventListener('pointerleave', () => {
        dica.hidden = true;
        ponto.hidden = true;
        $('#grafico-svg .guia')?.setAttribute('visibility', 'hidden');
    });
}

function renderizarResumoMes() {
    const doMes = transacoesDoMes();
    const entradas = doMes.filter((t) => t.credito).reduce((s, t) => s + paraCentavos(t.valor), 0);
    const saidas = doMes.filter((t) => !t.credito).reduce((s, t) => s + paraCentavos(t.valor), 0);
    const maior = Math.max(entradas, saidas, 1);
    $('#total-entradas').textContent = formatarCentavos(entradas);
    $('#total-saidas').textContent = formatarCentavos(saidas);
    $('#total-operacoes').textContent = doMes.length;
    requestAnimationFrame(() => {
        $('#barra-entradas').style.width = `${(entradas / maior) * 100}%`;
        $('#barra-saidas').style.width = `${(saidas / maior) * 100}%`;
    });
}

function iconeTransacao(t) {
    const mapa = { abertura: 'carteira', deposito: 'seta-baixo', saque: 'seta-cima', transferencia_enviada: 'setas', transferencia_recebida: 'setas' };
    return mapa[t.tipo] ?? 'info';
}

function itemTransacao(t, i, destacarId) {
    const classe = t.credito ? 'credito' : 'debito';
    const valor = estado.saldoOculto ? 'R$ ••••' : `${t.credito ? '+' : '−'} ${t.valor_formatado}`;
    const titulo = t.descricao && t.descricao !== t.rotulo ? t.descricao : t.rotulo;
    const subtitulo = t.descricao && t.descricao !== t.rotulo ? `${t.rotulo} · ${dataHora(t.data_hora, { timeStyle: 'short' })}` : dataHora(t.data_hora);
    return `<li class="transacao ${t.id === destacarId ? 'nova' : ''}" style="--i:${i}" data-transacao="${t.id}" tabindex="0">
        <span class="transacao-icone ${classe}">${icone(iconeTransacao(t))}</span>
        <span class="transacao-info"><strong>${escapar(titulo)}</strong><small>${escapar(subtitulo)}</small></span>
        <span class="transacao-valor ${classe}">${valor}<small>Saldo ${estado.saldoOculto ? '••••' : t.saldo_apos_formatado}</small></span>
    </li>`;
}

function renderizarRecentes(destacarId) {
    const recentes = estado.conta.transacoes.slice(0, 5);
    $('#lista-recentes').innerHTML = recentes.map((t, i) => itemTransacao(t, i, destacarId)).join('');
}

/* ---------------------- Extrato ---------------------- */
function transacoesFiltradas() {
    const termo = estado.busca.toLowerCase();
    return estado.conta.transacoes.filter((t) => {
        if (estado.filtro === 'entradas' && !t.credito) return false;
        if (estado.filtro === 'saidas' && t.credito) return false;
        if (!termo) return true;
        return `${t.rotulo} ${t.descricao} ${t.valor_formatado} ${t.id}`.toLowerCase().includes(termo);
    });
}

function renderizarExtrato(destacarId = null) {
    const lista = transacoesFiltradas();
    const container = $('#extrato-lista');
    $('#extrato-resumo').textContent = `${estado.conta.titular} · Conta ${estado.conta.numero} · Saldo ${estado.saldoOculto ? 'R$ ••••' : estado.conta.saldo_formatado}`;

    if (lista.length === 0) {
        container.innerHTML = `<div class="vazio"><div class="vazio-ilustracao">${icone('lupa')}</div><strong>Nenhum lançamento encontrado</strong>Ajuste os filtros ou a busca.</div>`;
        return;
    }

    const grupos = new Map();
    lista.forEach((t) => {
        const chave = new Date(t.data_hora).toDateString();
        if (!grupos.has(chave)) grupos.set(chave, []);
        grupos.get(chave).push(t);
    });

    let indice = 0;
    container.innerHTML = [...grupos.values()].map((itens) => {
        const liquido = itens.reduce((s, t) => s + (t.credito ? 1 : -1) * paraCentavos(t.valor), 0);
        return `<section class="extrato-dia">
            <h4><span>${escapar(rotuloDia(itens[0].data_hora))}</span><span>${estado.saldoOculto ? '' : `${liquido >= 0 ? '+' : '−'} ${formatarCentavos(Math.abs(liquido))}`}</span></h4>
            <ul class="lista-transacoes">${itens.map((t) => itemTransacao(t, indice++, destacarId)).join('')}</ul>
        </section>`;
    }).join('');
}

function posicionarIndicador() {
    const ativo = $('#filtro-tipo button.ativo');
    const indicador = $('#filtro-tipo .segmentado-indicador');
    if (!ativo || !indicador) return;
    indicador.style.width = `${ativo.offsetWidth}px`;
    indicador.style.transform = `translateX(${ativo.offsetLeft}px)`;
}

function exportarCsv() {
    const linhas = [['Data', 'Tipo', 'Descrição', 'Valor', 'Saldo após', 'ID']];
    cronologia().forEach((t) => linhas.push([
        dataHora(t.data_hora),
        t.rotulo,
        t.descricao,
        (t.credito ? '' : '-') + t.valor.toFixed(2).replace('.', ','),
        t.saldo_apos.toFixed(2).replace('.', ','),
        t.id,
    ]));
    const csv = '﻿' + linhas.map((l) => l.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    link.download = `extrato-${estado.conta.numero}-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    toast('Extrato exportado', 'Arquivo CSV pronto para abrir no Excel.', 'sucesso', 2600);
}

/* ---------------------- Perfil ---------------------- */
function renderizarPerfil() {
    const conta = estado.conta;
    const av = $('#perfil-avatar');
    av.textContent = iniciais(conta.titular);
    av.style.setProperty('--matiz', matiz(conta.titular));
    $('#perfil-nome').textContent = conta.titular;
    $('#perfil-desde').textContent = dataHora(conta.aberta_em, { dateStyle: 'long' });
    $('#perfil-conta').textContent = conta.numero;
    $('#perfil-lancamentos').textContent = conta.total_transacoes;
    $('#pref-tema').checked = document.documentElement.dataset.theme === 'dark';
    $('#pref-ocultar').checked = armazenamento.ler('ocultar', false);
    $('#pref-som').checked = estado.som;
}

/* ---------------------- Notificações ---------------------- */
function notificar(titulo, detalhe, iconeNome = 'info') {
    estado.notificacoes.unshift({ titulo, detalhe, icone: iconeNome, data: new Date().toISOString(), lida: false });
    estado.notificacoes = estado.notificacoes.slice(0, 30);
    armazenamento.gravar(`notificacoes:${estado.conta.numero}`, estado.notificacoes);
    renderizarNotificacoes();
}

function renderizarNotificacoes() {
    const naoLidas = estado.notificacoes.filter((n) => !n.lida).length;
    const badge = $('#badge-notificacoes');
    badge.hidden = naoLidas === 0;
    badge.textContent = naoLidas > 9 ? '9+' : naoLidas;
    $('#lista-notificacoes').innerHTML = estado.notificacoes.length === 0
        ? '<li class="suave" style="justify-content:center;padding:24px">Tudo em dia por aqui ✨</li>'
        : estado.notificacoes.map((n) => `<li class="${n.lida ? '' : 'nao-lida'}">
            <span class="transacao-icone ${n.icone === 'seta-cima' ? 'debito' : 'credito'}" style="width:34px;height:34px">${icone(n.icone)}</span>
            <div><strong>${escapar(n.titulo)}</strong><small>${escapar(n.detalhe)} · ${tempoRelativo(n.data)}</small></div>
        </li>`).join('');
}

/* =========================================================
   MODAL
   ========================================================= */
let aoFecharModal = null;
function abrirModal(html, { aoFechar = null } = {}) {
    const modal = $('#modal');
    $('#modal-conteudo').innerHTML = html;
    hidratarIcones(modal);
    modal.hidden = false;
    modal.classList.remove('fechando');
    aoFecharModal = aoFechar;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => $('#modal-conteudo [autofocus]')?.focus());
}

function trocarConteudoModal(html) {
    $('#modal-conteudo').innerHTML = html;
    hidratarIcones($('#modal'));
    requestAnimationFrame(() => $('#modal-conteudo [autofocus]')?.focus());
}

function fecharModal() {
    const modal = $('#modal');
    if (modal.hidden || estado.ocupado) return;
    modal.classList.add('fechando');
    setTimeout(() => {
        modal.hidden = true;
        modal.classList.remove('fechando');
        document.body.style.overflow = '';
        $('#modal-conteudo').innerHTML = '';
        const callback = aoFecharModal;
        aoFecharModal = null;
        callback?.();
    }, 240);
}

const modalAberto = () => !$('#modal').hidden;

/* ---------------------- Fluxo de operação (depósito/saque/transferência) ---------------------- */
const CONFIG_OPERACAO = {
    deposito: { titulo: 'Depositar', subtitulo: 'Adicione dinheiro à sua conta', icone: 'seta-baixo', cor: 'verde', verbo: 'Depósito', atalhos: [5000, 10000, 50000, 100000] },
    saque: { titulo: 'Sacar', subtitulo: 'Retire dinheiro da sua conta', icone: 'seta-cima', cor: 'vermelho', verbo: 'Saque', atalhos: [2000, 5000, 10000, 'tudo'] },
    transferencia: { titulo: 'Transferir', subtitulo: 'Envie para outra conta do Banco Virtual', icone: 'setas', cor: 'roxo', verbo: 'Transferência', atalhos: [1000, 5000, 10000, 'tudo'] },
};

let operacao = null;

async function iniciarOperacao(tipo) {
    if (!estado.conta) return;
    operacao = { tipo, centavos: 0, descricao: '', destino: null, etapa: tipo === 'transferencia' ? 'destino' : 'valor' };

    if (tipo === 'transferencia') {
        try {
            estado.contas = (await api.listar()).contas;
        } catch { /* usa cache */ }
    }

    abrirModal(htmlOperacao(), { aoFechar: () => { operacao = null; } });
    ligarOperacao();
}

function cabecalhoOperacao() {
    const c = CONFIG_OPERACAO[operacao.tipo];
    const etapas = operacao.tipo === 'transferencia' ? ['destino', 'valor', 'confirmar', 'fim'] : ['valor', 'confirmar', 'fim'];
    const atual = etapas.indexOf(operacao.etapa === 'processando' || operacao.etapa === 'erro' ? 'fim' : operacao.etapa);
    return `<div class="modal-titulo">
            <span class="acao-icone ${c.cor}">${icone(c.icone)}</span>
            <div><h2 id="modal-titulo">${c.titulo}</h2><p>${c.subtitulo}</p></div>
        </div>
        <div class="passos-indicador">${etapas.map((_, i) => `<span class="${i <= atual ? 'feito' : ''}"></span>`).join('')}</div>`;
}

function htmlOperacao() {
    switch (operacao.etapa) {
        case 'destino': return htmlDestino();
        case 'valor': return htmlValor();
        case 'confirmar': return htmlConfirmar();
        default: return '';
    }
}

function htmlDestino() {
    const outras = estado.contas.filter((c) => c.numero !== estado.conta.numero);
    return `${cabecalhoOperacao()}<div class="passo">
        ${outras.length ? `<p class="suave" style="font-size:13px;margin-bottom:10px">Contatos do Banco Virtual</p>
        <div class="destinatarios">${outras.map((c) => `
            <button class="destinatario ${operacao.destino?.numero === c.numero ? 'selecionado' : ''}" data-destino="${c.numero}">
                ${avatar(c.titular)}<span>${escapar(primeiroNome(c.titular))}</span><small>${c.numero}</small>
            </button>`).join('')}</div>` : '<p class="suave" style="margin-bottom:16px">Ainda não há outras contas cadastradas. Abra uma segunda conta para testar transferências.</p>'}
        <div class="campo" id="campo-destino">
            <label for="input-destino">Ou digite o número da conta</label>
            <input id="input-destino" inputmode="numeric" placeholder="00000-0" maxlength="7" autocomplete="off" value="${operacao.destino?.numero ?? ''}">
            <div class="ajuda" id="ajuda-destino">${operacao.destino ? `Destinatário: <b>${escapar(operacao.destino.titular)}</b>` : 'Agência 0001 · formato 00000-0'}</div>
        </div>
        <button class="botao botao-primario botao-largo" data-op="continuar-destino" ${operacao.destino ? '' : 'disabled'}>Continuar <i data-icone="seta-direita"></i></button>
    </div>`;
}

function htmlValor() {
    const c = CONFIG_OPERACAO[operacao.tipo];
    return `${cabecalhoOperacao()}<div class="passo">
        ${operacao.destino ? `<div class="conta-item" style="pointer-events:none;background:var(--superficie-2);margin-bottom:6px">${avatar(operacao.destino.titular)}<span class="conta-info"><strong>${escapar(operacao.destino.titular)}</strong><small>Conta ${operacao.destino.numero}</small></span></div>` : ''}
        <div class="valor-display" id="valor-display" tabindex="0" aria-label="Valor">
            <span class="moeda">R$</span><span class="numero" id="valor-numero"></span><span class="cursor"></span>
        </div>
        <div class="valor-info" id="valor-info"></div>
        <div class="atalhos-valor">${c.atalhos.map((a) => `<button class="chip-valor" data-atalho="${a}">${a === 'tudo' ? 'Tudo' : `+ ${formatarCentavos(a).replace(',00', '')}`}</button>`).join('')}</div>
        <div class="teclado">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button class="tecla" data-tecla="${n}">${n}</button>`).join('')}
            <button class="tecla" data-tecla="00">00</button><button class="tecla" data-tecla="0">0</button>
            <button class="tecla" data-tecla="apagar" aria-label="Apagar">${icone('apagar')}</button>
        </div>
        ${operacao.tipo !== 'transferencia' ? `<div class="campo"><input id="input-descricao" maxlength="60" placeholder="Descrição (opcional) — ex.: Venda de bolos" value="${escapar(operacao.descricao)}"></div>` : ''}
        <div class="botoes-linha">
            ${operacao.tipo === 'transferencia' ? '<button class="botao botao-secundario" data-op="voltar-destino"><i data-icone="seta-esquerda"></i></button>' : ''}
            <button class="botao botao-primario botao-largo" data-op="continuar-valor">Revisar ${c.verbo.toLowerCase()} <i data-icone="seta-direita"></i></button>
        </div>
    </div>`;
}

function htmlConfirmar() {
    const c = CONFIG_OPERACAO[operacao.tipo];
    const credito = operacao.tipo === 'deposito';
    const saldoApos = paraCentavos(estado.conta.saldo) + (credito ? 1 : -1) * operacao.centavos;
    return `${cabecalhoOperacao()}<div class="passo">
        <dl class="resumo-operacao">
            <div class="destaque"><dt>Valor</dt><dd>${formatarCentavos(operacao.centavos)}</dd></div>
            <div><dt>Operação</dt><dd>${c.verbo}</dd></div>
            ${operacao.destino ? `<div><dt>Para</dt><dd>${escapar(operacao.destino.titular)}<br><small class="suave">Ag. 0001 · Conta ${operacao.destino.numero}</small></dd></div>` : ''}
            <div><dt>${operacao.destino ? 'De' : 'Conta'}</dt><dd>${escapar(estado.conta.titular)}<br><small class="suave">Conta ${estado.conta.numero}</small></dd></div>
            ${operacao.descricao ? `<div><dt>Descrição</dt><dd>${escapar(operacao.descricao)}</dd></div>` : ''}
            <div><dt>Saldo atual</dt><dd>${estado.conta.saldo_formatado}</dd></div>
            <div><dt>Saldo após</dt><dd style="color:var(--${credito ? 'verde' : 'texto'})">${formatarCentavos(saldoApos)}</dd></div>
            <div><dt>Tarifa</dt><dd style="color:var(--verde)">Grátis</dd></div>
        </dl>
        <button class="botao botao-primario botao-largo botao-segurar" data-op="segurar" id="botao-segurar">
            <span>Segure para confirmar</span>
        </button>
        <button class="botao botao-secundario botao-largo" data-op="voltar-valor" style="margin-top:10px">Voltar e editar</button>
    </div>`;
}

function ligarOperacao() {
    const conteudo = $('#modal-conteudo');
    if (operacao?.etapa === 'valor') atualizarValor();

    if (operacao?.etapa === 'destino') {
        const input = $('#input-destino');
        input.addEventListener('input', () => {
            let digitos = input.value.replace(/\D/g, '').slice(0, 6);
            input.value = digitos.length > 5 ? `${digitos.slice(0, 5)}-${digitos.slice(5)}` : digitos;
            selecionarDestino(input.value, false);
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && operacao.destino) avancarPara('valor');
        });
    }

    if (operacao?.etapa === 'confirmar') configurarSegurar($('#botao-segurar'), executarOperacao);

    $('#input-descricao')?.addEventListener('input', (e) => { operacao.descricao = e.target.value; });
    conteudo.onclick = (evento) => {
        const alvo = evento.target.closest('[data-tecla],[data-atalho],[data-op],[data-destino]');
        if (!alvo || !operacao) return;
        if (alvo.dataset.tecla) teclar(alvo.dataset.tecla);
        if (alvo.dataset.atalho) aplicarAtalho(alvo.dataset.atalho);
        if (alvo.dataset.destino) selecionarDestino(alvo.dataset.destino, true);
        if (alvo.dataset.op === 'continuar-destino') avancarPara('valor');
        if (alvo.dataset.op === 'voltar-destino') avancarPara('destino');
        if (alvo.dataset.op === 'voltar-valor') avancarPara('valor');
        if (alvo.dataset.op === 'continuar-valor') validarEAvancar();
    };
}

function avancarPara(etapa) {
    operacao.etapa = etapa;
    trocarConteudoModal(htmlOperacao());
    ligarOperacao();
}

function selecionarDestino(numero, avancarAutomatico) {
    const conta = estado.contas.find((c) => c.numero === numero && c.numero !== estado.conta.numero);
    const campo = $('#campo-destino');
    const ajuda = $('#ajuda-destino');
    operacao.destino = conta ?? null;
    $$('.destinatario').forEach((el) => el.classList.toggle('selecionado', el.dataset.destino === conta?.numero));
    $('[data-op="continuar-destino"]').disabled = !conta;

    if (conta) {
        $('#input-destino').value = conta.numero;
        campo.classList.remove('erro');
        ajuda.innerHTML = `Destinatário: <b>${escapar(conta.titular)}</b>`;
        if (avancarAutomatico) setTimeout(() => operacao && avancarPara('valor'), 260);
    } else if (numero === estado.conta.numero) {
        campo.classList.add('erro');
        ajuda.textContent = 'Você não pode transferir para a própria conta.';
    } else if (numero.length === 7) {
        campo.classList.add('erro');
        ajuda.textContent = 'Conta não encontrada no Banco Virtual.';
    } else {
        campo.classList.remove('erro');
        ajuda.textContent = 'Agência 0001 · formato 00000-0';
    }
}

function teclar(tecla) {
    if (tecla === 'apagar') operacao.centavos = Math.floor(operacao.centavos / 10);
    else if (tecla === '00') operacao.centavos = operacao.centavos * 100;
    else operacao.centavos = operacao.centavos * 10 + Number(tecla);
    operacao.centavos = Math.min(operacao.centavos, 99999999999);
    vibrar(8);
    atualizarValor();
}

function aplicarAtalho(atalho) {
    operacao.centavos = atalho === 'tudo' ? paraCentavos(estado.conta.saldo) : operacao.centavos + Number(atalho);
    atualizarValor();
}

function erroValor() {
    if (operacao.centavos <= 0) return 'Digite um valor maior que zero.';
    if (operacao.tipo !== 'deposito' && operacao.centavos > paraCentavos(estado.conta.saldo)) {
        return `Saldo insuficiente — disponível ${estado.conta.saldo_formatado}`;
    }
    return null;
}

function atualizarValor() {
    const numero = $('#valor-numero');
    const info = $('#valor-info');
    if (!numero) return;
    numero.textContent = formatarCentavos(operacao.centavos).replace('R$ ', '');
    numero.classList.toggle('zero', operacao.centavos === 0);

    const erro = operacao.centavos > 0 ? erroValor() : null;
    info.className = `valor-info ${erro ? 'erro' : 'ok'}`;
    if (erro) {
        info.textContent = erro;
    } else if (operacao.centavos === 0) {
        info.innerHTML = `Saldo disponível: <b>${estado.saldoOculto ? 'R$ ••••' : estado.conta.saldo_formatado}</b>`;
    } else {
        const apos = paraCentavos(estado.conta.saldo) + (operacao.tipo === 'deposito' ? 1 : -1) * operacao.centavos;
        info.innerHTML = `Saldo após a operação: <b>${formatarCentavos(apos)}</b>`;
    }
}

function validarEAvancar() {
    const erro = erroValor();
    if (erro) {
        const display = $('#valor-display');
        display.classList.remove('tremer');
        void display.offsetWidth;
        display.classList.add('tremer');
        const info = $('#valor-info');
        info.className = 'valor-info erro';
        info.textContent = erro;
        vibrar([30, 40, 30]);
        return;
    }
    avancarPara('confirmar');
}

function configurarSegurar(botao, aoConcluir) {
    const duracao = 900;
    let inicio = null;
    let quadro = null;
    let concluido = false;
    const rotulo = botao.querySelector('span');

    const atualizar = (agora) => {
        const p = Math.min(1, (agora - inicio) / duracao);
        botao.style.setProperty('--progresso', p);
        if (p >= 1) {
            concluido = true;
            vibrar(20);
            aoConcluir();
            return;
        }
        quadro = requestAnimationFrame(atualizar);
    };
    const comecar = (evento) => {
        if (concluido || (evento.type === 'keydown' && (evento.repeat || !['Enter', ' '].includes(evento.key)))) return;
        evento.preventDefault();
        inicio = performance.now();
        botao.classList.add('segurando');
        rotulo.textContent = 'Continue segurando…';
        quadro = requestAnimationFrame(atualizar);
    };
    const cancelar = () => {
        if (concluido || inicio === null) return;
        cancelAnimationFrame(quadro);
        inicio = null;
        botao.classList.remove('segurando');
        botao.style.setProperty('--progresso', 0);
        rotulo.textContent = 'Segure para confirmar';
    };

    botao.addEventListener('pointerdown', comecar);
    botao.addEventListener('keydown', comecar);
    ['pointerup', 'pointerleave', 'pointercancel', 'keyup'].forEach((ev) => botao.addEventListener(ev, cancelar));
    botao.addEventListener('contextmenu', (e) => e.preventDefault());
}

async function animarEtapas(etapas, promessa) {
    const itens = $$('.etapas li');
    let resultado;
    let falha;
    const tarefa = promessa.then((r) => { resultado = r; }, (e) => { falha = e; });

    for (let i = 0; i < itens.length; i++) {
        itens[i].classList.add('ativa');
        await esperar(520 + Math.random() * 260);
        if (i === itens.length - 1) await tarefa;
        if (falha) {
            itens[i].classList.remove('ativa');
            break;
        }
        itens[i].classList.replace('ativa', 'feita');
    }
    await tarefa;
    if (falha) throw falha;
    return resultado;
}

function htmlProcessando(etapas) {
    return `<div class="processando passo">
        <div class="anel"></div>
        <h2 style="font-size:19px;margin-bottom:18px">Processando com segurança</h2>
        <ul class="etapas">${etapas.map((e) => `<li>${e}</li>`).join('')}</ul>
    </div>`;
}

function svgResultado(sucesso) {
    return `<svg class="resultado-icone ${sucesso ? 'sucesso' : 'falha'}" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45"/>
        ${sucesso ? '<path d="M30 52 L44 66 L71 37"/>' : '<path d="M35 35 L65 65 M65 35 L35 65"/>'}
    </svg>`;
}

async function executarOperacao() {
    const op = operacao;
    const valor = (op.centavos / 100).toFixed(2);
    const etapas = {
        deposito: ['Validando valor', 'Registrando depósito', 'Atualizando saldo'],
        saque: ['Verificando saldo disponível', 'Autorizando saque', 'Atualizando saldo'],
        transferencia: ['Validando destinatário', 'Reservando valor', 'Liquidando transferência'],
    }[op.tipo];

    estado.ocupado = true;
    op.etapa = 'processando';
    trocarConteudoModal(cabecalhoOperacao() + htmlProcessando(etapas));
    definirConexao('sincronizando');

    const chamada = {
        deposito: () => api.depositar(estado.conta.numero, valor, op.descricao),
        saque: () => api.sacar(estado.conta.numero, valor, op.descricao),
        transferencia: () => api.transferir(estado.conta.numero, op.destino.numero, valor),
    }[op.tipo];

    try {
        const resposta = await animarEtapas(etapas, chamada());
        estado.ocupado = false;
        estado.conta = resposta.conta;
        renderizarConta({ destacarId: resposta.transacao.id });
        mostrarSucesso(op, resposta);
    } catch (erro) {
        estado.ocupado = false;
        definirConexao(erro.codigo === 'OFFLINE' ? 'offline' : 'online');
        mostrarFalha(op, erro);
        // Recarrega a conta: o saldo pode ter mudado em outra sessão.
        api.consultar(estado.conta.numero).then(({ conta }) => { estado.conta = conta; renderizarConta(); }).catch(() => {});
    }
}

function mostrarSucesso(op, resposta) {
    const t = resposta.transacao;
    const c = CONFIG_OPERACAO[op.tipo];
    op.etapa = 'fim';
    tocar('sucesso');
    vibrar([15, 60, 25]);
    if (op.tipo === 'deposito') confete();
    notificar(`${c.verbo} de ${t.valor_formatado}`, op.destino ? `Para ${op.destino.titular}` : (t.descricao || 'Concluído'), c.icone);

    trocarConteudoModal(`${cabecalhoOperacao()}<div class="resultado passo" id="area-comprovante">
        ${svgResultado(true)}
        <h2>${c.verbo} realizado!</h2>
        <p>${escapar(resposta.mensagem)}</p>
        ${htmlComprovante(t, op.destino)}
        <div class="botoes-linha">
            <button class="botao botao-secundario" data-acao="compartilhar" data-id="${t.id}"><i data-icone="compartilhar"></i> Compartilhar</button>
            <button class="botao botao-secundario" data-acao="imprimir-comprovante"><i data-icone="impressora"></i> Imprimir</button>
        </div>
        <button class="botao botao-primario botao-largo" data-acao="fechar-modal" style="margin-top:10px" autofocus>Concluir</button>
    </div>`);
}

function mostrarFalha(op, erro) {
    op.etapa = 'erro';
    tocar('erro');
    vibrar([40, 50, 40]);
    const titulos = {
        SALDO_INSUFICIENTE: 'Saldo insuficiente',
        VALOR_INVALIDO: 'Valor inválido',
        CONTA_NAO_ENCONTRADA: 'Conta não encontrada',
        OFFLINE: 'Sem conexão',
    };
    trocarConteudoModal(`${cabecalhoOperacao()}<div class="resultado passo">
        ${svgResultado(false)}
        <h2>${titulos[erro.codigo] ?? 'Operação não realizada'}</h2>
        <p>${escapar(erro.message)}</p>
        <p class="suave" style="font-size:12px">Nenhum valor foi movimentado. Código: ${escapar(erro.codigo)}</p>
        <button class="botao botao-primario botao-largo" data-op="voltar-valor" autofocus>Tentar novamente</button>
        <button class="botao botao-secundario botao-largo" data-acao="fechar-modal" style="margin-top:10px">Fechar</button>
    </div>`);
    ligarOperacao();
}

function htmlComprovante(t, destino = null) {
    return `<dl class="comprovante">
        <div><dt>Tipo</dt><dd>${escapar(t.rotulo)}</dd></div>
        <div><dt>Valor</dt><dd>${t.valor_formatado}</dd></div>
        ${destino ? `<div><dt>Destinatário</dt><dd>${escapar(destino.titular)}</dd></div>` : ''}
        <div><dt>Descrição</dt><dd>${escapar(t.descricao)}</dd></div>
        <div><dt>Data e hora</dt><dd>${dataHora(t.data_hora, { dateStyle: 'short', timeStyle: 'medium' })}</dd></div>
        <div><dt>Saldo após</dt><dd>${t.saldo_apos_formatado}</dd></div>
        <hr>
        <div><dt>Titular</dt><dd>${escapar(estado.conta.titular)}</dd></div>
        <div><dt>Agência / Conta</dt><dd>0001 / ${estado.conta.numero}</dd></div>
        <div><dt>Autenticação</dt><dd class="id">${t.id}</dd></div>
    </dl>`;
}

function textoComprovante(t) {
    return [
        'BANCO VIRTUAL — Comprovante',
        `${t.rotulo}: ${t.valor_formatado}`,
        `Descrição: ${t.descricao}`,
        `Data: ${dataHora(t.data_hora, { dateStyle: 'short', timeStyle: 'medium' })}`,
        `Conta: 0001 / ${estado.conta.numero} — ${estado.conta.titular}`,
        `Autenticação: ${t.id}`,
    ].join('\n');
}

function abrirDetalheTransacao(id) {
    const t = estado.conta.transacoes.find((x) => x.id === id);
    if (!t) return;
    abrirModal(`<div class="modal-titulo">
            <span class="acao-icone ${t.credito ? 'verde' : 'vermelho'}">${icone(iconeTransacao(t))}</span>
            <div><h2 id="modal-titulo">Comprovante</h2><p>${escapar(t.rotulo)}</p></div>
        </div>
        <div class="resultado" id="area-comprovante">
            <p class="valor-grande" style="color:var(--${t.credito ? 'verde' : 'texto'})">${t.credito ? '+' : '−'} ${t.valor_formatado}</p>
            ${htmlComprovante(t)}
            <div class="botoes-linha">
                <button class="botao botao-secundario" data-acao="compartilhar" data-id="${t.id}"><i data-icone="compartilhar"></i> Compartilhar</button>
                <button class="botao botao-secundario" data-acao="imprimir-comprovante"><i data-icone="impressora"></i> Imprimir</button>
            </div>
        </div>`);
}

/* ---------------------- Abertura de conta ---------------------- */
function abrirModalNovaConta() {
    abrirModal(`<div class="modal-titulo">
            <span class="acao-icone roxo">${icone('usuario')}</span>
            <div><h2 id="modal-titulo">Abrir conta</h2><p>Leva menos de 1 minuto</p></div>
        </div>
        <div class="previa-cartao">${$('#cartao').outerHTML.replace(/ id="cartao-[a-z]+"/g, '').replace('id="cartao"', 'id="cartao-previa"')}</div>
        <form id="form-conta" novalidate>
            <div class="campo" id="campo-titular">
                <label for="input-titular">Nome completo do titular</label>
                <input id="input-titular" maxlength="60" autocomplete="name" placeholder="Ex.: Maria Oliveira" autofocus>
                <div class="ajuda">Como aparecerá no seu cartão</div>
            </div>
            <div class="campo" id="campo-saldo">
                <label for="input-saldo">Depósito inicial <span class="suave">(opcional)</span></label>
                <input id="input-saldo" inputmode="numeric" placeholder="R$ 0,00" autocomplete="off">
                <div class="ajuda">Você pode depositar depois, se preferir</div>
            </div>
            <button class="botao botao-primario botao-largo" type="submit" id="botao-criar">Abrir minha conta</button>
        </form>`);

    const previa = $('#cartao-previa');
    previa.style.removeProperty('--virar');
    renderizarCartao(previa, '', '');
    let centavos = 0;

    $('#input-titular').addEventListener('input', (e) => {
        renderizarCartao(previa, e.target.value.trim().toUpperCase(), '');
        $('#campo-titular').classList.remove('erro');
        $('#campo-titular .ajuda').textContent = 'Como aparecerá no seu cartão';
    });
    $('#input-saldo').addEventListener('input', (e) => {
        centavos = Math.min(Number(e.target.value.replace(/\D/g, '') || 0), 99999999999);
        e.target.value = centavos ? formatarCentavos(centavos) : '';
    });
    $('#form-conta').addEventListener('submit', async (e) => {
        e.preventDefault();
        const titular = $('#input-titular').value.trim();
        if (titular.length < 3) {
            const campo = $('#campo-titular');
            campo.classList.add('erro');
            $('.ajuda', campo).textContent = titular ? 'O nome deve ter pelo menos 3 caracteres.' : 'Informe o nome do titular.';
            campo.classList.remove('tremer');
            void campo.offsetWidth;
            campo.classList.add('tremer');
            return;
        }
        const botao = $('#botao-criar');
        botao.disabled = true;
        botao.innerHTML = '<span class="anel" style="width:18px;height:18px;border-width:2px;margin:0"></span> Criando sua conta…';
        estado.ocupado = true;
        try {
            const [resposta] = await Promise.all([api.abrir(titular, (centavos / 100).toFixed(2)), esperar(1100)]);
            estado.ocupado = false;
            const conta = resposta.conta;
            renderizarCartao(previa, conta.titular.toUpperCase(), conta.numero);
            previa.style.setProperty('--virar', 0);
            tocar('sucesso');
            confete();
            trocarConteudoModal(`<div class="resultado passo">
                ${svgResultado(true)}
                <h2>Conta aberta! 🎉</h2>
                <p>Bem-vindo(a) ao Banco Virtual, ${escapar(primeiroNome(conta.titular))}.</p>
                <dl class="comprovante">
                    <div><dt>Titular</dt><dd>${escapar(conta.titular)}</dd></div>
                    <div><dt>Agência</dt><dd>0001</dd></div>
                    <div><dt>Conta</dt><dd class="id">${conta.numero}</dd></div>
                    <div><dt>Saldo inicial</dt><dd>${conta.saldo_formatado}</dd></div>
                </dl>
                <button class="botao botao-primario botao-largo" data-entrar="${conta.numero}" autofocus>Acessar minha conta <i data-icone="seta-direita"></i></button>
            </div>`);
        } catch (erro) {
            estado.ocupado = false;
            botao.disabled = false;
            botao.textContent = 'Abrir minha conta';
            toast('Não foi possível abrir a conta', erro.message, 'erro');
        }
    });
}

/* ---------------------- Encerrar conta ---------------------- */
function abrirModalEncerrar() {
    const conta = estado.conta;
    abrirModal(`<div class="modal-titulo">
            <span class="acao-icone vermelho">${icone('lixeira')}</span>
            <div><h2 id="modal-titulo">Encerrar conta</h2><p>Esta ação não pode ser desfeita</p></div>
        </div>
        <p class="suave" style="margin-bottom:16px;font-size:14px">Saldo atual: <b style="color:var(--texto)">${conta.saldo_formatado}</b>. ${conta.saldo > 0 ? 'Zere o saldo antes de encerrar — o servidor vai recusar a operação.' : ''}</p>
        <div class="campo">
            <label for="input-confirmar">Digite <b>${conta.numero}</b> para confirmar</label>
            <input id="input-confirmar" autocomplete="off" placeholder="${conta.numero}" autofocus>
        </div>
        <button class="botao botao-perigo botao-largo" id="botao-encerrar" disabled>Encerrar definitivamente</button>`);

    const input = $('#input-confirmar');
    const botao = $('#botao-encerrar');
    input.addEventListener('input', () => { botao.disabled = input.value.trim() !== conta.numero; });
    botao.addEventListener('click', async () => {
        botao.disabled = true;
        botao.textContent = 'Encerrando…';
        try {
            await api.encerrar(conta.numero);
            armazenamento.remover(`notificacoes:${conta.numero}`);
            fecharModal();
            toast('Conta encerrada', `A conta ${conta.numero} foi encerrada.`, 'info');
            await mostrarEntrada();
        } catch (erro) {
            botao.textContent = 'Encerrar definitivamente';
            botao.disabled = false;
            toast('Encerramento recusado', erro.message, 'erro', 6000);
        }
    });
}

function abrirMenuOperacoes() {
    abrirModal(`<div class="modal-titulo"><div><h2 id="modal-titulo">O que deseja fazer?</h2><p>Escolha uma operação</p></div></div>
        <div class="menu-operacoes">
            ${['deposito', 'saque', 'transferencia'].map((tipo) => {
                const c = CONFIG_OPERACAO[tipo];
                return `<button class="acao-rapida" data-menu-op="${tipo}"><span class="acao-icone ${c.cor}">${icone(c.icone)}</span><span>${c.titulo}<br><small class="suave" style="font-weight:400">${c.subtitulo}</small></span></button>`;
            }).join('')}
        </div>`);
    $('#modal-conteudo').onclick = (e) => {
        const alvo = e.target.closest('[data-menu-op]');
        if (!alvo) return;
        const tipo = alvo.dataset.menuOp;
        aoFecharModal = () => iniciarOperacao(tipo);
        fecharModal();
    };
}

function abrirAtalhos() {
    const atalhos = [['D', 'Depositar'], ['S', 'Sacar'], ['T', 'Transferir'], ['E', 'Abrir extrato'], ['I', 'Ir para o início'], ['H', 'Mostrar/ocultar saldo'], ['0–9', 'Digitar valor na operação'], ['Enter', 'Avançar / segurar para confirmar'], ['Esc', 'Fechar janela'], ['?', 'Esta ajuda']];
    abrirModal(`<div class="modal-titulo"><span class="acao-icone azul">${icone('teclado')}</span><div><h2 id="modal-titulo">Atalhos de teclado</h2><p>Opere sem tirar as mãos do teclado</p></div></div>
        <div class="lista-atalhos">${atalhos.map(([k, d]) => `<div><span>${d}</span><kbd>${k}</kbd></div>`).join('')}</div>`);
}

/* ---------------------- Cartão 3D ---------------------- */
function configurarCartao() {
    const cartao = $('#cartao');
    let virado = false;
    cartao.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const r = cartao.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        cartao.classList.add('movendo');
        cartao.style.setProperty('--rx', `${(0.5 - y) * 18}deg`);
        cartao.style.setProperty('--ry', `${(x - 0.5) * 22 * (virado ? -1 : 1)}deg`);
        cartao.style.setProperty('--bx', `${x * 100}%`);
        cartao.style.setProperty('--by', `${y * 100}%`);
    });
    cartao.addEventListener('pointerleave', () => {
        cartao.classList.remove('movendo');
        cartao.style.setProperty('--rx', '0deg');
        cartao.style.setProperty('--ry', '0deg');
    });
    const virar = () => {
        virado = !virado;
        cartao.classList.remove('movendo');
        cartao.style.setProperty('--virar', virado ? 1 : 0);
    };
    cartao.addEventListener('click', virar);
    cartao.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            virar();
        }
    });
}

/* ---------------------- Sincronização em tempo real ---------------------- */
async function sincronizar() {
    if (!estado.conta || estado.ocupado || document.hidden) return;
    try {
        const { conta } = await api.consultar(estado.conta.numero);
        const mudou = conta.total_transacoes !== estado.conta.total_transacoes || conta.saldo !== estado.conta.saldo;
        if (!mudou) return;
        const conhecidas = new Set(estado.conta.transacoes.map((t) => t.id));
        const novas = conta.transacoes.filter((t) => !conhecidas.has(t.id));
        estado.conta = conta;
        renderizarConta({ destacarId: novas[0]?.id });
        novas.reverse().forEach((t) => {
            notificar(`${t.rotulo}: ${t.valor_formatado}`, t.descricao, t.credito ? 'seta-baixo' : 'seta-cima');
            toast(t.credito ? 'Dinheiro na conta! 💸' : 'Nova movimentação', `${t.rotulo} de ${t.valor_formatado} — ${t.descricao}`, t.credito ? 'sucesso' : 'info');
        });
        if (novas.some((t) => t.credito)) tocar('sucesso');
    } catch (erro) {
        if (erro.codigo === 'CONTA_NAO_ENCONTRADA') {
            toast('Conta encerrada', 'Esta conta foi encerrada em outra sessão.', 'erro');
            mostrarEntrada();
        }
    }
}

/* =========================================================
   EVENTOS GLOBAIS
   ========================================================= */
document.addEventListener('click', async (evento) => {
    const entrarEm = evento.target.closest('[data-entrar]');
    if (entrarEm) {
        const numero = entrarEm.dataset.entrar;
        if (modalAberto()) {
            aoFecharModal = () => entrar(numero);
            fecharModal();
        } else {
            entrar(numero);
        }
        return;
    }

    const transacao = evento.target.closest('[data-transacao]');
    if (transacao) {
        abrirDetalheTransacao(transacao.dataset.transacao);
        return;
    }

    const filtro = evento.target.closest('[data-filtro]');
    if (filtro) {
        estado.filtro = filtro.dataset.filtro;
        $$('#filtro-tipo button').forEach((b) => b.classList.toggle('ativo', b === filtro));
        posicionarIndicador();
        renderizarExtrato();
        return;
    }

    const alvo = evento.target.closest('[data-acao],[data-visao]');
    if (!alvo) {
        if (!evento.target.closest('.notificacoes')) $('#popover-notificacoes').hidden = true;
        return;
    }

    if (alvo.dataset.visao && !alvo.dataset.acao) {
        if (modalAberto()) fecharModal();
        trocarVisao(alvo.dataset.visao);
        return;
    }

    switch (alvo.dataset.acao) {
        case 'abrir-conta': abrirModalNovaConta(); break;
        case 'operacao': iniciarOperacao(alvo.dataset.tipo); break;
        case 'menu-operacoes': abrirMenuOperacoes(); break;
        case 'fechar-modal': fecharModal(); break;
        case 'atalhos': abrirAtalhos(); break;
        case 'encerrar': abrirModalEncerrar(); break;
        case 'exportar': exportarCsv(); break;
        case 'imprimir-extrato': window.print(); break;
        case 'tema': aplicarTema(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); break;
        case 'ocultar-saldo':
            estado.saldoOculto = !estado.saldoOculto;
            renderizarConta();
            break;
        case 'sair':
            toast('Sessão encerrada', 'Até logo!', 'info', 2200);
            mostrarEntrada();
            break;
        case 'notificacoes': {
            const pop = $('#popover-notificacoes');
            pop.hidden = !pop.hidden;
            renderizarNotificacoes();
            break;
        }
        case 'limpar-notificacoes':
            estado.notificacoes.forEach((n) => { n.lida = true; });
            armazenamento.gravar(`notificacoes:${estado.conta.numero}`, estado.notificacoes);
            renderizarNotificacoes();
            break;
        case 'copiar-conta':
            await navigator.clipboard?.writeText(`Banco Virtual (999) · Ag. 0001 · Conta ${estado.conta.numero} · ${estado.conta.titular}`).catch(() => {});
            toast('Dados copiados', 'Agência e conta na área de transferência.', 'sucesso', 2200);
            break;
        case 'compartilhar': {
            const t = estado.conta.transacoes.find((x) => x.id === alvo.dataset.id);
            const texto = textoComprovante(t);
            if (navigator.share) {
                navigator.share({ title: 'Comprovante Banco Virtual', text: texto }).catch(() => {});
            } else {
                await navigator.clipboard?.writeText(texto).catch(() => {});
                toast('Comprovante copiado', 'Cole onde quiser para compartilhar.', 'sucesso', 2400);
            }
            break;
        }
        case 'imprimir-comprovante':
            document.body.classList.add('imprimindo-comprovante');
            window.print();
            document.body.classList.remove('imprimindo-comprovante');
            break;
        default: break;
    }
});

document.addEventListener('keydown', (evento) => {
    const digitando = evento.target.matches('input, textarea');
    if (evento.key === 'Escape') {
        if (modalAberto()) fecharModal();
        $('#popover-notificacoes').hidden = true;
        return;
    }
    if (evento.ctrlKey || evento.metaKey || evento.altKey) return;

    if (modalAberto()) {
        if (operacao?.etapa === 'valor' && !digitando) {
            if (/^\d$/.test(evento.key)) {
                teclar(evento.key);
                $(`[data-tecla="${evento.key}"]`)?.classList.add('pressionada');
            } else if (evento.key === 'Backspace') {
                teclar('apagar');
                $('[data-tecla="apagar"]')?.classList.add('pressionada');
            } else if (evento.key === 'Enter') {
                evento.preventDefault();
                validarEAvancar();
            }
        } else if (operacao?.etapa === 'valor' && evento.key === 'Enter') {
            evento.preventDefault();
            validarEAvancar();
        }
        return;
    }

    if (digitando || !estado.conta || $('#tela-app').hidden) {
        if (evento.key === '/' && !digitando && !$('#tela-entrada').hidden) {
            evento.preventDefault();
            $('#busca-contas').focus();
        }
        return;
    }

    const mapa = {
        d: () => iniciarOperacao('deposito'),
        s: () => iniciarOperacao('saque'),
        t: () => iniciarOperacao('transferencia'),
        e: () => trocarVisao('extrato'),
        i: () => trocarVisao('inicio'),
        h: () => { estado.saldoOculto = !estado.saldoOculto; renderizarConta(); },
        '?': abrirAtalhos,
    };
    const acao = mapa[evento.key.toLowerCase()];
    if (acao) {
        evento.preventDefault();
        acao();
    }
});

document.addEventListener('keyup', () => $$('.tecla.pressionada').forEach((t) => t.classList.remove('pressionada')));

/* ---------------------- Inicialização ---------------------- */
function iniciar() {
    hidratarIcones();
    aplicarTema(armazenamento.ler('tema', matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
    configurarCartao();
    configurarInteracaoGrafico();

    $('#busca-contas').addEventListener('input', renderizarListaContas);
    $('#busca-extrato').addEventListener('input', (e) => {
        estado.busca = e.target.value;
        renderizarExtrato();
    });
    $('#pref-tema').addEventListener('change', (e) => aplicarTema(e.target.checked ? 'dark' : 'light'));
    $('#pref-ocultar').addEventListener('change', (e) => {
        armazenamento.gravar('ocultar', e.target.checked);
        estado.saldoOculto = e.target.checked;
        renderizarConta();
    });
    $('#pref-som').addEventListener('change', (e) => {
        estado.som = e.target.checked;
        armazenamento.gravar('som', estado.som);
        if (estado.som) tocar('sucesso');
    });

    let redimensionar;
    window.addEventListener('resize', () => {
        clearTimeout(redimensionar);
        redimensionar = setTimeout(() => { desenharGrafico(false); posicionarIndicador(); }, 120);
    });
    window.addEventListener('online', () => { definirConexao('online'); toast('Conexão restabelecida', '', 'sucesso', 2000); sincronizar(); });
    window.addEventListener('offline', () => { definirConexao('offline'); toast('Você está offline', 'As operações ficarão indisponíveis.', 'erro'); });
    document.addEventListener('visibilitychange', sincronizar);
    setInterval(sincronizar, 5000);
    setInterval(() => estado.conta && ($('#saudacao').textContent = `${saudacao()},`), 60000);

    const contaSalva = armazenamento.ler('conta', null);
    const pronto = contaSalva ? entrar(contaSalva, { silencioso: true }) : mostrarEntrada();
    pronto.finally(() => setTimeout(() => $('#carregando-tela').classList.add('oculto'), 250));
}

iniciar();
