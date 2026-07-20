const prompt = require("prompt-sync")()

console.log("1 - Ver mensagem de boas-vindas")
console.log("2 - Ver a data de hoje")
console.log("3 - Ver mensagem de despedida")

const opcaoMenu = prompt("Digite uma opção: ")

switch (opcaoMenu) {
    case "1":
        console.log("Seja muito bem-vindo!")
        break
    case "2":
        const hoje = new Date();
        console.log(`Hoje é: ${hoje.toLocaleDateString()}`)
        break
    case "3":
        console.log("Até logo!")
        break
    default:
        console.log("Opção inválida. Tente novamente.")
        break
}