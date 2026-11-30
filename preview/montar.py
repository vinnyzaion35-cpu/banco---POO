import re, pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
html = (raiz/'public/index.html').read_text()
css = (raiz/'public/assets/css/app.css').read_text()
js = (raiz/'public/assets/js/app.js').read_text()
mock = (raiz/'preview/servidor-simulado.js').read_text()

antigo = """        let resposta;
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

        const dados = await resposta.json().catch(() => null);"""
novo = """        const resposta = await ServidorSimulado.requisitar(metodo, rota, corpo);
        const dados = resposta.dados;"""
assert antigo in js
js = js.replace(antigo, novo)
# Compartilhar: Web Share indisponível na prévia -> copiar
js = js.replace("if (navigator.share) {", "if (false) {")
# Restaurar dados de exemplo
js = js.replace("        case 'abrir-conta': abrirModalNovaConta(); break;",
 "        case 'abrir-conta': abrirModalNovaConta(); break;\n        case 'restaurar-exemplo': ServidorSimulado.restaurar(); armazenamento.remover('conta'); toast('Dados de exemplo restaurados', '', 'info', 2200); mostrarEntrada(); break;")

corpo = html.split('<body>')[1].split('</body>')[0]
corpo = corpo.replace('<script src="assets/js/app.js" type="module"></script>', '')
corpo = corpo.replace('''        <ul id="lista-contas" class="lista-contas" aria-live="polite"></ul>''',
'''        <ul id="lista-contas" class="lista-contas" aria-live="polite"></ul>
        <p class="nota-previa">Pré-visualização com dados de exemplo, guardados só neste navegador. <button class="link" data-acao="restaurar-exemplo">Restaurar exemplo</button></p>''')

extra_css = """
.nota-previa { margin: 16px 0 0; padding-top: 14px; border-top: 1px dashed var(--borda); font-size: 12px; color: var(--texto-suave); }
.nota-previa .link { font-size: 12px; }
[data-acao="imprimir-extrato"], [data-acao="imprimir-comprovante"], [data-acao="exportar"] { display: none !important; }
"""
saida = f"""<title>Banco Virtual</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
{css}
{extra_css}
</style>
{corpo}
<script>
{mock}
</script>
<script type="module">
{js}
</script>
"""
destino = pathlib.Path('/tmp/claude-0/-home-user/c65c79c0-703e-50b8-9925-6e32a55007ef/scratchpad/banco-virtual-previa.html')
destino.write_text(saida)
print(destino, len(saida))
