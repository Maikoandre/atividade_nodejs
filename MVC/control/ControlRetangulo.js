const express = require('express');
const Retangulo = require('./../model/Retangulo');

module.exports = class ControlRetangulo {

    controle_get_calcular_tudo(request, response) {

        const base = request.params.base;
        const altura = request.params.altura;

        const retangulo1 = new Retangulo();
        retangulo1.base = base;
        retangulo1.altura = altura;

        const objResposta = {
            perimetro: retangulo1.calcularPerimetro(),
            diagonal: retangulo1.calcularDiagonal(),
            area: retangulo1.calcularArea()
        }

        response.status(200).send(objResposta);
    }

    controle_post_calcular_tudo(request, response) {

        const base = request.params.base;
        const altura = request.params.altura;

        const retangulo1 = new Retangulo();
        retangulo1.base = base;
        retangulo1.altura = altura;

        const objResposta = {
            perimetro: retangulo1.calcularPerimetro(),
            diagonal: retangulo1.calcularDiagonal(),
            area: retangulo1.calcularArea()
        }

        response.status(200).send(objResposta);
    }
}