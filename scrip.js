const titulo = document.getElementById("titulo");
const paragrafo = document.getElementById("p1")

const botoes = document.querySelector("botao1");
const botao = document.getElementById("botao1");

const botoes2 = document.querySelector("botao2");
const botao2 = document.getElementById("botao2");

const botoes3 = document.querySelector("botao3");
const botao3 = document.getElementById("botao3")


titulo.textContent = "Titulo";
 //titulo.style.color = "blue";

titulo.classList.add("destaque")

botao1.addEventListener("click",() => {
    paragrafo.classList("ativo")           
})
botao2.addEventListener("click", () => {
 titulo.textContent = "Eu tenho o DOM de manipular DOM";
})
botao3.addEventListener("click", () => {
  
})