function abrirPergunta(botao) {

    const pergunta = botao.parentElement;

    const todas = document.querySelectorAll(".pergunta");

    todas.forEach(item => {

        if (item !== pergunta) {
            item.classList.remove("aberta");
        }

    });

    pergunta.classList.toggle("aberta");

}