const botaoMenu = document.querySelector(".alternar-menu");
const menuNavegacao = document.getElementById(botaoMenu.getAttribute("aria-controls"));
const telaMovel = window.matchMedia("(max-width: 768px)");

function atualizarMenu(aberto) {
    menuNavegacao.classList.toggle("aberto", aberto);
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    botaoMenu.textContent = aberto ? "×" : "☰";
}

botaoMenu.addEventListener("click", () => {
    atualizarMenu(botaoMenu.getAttribute("aria-expanded") === "false");
});

menuNavegacao.addEventListener("click", (evento) => {
    if (evento.target.closest("a")) atualizarMenu(false);
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && botaoMenu.getAttribute("aria-expanded") === "true") {
        atualizarMenu(false);
        botaoMenu.focus();
    }
});

telaMovel.addEventListener("change", () => atualizarMenu(false));