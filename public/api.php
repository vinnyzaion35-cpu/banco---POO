<?php

declare(strict_types=1);

use BancoVirtual\Http\ApiBancaria;
use BancoVirtual\Http\Requisicao;
use BancoVirtual\Repositorio\RepositorioContaJson;
use BancoVirtual\Servico\ServicoBancario;

require dirname(__DIR__) . '/src/autoload.php';

$repositorio = new RepositorioContaJson(dirname(__DIR__) . '/storage/contas.json');
$api = new ApiBancaria(new ServicoBancario($repositorio));

$api->atender(Requisicao::capturarGlobais())->enviar();
