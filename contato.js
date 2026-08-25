const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;

    const status = document.getElementById("mensagemStatus");

    status.textContent =
        `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. ☾`;

    formulario.reset();

});