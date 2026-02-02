"use strict";
const botao = document.querySelector(".botao");
const divSenha = document.querySelector(".senha");
const novoElemento = document.createElement("p");
function criarSenha(comprimento) {
    divSenha?.appendChild(novoElemento);
    let resultado = "";
    const caracteres = "ABCDEFGHIJLMNOPQRSTUVWXYZabcdefghijlmnopqrstuvwxyz0123456789";
    for (let i = 0; i < comprimento; i++) {
        const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
        resultado += caracteres.charAt(indiceAleatorio);
    }
    return (novoElemento.innerText = resultado);
}
botao?.addEventListener("click", () => {
    criarSenha(8);
});
