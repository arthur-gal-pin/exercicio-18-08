const express = require('express');
const app = express();
const PORT = 8081;

app.get("/ano/:ano", (req, res) => {
    try {
        const ano = req.params.ano;
        if (ano === undefined || isNaN(ano)) { //Verifica se o parâmetro inserido é um número;
            return res.status(400).send(`Você deve inserir um NÚMERO para continuar com a aplicação`)
        } 
        if (ano >= 2024) {
            if (((ano - 2024) % 4) === 0) { //Usando 2024 como referência, realiza um módulo para descobrir outros bissextos.
                return res.status(200).send(`O ano ${ano} é bissexto.`);
            } else {
                return res.status(200).send(`O ano ${ano} não é bissexto.`);
            }
        } else if (ano < 2024) {
            if (((2024 - ano) % 4) === 0) {
                if (ano >= 0) {
                    return res.status(200).send(`O ano ${ano} é bissexto.`);
                } else {
                    return res.status(200).send(`O ano ${ano * -1} a.C. é bissexto.`) //Inserindo valores negativos se interpreta como anos antes de Cristo.
                }
            } else {
                if (ano >= 0) {
                    return res.status(200).send(`O ano ${ano} não é bissexto.`);
                } else {
                    return res.status(200).send(`O ano ${ano * -1} a.C. não é bissexto.`) //Inserindo valores negativos se interpreta como anos antes de Cristo.
                }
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