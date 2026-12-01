function flipCard(target) {
    // Cards pequenos de serviços: recebem o ID.
    if (typeof target === 'string') {
        const card = document.getElementById(target);
        if (card) card.classList.toggle('flipped');
        return;
    }

    // Cards de modelos: recebem o botão clicado.
    const card = target.closest('.card');
    if (card) card.classList.toggle('is-flipped');
}

function abrirModelo() {
    document.getElementById("meuModal").style.display = "flex";
}

function fecharModelo() {
    document.getElementById("meuModal").style.display = "none";
}