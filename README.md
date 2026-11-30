# Invitación Digital de Boda — Elias López & Naara Baez

Sitio web de invitación interactiva con cuenta regresiva, información del evento, datos para regalos y confirmación de asistencia (RSVP) conectada a Google Sheets mediante Google Apps Script.

🔗 **Demo en vivo:** [brandonduce67.github.io/TU-NUEVO-NOMBRE-DE-REPO/](https://brandonduce67.github.io/TU-NUEVO-NOMBRE-DE-REPO/)

## Características principales

* **Portada con carrusel y cuenta regresiva (`index.html` + `script.js`)**: Carrusel de fondo con transición suave, imágenes adaptadas para escritorio (`.solo-pc`) y celular (`.solo-celu`), y contador regresivo en tiempo real (`Días`, `Horas`, `Min`, `Seg`).
* **Cronograma y ubicaciones**: Tarjetas informativas para el Civil, la Conferencia y la Fiesta con accesos directos a Google Maps.
* **Sección de regalos**: Datos bancarios (CBU/CVU y alias) presentados de forma clara para los invitados.
* **Confirmación de asistencia (RSVP)**: Formulario con selección única de asistencia, campo de mensaje/restricciones alimenticias, envío asincrónico a Google Sheets vía `fetch` y guardado de estado en `localStorage` para evitar envíos repetidos desde el mismo dispositivo.

## Tecnologías utilizadas

* **HTML5** (estructura semántica y formulario interactivo)
* **CSS3** (variables CSS, *grid*, *flexbox*, *media queries* por tamaño y orientación de pantalla)
* **JavaScript (ES6+)** (*Fetch API*, `FormData`, `localStorage`, manipulación del DOM y temporizadores)
* **Google Apps Script / Google Sheets** (recepción y registro de confirmaciones de asistencia)

## Estructura del proyecto

```text
├── img/
├── index.html
├── styles.css
├── script.js
└── README.md
