📝 Login And Registration Website
¡Bienvenido! Este es un proyecto de una página web de inicio de sesión y registro 🔑. Es la puerta de entrada a un sitio web o aplicación, donde los usuarios pueden crear una nueva cuenta (Registro) y entrar a una cuenta existente (Inicio de sesión). Todo el diseño es moderno, minimalista y, lo más importante, se adapta perfectamente a cualquier dispositivo, ya sea móvil, tableta o computadora.

🚀 ¿Cómo funciona?
La magia detrás de esta página se crea con tres lenguajes de programación web:

--HTML

--CSS

--JavaScript

⚙️ ¿Cómo lo personalizo a mi gusto?
Puedes modificar fácilmente el diseño y los colores para que se adapten a tu proyecto.

🎨 Cambiar los colores
En el archivo style.css, busca la sección :root. Aquí se definen todas las variables de color. Para cambiar un color, solo tienes que reemplazar el código hexadecimal (como #346ab8) por el color que tú prefieras.

Ejemplo:

Si quieres que el color principal sea un verde brillante en lugar del azul, cambia la variable --primary-color.

/* Antes */
:root {
    --primary-color: #346ab8; /* Este es el azul que vamos a cambiar */
    /* ...otras variables */
}

/* Después */
:root {
    --primary-color: #4CAF50; /* ¡Ahora es verde! */
    /* ...otras variables */
}
🖼️ Cambiar el fondo
En el archivo style.css, busca la parte del body. Aquí verás la línea que carga la imagen de fondo.

Ejemplo:

CSS

body {
    font-family: 'Poppins', sans-serif;
    background: url('background.png') no-repeat; /* Aquí cambias el nombre del archivo */
    background-size: cover;
    background-position: center;
    min-height: 100vh;
    color: var(--text-color);
    overflow-x: hidden;
    position: relative;
}
Para usar tu propia imagen de fondo, simplemente guarda tu imagen en la misma carpeta que el archivo style.css y cambia el nombre del archivo en la URL.

📖 Licencia
Este proyecto está bajo la licencia MIT. Esto significa que eres libre de usar, copiar, modificar y distribuir este código como quieras, incluso en proyectos comerciales.