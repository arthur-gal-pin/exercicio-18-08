const express = require('express');
const app = express();
const PORT = 8081;

app.get("/imc/", (req, res) => {
    try {
        const peso = req.query.peso;
        const altura = req.query.altura;
        let imc = peso / (altura * altura);

        let classificacao;

        if (imc <= 18.5) { classificacao = `Abaixo do Peso Ideal.`;}
        else if (imc < 25) { classificacao = `Peso Ideal.`; }
        else if (imc < 30) { classificacao = `Sobrepeso.`; }
        else { classificacao = `Obesidade`;}

        

    } catch (error) {
        console.error(`Erro ao fazer a requisição do servidor.`)
        res.status(500).send(`Erro ao processar a requisição!`)
    }
})

app.listen(PORT, () => { //função de call back retorna um valor para outra função
    console.log(`Servidor está rodando em http:localhost:${PORT}`)
});