const prompt = require("prompt-sync")()

function ehMaiorDeIdade(idade) {
    return idade >= 18
}

const idadeUsuario = Number(prompt("Digite sua idade: "))

if (ehMaiorDeIdade(idadeUsuario)) {
    console.log("Maior de idade")
} else {
    console.log("Menor de idade")
}