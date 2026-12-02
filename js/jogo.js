
"use strict";

// Elementos da página
const formulario = document.querySelector("#form-palpite");
const campoNumero = document.querySelector("#numero");
const botaoEnviar = document.querySelector("#botao-enviar");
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

// Sorteia um número entre 1 e 100
function sortearNumero() {
    return Math.floor(Math.random() * 100) + 1;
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

// Verifica o palpite do jogador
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

    // Registra uma tentativa válida
    estadoJogo.tentativas++;
    estadoJogo.palpites.push(palpite);

    // Atualiza os números exibidos na tela
    atualizarPainel();

    // Verifica se o jogador acertou
    if (palpite === estadoJogo.numeroSecreto) {
        finalizarJogo(
            "Parabéns! Você acertou o número secreto: " +
            estadoJogo.numeroSecreto + "!"
        );
        return;
    }

    // Verifica se acabaram as tentativas
    if (estadoJogo.tentativas >= estadoJogo.limiteTentativas) {
        finalizarJogo(
            "Fim de jogo! O número secreto era " +
            estadoJogo.numeroSecreto + "."
        );
        return;
    }

    // Apresenta uma dica
    if (palpite < estadoJogo.numeroSecreto) {
        exibirMensagem("Tente um número MAIOR!");
    } else {
        exibirMensagem("Tente um número MENOR!");
    }

    campoNumero.value = "";
    campoNumero.focus();
}

// Inicializa os contadores
atualizarPainel();

// Ativa os controles
campoNumero.disabled = false;
botaoEnviar.disabled = false;

// Registra o evento do formulário
formulario.addEventListener("submit", verificarPalpite);
