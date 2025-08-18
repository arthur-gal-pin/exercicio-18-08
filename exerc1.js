const express = require('express');
const app = express();
const PORT = 8081;

app.get("/saudacao/:nome", (req, res) => {
    try {
        const nome = req.params.nome;
        const horario = parseInt(req.query);
        if (!isNaN(nome) || nome == undefined) {
            return res.status(400).send("Você deve inserir um nome, com apenas letras, para utilizar essa aplicação;")
        } else if (horario >= 0 && horario <= 4) {
            return res.status(200).send(`Boa madrugada, ${nome}!`)
        } else if (horario >= 5 && horario <= 11) {
            return res.status(200).send(`Bom dia, ${nome}!`)
        } else if (horario >= 12 && horario <= 17) {
            return res.status(200).send(`Boa tarde, ${nome}!`)
        } else if (horario >= 18 && horario <= 23) {
            return res.status(200).send(`Boa noite, ${nome}!`)
        } else {
            return res.status(400).send(`Você deve inserir um número entre 0 e 23.`)
        }

    } catch (error) {
        console.error(`Erro ao fazer a requisição do servidor.`)
        res.status(500).send(`Erro ao processar a requisição!`)
    }
})

app.listen(PORT, () => { //função de call back retorna um valor para outra função
    console.log(`Servidor está rodando em http:localhost:${PORT}`)
});