const express = require('express');
const app = express();
const PORT = 8081;

app.get("/ano/:ano", (req, res) => {
    try {
        const ano = req.params.ano;
        if (ano >= 2024) {
            if (Number.isInteger((ano - 2024) / 4)) {
                return res.status(200).send(`O ano ${ano} é bissexto.`);
            } else {
                return res.status(200).send(`O ano ${ano} não é bissexto.`);
            }
        } else if (ano < 2024) {
            if (Number.isInteger((2024 - ano) / 4)) {
                return res.status(200).send(`O ano ${ano} é bissexto.`);
            } else {
                return res.status(200).send(`O ano ${ano} não é bissexto.`);
            }
        }


    } catch (error) {
        console.error(`Erro ao fazer a requisição do servidor.`)
        res.status(500).send(`Erro ao processar a requisição!`)
    }
})

app.listen(PORT, () => { //função de call back retorna um valor para outra função
    console.log(`Servidor está rodando em http:localhost:${PORT}`)
});