// Función para validar email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

// Función para mostrar errores
function showError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(errorId);
    
    input.classList.add('error');
    errorElement.textContent = message;
    
    // Remover el error después de 5 segundos
    setTimeout(() => {
        input.classList.remove('error');
        errorElement.textContent = '';
    }, 5000);
}

// Función para limpiar errores
function clearError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(errorId);
    
    input.classList.remove('error');
    errorElement.textContent = '';
}

// Validación en tiempo real para el formulario de login
document.getElementById('loginEmail').addEventListener('input', function() {
    clearError('loginEmail', 'loginEmailError');
});

document.getElementById('loginPassword').addEventListener('input', function() {
    clearError('loginPassword', 'loginPasswordError');
});

// Validación en tiempo real para el formulario de registro
document.getElementById('registerName').addEventListener('input', function() {
    clearError('registerName', 'registerNameError');
    
    // Validación básica de nombre
    if (this.value.length > 0 && this.value.length < 3) {
        showError('registerName', 'registerNameError', 'El nombre debe tener al menos 3 caracteres');
    }
});

document.getElementById('registerEmail').addEventListener('input', function() {
    clearError('registerEmail', 'registerEmailError');
    
    // Validación de email
    if (this.value && !validateEmail(this.value)) {
        showError('registerEmail', 'registerEmailError', 'Por favor, ingresa un correo válido');
    }
});

document.getElementById('registerPassword').addEventListener('input', function() {
    clearError('registerPassword', 'registerPasswordError');
    
    // Validación de contraseña
    if (this.value && this.value.length < 8) {
        showError('registerPassword', 'registerPasswordError', 'La contraseña debe tener al menos 8 caracteres');
    }
    
    // Validar coincidencia con confirmación
    const confirmPassword = document.getElementById('confirmPassword');
    if (confirmPassword.value && confirmPassword.value !== this.value) {
        showError('confirmPassword', 'confirmPasswordError', 'Las contraseñas no coinciden');
    } else {
        clearError('confirmPassword', 'confirmPasswordError');
    }
});

document.getElementById('confirmPassword').addEventListener('input', function() {
    clearError('confirmPassword', 'confirmPasswordError');
    
    const password = document.getElementById('registerPassword').value;
    if (this.value && this.value !== password) {
        showError('confirmPassword', 'confirmPasswordError', 'Las contraseñas no coinciden');
    }
});

// Mostrar formulario de login
function showLogin() {
    document.getElementById("modalOverlay").classList.add("active");
    document.getElementById("loginModal").classList.add("active");
    document.getElementById("registerModal").classList.remove("active");
    document.getElementById("loginEmail").focus();
}

// Mostrar formulario de registro
function showRegister() {
    document.getElementById("modalOverlay").classList.add("active");
    document.getElementById("registerModal").classList.add("active");
    document.getElementById("loginModal").classList.remove("active");
    document.getElementById("registerName").focus();
}

// Cerrar modales al hacer clic fuera o presionar ESC
document.getElementById("modalOverlay").addEventListener("click", function(e) {
    if (e.target === this) {
        this.classList.remove("active");
        document.getElementById("loginModal").classList.remove("active");
        document.getElementById("registerModal").classList.remove("active");
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.getElementById("modalOverlay").classList.remove("active");
        document.getElementById("loginModal").classList.remove("active");
        document.getElementById("registerModal").classList.remove("active");
    }
});

// Manejar el envío del formulario de login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    let isValid = true;
    
    // Validar email
    if (!email || !validateEmail(email)) {
        showError('loginEmail', 'loginEmailError', 'Por favor, ingresa un correo válido');
        isValid = false;
    }
    
    // Validar contraseña
    if (!password || password.length < 8) {
        showError('loginPassword', 'loginPasswordError', 'La contraseña debe tener al menos 8 caracteres');
        isValid = false;
    }
    
    if (isValid) {
        // Mostrar estado de carga
        const submitButton = this.querySelector('.btn');
        submitButton.classList.add('loading');
        submitButton.disabled = true;
        
        // Simular envío (en una aplicación real, aquí iría la llamada a tu API)
        setTimeout(() => {
            // Aquí iría la lógica para enviar los datos al servidor
            console.log('Iniciando sesión con:', { email, password });
            
            // Simular respuesta exitosa
            alert('¡Inicio de sesión exitoso!');
            
            // Resetear el botón
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
            
            // Cerrar el modal (en una aplicación real, redirigirías al usuario)
            document.getElementById("modalOverlay").classList.remove("active");
            document.getElementById("loginModal").classList.remove("active");
        }, 1500);
    }
});

// Manejar el envío del formulario de registro
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;
    let isValid = true;
    
    // Validar nombre
    if (!name || name.length < 3) {
        showError('registerName', 'registerNameError', 'El nombre debe tener al menos 3 caracteres');
        isValid = false;
    }
    
    // Validar email
    if (!email || !validateEmail(email)) {
        showError('registerEmail', 'registerEmailError', 'Por favor, ingresa un correo válido');
        isValid = false;
    }
    
    // Validar contraseña
    if (!password || password.length < 8) {
        showError('registerPassword', 'registerPasswordError', 'La contraseña debe tener al menos 8 caracteres');
        isValid = false;
    }
    
    // Validar confirmación de contraseña
    if (password !== confirmPassword) {
        showError('confirmPassword', 'confirmPasswordError', 'Las contraseñas no coinciden');
        isValid = false;
    }
    
    // Validar términos
    if (!terms) {
        showError('terms', 'termsError', 'Debes aceptar los términos y condiciones');
        isValid = false;
    }
    
    if (isValid) {
        // Mostrar estado de carga
        const submitButton = this.querySelector('.btn');
        submitButton.classList.add('loading');
        submitButton.disabled = true;
        
        // Simular envío (en una aplicación real, aquí iría la llamada a tu API)
        setTimeout(() => {
            // Aquí iría la lógica para enviar los datos al servidor
            console.log('Registrando usuario:', { name, email, password });
            
            // Simular respuesta exitosa
            alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
            
            // Resetear el botón
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
            
            // Mostrar login después del registro
            showLogin();
        }, 1500);
    }
});

// Inicializar la aplicación
document.addEventListener("DOMContentLoaded", function() {
    // Configurar el botón de inicio en el header
    document.querySelector('.btnLogin-popup').addEventListener('click', showLogin);
    
    // Configurar validación en tiempo real para términos
    document.getElementById('terms').addEventListener('change', function() {
        clearError('terms', 'termsError');
    });
    
    // Prevenir el comportamiento predeterminado de los enlaces dentro de los modales
    const modalLinks = document.querySelectorAll('.modal a');
    modalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }
        });
    });
});