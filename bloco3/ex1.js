const prompt = require("prompt-sync")()

let tarefas = []

function cadastrar() {
    const nomeTarefa = prompt("Digite o nome da tarefa: ")
    tarefas.push(nomeTarefa)
    console.log("Tarefa cadastrada com sucesso!")
}

function listar() {
    console.log("\n--- LISTA DE TAREFAS ---")
    if (tarefas.length === 0) {
        console.log("Nenhuma tarefa cadastrada.")
    } else {
        for (let i = 0; i < tarefas.length; i++) {
            console.log(`[${i}] - ${tarefas[i]}`)
        }
    }
}

function buscar() {
    const termo = prompt("Digite o nome da tarefa que deseja buscar: ")
    const indice = tarefas.indexOf(termo)
    
    if (indice !== -1) {
        console.log(`Tarefa encontrada no índice [${indice}].`)
    } else {
        console.log("Tarefa não encontrada.")
    }
}

function atualizar() {
    listar()
    if (tarefas.length > 0) {
        const indice = Number(prompt("Digite o número (índice) da tarefa que deseja alterar: "))
        
        if (indice >= 0 && indice < tarefas.length) {
            const novoValor = prompt("Digite a nova descrição da tarefa: ")
            tarefas[indice] = novoValor
            console.log("Tarefa atualizada com sucesso!")
        } else {
            console.log("Índice inválido!")
        }
    }
}

function remover() {
    listar();
    if (tarefas.length > 0) {
        const indice = Number(prompt("Digite o número (índice) da tarefa que deseja remover: "))
        
        if (indice >= 0 && indice < tarefas.length) {
            tarefas.splice(indice, 1)
            console.log("Tarefa removida com sucesso!")
        } else {
            console.log("Índice inválido!")
        }
    }
}

let opcao

do {
    console.log("\n===== MENU TAREFAS =====")
    console.log("1 - Cadastrar")
    console.log("2 - Listar")
    console.log("3 - Buscar (Extra do Ex. 8)")
    console.log("4 - Atualizar")
    console.log("5 - Remover")
    console.log("0 - Sair")
    
    opcao = prompt("Escolha uma opção: ")

    switch (opcao) {
        case "1":
            cadastrar()
            break
        case "2":
            listar()
            break
        case "3":
            buscar()
            break
        case "4":
            atualizar()
            break
        case "5":
            remover()
            break
        case "0":
            console.log("Encerrando o programa...")
            break
        default:
            console.log("Opção inválida! Tente novamente.")
            break
    }
} while (opcao !== "0")