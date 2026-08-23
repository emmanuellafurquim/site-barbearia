// ==============================
// AGENDAMENTO
// ==============================
const formulario = document.getElementById("formAgendamento");
const mensagem = document.getElementById("mensagemAgendamento");

if (formulario) {
    formulario.addEventListener("submit", function(event) {
        event.preventDefault();
        const nome = document.getElementById("nome").value;
        const servico = document.getElementById("servico").value;
        const data = document.getElementById("data").value;
        const horario = document.getElementById("horario").value;

        if (
            nome === "" ||
            servico === "" ||
            data === "" ||
            horario === ""
        ) {
            return;
        }
        const dataFormatada = data.split("-").reverse().join("/");

        const nomeServico = document.querySelector(
            `#servico option[value="${servico}"]`
        ).textContent;

        mensagem.innerHTML = `
            <strong>✓ Agendamento solicitado!</strong><br><br>

            Obrigado, ${nome}! Seu pedido de agendamento foi
            registrado para o dia <strong>${dataFormatada}</strong>,
            às <strong>${horario}</strong>.
            <br><br>
            Serviço escolhido:
            <strong>${nomeServico}</strong>
            <br><br>
            Em breve entraremos em contato para confirmar
            seu horário.
        `;
        mensagem.classList.add("ativa");
        formulario.reset();
        mensagem.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}
// ==============================
// ASSINATURA DO PLANO
// ==============================
const formAssinatura = document.getElementById("formAssinatura");
if (formAssinatura) {
    formAssinatura.addEventListener("submit", function(event) {
        event.preventDefault();
        const nome = document.getElementById("nomeCliente").value;
        const plano = document.getElementById("planoEscolhido").value;
        if (nome === "" || plano === "") {
            return;
        }
        /*
         * Simulação escolar.
         * Não envia dados pessoais para nenhum servidor.
         */
        localStorage.setItem("nomeCliente", nome);
        localStorage.setItem("planoEscolhido", plano);

        window.location.href = "pagamento.html";
    });
}
// ==============================
// FORMAS DE PAGAMENTO
// ==============================
const opcoesPagamento = document.querySelectorAll(".opcao-pagamento");
const formCartao = document.getElementById("formCartao");
const formPix = document.getElementById("formPix");
if (opcoesPagamento.length > 0) {
    opcoesPagamento.forEach(function(opcao) {
        opcao.addEventListener("click", function() {
            const tipoPagamento = opcao.dataset.pagamento;
            opcoesPagamento.forEach(function(item) {
                item.classList.remove("selecionado");
            });
            opcao.classList.add("selecionado");
            formCartao.classList.remove("ativa");
            formPix.classList.remove("ativa");

            if (tipoPagamento === "cartao") {

                formCartao.classList.add("ativa");

            }
            if (tipoPagamento === "pix") {

                formPix.classList.add("ativa");
            }
        });
    });
}
// ==============================
// PAGAMENTO COM CARTÃO
// ==============================
const finalizarCartao = document.getElementById("finalizarCartao");
const mensagemPagamento = document.getElementById("mensagemPagamento");
if (finalizarCartao) {
    finalizarCartao.addEventListener("click", function() {
        mensagemPagamento.innerHTML = `
            <strong>✓ Pagamento demonstrativo concluído!</strong>
            <br><br>
            Sua assinatura foi registrada como uma
            simulação do projeto.
            <br><br>
            Nenhum dado real de cartão foi enviado.
        `;
        mensagemPagamento.classList.add("ativa");
        mensagemPagamento.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}

// ==============================
// PAGAMENTO COM PIX
// ==============================
const confirmarPix = document.getElementById("confirmarPix");
if (confirmarPix) {
    confirmarPix.addEventListener("click", function() {
        mensagemPagamento.innerHTML = `
            <strong>✓ PIX demonstrativo confirmado!</strong>
            <br><br>
            A assinatura foi registrada como uma
            simulação do projeto escolar.
            <br><br>
            O QR Code apresentado não realiza
            uma cobrança real.
        `;
        mensagemPagamento.classList.add("ativa");
        mensagemPagamento.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}
// ==============================
// PAGAMENTO DO CURSO
// ==============================

const opcoesPagamentoCurso =
    document.querySelectorAll("[data-pagamento-curso]");

const cartaoCurso =
    document.getElementById("cartaoCurso");

const pixCurso =
    document.getElementById("pixCurso");

if (opcoesPagamentoCurso.length > 0) {

    opcoesPagamentoCurso.forEach(function(opcao) {

        opcao.addEventListener("click", function() {

            const tipo =
                opcao.dataset.pagamentoCurso;

            opcoesPagamentoCurso.forEach(function(item) {
                item.classList.remove("selecionado");
            });

            opcao.classList.add("selecionado");

            cartaoCurso.classList.remove("ativa");
            pixCurso.classList.remove("ativa");

            if (tipo === "cartao") {
                cartaoCurso.classList.add("ativa");
            }

            if (tipo === "pix") {
                pixCurso.classList.add("ativa");
            }

        });

    });

}

// ==============================
// CONFIRMAÇÃO DO CARTÃO
// ==============================

const finalizarCartaoCurso =
    document.getElementById("finalizarCartaoCurso");

const mensagemCurso =
    document.getElementById("mensagemCurso");

if (finalizarCartaoCurso) {

    finalizarCartaoCurso.addEventListener("click", function() {

        mensagemCurso.innerHTML = `
            <strong>✓ Inscrição confirmada!</strong>
            <br><br>

            Parabéns! Sua inscrição no Curso de
            Barbearia foi registrada com sucesso.

            <br><br>

            Agradecemos por escolher nossa barbearia
            para fazer parte da sua jornada profissional. 💈

            <br><br>

            Em breve você receberá mais informações
            sobre os horários e início das aulas.

            <br><br>

            <small>
                Pagamento demonstrativo do projeto escolar.
            </small>
        `;
        mensagemCurso.classList.add("ativa");

        mensagemCurso.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}

// ==============================
// CONFIRMAÇÃO DO PIX
// ==============================
const confirmarPixCurso =
    document.getElementById("confirmarPixCurso");

if (confirmarPixCurso) {

    confirmarPixCurso.addEventListener("click", function() {

        mensagemCurso.innerHTML = `
            <strong>✓ Inscrição confirmada!</strong>
            <br><br>

            PIX demonstrativo confirmado!

            <br><br>

            Sua inscrição no Curso de Barbearia
            foi registrada com sucesso. 🎓💈

            <br><br>

            Agradecemos por confiar em nossa
            barbearia para começar essa nova jornada.

            <br><br>

            Em breve você receberá informações
            sobre os horários e início das aulas.

            <br><br>

            <small>
                O QR Code utilizado é apenas
                demonstrativo para o projeto escolar.
            </small>
        `;
        mensagemCurso.classList.add("ativa");
        mensagemCurso.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}