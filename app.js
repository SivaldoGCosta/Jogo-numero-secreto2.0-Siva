// let titulo = document.querySelector("h1")
// titulo.innerHTML =  "Jogo Secreto";

// let paragrafo = document.querySelector( "p")
// paragrafo.innerHTML = "Escolha um número entre 1 e 10";
let ListaDeNumerosSorteados = [];
let numeroLimite = 10;
let numerosecreto = gerarNumeroAleatorio ();
console.log(numerosecreto)
let tentativas = 1;


function InserirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;  
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.2});
}


function ExibirMensagemInicial () {
    InserirTextoNaTela("h1", "Jogo Secreto 2.0");
    InserirTextoNaTela("p","Escolha um número entre 1 e 10");
}

ExibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector("input").value;
    if (chute == numerosecreto) {
    InserirTextoNaTela("h1","Acertou!");
    let palavraTentativa = tentativas > 1 ? "tentativas." : "tentativa.";
    let mensagemTentativa = `Você Descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
    InserirTextoNaTela("p",mensagemTentativa);
    document.getElementById("reiniciar").removeAttribute ("disabled");
    }  else {
        if (chute > numerosecreto) {
            InserirTextoNaTela("p","Tente com um número menor.");
        } else {
            InserirTextoNaTela("p","Tente com um número maior.");
        }
        // tentativas + 1
        tentativas++;
        LimparCampo();
    }
}

function gerarNumeroAleatorio () {
  let NumeroEscolhido = parseInt(Math.random () * 10 + 1)
  let quantidadeDeElementosNaLista = ListaDeNumerosSorteados.length;
  if(quantidadeDeElementosNaLista == numeroLimite){
    ListaDeNumerosSorteados = [];
  }
  if(ListaDeNumerosSorteados.includes(NumeroEscolhido)){
   return gerarNumeroAleatorio();
  } else {
    ListaDeNumerosSorteados.push(NumeroEscolhido);
    console.log(ListaDeNumerosSorteados)
    return NumeroEscolhido;
  }

}

function LimparCampo(){
    chute = document.querySelector ("input");
    chute.value = "";

}

function ReiniciarJogo(){
    numerosecreto  = gerarNumeroAleatorio();
    LimparCampo();
    tentativas = 1;
ExibirMensagemInicial();
document.getElementById("reiniciar").setAttribute("disabled",true)
}

