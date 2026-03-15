const API_URL = "https://script.google.com/macros/s/AKfycbwXLARTN_Y-CSpYHt87YQqOvToRffdYDhQFZ0eIsni_2Ar_5D-5q9PBhsF-ZTnPB_HU/exec";

function emprestar(){

const livroId = document.getElementById("livroId").value;
const nomeAluno = document.getElementById("nomeAluno").value;

fetch(API_URL,{
method:"POST",
body: new URLSearchParams({
acao:"emprestar",
id:livroId,
aluno:nomeAluno
})
})
.then(r=>r.text())
.then(res=>{
console.log(res);
alert("Empréstimo registrado!");
})
.catch(err=>{
console.error(err);
alert("Erro ao registrar empréstimo");
});

}

function devolver(){

const livroId = document.getElementById("livroId").value;

fetch(API_URL,{
method:"POST",
body:new URLSearchParams({
acao:"devolver",
id:livroId
})
})
.then(r=>r.text())
.then(res=>{
console.log(res);
alert("Livro devolvido!");
})
.catch(err=>{
console.error(err);
alert("Erro ao devolver livro");
});

}
