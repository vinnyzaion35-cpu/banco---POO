<?php

declare(strict_types=1);

/**
 * Autoloader PSR-4 simples, para rodar o projeto sem depender do Composer.
 * Se o Composer estiver instalado, `composer dump-autoload` gera um equivalente.
 */
spl_autoload_register(static function (string $classe): void {
    $prefixo = 'BancoVirtual\\';

    if (!str_starts_with($classe, $prefixo)) {
        return;
    }

    $caminhoRelativo = str_replace('\\', DIRECTORY_SEPARATOR, substr($classe, strlen($prefixo)));
    $arquivo = __DIR__ . DIRECTORY_SEPARATOR . $caminhoRelativo . '.php';

    if (is_file($arquivo)) {
        require $arquivo;
    }
});
