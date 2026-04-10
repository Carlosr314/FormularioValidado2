const formulario = document.getElementById('miFormulario');
const nombreInput = document.getElementById('nombre');
const emailInput = document.getElementById('email');
const passInput = document.getElementById('pass');
const confirmPassInput = document.getElementById('confirmPass');

const errorNombre = document.getElementById('errorNombre');
const errorEmail = document.getElementById('errorEmail');
const errorPass = document.getElementById('errorPass');

function mostrarError(campoInput, mensaje, errorSpan) {
    errorSpan.innerText = mensaje;
    campoInput.classList.add('error-input');
}

function limpiarError(campoInput, errorSpan) {
    errorSpan.innerText = '';
    campoInput.classList.remove('error-input');
}

nombreInput.addEventListener('input', function() {
    const nombre = this.value.trim();
    if (nombre.length >= 3) {
        limpiarError(nombreInput, errorNombre);
    } else if (nombre.length > 0) {
        mostrarError(nombreInput, 'El nombre debe tener al menos 3 caracteres', errorNombre);
    } else {
        limpiarError(nombreInput, errorNombre);
    }
});

emailInput.addEventListener('input', function() {
    const email = this.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (regexEmail.test(email)) {
        limpiarError(emailInput, errorEmail);
    } else if (email.length > 0) {
        mostrarError(emailInput, 'Ingresa un email válido', errorEmail);
    } else {
        limpiarError(emailInput, errorEmail);
    }
});

function validarContrasenas() {
    const pass = passInput.value;
    const confirm = confirmPassInput.value;
    
    if (pass.length >= 6 && pass === confirm && confirm.length > 0) {
        limpiarError(confirmPassInput, errorPass);
        return true;
    } else if (confirm.length > 0) {
        if (pass.length < 6) {
            mostrarError(confirmPassInput, 'Mínimo 6 caracteres', errorPass);
        } else if (pass !== confirm) {
            mostrarError(confirmPassInput, 'Las contraseñas no coinciden', errorPass);
        }
        return false;
    } else {
        limpiarError(confirmPassInput, errorPass);
        return false;
    }
}

passInput.addEventListener('input', validarContrasenas);
confirmPassInput.addEventListener('input', validarContrasenas);

formulario.addEventListener('submit', function(e) {
    let valido = true;
    
    const nombre = nombreInput.value.trim();
    if (nombre.length < 3) {
        mostrarError(nombreInput, 'Nombre demasiado corto', errorNombre);
        valido = false;
    }
    
    const email = emailInput.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        mostrarError(emailInput, 'Email no válido', errorEmail);
        valido = false;
    }
    
    const pass = passInput.value;
    const confirm = confirmPassInput.value;
    if (pass.length < 6 || pass !== confirm) {
        validarContrasenas();
        valido = false;
    }
    
    if (!valido) {
        e.preventDefault();
    } else {
        e.preventDefault(); 
        alert('Formulario enviado correctamente');
    }
});