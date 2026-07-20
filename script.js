// ===================================
// ADICIONE OU EDITE OS LUGARES AQUI
// ===================================

const lugares = [

{
nome:"parque_da_águas",
imagem:"img/parque_da_águas.jpg",
descricao:"Passear, conversar e jogar bola ou vôlei e andar de patins."
},

{
nome:"Cinema: homem_aranha",
imagem:"img/homem_aranha.jpg",
descricao:"Assistir um filme. Não tem muito o que falar."
},

{
nome:"cafeteria",
imagem:"img/cafeteria.jpg",
descricao:"É uma cafeteria com tema de bruxa. Parece bem legal."
},

{
nome:"taverna",
imagem:"img/taverna.jpg",
descricao:"Tem rodízio e jogos de tabuleiro. Muito divertido."
},

{
nome:"Museu",
imagem:"img/Museu.jpg",
descricao:"Nem sei por que coloquei museu, mas parece um lugar interessante."
},

{
nome:"shopping",
imagem:"img/shopping.jpg",
descricao:"Dá para jogar, passear e fazer algumas coisas legais."
},

{
nome:"boliche",
imagem:"img/boliche.jpg",
descricao:"Dá para a gente jogar, conversar e competir um pouco."
}

];

// ===================================
// NÃO PRECISA MEXER DAQUI
// ===================================

const lista = document.getElementById("lugares");

lugares.forEach((lugar)=>{

    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
        <img src="${lugar.imagem}" alt="${lugar.nome}">

        <h2>${lugar.nome}</h2>

        <p>${lugar.descricao}</p>

        <button onclick="escolher('${lugar.nome}')">
            Escolher ❤️
        </button>
    `;

    lista.appendChild(card);

});

// ===================================
// QUANDO CLICAR NO BOTÃO
// ===================================

function escolher(nome){

    document.getElementById("lugarEscolhido").value = nome;

    document.getElementById("formEscolha").submit();

}