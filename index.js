import { criaritemdalista } from "./scripts/criaçaoitem.js";
import verificarListaVazia from "./scripts/verificarlistavazia.js";

const listaDeCompras = document.getElementById("lista-de-compras");
const botaoAdicionar = document.getElementById("adicionar-item");

botaoAdicionar.addEventListener("click", (evento) => {
    evento.preventDefault();
    const itemDaLista =criaritemdalista();
    listaDeCompras.appendChild(itemDaLista) 

    verificarListaVazia(listaDeCompras);
})

verificarListaVazia(listaDeCompras);