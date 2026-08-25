/* =========================================
   DADOS DOS CAPÍTULOS
========================================= */

const capitulos = [

    {
        titulo: "Capítulo 1 — A Biblioteca",

        texto: `
            <p>
                A noite havia chegado silenciosamente.
                As ruas estavam tranquilas e as poucas
                luzes que ainda permaneciam acesas
                pareciam pequenas estrelas perdidas
                na escuridão.
            </p>

            <p>
                Em algum lugar entre o silêncio e o
                sonho existia uma biblioteca diferente
                de todas as outras.
            </p>

            <p>
                Suas estantes pareciam não ter fim.
                Cada livro guardava uma história,
                uma escolha e uma possibilidade.
            </p>

            <p>
                E naquela noite, alguém estava prestes
                a descobrir que algumas histórias
                nunca terminam realmente.
            </p>
        `
    },


    {
        titulo: "Capítulo 2 — A Escolha",

        texto: `
            <p>
                Algumas escolhas parecem pequenas
                quando são feitas.
            </p>

            <p>
                Só muito tempo depois percebemos
                quantos caminhos poderiam ter surgido
                a partir delas.
            </p>

            <p>
                Naquela biblioteca, cada possibilidade
                parecia existir em uma estante diferente.
            </p>

            <p>
                Bastava abrir um livro para descobrir
                uma nova versão daquilo que poderia
                ter acontecido.
            </p>
        `
    },


    {
        titulo: "Capítulo 3 — Entre Vidas",

        texto: `
            <p>
                Entre uma página e outra havia
                mundos inteiros.
            </p>

            <p>
                Algumas histórias eram felizes.
                Outras terminavam antes mesmo de
                começarem.
            </p>

            <p>
                Mas todas tinham algo em comum:
                pertenciam a alguém que havia sonhado
                com aquela possibilidade.
            </p>
        `
    },


    {
        titulo: "Capítulo 4 — O Livro",

        texto: `
            <p>
                No fundo de uma das estantes havia
                um livro diferente.
            </p>

            <p>
                Sua capa não possuía título.
                Não havia nome de autor.
            </p>

            <p>
                Ainda assim, quando suas páginas
                foram abertas, parecia que a história
                já conhecia quem a estava lendo.
            </p>
        `
    },


    {
        titulo: "Capítulo 5 — O Retorno",

        texto: `
            <p>
                Nem toda viagem termina quando
                encontramos o caminho de volta.
            </p>

            <p>
                Algumas histórias permanecem conosco
                muito depois da última página.
            </p>

            <p>
                Talvez esse fosse o verdadeiro segredo
                daquela biblioteca.
            </p>
        `
    }

];


/* =========================================
   VARIÁVEIS
========================================= */

let capituloAtual = 0;

let tamanhoFonte = 18;


/* =========================================
   ABRIR CAPÍTULO
========================================= */

function abrirCapitulo(numero) {

    capituloAtual = numero;

    const capitulo = capitulos[numero];

    document.getElementById("tituloCapitulo").textContent =
        capitulo.titulo;

    document.getElementById("textoCapitulo").innerHTML =
        capitulo.texto;


    /* Atualiza botão ativo */

    const botoes =
        document.querySelectorAll(".capitulo");

    botoes.forEach((botao, index) => {

        botao.classList.toggle(
            "ativo",
            index === numero
        );

    });


    atualizarBotoes();

    atualizarProgresso();

    salvarProgresso();

    window.scrollTo({
        top: document.getElementById("leitor").offsetTop - 100,
        behavior: "smooth"
    });
}


/* =========================================
   PRÓXIMO CAPÍTULO
========================================= */

function capituloProximo() {

    if (capituloAtual < capitulos.length - 1) {

        abrirCapitulo(capituloAtual + 1);

    }

}


/* =========================================
   CAPÍTULO ANTERIOR
========================================= */

function capituloAnterior() {

    if (capituloAtual > 0) {

        abrirCapitulo(capituloAtual - 1);

    }

}


/* =========================================
   ATUALIZAR BOTÕES
========================================= */

function atualizarBotoes() {

    document.getElementById("btnAnterior").disabled =
        capituloAtual === 0;

    document.getElementById("btnProximo").disabled =
        capituloAtual === capitulos.length - 1;

}


/* =========================================
   COMEÇAR LEITURA
========================================= */

