
"use strict";

// Elementos da página
const formulario = document.querySelector("#form-palpite");
const campoNumero = document.querySelector("#numero");
const botaoEnviar = document.querySelector("#botao-enviar");
const botaoReiniciar = document.querySelector("#botao-reiniciar");
const mensagem = document.querySelector("#mensagem");

const contadorTentativas = document.querySelector("#tentativas");
const contadorPalpites = document.querySelector("#total-palpites");
const historicoPalpites = document.querySelector("#historico-palpites");

// Estado da partida
const estadoJogo = {
    numeroSecreto: sortearNumero(),
    tentativas: 0,
    limiteTentativas: 7,
    palpites: [],
    jogoFinalizado: false
};

// Sorteia um número diferente do anterior
function sortearNumero(numeroAnterior = null) {
    let numero;

    do {
        numero = Math.floor(Math.random() * 100) + 1;
    } while (numero === numeroAnterior);

    return numero;
}

// Atualiza os contadores e o histórico
function atualizarPainel() {
    contadorTentativas.textContent =
        `${estadoJogo.tentativas}/${estadoJogo.limiteTentativas}`;

    contadorPalpites.textContent = estadoJogo.palpites.length;

    if (estadoJogo.palpites.length === 0) {
        historicoPalpites.textContent =
            "Seus números aparecerão aqui.";
    } else {
        historicoPalpites.textContent =
            estadoJogo.palpites.join(" • ");
    }
}

// Exibe mensagens para o jogador
function exibirMensagem(texto) {
    mensagem.textContent = texto;
}

// Valida o número digitado
function validarPalpite(valor) {
    if (valor.trim() === "") {
        exibirMensagem("Digite um número para jogar!");
        return null;
    }

    const numero = Number(valor);

    if (!Number.isInteger(numero) || numero < 1 || numero > 100) {
        exibirMensagem("Digite um número inteiro entre 1 e 100.");
        return null;
    }

    return numero;
}

// Finaliza a partida
function finalizarJogo(texto) {
    estadoJogo.jogoFinalizado = true;

    exibirMensagem(texto);

    campoNumero.disabled = true;
    botaoEnviar.disabled = true;
}

// Verifica o palpite
function verificarPalpite(evento) {
    evento.preventDefault();

    if (estadoJogo.jogoFinalizado) {
        return;
    }

    const palpite = validarPalpite(campoNumero.value);

    if (palpite === null) {
        campoNumero.focus();
        return;
    }
// Impede que o jogador repita um palpite
    if (estadoJogo.palpites.includes(palpite)) {
    exibirMensagem("Você já tentou esse número! Escolha outro.");
    campoNumero.value = "";
    campoNumero.focus();
    return;
    }
    estadoJogo.tentativas++;
    estadoJogo.palpites.push(palpite);

    atualizarPainel();

    if (palpite === estadoJogo.numeroSecreto) {
        finalizarJogo(
            "Parabéns! Você acertou o número secreto: " +
            estadoJogo.numeroSecreto + "!"
        );
        return;
    }

    if (estadoJogo.tentativas >= estadoJogo.limiteTentativas) {
        finalizarJogo(
            "Fim de jogo! O número secreto era " +
            estadoJogo.numeroSecreto + "."
        );
        return;
    }

    if (palpite < estadoJogo.numeroSecreto) {
        exibirMensagem("Tente um número MAIOR!");
    } else {
        exibirMensagem("Tente um número MENOR!");
    }

    campoNumero.value = "";
    campoNumero.focus();
}

// Reinicia a partida sem atualizar a página
function reiniciarJogo() {
    estadoJogo.numeroSecreto =
        sortearNumero(estadoJogo.numeroSecreto);

    estadoJogo.tentativas = 0;
    estadoJogo.palpites = [];
    estadoJogo.jogoFinalizado = false;

    campoNumero.value = "";
    campoNumero.disabled = false;
    botaoEnviar.disabled = false;

    atualizarPainel();

    exibirMensagem("Nova partida iniciada! Boa sorte!");

    campoNumero.focus();
}

// Inicialização
atualizarPainel();

campoNumero.disabled = false;
botaoEnviar.disabled = false;
botaoReiniciar.disabled = false;

// Eventos
formulario.addEventListener("submit", verificarPalpite);
botaoReiniciar.addEventListener("click", reiniciarJogo);