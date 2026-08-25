/* =========================================
   BIBLIOTECA DA MEIA-NOITE
   JavaScript - Página de Eventos
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       ELEMENTOS
    ========================================= */

    const filtros = document.querySelectorAll(".filtro");
    const eventos = document.querySelectorAll(".evento-card");
    const botoesParticipar = document.querySelectorAll(".evento-card .botao");
    const formularioNewsletter = document.querySelector(".newsletter form");


    /* =========================================
       FILTROS DE EVENTOS
    ========================================= */

    filtros.forEach(filtro => {

        filtro.addEventListener("click", () => {

            // Remove ativo de todos
            filtros.forEach(botao => {
                botao.classList.remove("ativo");
            });

            // Ativa o botão clicado
            filtro.classList.add("ativo");

            const categoriaSelecionada =
                filtro.textContent.trim().toLowerCase();

            eventos.forEach(evento => {

                const categoria =
                    evento
                        .querySelector(".categoria")
                        .textContent
                        .trim()
                        .toLowerCase();

                if (
                    categoriaSelecionada === "todos" ||
                    categoria.includes(categoriaSelecionada.replace("clubes de leitura", "clube de leitura").replace("oficinas", "oficina").replace("noites temáticas", "noite temática").replace("encontros", "comunidade"))
                ) {

                    evento.style.display = "grid";

                    setTimeout(() => {
                        evento.classList.add("mostrar");
                    }, 10);

                } else {

                    evento.classList.remove("mostrar");
                    evento.style.display = "none";

                }

            });

        });

    });


    /* =========================================
       PARTICIPAR DE EVENTO
    ========================================= */

    botoesParticipar.forEach(botao => {

        botao.addEventListener("click", event => {

            event.preventDefault();

            const card = botao.closest(".evento-card");

            const nomeEvento =
                card.querySelector("h3").textContent.trim();

            const data =
                card.querySelector(".evento-data strong").textContent.trim();

            const mes =
                card.querySelector(".evento-data span").textContent.trim();

            const horario =
                card.querySelector(".horario").textContent.trim();

            const local =
                card.querySelector(".evento-local").textContent
                    .replace("⌖", "")
                    .trim();


            /* -------------------------------------
               VERIFICA SE JÁ ESTÁ INSCRITO
            ------------------------------------- */

            let inscricoes =
                JSON.parse(localStorage.getItem("inscricoesEventos")) || [];


            const jaInscrito = inscricoes.some(
                inscricao => inscricao.nome === nomeEvento
            );


            if (jaInscrito) {

                alert(
                    `Você já está inscrito no evento:\n\n` +
                    `${nomeEvento}\n` +
                    `${data} ${mes} • ${horario}`
                );

                return;

            }


            /* -------------------------------------
               CONFIRMAÇÃO
            ------------------------------------- */

            const confirmar = confirm(
                `Deseja participar deste evento?\n\n` +
                `📚 ${nomeEvento}\n` +
                `📅 ${data} ${mes}\n` +
                `${horario}\n` +
                `📍 ${local}`
            );


            if (!confirmar) {
                return;
            }


            /* -------------------------------------
               SALVAR INSCRIÇÃO
            ------------------------------------- */

            const novaInscricao = {

                nome: nomeEvento,

                data: `${data} ${mes}`,

                horario: horario,

                local: local,

                status: "Confirmada",

                dataInscricao:
                    new Date().toLocaleString("pt-BR")

            };


            inscricoes.push(novaInscricao);


            localStorage.setItem(
                "inscricoesEventos",
                JSON.stringify(inscricoes)
            );


            /* -------------------------------------
               ALTERAR BOTÃO
            ------------------------------------- */

            botao.textContent = "INSCRITO ✓";

            botao.classList.add("inscrito");

            botao.style.pointerEvents = "none";


            alert(
                `✨ Inscrição realizada com sucesso!\n\n` +
                `${nomeEvento}\n\n` +
                `Esperamos você na Biblioteca da Meia-Noite. ☾`
            );

        });

    });


    /* =========================================
       NEWSLETTER
    ========================================= */

    if (formularioNewsletter) {

        formularioNewsletter.addEventListener("submit", event => {

            event.preventDefault();

            const input =
                formularioNewsletter.querySelector("input");

            const email = input.value.trim();


            if (!email) {

                alert("Digite seu e-mail.");

                return;

            }


            /* Verificação simples de e-mail */

            const emailValido =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailValido.test(email)) {

                alert(
                    "Digite um endereço de e-mail válido."
                );

                return;

            }


            /* -------------------------------------
               SALVAR E-MAIL
            ------------------------------------- */

            let inscritosNewsletter =
                JSON.parse(
                    localStorage.getItem("newsletter")
                ) || [];


            if (inscritosNewsletter.includes(email)) {

                alert(
                    "Este e-mail já está inscrito na nossa newsletter. ☾"
                );

                return;

            }


            inscritosNewsletter.push(email);


            localStorage.setItem(
                "newsletter",
                JSON.stringify(inscritosNewsletter)
            );


            input.value = "";


            alert(
                "✨ Inscrição realizada!\n\n" +
                "Você receberá novidades sobre os próximos eventos da Biblioteca da Meia-Noite."
            );

        });

    }


    /* =========================================
       BOTÃO DE PESQUISA
    ========================================= */

    const botoesHeader =
        document.querySelectorAll(".acoes button");


    if (botoesHeader.length > 0) {

        const botaoPesquisa = botoesHeader[0];


        botaoPesquisa.addEventListener("click", () => {

            const pesquisa = prompt(
                "🔎 O que você deseja encontrar?"
            );


            if (!pesquisa) {
                return;
            }


            const termo =
                pesquisa.toLowerCase().trim();


            let encontrou = false;


            eventos.forEach(evento => {

                const texto =
                    evento.textContent.toLowerCase();


                if (texto.includes(termo)) {

                    evento.style.display = "grid";

                    evento.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                    evento.classList.add("destaque-pesquisa");

                    encontrou = true;

                }

            });


            if (!encontrou) {

                alert(
                    `Nenhum evento encontrado para "${pesquisa}".`
                );

            }

        });

    }


    /* =========================================
       BOTÃO DE PERFIL
    ========================================= */

    if (botoesHeader.length > 1) {

        const botaoPerfil = botoesHeader[1];


        botaoPerfil.addEventListener("click", () => {

            const inscricoes =
                JSON.parse(
                    localStorage.getItem("inscricoesEventos")
                ) || [];


            alert(
                `👤 MEU PERFIL\n\n` +
                `Eventos inscritos: ${inscricoes.length}\n\n` +
                `Em breve você poderá acessar seu perfil completo.`
            );

        });

    }


    /* =========================================
       NOTIFICAÇÕES
    ========================================= */

    if (botoesHeader.length > 2) {

        const botaoNotificacoes =
            botoesHeader[2];


        botaoNotificacoes.addEventListener("click", () => {

            const inscricoes =
                JSON.parse(
                    localStorage.getItem("inscricoesEventos")
                ) || [];


            if (inscricoes.length === 0) {

                alert(
                    "♧ Você não possui novas notificações."
                );

                return;

            }


            alert(
                `♧ NOTIFICAÇÕES\n\n` +
                `Você possui ${inscricoes.length} evento(s) inscrito(s).\n\n` +
                `Sua próxima experiência na Biblioteca está esperando por você. ☾`
            );

        });

    }


    /* =========================================
       CALENDÁRIO
    ========================================= */

    const botoesMes =
        document.querySelectorAll(".mes button");

    const tituloMes =
        document.querySelector(".mes h3");


    if (botoesMes.length === 2 && tituloMes) {

        const meses = [
            "JANEIRO",
            "FEVEREIRO",
            "MARÇO",
            "ABRIL",
            "MAIO",
            "JUNHO",
            "JULHO",
            "AGOSTO",
            "SETEMBRO",
            "OUTUBRO",
            "NOVEMBRO",
            "DEZEMBRO"
        ];


        let mesAtual = 5; // Junho

        let anoAtual = 2026;


        function atualizarCalendario() {

            tituloMes.textContent =
                `${meses[mesAtual]} ${anoAtual}`;

        }


        /* Mês anterior */

        botoesMes[0].addEventListener("click", () => {

            mesAtual--;


            if (mesAtual < 0) {

                mesAtual = 11;

                anoAtual--;

            }


            atualizarCalendario();

        });


        /* Próximo mês */

        botoesMes[1].addEventListener("click", () => {

            mesAtual++;


            if (mesAtual > 11) {

                mesAtual = 0;

                anoAtual++;

            }


            atualizarCalendario();

        });

    }


    /* =========================================
       ANIMAÇÃO DOS EVENTOS AO ENTRAR NA TELA
    ========================================= */

    const observador =
        new IntersectionObserver(
            (entradas) => {

                entradas.forEach(entrada => {

                    if (entrada.isIntersecting) {

                        entrada.target.classList.add("mostrar");

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    eventos.forEach(evento => {

        observador.observe(evento);

    });


    /* =========================================
       RECUPERAR INSCRIÇÕES ANTERIORES
    ========================================= */

    const inscricoesSalvas =
        JSON.parse(
            localStorage.getItem("inscricoesEventos")
        ) || [];


    botoesParticipar.forEach(botao => {

        const card =
            botao.closest(".evento-card");


        const nomeEvento =
            card.querySelector("h3").textContent.trim();


        const inscrito =
            inscricoesSalvas.some(
                inscricao =>
                    inscricao.nome === nomeEvento
            );


        if (inscrito) {

            botao.textContent = "INSCRITO ✓";

            botao.classList.add("inscrito");

            botao.style.pointerEvents = "none";

        }

    });


    /* =========================================
       SMOOTH SCROLL
    ========================================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const destino =
                document.querySelector(
                    link.getAttribute("href")
                );


            if (destino) {

                event.preventDefault();

                destino.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });


    /* =========================================
       CONSOLE
    ========================================= */

    console.log(
        "☾ Biblioteca da Meia-Noite — Eventos carregados."
    );

});