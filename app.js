//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

function adicionarAmigo() {
    let inserirAmigo = document.getElementById("amigo").value;
    let campoDigitacao = document.querySelector('input');
    if (inserirAmigo == "") {
        alert('Por favor, insira um nome.');
    } else {
        amigos.push(inserirAmigo);
        campoDigitacao.value = "";
        campoDigitacao.focus();
    }
    console.log(`${amigos}`);
    
}

function mostrarAmigosNaTela() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // Limpa a lista antes de adicionar novos elementos

    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function adicionarAmigo() {
    let inserirAmigo = document.getElementById("amigo").value;
    let campoDigitacao = document.querySelector('input');
    if (inserirAmigo == "") {
        alert('Por favor, insira um nome.');
    } else {
        amigos.push(inserirAmigo);
        campoDigitacao.value = "";
        campoDigitacao.focus();
        mostrarAmigosNaTela(); // Chama a função para atualizar a lista
    }
    console.log(`${amigos}`);
}

function sortearAmigo() {
    const resultado = document.getElementById("resultado");

    // Valida se há amigos cadastrados
    if (amigos.length === 0) {
        resultado.innerHTML = "<li>Nenhum amigo disponível para o sorteio.</li>";
        return;
    }

    // Gera índice aleatório e obtém o nome sorteado
    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    const nomeSorteado = amigos[indiceSorteado];

    // Mostra o resultado na tela
    resultado.innerHTML = `<li>Amigo sorteado: <strong>${nomeSorteado}</strong></li>`;
}




