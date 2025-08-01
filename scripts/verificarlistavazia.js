const mensagemlistavazia =document.querySelector(".mensagem-lista-vazia");

function verificarListaVazia (listaDeCompras) {
    const itensDaLista =listaDeCompras.querySelectorAll("li");
    if(itensDaLista.length === 0){
        mensagemlistavazia.style.display ="block"
    } else{
        mensagemlistavazia.style.display ="none"
    }
}
export default verificarListaVazia;