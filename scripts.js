/*
1) Lógica de Programação 
    Saber a sequencia que o computador/projeto
    quer que você execute as coisas

2) Algoritmo
    Receita de bolo, passo a passo, para que o computador entenda o que você quer que ele faça

ALGOROITMO 1
    1) Saber quem é quem (imagem, botão,texto...)
    2) Saber que o botão foi clicado (qual botão)
    3) Trocar a foto e o nome do personagem
    
3) Variáveis
    Variáveis são espaços na memória do computador que guardam informações.
    Ex: let nome = "Lucia"
        let idade = 20
        let altura = 1.80

4) Funções
    Funções são blocos de código que podem ser reutilizados várias vezes.
    Ex: function nomeDaFuncao(){}

    Para criar uma função, você precisa:
        1) Dar um nome para a função
        2) Colocar os parênteses
        3) Colocar as chaves
        4) Colocar o código dentro das chaves

O JS chama o HTML de DOCUMENT, e o HTML chama o JS de SCRIPT.
    Onclick é usado no HTML para chamar uma função do JS quando o botão for clicado.
    Para selecionar um elemento do HTML, você precisa usar o document.getElementById("idDoElemento")
    querySelector("#idDoElemento") - seleciona o elemento pelo id
    querySelector(".classeDoElemento") - seleciona o elemento pela classe
    querySelector("tagDoElemento") - seleciona o elemento pela tag

    1) criar uma variável para guardar o que você quer manipular
    2) preciso ir no HTML com o (document)
    3) Selecionar quem eu quero manipular com o (getElementById, querySelector)
    4) Colocar entre parênteses o id, classe ou tag do elemento que você quer manipular

    O console.log() = é uma função que mostra no console do navegador o que você quer ver.
    
ALGORITMO 2

    [ ] Pegar a imagem do usuario
    [ ] Enviar para a IA imagem + o que eu quero que ela faça
    [ ] Receber a imagem da IA
    [ ] Colocar a imagem no site
    para linkar a IA no computador, precisa usar async e await, para que o computador espere a IA responder antes de continuar o código.

*/

let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")

function mudarPersonagem(nomePersonagem, imgPersonagem, cor){

    nome.innerHTML = nomePersonagem
    personagem.src = imgPersonagem
    nome.style.color = cor

}

function lerFoto(foto){

    let leitor = new FileReader() // fileReader = leitor de arquivos, ele lê o arquivo que você quer enviar para a IA.
    leitor.readAsDataURL(foto.files[0]) // readAsDataURL = lê a imagem e transforma em um texto.
    leitor.onload = async function(){
        let desenho = await puter.ai.txt2img("Transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente: sem cenário, sem chão e sem sombra.", 
            {
                model: "replicate:openai/gpt-image-2.5-flare",
                provider: "openai",
                input_image: leitor.result,
                quality: "medium",
                providerOptions: {background: "transparent"}

            })
    mudarPersonagem("Você", desenho, '#b9b604')
    }
        
}
