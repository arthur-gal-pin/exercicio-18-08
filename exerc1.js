const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora/", (req, res)=>{
    try {
        let {operacao, numUm, numDois} = req.query;
        operacao = removeAcento(operacao)
        numUm = parseFloat(numUm);
        numDois = parseFloat(numDois);
        if (numUm === undefined || numDois === undefined || operacao === undefined || isNaN(numUm) || isNaN(numDois) || !isNaN(operacao)){
            return res.status(400).send("Os parâmetros de operação e de números, que devem ser números, são obrigatórios");
        } 

        let resultado;
        let mensagem;

        switch (operacao) {
            case "soma":
                resultado = numUm+numDois;
                mensagem = `Sua soma foi bem sucedida, resultando em ${resultado}.`;
                break;
        
            case "subtracao":
                resultado = numUm-numDois;
                mensagem = `Sua subtração foi bem sucedida, resultando em ${resultado}.`;
                break;

            case "multiplicacao":
                resultado = numUm*numDois;
                mensagem = `Sua multiplicação foi bem sucedida, resultando em ${resultado}.`;
                break;

            case "divisao":
                if (numDois == 0){
                    return res.status(400).send("Não é possível dividir por zero.");
                }
                resultado = numUm / numDois;
                mensagem = `Sua divisão foi bem sucedida, resultando em ${resultado}.`;
                break;
            
            default: res.status(400).send(`Você deve inserir apenas as operações de soma, subtração, adição e multiplicação.`)
        }

     return res.status(200).send(mensagem);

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