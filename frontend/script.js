const form = document.getElementById("agendamentoForm");
const lista = document.getElementById("listaAgendamentos");

const API = "http://localhost:3000/api/agendamentos";


// CARREGAR AGENDAMENTOS

async function carregarAgendamentos() {
    try {
        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Erro ao carregar os agendamentos.");
        }

        const agendamentos = await resposta.json();

        lista.innerHTML = "";

        agendamentos.forEach((agendamento) => {
            const item = document.createElement("li");

            item.innerHTML = `
                <strong>${agendamento.nome}</strong><br>
                Serviço: ${agendamento.servico}<br>
                Data: ${agendamento.data}<br>
                Hora: ${agendamento.hora}<br>

                <button
                    type="button"
                    class="excluir"
                    onclick="excluirAgendamento(${agendamento.id})"
                >
                    Cancelar
                </button>
            `;

            lista.appendChild(item);
        });

    } catch (erro) {
        console.error("Erro ao carregar:", erro);

        mostrarErro(
            "Erro ao carregar",
            "Não foi possível carregar os agendamentos."
        );
    }
}


// CRIAR AGENDAMENTO

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const novoAgendamento = {
        nome: document.getElementById("nome").value,
        servico: document.getElementById("servico").value,
        data: document.getElementById("data").value,
        hora: document.getElementById("hora").value
    };

    try {
        const resposta = await fetch(API, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(novoAgendamento)
        });

        if (!resposta.ok) {
            throw new Error("Erro ao salvar o agendamento.");
        }

        form.reset();

        mostrarMensagem();

        carregarAgendamentos();

    } catch (erro) {
        console.error("Erro ao salvar:", erro);

        mostrarErro(
            "Erro no agendamento",
            "Não foi possível realizar o agendamento."
        );
    }
});


// EXCLUIR AGENDAMENTO

async function excluirAgendamento(id) {
    const confirmar = confirm(
        "Deseja realmente cancelar este agendamento?"
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Erro ao excluir o agendamento.");
        }

        carregarAgendamentos();

    } catch (erro) {
        console.error("Erro ao excluir:", erro);

        mostrarErro(
            "Erro ao cancelar",
            "Não foi possível cancelar o agendamento."
        );
    }
}


// MOSTRAR MENSAGEM DE SUCESSO

function mostrarMensagem() {
    const mensagem = document.getElementById("mensagemSucesso");

    const titulo = mensagem.querySelector("h2");
    const texto = mensagem.querySelector("p");
    const icone = mensagem.querySelector(".icone");

    titulo.textContent = "Agendamento confirmado!";

    texto.textContent =
        "Seu horário foi agendado com sucesso.";

    icone.textContent = "✓";

    mensagem.style.display = "flex";
}


// MOSTRAR MENSAGEM DE ERRO

function mostrarErro(tituloErro, textoErro) {
    const mensagem = document.getElementById("mensagemSucesso");

    const titulo = mensagem.querySelector("h2");
    const texto = mensagem.querySelector("p");
    const icone = mensagem.querySelector(".icone");

    titulo.textContent = tituloErro;

    texto.textContent = textoErro;

    icone.textContent = "!";

    mensagem.style.display = "flex";
}


// FECHAR CAIXA

function fecharMensagem() {
    const mensagem = document.getElementById("mensagemSucesso");

    mensagem.style.display = "none";
}


// CARREGAR AO ABRIR A PÁGINA

carregarAgendamentos();