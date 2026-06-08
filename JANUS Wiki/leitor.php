<?php
// 1. Chama o tradutor Parsedown
require 'Parsedown.php';
$Parsedown = new Parsedown();

// 2. Verifica qual documento o jogador está pedindo na URL (ex: leitor?doc=monstro_lodo)
// Se não pedir nada, o padrão será abrir o "hub_principal"
$documento_solicitado = isset($_GET['doc']) ? $_GET['doc'] : 'hub_principal';

// 3. SEGURANÇA MÁXIMA: Limpa o texto para evitar que jogadores tentem hackear o diretório do servidor
$documento_solicitado = preg_replace('/[^a-zA-Z0-9_-]/', '', $documento_solicitado);

// 4. Monta o caminho exato de onde o arquivo do Obsidian deveria estar no FTP
$caminho_arquivo = 'relatorios/' . $documento_solicitado . '.md';

// 5. Verifica se o arquivo realmente existe na pasta
if (file_exists($caminho_arquivo)) {
    // Lê o arquivo do Obsidian
    $conteudo_markdown = file_get_contents($caminho_arquivo);
    // Traduz para HTML do site
    $conteudo_final = $Parsedown->text($conteudo_markdown);
    $titulo_pagina = "JANUS | " . strtoupper($documento_solicitado);
} else {
    // Se o jogador digitar o nome de um monstro errado ou tentar acessar algo que não existe
    $conteudo_final = "<h1>ERRO 404 - DADOS CORROMPIDOS</h1>
                       <div class='caixa-alerta'><strong>AVISO:</strong> O arquivo solicitado não existe, foi apagado pelo Conselho O5 ou seu nível de acesso é insuficiente.</div>";
    $titulo_pagina = "JANUS | ACESSO NEGADO";
}
?>

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $titulo_pagina; ?></title>
    <link rel="stylesheet" href="css/intranet.css">
</head>
<body>
    <div class="layout-intranet">
        <nav class="menu-lateral">
            <div class="info-usuario">
                <p><strong>SISTEMA JANUS</strong></p>
                <p>STATUS: ONLINE</p>
                <hr>
            </div>
            <ul>
                <li><a href="leitor?doc=hub_principal">Início</a></li>
                <li><a href="leitor?doc=incidente_042">Incidente J-042</a></li>
                <li><a href="leitor?doc=criatura_lodo">Ameaça: Lodo</a></li>
                <li class="logout"><a href="index">DESCONECTAR</a></li>
            </ul>
        </nav>

        <main class="conteudo-relatorio">
            <header class="cabecalho-doc">
                <h1>BANCO DE DADOS CONFIDENCIAL</h1>
                <p>DISTRIBUIÇÃO NÃO AUTORIZADA SUJEITA A EXTERMÍNIO IMEDIATO.</p>
            </header>

            <article class="documento">
                <?php echo $conteudo_final; ?>
            </article>
        </main>
    </div>
</body>
</html>