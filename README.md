# Mi Vida, un Arrullo de Estrellas para Dani 🌙

Sitio web de tres páginas con estética *Soy Luna*: pasteles, tipografía
script, un tocadiscos vintage y un montón de espacios para que completes
con sus propios recuerdos.

## Estructura de archivos

```
site/
├── index.html            → Página principal (portada, dedicatoria, reproductor,
│                            galería, momentos, playlist)
├── sobre-nosotros.html   → Biografía + preguntas y respuestas
├── contacto.html         → Formulario de contacto
├── style.css             → Todos los estilos (colores, tipografía, layout)
├── script.js             → Toda la interactividad (reproductor, galería,
│                            acordeón, formulario, animaciones)
├── README.md             → Este archivo
└── assets/
    ├── favicon.svg              → Ícono de luna para la pestaña del navegador
    ├── foto-portada.jpeg        → Tu foto (la del espejo)
    └── arrullo-de-estrellas.mp4 → El audio de la canción de Zoé
```

## 1. Cómo personalizar el contenido

Todo el texto que debes reemplazar está marcado entre corchetes, por ejemplo:
`[Escribe aquí tu respuesta]`. Búscalos con Ctrl+F en cada archivo `.html`
y sustitúyelos por tu propio texto.

- **Dedicatoria** (`index.html`): el párrafo con el texto editable ya tiene
  un espacio en blanco (`contenteditable`) para que puedas hacer clic y
  escribir directamente en el navegador *antes de publicar*. Recuerda que
  ese texto no se guarda solo — cópialo y pégalo dentro del HTML para que
  quede fijo en la versión final.
- **Fotos**: agrega tus imágenes dentro de `assets/` (por ejemplo
  `assets/foto-2.jpg`) y reemplaza el `src="assets/foto-portada.jpeg"` en
  cada `<img>` de la galería y de "Nuestros Momentos".
- **Playlist**: cada fila de `.playlist-row` en `index.html` es una canción;
  copia el bloque para añadir más.

## 2. El reproductor de música

El archivo de audio ya está cargado en `assets/arrullo-de-estrellas.mp4` y
conectado a la etiqueta `<audio>` de `index.html`. Funciona con los
controles personalizados (reproducir/pausa, barra de progreso, volumen,
retroceder 10s) hechos en `script.js`, sin depender de servicios externos.

Si prefieres usar un archivo `.mp3` en vez del `.mp4`, solo cambia la línea:

```html
<audio id="song-audio" src="assets/arrullo-de-estrellas.mp4" preload="metadata"></audio>
```

por la ruta de tu nuevo archivo.

## 3. El formulario de contacto

Por seguridad, una página estática (HTML/CSS/JS puro) **no puede enviar
correos directamente** desde el navegador — necesita un servicio externo.
El formulario en `contacto.html` ya valida los campos y muestra un mensaje
de confirmación, pero para que los mensajes lleguen de verdad a tu correo
elige una de estas opciones (ambas tienen plan gratuito):

### Opción A — Formspree (la más simple, sin backend)

1. Crea una cuenta gratuita en https://formspree.io
2. Crea un nuevo formulario y copia el "endpoint" que te dan
   (algo como `https://formspree.io/f/xxxxxxx`)
3. En `contacto.html`, cambia la etiqueta del formulario de:
   ```html
   <form class="form-card" id="contact-form" novalidate>
   ```
   a:
   ```html
   <form class="form-card" id="contact-form" novalidate
         action="https://formspree.io/f/xxxxxxx" method="POST">
   ```
4. En `script.js`, dentro de `initContactForm()`, quita o comenta la línea
   `e.preventDefault();` (o elimina esa función por completo) para dejar
   que el formulario se envíe de forma normal a Formspree.

### Opción B — EmailJS (envío desde JavaScript, sin recargar la página)

1. Crea una cuenta gratuita en https://www.emailjs.com
2. Conecta tu correo (Gmail, Outlook, etc.) como servicio de envío
3. Crea una plantilla de correo con variables `{{name}}`, `{{email}}`,
   `{{subject}}`, `{{message}}`
4. Agrega el script de EmailJS antes de `</body>` en `contacto.html`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
   ```
5. En `script.js`, dentro de `initContactForm()`, reemplaza el bloque de
   éxito por una llamada a EmailJS, por ejemplo:
   ```js
   emailjs.send("TU_SERVICE_ID", "TU_TEMPLATE_ID", {
     name, email: form.querySelector('#email').value, message
   }, "TU_PUBLIC_KEY");
   ```

Cualquiera de las dos opciones es gratuita para un volumen bajo de
mensajes (perfecto para un sitio personal como este).

## 4. Cómo subir la página a un servidor (hosting gratuito)

No necesitas programar nada más: son archivos estáticos, así que cualquiera
de estas opciones funciona en minutos.

### Opción A — Netlify (arrastrar y soltar, la más fácil)

1. Entra a https://app.netlify.com/drop
2. Arrastra la carpeta completa `site/` (con `index.html`, `assets/`, etc.)
   dentro del navegador
3. Netlify te da un enlace público al instante (puedes personalizarlo
   luego en "Site settings")

### Opción B — GitHub Pages

1. Crea una cuenta en https://github.com si no tienes una
2. Crea un repositorio nuevo (por ejemplo `arrullo-de-estrellas`)
3. Sube todos los archivos de la carpeta `site/` al repositorio
4. Ve a **Settings → Pages**, y en "Branch" selecciona `main` y la carpeta
   `/root`
5. Guarda; en un par de minutos tu web estará disponible en
   `https://tu-usuario.github.io/arrullo-de-estrellas/`

### Opción C — Vercel

1. Entra a https://vercel.com y crea una cuenta gratuita
2. Selecciona "Add New… → Project" y sube la carpeta o conéctala desde
   GitHub
3. Como es un sitio estático, no necesitas configurar nada especial: solo
   confirma el despliegue

> **Nota sobre el tamaño del audio:** el archivo de la canción pesa varios
> MB. Todos los servicios anteriores lo soportan sin problema, pero si
> quieres que la página cargue más rápido, puedes comprimir el audio a
> `.mp3` (128–192 kbps es más que suficiente para este uso) antes de
> subirlo.

## 5. Antes de compartir el enlace con Dani ✅

- [ ] Reemplaza todos los textos entre corchetes `[ ]`
- [ ] Agrega tus propias fotos en `assets/` y actualízalas en el HTML
- [ ] Completa la playlist con sus canciones reales
- [ ] Revisa la dedicatoria y déjala tal como quieres que la lea
- [ ] Prueba el formulario de contacto una vez conectado (Opción A o B)
- [ ] Abre el sitio en el celular para revisar que se vea bien

Con eso, tu arrullo de estrellas está listo para ella. 🌙✨
