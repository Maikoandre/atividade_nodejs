import Retangulo from "./retangulo.js";

const ret1 = new Retangulo();
ret1.base = 5;
ret1.altura = 5;
const calculo = ret1.calcularArea();
const resposta = {
    base: ret1.base,
    altura: ret1.altura,
    area: calculo
}