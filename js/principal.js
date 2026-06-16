const header = document.querySelector(".header");

let ultimoScroll = 0;

window.addEventListener("scroll", () => {
    let scrollAtual = window.pageYOffset;

    if (scrollAtual > ultimoScroll && scrollAtual > 150) {
        header.classList.add("oculto");
    } else {
        header.classList.remove("oculto");
    }

    ultimoScroll = scrollAtual;
});