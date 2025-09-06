let amigos = [];
let valor = document.getElementById("amigo");
let amigoSorteado = sortearAmigo();
let lista = document.getElementById("listaAmigos");
let resultado = document.getElementById("resultado");

function adicionarAmigo() {
  if (valor.value == "") {
    alert("Por favor, insira um nome.");
  } else {
    amigos.push(valor.value);
    limpaLista();
    mostraLista();
  }
}

function mostraLista() {
  lista.innerHTML = "";

 for (let nome of amigos) {
    let li = document.createElement("li");
    li.textContent = nome;
    lista.appendChild(li);
 }
}

function mostraResultado() {
  resultado.innerHTML = "";

  let res = document.createElement("p");
  res.textContent = `O amigo sorteado foi ${amigoSorteado}`; // define o texto do p
  resultado.appendChild(res);
}

function limpaLista() {
  valor.value = "";
}

function sortearAmigo() {
  if (amigos.length > 0) {
    amigoSorteado = amigos[Math.floor(Math.random() * amigos.length)];
    mostraResultado();
  } else {
    alert("Adicione amigos para sortear!");
    return;
  }
}
