# Portafolio Profesional — Emiliano José Francisco Orlando

Sitio web personal y portafolio interactivo de **Emiliano José Francisco Orlando**, Técnico Superior en Ciencia de Datos e Inteligencia Artificial (IFTS N° 11) y estudiante de la Licenciatura en Ciencia de Datos (UniCABA).

🌐 **Demo en vivo:** https://emilianorlando-collab.github.io

---

## Características principales

- **Hero interactiva en Canvas HTML5 (60fps):** constelación neuronal de partículas conectadas que reacciona suavemente al cursor, se pausa fuera de pantalla/pestaña y cuenta con botón accesible para pausar o reanudar.
- **Modo Oscuro y Modo Claro:** selector persistente en la barra superior basado en `color-scheme` y `light-dark()`, sincronizado con la preferencia del sistema operativo y entre pestañas.
- **Bilingüe Español / Inglés (ES / EN):** cambio instantáneo de idioma desde la barra de navegación con persistencia en `localStorage`, sincronización entre pestañas y traducción completa de secciones, proyectos, modal y formulario.
- **Sobre Mí en Bento Grid:** cuatro tarjetas visuales concisas (*Perfil Técnico*, *IA en Producción*, *Resolución y Soporte* y *Más allá del código*).
- **Galería de Proyectos con Filtros y Modal Nativo:** filtrado por categoría (*Todos*, *Computer Vision*, *IA & Agentes*, *Automatización*) y vista detallada en `<dialog>` nativo con *light-dismiss* y contención de scroll.
- **Trayectoria y Stack Tecnológico:** línea de tiempo vertical luminosa y herramientas agrupadas por dominio con Devicons y Lucide Icons.
- **Rendimiento y Accesibilidad:** diseño 100% responsivo, animaciones de entrada vía `IntersectionObserver`, soporte de `prefers-reduced-motion`, `forced-colors`, navegación por teclado y cero dependencias de compilación.

---

## Proyectos destacados

| Proyecto | Área | Stack principal |
| :--- | :--- | :--- |
| [**Cowtrack**](https://github.com/emilianorlando-collab/cow-tracker-mvp) | Computer Vision & Drones | Python, OpenCV, Roboflow |
| [**AutoNews**](https://github.com/emilianorlando-collab/AutoNews) | Automatización con IA | n8n, JavaScript, Gemini API, Gmail API, Docker |
| [**Dorabella Cipher AI**](https://github.com/emilianorlando-collab/dorabella_ai_decoder) | Sistema Multi-Agente | Python, Google GenAI (Gemini 2.5 Flash), Multi-Agent Systems |
| [**Golden Ratio & Fibonacci Detector**](https://github.com/emilianorlando-collab/golden-ratio-fibonacci-detector) | Computer Vision | Python, OpenCV |
| [**OCR Invoice Parser Benchmark**](https://github.com/emilianorlando-collab/ocr-invoice-parser-benchmark) | Computer Vision & OCR | Python, EasyOCR, PyTesseract, OpenCV |

---

## Estructura del proyecto

```text
.
├── index.html           # Estructura semántica HTML5, Tailwind CSS (CDN), i18n y secciones
├── css/
│   └── styles.css       # Tokens claro/oscuro (light-dark), glassmorphism, modal y accesibilidad
├── js/
│   ├── data.js          # Diccionario bilingüe ES/EN, proyectos, gráficos SVG y contacto
│   ├── constellation.js # Motor Canvas HTML5 de constelación neuronal a 60fps (claro/oscuro)
│   └── app.js           # Selector ES/EN, tema claro/oscuro, filtros, modal <dialog> y contacto
├── .nojekyll            # Despliegue estático directo en GitHub Pages
└── LICENSE
```

---

## Uso local y personalización

Al no requerir paso de build, puedes abrir `index.html` directamente en el navegador o levantarlo con un servidor local:

```zsh
python3 -m http.server 8000
```

Para actualizar los enlaces directos a repositorios individuales, textos en español/inglés (`I18N`) o datos de contacto (`CONTACT_CONFIG`), edita `js/data.js`. Al publicar cambios en GitHub Pages, actualiza el parámetro `?v=...` en `index.html` para invalidar la caché del navegador de inmediato.

---

## Contacto

- **Portafolio:** https://emilianorlando-collab.github.io
- **LinkedIn:** https://www.linkedin.com/in/emiliano-orlando-13405758/
- **GitHub:** https://github.com/emilianorlando-collab
- **Email:** emilianorlando@gmail.com
