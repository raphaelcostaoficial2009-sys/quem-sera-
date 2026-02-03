const socket = io();

const telaInicial = document.getElementById("tela-inicial");
const telaSala = document.getElementById("tela-sala");

const salaEl = document.getElementById("sala");
const perguntaEl = document.getElementById("pergunta");
const jogadoresEl = document.getElementById("jogadores");
const botoesEl = document.getElementById("botoes");
const resultadoEl = document.getElementById("resultado");

let codigoSala = "";
let meuNome = "";
let jogadores = [];

// ================= CRIAR SALA =================
function criarSala(tipo) {
  meuNome = prompt("Digite seu nome:");
  if (!meuNome) return;

  socket.emit("criarSala", tipo, (codigo) => {
    codigoSala = codigo;
    entrarSala();
  });
}

function entrarSala() {
  socket.emit("entrarSala", { codigo: codigoSala, nome: meuNome }, () => {
    telaInicial.style.display = "none";
    telaSala.style.display = "block";
    salaEl.textContent = `Sala ${codigoSala}`;
  });
}

// ================= PERGUNTA =================
socket.on("novaPergunta", (dados) => {
  perguntaEl.textContent = dados.pergunta;
  resultadoEl.textContent = "";
  botoesEl.style.display = "block";
  botoesEl.innerHTML = "";
});

// ================= JOGADORES =================
socket.on("jogadoresAtualizados", (lista) => {
  jogadores = lista;
  jogadoresEl.innerHTML = "";

  lista.forEach(j => {
    const li = document.createElement("li");
    li.textContent = j.nome;
    li.onclick = () => votar(j.nome);
    jogadoresEl.appendChild(li);
  });
});

// ================= VOTAR =================
function votar(nome) {
  socket.emit("votar", {
    codigo: codigoSala,
    nome
  });
  botoesEl.style.display = "none";
}

// ================= RESULTADO =================
socket.on("resultado", (dados) => {
  resultadoEl.textContent = `😈 Mais votado: ${dados.vencedor || "Ninguém"}`;
});
