const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora/soma/:numUm/:numDois", (req, res)=>{
    try {
       let {numUm, numDois} = req.params;
        numUm = parseFloat(numUm);
        numDois = parseFloat(numDois);
        if (numUm == undefined || numDois == undefined ||  isNaN(numUm) || isNaN(numDois)){
            return res.status(400).send("Os parâmetros de números, que devem ser números, são obrigatórios");
        }
        return res.status(200).send(`Sua soma foi bem sucedida, resultando em ${numUm+numDois}.`)

    } catch (error) {
        console.error(`Erro ao fazer a requisição do servidor.`)
        res.status(500).send(`Erro ao processar a requisição!`)
    }
})

app.get("/calculadora/subtracao/:numUm/:numDois", (req, res)=>{
    try {
       let {numUm, numDois} = req.params;
        numUm = parseFloat(numUm);
        numDois = parseFloat(numDois);
        if (numUm == undefined || numDois == undefined  || isNaN(numUm) || isNaN(numDois)){
            return res.status(400).send("Os parâmetros de números, que devem ser números, são obrigatórios");
        }
        return res.status(200).send(`Sua subtração foi bem sucedida, resultando em ${numUm-numDois}.`)

    } catch (error) {
        console.error(`Erro ao fazer a requisição do servidor.`)
        res.status(500).send(`Erro ao processar a requisição!`)
    }
})

app.get("/calculadora/multiplicao/:numUm/:numDois", (req, res)=>{
    try {
       let {numUm, numDois} = req.params;
        numUm = parseFloat(numUm);
        numDois = parseFloat(numDois);
        if (numUm == undefined || numDois == undefined  || isNaN(numUm) || isNaN(numDois)){
            return res.status(400).send("Os parâmetros de números, que devem ser números, são obrigatórios");
        }
        return res.status(200).send(`Sua multiplicação foi bem sucedida, resultando em ${numUm*numDois}.`)

    } catch (error) {
        console.error(`Erro ao fazer a requisição do servidor.`)
        res.status(500).send(`Erro ao processar a requisição!`)
    }
})

app.get("/calculadora/divisao/:numUm/:numDois", (req, res)=>{
    try {
       let {numUm, numDois} = req.params;
        numUm = parseFloat(numUm);
        numDois = parseFloat(numDois);
        if (numUm == undefined || numDois == undefined  || isNaN(numUm) || isNaN(numDois)){
            return res.status(400).send("Os parâmetros de números, que devem ser números, são obrigatórios.");
        } else if (numDois == 0){
            return res.status(400).send("O segundo parâmetro, o denominador, não pode ser 0.")
        }
        return res.status(200).send(`Sua multipliação foi bem sucedida, resultando em ${numUm/numDois}.`)

    } catch (error) {
        console.error(`Erro ao fazer a requisição do servidor.`)
        res.status(500).send(`Erro ao processar a requisição!`)
    }
})

app.listen(PORT, ()=>{ //função de call back retorna um valor para outra função
    console.log(`Servidor está rodando em http:localhost:${PORT}`)
});