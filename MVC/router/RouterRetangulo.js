//importa o do express
const express = require('express');
//importa a classe de controle de retangulo
const ControlRetangulo = require('../control/ControlRetangulo');

module.exports = class RouterRetangulo {

    criarRotasRetangulo() {

        this._router = express.Router();
        this._controleRetangulo = new ControlRetangulo();

        //trata a rota GET: /retangulos/:base/:altura
        this._router.get('/:base/:altura',
            this._controleRetangulo.controle_get_calcular_tudo
        );

        //trata a rota POST
        this._router.post('/:base/:altura',
            this._controleRetangulo.controle_post_calcular_tudo
        );

        return this._router;
    }
}