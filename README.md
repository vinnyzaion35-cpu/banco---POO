# 🏦 Banco Virtual — Core Banking System

Protótipo do núcleo bancário do **Banco Virtual**, refatorado de um script estruturado
para uma arquitetura **orientada a objetos em PHP 8**, com API REST e uma interface web completa.

> Estudo de caso da disciplina **Programação Orientada a Objetos** — Técnico em Desenvolvimento de Sistemas.

## ▶️ Como executar

Requisito: **PHP 8.1+** (sem dependências externas — o Composer é opcional).

```bash
# Demonstração de todos os requisitos no terminal (RNF-01)
php bin/demo.php

# Terminal interativo (menu de atendimento)
php bin/banco.php

# Interface web + API
php -S localhost:8000 -t public
# abra http://localhost:8000

# Testes automatizados
php tests/executar.php
```

No VS Code, as três formas de execução já estão em `.vscode/launch.json`.

## ✅ Requisitos atendidos

| Código | Requisito | Onde está |
|---|---|---|
| RF-01 | Abertura de conta com titular e saldo inicial opcional | `Conta::abrir()` |
| RF-02 | Depósito somente com valor `> 0` | `Conta::depositar()` |
| RF-03 | Saque com valor `> 0` e `<= saldo` | `Conta::sacar()` |
| RF-04 | Extrato com titular e saldo no formato `R$ 1.500,00` | `Conta::extrato()`, `FormatadorMonetario` |
| RNF-01 | Executável via CLI em PHP 8.x / VS Code | `bin/demo.php`, `bin/banco.php` |
| RNF-02 | PSR-12, nomes em português, tipagem explícita | todo o `src/` (`declare(strict_types=1)`) |
| RNF-03 | Erros com mensagens claras, sem interromper o script | exceções de domínio + `ResultadoOperacao` |

### Problemas do legado e como foram resolvidos

| Problema relatado | Solução |
|---|---|
| Saldo divergente após transações simultâneas | `RepositorioContaJson::transacionar()` usa `flock` exclusivo: lê, altera e grava de forma atômica. Há um teste que dispara **8 processos em paralelo** com 200 depósitos e confere o saldo final. |
| Falta de validações padronizadas | Regras ficam **dentro** da entidade `Conta`; o saldo é `private` e só muda por `depositar()`/`sacar()`. |
| Lógica e armazenamento misturados | Camadas separadas: Domínio → Serviço → Repositório (interface) → HTTP/CLI. |
| Erros de arredondamento | Valores guardados em **centavos (int)**, nunca em `float`. |

O script original está em [`legado/script_legado.php`](legado/script_legado.php) para comparação.

## 🧱 Arquitetura

```
src/
├── Dominio/        Conta, Transacao, TipoTransacao (enum)
├── Excecoes/       OperacaoBancariaException (base) + ValorInvalido, SaldoInsuficiente,
│                   TitularInvalido, ContaNaoEncontrada, TransferenciaInvalida, ContaComSaldo
├── Repositorio/    RepositorioConta (interface), RepositorioContaMemoria, RepositorioContaJson
├── Servico/        ServicoBancario (casos de uso), ResultadoOperacao
├── Suporte/        FormatadorMonetario
└── Http/           ApiBancaria (rotas REST), Requisicao, Resposta, ApresentadorConta
public/
├── index.html      Interface web
├── api.php         Ponto de entrada da API
└── assets/         CSS e JavaScript (sem build)
bin/                demo.php e banco.php (CLI)
tests/              executar.php (21 testes, sem dependências)
```

Conceitos de POO aplicados: **encapsulamento** (saldo privado), **construtor nomeado** (`Conta::abrir`),
**imutabilidade** (`readonly` em `Transacao`), **herança** e **polimorfismo** (hierarquia de exceções),
**interfaces** e **inversão de dependência** (`ServicoBancario` recebe qualquer `RepositorioConta`),
**enums** com comportamento (`TipoTransacao::ehCredito()`).

## 🌐 API REST

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api.php/contas` | Lista as contas |
| `POST` | `/api.php/contas` | Abre conta — `{ "titular": "Maria", "saldo_inicial": "1.500,00" }` |
| `GET` | `/api.php/contas/{numero}` | Saldo e extrato |
| `POST` | `/api.php/contas/{numero}/deposito` | `{ "valor": 100.50, "descricao": "..." }` |
| `POST` | `/api.php/contas/{numero}/saque` | `{ "valor": 50 }` |
| `POST` | `/api.php/contas/{numero}/transferencia` | `{ "destino": "12345-6", "valor": 25 }` |
| `DELETE` | `/api.php/contas/{numero}` | Encerra a conta (exige saldo zerado) |

Erros de regra de negócio retornam `422` (ou `404` para conta inexistente):

```json
{ "sucesso": false, "erro": { "codigo": "SALDO_INSUFICIENTE", "mensagem": "Saldo insuficiente: ..." } }
```

## 🎨 Interface web

- Cartão virtual em 3D que inclina com o mouse e vira ao clicar
- Saldo com contagem animada, botão de ocultar e gráfico interativo da evolução
- Depósito, saque e transferência em etapas: teclado numérico, atalhos de valor,
  prévia do saldo, **“segure para confirmar”**, processamento por etapas e comprovante
- Validação em tempo real (tremida no campo, mensagens do servidor)
- Extrato agrupado por dia, com filtros, busca, exportação CSV e impressão
- Sincronização automática: operações feitas em outra aba ou no terminal aparecem com notificação
- Tema claro/escuro, sons, vibração no celular, confete, atalhos de teclado (`?` mostra todos)
- Layout responsivo com barra inferior e modais em formato de “folha” no celular
