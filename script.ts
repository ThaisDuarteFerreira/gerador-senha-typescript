const botao = document.querySelector<HTMLButtonElement>(".botao");
const divSenha = document.querySelector<HTMLDivElement>(".senha");
const novoElemento = document.createElement("p");

function criarSenha(comprimento: number): string {
  divSenha?.appendChild(novoElemento);
  let resultado = "";
  const caracteres: string =
    "ABCDEFGHIJLMNOPQRSTUVWXYZabcdefghijlmnopqrstuvwxyz0123456789";

  for (let i = 0; i < comprimento; i++) {
    const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
    resultado += caracteres.charAt(indiceAleatorio);
  }
  return (novoElemento.innerText = resultado);
}

botao?.addEventListener("click", () => {
  criarSenha(8);
});
