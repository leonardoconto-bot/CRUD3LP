const prompt = require("prompt-sync")()

function saudacao(nome) {
    return `Olá, ${nome}! Bem-vindo(a).`
}

const nomeUsuario = prompt("Digite seu nome: ")
const mensagem = saudacao(nomeUsuario)
console.log(mensagem)