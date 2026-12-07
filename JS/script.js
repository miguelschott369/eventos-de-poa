function filtrarEventos() {
    // Pega o que o usuário digitou e passa para letras minúsculas
    let termo = document.getElementById('inputBusca').value.toLowerCase();
    let cards = document.querySelectorAll('.card-evento');

    cards.forEach(card => {
        let textoCard = card.innerText.toLowerCase();

        // Se o texto do card inclui o que foi digitado, ele aparece; senão, esconde
        if (textoCard.includes(termo)) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

function alternarTema() {
    // Alterna uma classe 'modo-claro' no body da página
    document.body.classList.toggle('modo-claro');
}

function atualizarContador() {
    // Data do show: 5 de dezembro de 2026
    let dataShow = new Date("December 5, 2026 21:00:00").getTime();
    let agora = new Date().getTime();
    let diferenca = dataShow - agora;

    let dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    let elemento = document.getElementById("contador");
    if (elemento) {
        if (diferenca > 0) {
            elemento.innerHTML = `🔥 Faltam ${dias} dias para o show do Nenhum de Nós!`;
        } else {
            elemento.innerHTML = `🎉 O evento já aconteceu ou está a decorrer!`;
        }
    }
}

// Executa a função assim que a página abre
setInterval(atualizarContador, 1000);