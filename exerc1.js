const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora/:operacao/:numUm/:numDois", (req, res)=>{
    try {
        let {operacao, numUm, numDois} = req.params;
        operacao = removeAcento(operacao)
        numUm = parseFloat(numUm);
        numDois = parseFloat(numDois);
        if (numUm == undefined || numDois == undefined || operacao == undefined || isNaN(numUm) || isNaN(numDois) || !isNaN(operacao)){
            return res.status(400).send("Os parâmetros de operação e de números, que devem ser números, são obrigatórios");
        } else if (operacao == "soma") {
            return res.status(200).send(`Sua soma foi bem sucedida, resultando em ${numUm+numDois}.`)
        } else if (operacao == "subtracao" ) {
            return res.status(200).send(`Sua subtração foi bem sucedida, resultando em ${numUm-numDois}.`)
        } else if (operacao == "multiplicacao") {
            return res.status(200).send(`Sua multiplicação foi bem sucedida, resultando em ${numUm*numDois}.`)
        } else if (operacao == "divisao"){
            if (numDois == 0){
                return res.status(400).send("Não é possível dividir por zero.")
            } else {
                return res.status(200).send(`Sua divisão foi bem sucedida, resultando em ${numUm/numDois}.`)
            }
        }
    } catch (error) {
        console.error(`Erro ao fazer a requisição do servidor.`)
        res.status(500).send(`Erro ao processar a requisição!`)
    }
})

function removeAcento (text)
{       
    text = text.toLowerCase();                                                         
    text = text.replace(new RegExp('[ÁÀÂÃ]','gi'), 'a');
    text = text.replace(new RegExp('[ÉÈÊ]','gi'), 'e');
    text = text.replace(new RegExp('[ÍÌÎ]','gi'), 'i');
    text = text.replace(new RegExp('[ÓÒÔÕ]','gi'), 'o');
    text = text.replace(new RegExp('[ÚÙÛ]','gi'), 'u');
    text = text.replace(new RegExp('[Ç]','gi'), 'c');
    return text;                 
}

app.listen(PORT, ()=>{ //função de call back retorna um valor para outra função
    console.log(`Servidor está rodando em http:localhost:${PORT}`)
});