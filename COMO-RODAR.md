# Como rodar o Banco Virtual

## 1. Instalar o PHP (só uma vez)
- **Windows:** instale o XAMPP (apachefriends.org). Depois adicione `C:\xampp\php` ao PATH do Windows.
- **Mac:** `brew install php`
- **Linux:** `sudo apt install php-cli`

Teste no terminal: `php -v` (deve mostrar PHP 8 ou maior).

## 2. Abrir no VS Code
1. Extraia o arquivo `banco-virtual.zip`.
2. No VS Code: **Arquivo → Abrir Pasta…** → escolha a pasta `banco-virtual`.

## 3. Rodar no terminal
Aperte **Ctrl + Shift + B**, ou digite no terminal do VS Code:
```
php terminal.php
```

## 4. Rodar no navegador
No terminal do VS Code, digite:
```
php -S localhost:8000
```
Abra **http://localhost:8000** no navegador.
Para parar o servidor, aperte **Ctrl + C**.

## Problemas comuns
- **"php não é reconhecido"**: o PHP não está instalado ou não está no PATH (volte ao passo 1).
- **Porta 8000 ocupada**: use outra porta, por exemplo `php -S localhost:8080`.
