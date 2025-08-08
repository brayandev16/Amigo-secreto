let amigos = [];

function agregarAmigo() {
  let nombre = document.getElementById("amigo").value;
  if (nombre) {
    amigos.push(nombre);
    document.getElementById("amigo").value = "";
    console.log(amigos);
    document.getElementById("listaAmigos").value = nombre;
    let lista = document.getElementById("listaAmigos");
    let li = document.createElement("li");
    li.textContent = nombre;
    lista.appendChild(li);
  } else {
    alert("Escriba un nombre");
  }
}

function sortearAmigo(){
    let numeroA = Math.floor(Math.random() * amigos.length);
    console.log(amigos[numeroA])
    document.getElementById("listaAmigos").innerHTML = "";
    let lista = document.getElementById("resultado");
    let li = document.createElement("li");
    li.textContent = `"Tu amigo secreto es "${amigos[numeroA]}`;
    lista.appendChild(li);
}
