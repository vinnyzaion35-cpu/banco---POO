# 🏦 Banco Virtual

Trabalho de **Programação Orientada a Objetos**: sistema simples de conta bancária em PHP.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `Conta.php` | A classe `Conta`, com todas as regras do banco |
| `terminal.php` | Testa a classe no terminal |
| `index.php` | Página web para usar a conta no navegador |
| `estilo.css` | Visual da página |

## Como rodar

Precisa do **PHP 8** instalado.

**No terminal:**
```bash
php terminal.php
```

**No navegador:**
```bash
php -S localhost:8000
```
Depois abra **http://localhost:8000**.

## Rodando pelo VS Code

1. Abra a pasta do projeto em **Arquivo → Abrir Pasta**.
2. Aperte **Ctrl + Shift + B** para rodar o `terminal.php`.
3. Para abrir no navegador, vá em **Terminal → Executar Tarefa → Abrir no navegador (localhost:8000)** e acesse http://localhost:8000.

Se o VS Code disser que não encontrou o `php`, o PHP não está instalado ou não está no PATH.

## Requisitos atendidos

| Requisito | Onde está |
|---|---|
| RF-01 Abrir conta com titular e saldo inicial opcional | `__construct()` |
| RF-02 Depósito só com valor maior que zero | `depositar()` |
| RF-03 Saque maior que zero e até o saldo | `sacar()` |
| RF-04 Mostrar titular e saldo no formato R$ 1.500,00 | `getSaldoFormatado()` |
| RNF-03 Erros com mensagem, sem travar o programa | `throw new Exception` + `try/catch` |

## Conceitos de POO usados

- **Classe e objeto:** `Conta` é a classe, e `new Conta('Maria', 1500)` cria um objeto.
- **Encapsulamento:** `$saldo` é `private`, então só os métodos da classe podem mudá-lo.
- **Construtor:** `__construct()` prepara a conta quando ela é criada.
- **Exceções:** quando uma regra é quebrada, o método lança um erro (`throw`) e quem chamou trata com `try/catch`.

> Uma versão mais avançada do projeto está na branch `versao-completa`.
