const prompt = require("prompt-sync")()

function boasVindas() {
    console.log("Seja muito bem-vindo!")
}

function mostrarData() {
    console.log(`Hoje é: ${new Date().toLocaleDateString()}`)
}

function despedida() {
    console.log("Até logo!")
}

console.log("1 - Ver mensagem de boas-vindas\n2 - Ver a data de hoje\n3 - Ver mensagem de despedida")
const escolha = prompt("Escolha uma opção: ")

switch (escolha) {
    case "1":
        boasVindas()
        break
    case "2":
        mostrarData()
        break
    case "3":
        despedida()
        break
    default:
        console.log("Opção inválida.")
        break
}