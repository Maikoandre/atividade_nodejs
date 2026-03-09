const express = require('express'); // Importa o Express
const app = express();
// Recupera uma instância do Express
const portaServico = 3000;
// Middleware para habilitar o parsing de JSON no corpo das requisições
app.use(express.json());
// Rota: GET /usuarios
app.get('/usuarios', (request, response) => {
const resposta = { msg: 'Recebi um GET' };
response.status(200).send(resposta);
});

// Rota: GET /usuarios/id
app.get('/usuarios/:id', (request, response) => {
const id = request.params.id;
const resposta = { msg: 'Recebi um GET com o id:' + id };
response.status(200).send(resposta);
});

// Rota: POST /usuarios
app.post('/usuarios', (request, response) => {
const nome = request.body.nome; // Exemplo de dado enviado no corpo da
const resposta = { msg: `Recebi um post com nome ${nome}` };
response.status(200).send(resposta);
});

// Rota: PUT /usuarios/:id
app.put('/usuarios/:id', (request, response) => {
const id = request.params.id;
const nome = request.body.nome; // Exemplo de dado enviado no corpo da requisição
const resposta = { msg: `Recebi um PUT para o usuário com ID ${id}, alterando nome para ${nome}` };
response.status(200).send(resposta);
});

// Rota: DELETE /usuarios/:id
app.delete('/usuarios/:id', (request, response) => {
const id = request.params.id;
const resposta = { msg: `Recebi um DELETE para o usuário com ID ${id}` };
response.status(200).send(resposta);
});

// Inicia a espera por requisições HTTP
app.listen(portaServico, () => {
console.log(`API rodando no endereço: http://localhost:${portaServico}/`);
});