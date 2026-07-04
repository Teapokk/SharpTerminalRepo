const express = require('express');
const app = express();

// Seu dicionário de chaves (apelidos) e valores (links reais)
const libraryMap = {
    "ferramenta1": "https://raw.githubusercontent.com/usuario/repo/main/script1.sh"
};

app.get('/api', (req, res) => {
    const lib = req.query.lib;

    // Verifica se a biblioteca existe no dicionário
    if (lib && libraryMap[lib]) {
        // Redireciona o curl para o link real ou retorna o código
        // Opcional: usar fetch aqui para baixar e servir o conteúdo diretamente
        res.redirect(libraryMap[lib]);
    } else {
        res.status(404).send("echo 'Biblioteca não encontrada ou código inválido.'");
    }
});

app.listen(3000, () => console.log('Proxy rodando...'));

