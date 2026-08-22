// Botón de suscripción
document.getElementById('btnClick').addEventListener('click', function () {
    document.getElementById('output').textContent = '¡Listo! Ya estás dentro de la lista.';
});

// Envío del formulario de contacto
document.getElementById('contactForm').addEventListener('submit', function (evento) {
    evento.preventDefault();

    var nombre = document.getElementById('name').value;
    var correo = document.getElementById('email').value;

    document.getElementById('formOutput').textContent =
        'Gracias, ' + nombre + '. Te escribiremos a ' + correo + '.';
});