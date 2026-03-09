const express = require('express'); // Importa o Express
// importa a classe de roteamento do retangulo
const RouterRetangulo = require('./router/RouterRetangulo');
const app = express();
// Recupera uma instância do Express
const portaServico = 3000;
// Middleware para habilitar o parsing de JSON no corpo das requisições
app.use(express.json());
// Rota: GET /usuarios
const roteadorRetangulo = new RouterRetangulo();
//caso chegue uma requisição para /retangulos
//a classe
//RouterRetangulo.js irá fazer o tratamento.
app.use('/retangulos',
    //método que trata as requisições http para /retangulos
    roteadorRetangulo.criarRotasRetangulo()
)
// Inicia a espera por requisições HTTP
app.listen(portaServico, () => {
    console.log(`API rodando no endereço: http://localhost:${portaServico}/`);
});