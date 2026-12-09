// Abre e fecha o menu em telas pequenas.
const botaoMenu = document.getElementById("botao-menu");
const cabecalho = document.querySelector(".header");

botaoMenu.addEventListener("click", function () {
    cabecalho.classList.toggle("aberto");
});
