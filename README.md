# Sitio Web de Inicio de Sesión y Registro 🔑

¡Bienvenido! Este proyecto es una página de inicio de sesión y registro moderna y responsiva. Sirve como puerta de entrada para cualquier sitio web o aplicación, permitiendo a los usuarios crear una nueva cuenta (Registro) y acceder a una existente (Inicio de Sesión). El diseño es minimalista y se adapta perfectamente a cualquier dispositivo, ya sea un teléfono móvil, una tableta o un ordenador.

## ✨ Características

*   **Diseño Moderno y Minimalista:** Una interfaz de usuario limpia y atractiva.
*   **Responsivo:** Se adapta a diferentes tamaños de pantalla (móvil, tableta, escritorio).
*   **Formularios de Inicio de Sesión y Registro:** Dos formularios separados para la autenticación de usuarios.
*   **Validación de Formularios en Tiempo Real:** Proporciona información instantánea a los usuarios mientras escriben.
*   **Personalizable:** Cambia fácilmente los colores y la imagen de fondo.

## 🚀 Cómo Empezar

Para tener una copia local funcionando, simplemente abre el archivo `index.html` en tu navegador web.

## 🛠️ Tecnologías Utilizadas

*   **HTML:** Para la estructura de la página web.
*   **CSS:** Para el estilo y el diseño, incluido el diseño responsivo.
*   **JavaScript:** Para la validación de formularios y la interacción con el usuario.

## 🎨 Personalización

Puedes modificar fácilmente el diseño y los colores para que se adapten a las necesidades de tu proyecto.

### Cambiar Colores

1.  Abre el archivo `style.css`.
2.  Localiza la sección `:root` en la parte superior.
3.  Las variables de color se definen aquí. Para cambiar un color, simplemente reemplaza el código hexadecimal (por ejemplo, `#346ab8`) por el color que desees.

**Ejemplo:** Para cambiar el color primario de azul a verde, modifica la variable `--primary-color`.

```css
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
```

### Cambiar el Fondo

1.  En el archivo `style.css`, busca el selector `body`.
2.  Verás la línea que carga la imagen de fondo.

```css
body {
    font-family: 'Poppins', sans-serif;
    background: url('background.png') no-repeat; /* Cambia el nombre del archivo aquí */
    background-size: cover;
    background-position: center;
    min-height: 100vh;
    color: var(--text-color);
    overflow-x: hidden;
    position: relative;
}
```

Para usar tu propia imagen de fondo, guarda tu imagen en la misma carpeta que el archivo `style.css` y cambia el nombre del archivo en `url()`.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Esto significa que eres libre de usar, copiar, modificar y distribuir este código como desees, incluso en proyectos comerciales.