function comecarLeitura() {

    document.getElementById("leitor").scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================================
   PROGRESSO
========================================= */

function atualizarProgresso() {

    const porcentagem =
        Math.round(
            ((capituloAtual + 1) / capitulos.length) * 100
        );

    document.getElementById("porcentagem").textContent =
        porcentagem + "%";

    document.getElementById("barraProgresso").style.width =
        porcentagem + "%";

}


/* =========================================
   SALVAR PROGRESSO
========================================= */

function salvarProgresso() {

    localStorage.setItem(
        "biblioteca_progresso",
        capituloAtual
    );

}


/* =========================================
   RECUPERAR PROGRESSO
========================================= */

function recuperarProgresso() {

    const salvo =
        localStorage.getItem(
            "biblioteca_progresso"
        );

    if (salvo !== null) {

        const numero = parseInt(salvo);

        if (
            !isNaN(numero) &&
            numero >= 0 &&
            numero < capitulos.length
        ) {

            abrirCapitulo(numero);

        }

    }

}


/* =========================================
   FAVORITO
========================================= */

function alternarFavorito() {

    const favorito =
        localStorage.getItem(
            "livro_favorito"
        );

    const botao =
        document.getElementById("btnFavorito");


    if (favorito === "true") {

        localStorage.setItem(
            "livro_favorito",
            "false"
        );

        botao.textContent =
            "♡ Favoritar";

    } else {

        localStorage.setItem(
            "livro_favorito",
            "true"
        );

        botao.textContent =
            "♥ Favoritado";

    }

}


/* =========================================
   VERIFICAR FAVORITO
========================================= */

function verificarFavorito() {

    const favorito =
        localStorage.getItem(
            "livro_favorito"
        );

    if (favorito === "true") {

        document.getElementById(
            "btnFavorito"
        ).textContent =
            "♥ Favoritado";

    }

}


/* =========================================
   AUMENTAR FONTE
========================================= */

function aumentarFonte() {

    if (tamanhoFonte < 26) {

        tamanhoFonte += 1;

        document.getElementById(
            "textoCapitulo"
        ).style.fontSize =
            tamanhoFonte + "px";

    }

}


/* =========================================
   DIMINUIR FONTE
========================================= */

function diminuirFonte() {

    if (tamanhoFonte > 14) {

        tamanhoFonte -= 1;

        document.getElementById(
            "textoCapitulo"
        ).style.fontSize =
            tamanhoFonte + "px";

    }

}


/* =========================================
   MODO LEITURA
========================================= */

function alternarModoLeitura() {

    document.body.classList.toggle(
        "modo-leitura"
    );

}


/* =========================================
   AVALIAÇÃO
========================================= */

function avaliar(nota) {

    const estrelas =
        document.querySelectorAll(
            ".estrelas-avaliacao button"
        );

    estrelas.forEach((estrela, index) => {

        estrela.classList.toggle(
            "selecionada",
            index < nota
        );

    });


    document.getElementById(
        "mensagemAvaliacao"
    ).textContent =
        `Você avaliou este livro com ${nota} estrela${nota > 1 ? "s" : ""}. ★`;

}


/* =========================================
   COMENTÁRIOS
========================================= */

function adicionarComentario() {

    const campo =
        document.getElementById(
            "comentario"
        );

    const texto =
        campo.value.trim();


    if (texto === "") {

        alert(
            "Escreva um comentário antes de publicar."
        );

        return;

    }


    const comentarios =
        JSON.parse(
            localStorage.getItem(
                "comentarios_livro"
            )
        ) || [];


    comentarios.push({

        nome: "Leitor da Meia-Noite",

        texto: texto,

        data: new Date().toLocaleDateString(
            "pt-BR"
        )

    });


    localStorage.setItem(
        "comentarios_livro",
        JSON.stringify(comentarios)
    );


    campo.value = "";

    mostrarComentarios();

}


/* =========================================
   MOSTRAR COMENTÁRIOS
========================================= */

function mostrarComentarios() {

    const lista =
        document.getElementById(
            "listaComentarios"
        );


    const comentarios =
        JSON.parse(
            localStorage.getItem(
                "comentarios_livro"
            )
        ) || [];


    lista.innerHTML = "";


    comentarios.forEach(comentario => {

        const elemento =
            document.createElement("div");

        elemento.className =
            "comentario";


        elemento.innerHTML = `

            <strong>
                ${comentario.nome}
            </strong>

            <small>
                • ${comentario.data}
            </small>

            <p>
                ${comentario.texto}
            </p>

        `;


        lista.appendChild(elemento);

    });

}


/* =========================================
   INICIALIZAÇÃO
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        atualizarBotoes();

        atualizarProgresso();

        verificarFavorito();

        mostrarComentarios();

        recuperarProgresso();

    }
);