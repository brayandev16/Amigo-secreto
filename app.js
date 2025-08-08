let amigos=[];


function agregarAmigo() {
    let nombre = document.getElementById("amigo").value;

    if (nombre) {
        amigos.push(nombre);
        // Limpiar el input
        document.getElementById("amigo").value = "";
        // Actualizar la lista visual completamente
        let lista = document.getElementById("listaAmigos");
        lista.innerHTML = "";
        amigos.forEach(function(amigo) {
            let li = document.createElement("li");
            li.textContent = amigo;
            lista.appendChild(li);
        });
    } else {
        alert("Por favor, ingresa un nombre.");
    }
}

// Habilitar/deshabilitar el botón según el input
const inputNombre = document.getElementById("amigo");
const botonAdd = document.querySelector('.button-add');
inputNombre.addEventListener('input', function() {
    botonAdd.disabled = inputNombre.value.trim() === "";
});
// Inicialmente deshabilitado si el input está vacío
botonAdd.disabled = true;

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos para sortear.");
        return;
    }
    // Elegir un nombre aleatorio
    const indice = Math.floor(Math.random() * amigos.length);
    const ganador = amigos[indice];
    // Mostrar el resultado
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "<li>El amigo secreto es: <strong>" + ganador + "</strong></li>";
    // Ocultar la lista de amigos
    document.getElementById("listaAmigos").style.display = "none";
}