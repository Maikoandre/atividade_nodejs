const express = require('express'); //importa o express
const app = express();
//recupera uma instancia de express
const portaServico = 3000;
//rota: GET: /
app.get('/', (request, response) => {
const resposta = { msg: 'Ola mundo' }
response.status(200).send(resposta);
});
//rota: GET: /rota2
app.get('/rota2', (request, response) => {
const resposta = { msg: 'Ola mundo 2' }
response.status(200).send(resposta);
});
//inicia a espera por requisições http na porta 3000
app.listen(portaServico);
console.log("Api rodando no endereço: http:localhost:3000/")