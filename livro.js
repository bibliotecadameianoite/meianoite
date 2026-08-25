function lerLivro() {

    alert(
        "A leitura de \"A Biblioteca da Meia-Noite\" será iniciada em breve. 📖🌙"
    );

}


function adicionarFavorito() {

    const botao = document.querySelector(".btn-favorito");

    botao.innerHTML = "♥ Adicionado aos favoritos";

    botao.classList.add("favoritado");

    localStorage.setItem(
        "livroFavorito",
        "A Biblioteca da Meia-Noite"
    );

}