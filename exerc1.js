const express = require('express');
const app = express();
const PORT = 8081;

app.get("/imc/", (req, res) => {
    try {
        const peso = parseFloat(req.query.peso);
        const altura = parseFloat(req.query.altura);

        if (!peso || !altura || isNaN(peso) || isNaN(altura)) {
            return res.status(400).send("Erro: informe peso e altura corretamente!");
        }
        
        const imc = (peso/(altura*altura));
        let classific;

        if (imc < 18.5) {classific = "Baixo peso"}
        else if (imc < 25) {classific = "Peso normal"}
        else if (imc < 30) {classific = "Sobrepeso"}
        else {classific = "Obesidade"}

        res.send(`IMC: ${imc.toFixed(2)} - ${classific}`);

    } catch (error) {
        console.error(`Erro ao fazer a requisição do servidor.`)
        res.status(500).send(`Erro ao processar a requisição!`)
    }
})

app.listen(PORT, () => { //função de call back retorna um valor para outra função
    console.log(`Servidor está rodando em http:localhost:${PORT}`)
});