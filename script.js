const API_URL = "https://script.google.com/macros/s/AKfycbwXLARTN_Y-CSpYHt87YQqOvToRffdYDhQFZ0eIsni_2Ar_5D-5q9PBhsF-ZTnPB_HU/exec";

let livros = [];

fetch(API_URL)
.then(r => r.json())
.then(data => {

livros = data;

// MOSTRA TODOS OS LIVROS AO ABRIR
mostrarLivros(livros);

});

function mostrarLivros(lista){

const container = document.getElementById("livros");
container.innerHTML = "";

lista.forEach(livro => {

const card = document.createElement("div");
card.className = "card";

let statusClasse = livro.status == "disponivel" ? "disponivel" : "emprestado";

card.innerHTML = `
<div class="titulo">${livro.titulo}</div>
<div class="autor">${livro.autor}</div>
<div class="status ${statusClasse}">${livro.status}</div>
`;

container.appendChild(card);

});

}

// FILTRO DE BUSCA
document.getElementById("pesquisa").addEventListener("input",function(){

const termo = this.value.toLowerCase();

if(termo === ""){
mostrarLivros(livros);
return;
}

const filtrados = livros.filter(l =>
l.titulo.toLowerCase().includes(termo) ||
l.autor.toLowerCase().includes(termo)
);

mostrarLivros(filtrados);

});
