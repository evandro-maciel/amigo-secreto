
# 🎁 Projeto Amigo Secreto

Este é um projeto simples de **Amigo Secreto**, desenvolvido com **HTML**, **CSS** e **JavaScript**. Ele simula a adição de participantes e o sorteio aleatório de um nome, sendo ideal para praticar lógica de programação e manipulação do DOM.

## ✨ Funcionalidades

- ✅ Adicionar nomes à lista de amigos
- 📋 Visualizar a lista atualizada dinamicamente
- 🎲 Sortear um amigo aleatoriamente
- 🔄 Prevenção contra entradas vazias e sorteio sem nomes
- 🧹 Limpeza automática da lista antes de atualizá-la

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript

## 🧠 Como Funciona

- **Adicionar Amigo:** O nome digitado é adicionado ao array `amigos`. A entrada é validada para não aceitar valores vazios.
- **Mostrar na Tela:** A função percorre o array e adiciona os nomes como elementos `<li>` dentro de uma lista não ordenada.
- **Sortear Amigo:** Um índice aleatório é gerado com `Math.random()` e `Math.floor()` e o nome correspondente é exibido no resultado.

## ⚠️ Validações

- Alerta se o campo de nome estiver vazio ao tentar adicionar.
- Exibe mensagem apropriada se tentar sortear sem nomes cadastrados.

> Feito [Evandro Maciel].
