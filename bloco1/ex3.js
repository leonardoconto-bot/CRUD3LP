const prompt = require("prompt-sync")()

function calcular(a, b, operacao) {
    switch (operacao) {
        case "soma":
            return a + b
        case "subtracao":
            return a - b
        case "multiplicacao":
            return a * b
        case "divisao":
            return a / b
        default:
            return "Operação inválida!"
    }
}

console.log("Soma: " + calcular(10, 5, "soma"))
console.log("Multiplicação: " + calcular(10, 5, "multiplicacao"))