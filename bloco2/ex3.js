const prompt = require("prompt-sync")()

let op;

do {
    console.log("\n--- MENU DE CÁLCULOS ---")
    console.log("1 - Somar dois números")
    console.log("2 - Verificar par ou ímpar")
    console.log("0 - Sair")
    
    op = prompt("Escolha uma opção: ")

    switch (op) {
        case "1":
            let num1 = Number(prompt("Primeiro número: "))
            let num2 = Number(prompt("Segundo número: "))
            console.log(`Resultado: ${num1 + num2}`)
            break
        case "2":
            let num = Number(prompt("Digite um número: "))
            if (num % 2 === 0) {
                console.log("O número é PAR.")
            } else {
                console.log("O número é ÍMPAR.")
            }
            break
        case "0":
            console.log("Saindo do programa...")
            break
        default:
            console.log("Opção inválida!")
            break
    }
} while (op !== "0")