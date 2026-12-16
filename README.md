# Project Break 1: Dashboard

Dashboard personal hecho con HTML, CSS y JavaScript. Proyecto del bootcamp Full Stack.

## Funcionalidades

- **Reloj**: hora y fecha en tiempo real, con una frase que cambia según el momento del día.
- **Tiempo**: tiempo actual y previsión por horas, con datos de [WeatherAPI](https://www.weatherapi.com/).
- **Generador de contraseñas**: crea contraseñas de 12 a 50 caracteres.
- **Lista de enlaces**: guarda tus enlaces en `localStorage`.

Cada funcionalidad aparece en `index.html` y tiene su propia página.

## Despliegue

Cada push a `main` se publica en GitHub Pages con GitHub Actions. El workflow crea `js/config.js` a partir del secret `WEATHER_API_KEY`.

## Estructura

- `css/` estilos
- `js/utils/` lógica de cada funcionalidad
- `js/templates/` partes comunes (cabecera, pie)
- `assets/` imágenes e iconos

```
├── README.md
├── assets
│   ├── img
│   └── svg
├── clock.html
├── css
│   ├── reset.css
│   └── styles.css
├── index.html
├── js
│   ├── config.example.js
│   ├── config.js
│   ├── script.js
│   ├── templates
│   └── utils
├── node_modules
├── pass-generator.html
├── url-list.html
└── weather.html
```
