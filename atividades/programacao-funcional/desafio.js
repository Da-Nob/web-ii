const multiplicarPor = function(fator) {
    return function multiplicar(n) {
        return n * fator;
    }
}

const somaPor = function(valor) {
    return function somar(n) {
        return n + valor;
    }
}

// Funções Curried (Implemente aqui)
const multiplicaPor = (fator) => (n) => n * fator
const somaCom = (valor) => (n) => n + valor

// Pipeline:
const calcular = pipe(
    multiplicaPor(2),
    somaCom(5),
    multiplicaPor(3)
);

// Teste:
console.log(calcular(10)); // Esperado: (10 * 2 + 5) * 3 = 75