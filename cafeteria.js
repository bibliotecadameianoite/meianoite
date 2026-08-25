/* =========================================
   CARRINHO - BIBLIOTECA DA MEIA-NOITE
========================================= */

let carrinho = JSON.parse(localStorage.getItem("carrinhoMeiaNoite")) || [];

const abrirCarrinho = document.getElementById("abrirCarrinho");
const fecharCarrinho = document.getElementById("fecharCarrinho");
const carrinhoModal = document.getElementById("carrinhoModal");
const listaCarrinho = document.getElementById("listaCarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");
const contadorCarrinho = document.getElementById("contadorCarrinho");
const limparCarrinho = document.getElementById("limparCarrinho");
const finalizarPedido = document.getElementById("finalizarPedido");


/* =========================================
   FORMATAR PREÇO
========================================= */

function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


/* =========================================
   SALVAR CARRINHO
========================================= */

function salvarCarrinho() {

    localStorage.setItem(
        "carrinhoMeiaNoite",
        JSON.stringify(carrinho)
    );

}


/* =========================================
   ATUALIZAR CARRINHO
========================================= */

function atualizarCarrinho() {

    listaCarrinho.innerHTML = "";

    if (carrinho.length === 0) {

        listaCarrinho.innerHTML = `
            <p class="carrinho-vazio">
                Sua sacola está vazia.
                <br>
                Escolha algo delicioso para sua leitura ☕
            </p>
        `;

        totalCarrinho.textContent = "R$ 0,00";

        contadorCarrinho.textContent = "0";

        return;
    }


    let total = 0;
    let quantidadeTotal = 0;


    carrinho.forEach((produto, index) => {

        const subtotal =
            produto.preco * produto.quantidade;

        total += subtotal;

        quantidadeTotal += produto.quantidade;


        const item = document.createElement("div");

        item.className = "item-carrinho";


        item.innerHTML = `

            <div class="item-carrinho-info">

                <h3>
                    ${produto.nome}
                </h3>

                <span>
                    ${formatarPreco(produto.preco)}
                </span>

            </div>


            <div class="quantidade">

                <button
                    type="button"
                    onclick="diminuirQuantidade(${index})">
                    −
                </button>

                <span>
                    ${produto.quantidade}
                </span>

                <button
                    type="button"
                    onclick="aumentarQuantidade(${index})">
                    +
                </button>

            </div>


            <strong class="subtotal">
                ${formatarPreco(subtotal)}
            </strong>


            <button
                type="button"
                class="remover-item"
                onclick="removerProduto(${index})"
                title="Remover produto">

                🗑️

            </button>

        `;


        listaCarrinho.appendChild(item);

    });


    totalCarrinho.textContent =
        formatarPreco(total);

    contadorCarrinho.textContent =
        quantidadeTotal;

}


/* =========================================
   ADICIONAR PRODUTO
========================================= */

function adicionarProduto(nome, preco) {

    const produtoExistente =
        carrinho.find(
            produto => produto.nome === nome
        );


    if (produtoExistente) {

        produtoExistente.quantidade++;

    } else {

        carrinho.push({

            nome: nome,

            preco: Number(preco),

            quantidade: 1

        });

    }


    salvarCarrinho();

    atualizarCarrinho();


    abrirCarrinhoModal();

}


/* =========================================
   AUMENTAR QUANTIDADE
========================================= */

function aumentarQuantidade(index) {

    carrinho[index].quantidade++;

    salvarCarrinho();

    atualizarCarrinho();

}


/* =========================================
   DIMINUIR QUANTIDADE
========================================= */

function diminuirQuantidade(index) {

    if (carrinho[index].quantidade > 1) {

        carrinho[index].quantidade--;

    } else {

        carrinho.splice(index, 1);

    }


    salvarCarrinho();

    atualizarCarrinho();

}


/* =========================================
   REMOVER PRODUTO
========================================= */

function removerProduto(index) {

    carrinho.splice(index, 1);

    salvarCarrinho();

    atualizarCarrinho();

}


/* =========================================
   ABRIR CARRINHO
========================================= */

function abrirCarrinhoModal() {

    carrinhoModal.classList.add("aberto");

    carrinhoModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add(
        "carrinho-aberto"
    );

}


/* =========================================
   FECHAR CARRINHO
========================================= */

function fecharCarrinhoModal() {

    carrinhoModal.classList.remove("aberto");

    carrinhoModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove(
        "carrinho-aberto"
    );

}


/* =========================================
   BOTÃO ABRIR
========================================= */

if (abrirCarrinho) {

    abrirCarrinho.addEventListener(
        "click",
        abrirCarrinhoModal
    );

}


/* =========================================
   BOTÃO FECHAR
========================================= */

if (fecharCarrinho) {

    fecharCarrinho.addEventListener(
        "click",
        fecharCarrinhoModal
    );

}


