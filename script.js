// Redirección botones
function irContacto() {
    window.location.href = "contacto.html";
}

// Formulario
function enviarFormulario(e) {
    e.preventDefault();

    alert("Formulario enviado (simulación)");

    document.getElementById("formulario").reset();
}

