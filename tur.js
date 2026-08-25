const ambientes = {

    entrada: {
        icone: "☾",
        titulo: "A Entrada",
        texto: "As grandes portas da Biblioteca da Meia-Noite se abrem diante de você. Luzes douradas iluminam o caminho enquanto pequenas estrelas brilham no teto."
    },

    biblioteca: {
        icone: "📖",
        titulo: "Salão dos Livros",
        texto: "Estantes altas se perdem na escuridão. Cada corredor guarda histórias diferentes e talvez exista um livro esperando especialmente por você."
    },

    cafe: {
        icone: "☕",
        titulo: "Cafeteria da Meia-Noite",
        texto: "O aroma de café recém-preparado toma conta do ambiente. Escolha uma bebida, encontre uma mesa confortável e continue sua leitura."
    },

    lareira: {
        icone: "🔥",
        titulo: "Cantinho da Lareira",
        texto: "Uma lareira mantém o ambiente aquecido. Poltronas confortáveis ficam próximas às estantes, criando o lugar perfeito para uma leitura tranquila."
    },

    chuva: {
        icone: "☔",
        titulo: "Janela da Chuva",
        texto: "A chuva cai lentamente do lado de fora. Você pode sentar perto da janela, ouvir as gotas e ler enquanto a noite passa."
    },

    jardim: {
        icone: "🌙",
        titulo: "Jardim Noturno",
        texto: "Um pequeno jardim escondido dentro da biblioteca. Plantas, flores e pequenas luzes criam um espaço silencioso iluminado pela lua."
    }
};


function abrirAmbiente(nome) {

    const ambiente = ambientes[nome];

    if (!ambiente) {
        return;
    }

    document.getElementById("modalIcone").textContent =
        ambiente.icone;

    document.getElementById("modalTitulo").textContent =
        ambiente.titulo;

    document.getElementById("modalTexto").textContent =
        ambiente.texto;

    document
        .getElementById("modalAmbiente")
        .classList.add("ativo");

}


function fecharAmbiente() {

    document
        .getElementById("modalAmbiente")
        .classList.remove("ativo");

}


function escolherExperiencia(tipo) {

    const experiencias = {

        leitura: {
            icone: "📖",
            titulo: "Hora da leitura",
            texto: "Encontre uma poltrona confortável, escolha um livro e deixe o mundo desaparecer por algumas páginas."
        },

        cafe: {
            icone: "☕",
            titulo: "Uma noite com café",
            texto: "Escolha seu café favorito na cafeteria e aproveite uma bebida quentinha enquanto lê."
        },

        chuva: {
            icone: "☔",
            titulo: "Noite de chuva",
            texto: "Sente-se perto da janela, coloque os sons de chuva e aproveite uma leitura tranquila."
        },

        lareira: {
            icone: "🔥",
            titulo: "Noite junto à lareira",
            texto: "Acomode-se perto da lareira e deixe o calor acompanhar sua história."
        },

        musica: {
            icone: "♫",
            titulo: "Música ambiente",
            texto: "Coloque uma música suave e transforme sua leitura em uma experiência ainda mais especial."
        }

    };

    const experiencia = experiencias[tipo];

    if (!experiencia) {
        return;
    }

    document.getElementById("modalIcone").textContent =
        experiencia.icone;

    document.getElementById("modalTitulo").textContent =
        experiencia.titulo;

    document.getElementById("modalTexto").textContent =
        experiencia.texto;

    document
        .getElementById("modalAmbiente")
        .classList.add("ativo");
}


document
    .getElementById("modalAmbiente")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            fecharAmbiente();
        }

    });


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        fecharAmbiente();
    }

});