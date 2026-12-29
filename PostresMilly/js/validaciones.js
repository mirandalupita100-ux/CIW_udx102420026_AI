
const formulario = document.getElementById("formRegistro");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const telefono = document.getElementById("telefono").value;
    const password = document.getElementById("password").value;

    const mensaje = document.getElementById("mensaje");

    if (nombre.trim().length < 3) {
        mensaje.textContent = "Ingresa un nombre válido.";
        mensaje.style.color = "red";
        return;
    }

    if (!/^[0-9]{10}$/.test(telefono)) {
        mensaje.textContent = "El teléfono debe tener 10 dígitos.";
        mensaje.style.color = "red";
        return;
    }

    if (password.length < 8) {
        mensaje.textContent = "La contraseña debe tener al menos 8 caracteres.";
        mensaje.style.color = "red";
        return;
    }

    mensaje.textContent =
        "¡Registro validado correctamente! Bienvenido a Postres Milly.";

    mensaje.style.color = "green";

    formulario.reset();

});