/* =========================================
   FECHAR CLICANDO FORA
========================================= */

if (carrinhoModal) {

    carrinhoModal.addEventListener(
        "click",
        function(event) {

            if (
                event.target === carrinhoModal
            ) {

                fecharCarrinhoModal();

            }

        }
    );

}


/* =========================================
   ESC PARA FECHAR
========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            fecharCarrinhoModal();

        }

    }
);


/* =========================================
   BOTÕES +
========================================= */

document
    .querySelectorAll(".btn-adicionar")
    .forEach(botao => {

        botao.addEventListener(
            "click",
            function() {

                const nome =
                    this.dataset.nome;

                const preco =
                    this.dataset.preco;

                adicionarProduto(
                    nome,
                    preco
                );

            }
        );

    });


/* =========================================
   LIMPAR CARRINHO
========================================= */

if (limparCarrinho) {

    limparCarrinho.addEventListener(
        "click",
        function() {

            if (carrinho.length === 0) {

                return;

            }


            const confirmar =
                confirm(
                    "Deseja realmente limpar sua sacola?"
                );


            if (confirmar) {

                carrinho = [];

                salvarCarrinho();

                atualizarCarrinho();

            }

        }
    );

}


/* =========================================
   FINALIZAR PEDIDO
========================================= */

if (finalizarPedido) {

    finalizarPedido.addEventListener(
        "click",
        function() {

            if (carrinho.length === 0) {

                alert(
                    "Sua sacola está vazia. Escolha algo do cardápio primeiro ☕"
                );

                return;

            }


            let mensagem =
                "🌙 *PEDIDO - BIBLIOTECA DA MEIA-NOITE*%0A%0A";


            let total = 0;


            carrinho.forEach(produto => {

                const subtotal =
                    produto.preco *
                    produto.quantidade;

                total += subtotal;


                mensagem +=
                    `☕ ${produto.nome}%0A` +
                    `Quantidade: ${produto.quantidade}%0A` +
                    `Subtotal: ${formatarPreco(subtotal)}%0A%0A`;

            });


            mensagem +=
                `💰 *TOTAL: ${formatarPreco(total)}*%0A%0A` +
                "Olá! Gostaria de finalizar este pedido. 🌙";


            /*
                TROQUE PELO NÚMERO
                REAL DA CAFETERIA.

                Exemplo:
                5562999999999
            */

            const telefone =
                "5500000000000";


            const url =
                `https://wa.me/${telefone}?text=${mensagem}`;


            window.open(
                url,
                "_blank"
            );

        }
    );

}


/* =========================================
   FAVORITOS
========================================= */

document
    .querySelectorAll(".favorito")
    .forEach(botao => {

        botao.addEventListener(
            "click",
            function() {

                this.classList.toggle(
                    "favoritado"
                );


                if (
                    this.classList.contains(
                        "favoritado"
                    )
                ) {

                    this.textContent = "♥";

                } else {

                    this.textContent = "♡";

                }

            }
        );

    });


/* =========================================
   FILTRO DE CATEGORIAS
========================================= */

const botoesCategoria =
    document.querySelectorAll(
        ".categoria"
    );

const produtos =
    document.querySelectorAll(
        ".produto"
    );


botoesCategoria.forEach(botao => {

    botao.addEventListener(
        "click",
        function() {

            botoesCategoria.forEach(
                item =>
                    item.classList.remove(
                        "ativa"
                    )
            );


            this.classList.add(
                "ativa"
            );


            const categoria =
                this.dataset.categoria;


            produtos.forEach(produto => {

                const categoriaProduto =
                    produto.dataset.categoria;


                if (
                    categoria === "todos" ||
                    categoria === categoriaProduto
                ) {

                    produto.style.display =
                        "block";

                } else {

                    produto.style.display =
                        "none";

                }

            });

        }
    );

});


/* =========================================
   PESQUISA
========================================= */

function abrirPesquisa() {

    const termo =
        prompt(
            "O que você gostaria de encontrar?"
        );


    if (!termo) {

        return;

    }


    const produtosEncontrados =
        [...produtos].filter(produto => {

            const nome =
                produto
                    .querySelector("h3")
                    .textContent
                    .toLowerCase();

            return nome.includes(
                termo.toLowerCase()
            );

        });


    produtos.forEach(
        produto =>
            produto.style.display = "none"
    );


    produtosEncontrados.forEach(
        produto =>
            produto.style.display = "block"
    );


    document
        .getElementById("cardapio")
        .scrollIntoView({
            behavior: "smooth"
        });


    if (
        produtosEncontrados.length === 0
    ) {

        alert(
            "Não encontramos esse produto no cardápio 🌙"
        );

    }

}


/* =========================================
   INICIALIZAR
========================================= */

atualizarCarrinho();