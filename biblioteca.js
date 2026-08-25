/* =========================================
   BIBLIOTECA DA MEIA-NOITE
   SISTEMA DA BIBLIOTECA
========================================= */


/* =========================================
   PESQUISA DE LIVROS
========================================= */

function pesquisarLivros() {

    const campo = document.getElementById("pesquisa");

    if (!campo) return;

    const pesquisa = campo.value
        .toLowerCase()
        .trim();

    const livros = document.querySelectorAll(
        ".livro, .livro-mini"
    );

    let encontrados = 0;

    livros.forEach(function (livro) {

        const texto = livro.innerText.toLowerCase();

        if (
            pesquisa === "" ||
            texto.includes(pesquisa)
        ) {

            livro.style.display = "";

            encontrados++;

        } else {

            livro.style.display = "none";

        }

    });


    mostrarResultadoPesquisa(pesquisa, encontrados);
}


/* =========================================
   MOSTRAR RESULTADO DA PESQUISA
========================================= */

function mostrarResultadoPesquisa(pesquisa, encontrados) {

    let mensagem =
        document.getElementById("resultado-pesquisa");

    if (!mensagem) {

        mensagem = document.createElement("p");

        mensagem.id = "resultado-pesquisa";

        mensagem.style.textAlign = "center";
        mensagem.style.margin = "20px";
        mensagem.style.color = "#d6c6ff";
        mensagem.style.fontSize = "16px";

        const catalogo =
            document.querySelector(".catalogo-secao");

        if (catalogo) {

            catalogo.insertBefore(
                mensagem,
                catalogo.querySelector(".filtros")
            );

        }

    }


    if (pesquisa === "") {

        mensagem.textContent = "";

    } else if (encontrados > 0) {

        mensagem.textContent =
            encontrados +
            " livro(s) encontrado(s) para: \"" +
            pesquisa +
            "\"";

    } else {

        mensagem.textContent =
            "Nenhum livro encontrado para: \"" +
            pesquisa +
            "\".";

    }

}


/* =========================================
   PESQUISAR PRESSIONANDO ENTER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const campo =
        document.getElementById("pesquisa");

    if (campo) {

        campo.addEventListener(
            "keypress",
            function (event) {

                if (event.key === "Enter") {

                    pesquisarLivros();

                }

            }
        );

    }

});


/* =========================================
   FILTRAR POR CATEGORIA
========================================= */

function filtrarCategoria(categoria) {

    const livros =
        document.querySelectorAll(
            ".livro, .livro-mini"
        );

    const botoes =
        document.querySelectorAll(".categoria");

    botoes.forEach(function (botao) {

        botao.classList.remove("ativa");

    });


    livros.forEach(function (livro) {

        if (categoria === "todos") {

            livro.style.display = "";

            return;

        }


        const texto =
            livro.innerText.toLowerCase();

        const dataCategoria =
            livro.dataset.categoria;


        if (
            texto.includes(categoria) ||
            dataCategoria === categoria
        ) {

            livro.style.display = "";

        } else {

            livro.style.display = "none";

        }

    });

}


/* =========================================
   BOTÕES DE FILTRO DO CATÁLOGO
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const filtros =
        document.querySelectorAll(".filtro");

    filtros.forEach(function (filtro) {

        filtro.addEventListener(
            "click",
            function () {

                filtros.forEach(function (item) {

                    item.classList.remove("ativo");

                });

                this.classList.add("ativo");


                const categoria =
                    this.innerText
                        .toLowerCase()
                        .trim();


                const livros =
                    document.querySelectorAll(
                        ".livro, .livro-mini"
                    );


                livros.forEach(function (livro) {

                    const texto =
                        livro.innerText.toLowerCase();


                    if (
                        categoria === "todos" ||
                        texto.includes(categoria)
                    ) {

                        livro.style.display = "";

                    } else {

                        livro.style.display = "none";

                    }

                });

            }
        );

    });

});


/* =========================================
   FAVORITOS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const favoritos =
        document.querySelectorAll(".favorito");

    favoritos.forEach(function (botao) {

        botao.addEventListener(
            "click",
            function () {

                if (this.classList.contains("favoritado")) {

                    this.classList.remove("favoritado");

                    this.innerHTML = "♡";

                } else {

                    this.classList.add("favoritado");

                    this.innerHTML = "♥";

                }

            }
        );

    });

});


/* =========================================
   LIVRO SURPRESA
========================================= */

function livroSurpresa() {

    const livros =
        document.querySelectorAll(
            ".livro, .livro-mini"
        );

    if (livros.length === 0) {

        alert("Nenhum livro disponível.");

        return;

    }


    const livro =
        livros[
            Math.floor(
                Math.random() * livros.length
            )
        ];


    const titulo =
        livro.querySelector("h3");


    if (titulo) {

        alert(
            "🌙 Seu livro surpresa é:\n\n" +
            titulo.innerText
        );

    }

}


/* =========================================
   ORDENAÇÃO
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const ordenacao =
        document.getElementById("ordenacao");

    const catalogo =
        document.querySelector(".catalogo");


    if (!ordenacao || !catalogo) return;


    ordenacao.addEventListener(
        "change",
        function () {

            const livros =
                Array.from(
                    catalogo.querySelectorAll(
                        ".livro-mini"
                    )
                );


            const opcao =
                this.value;


            livros.sort(function (a, b) {

                const tituloA =
                    a.querySelector("h3")
                        ?.innerText
                        .toLowerCase() || "";


                const tituloB =
                    b.querySelector("h3")
                        ?.innerText
                        .toLowerCase() || "";


                if (opcao === "A - Z") {

                    return tituloA.localeCompare(
                        tituloB,
                        "pt-BR"
                    );

                }


                return 0;

            });


            livros.forEach(function (livro) {

                catalogo.appendChild(livro);

            });

        }
    );

});