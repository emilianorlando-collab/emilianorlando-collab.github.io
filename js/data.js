/**
 * Datos centralizados del portafolio de Emiliano José Francisco Orlando.
 * Edita CONTACT_CONFIG o las URLs `repoUrl` de cada proyecto cuando quieras
 * apuntar a repositorios específicos o activar tu perfil de LinkedIn.
 */

window.PortfolioData = (() => {
  const GITHUB_PROFILE = 'https://github.com/emilianorlando-collab';

  const CONTACT_CONFIG = {
    githubUrl: GITHUB_PROFILE,
    // Email de contacto:
    email: 'emilianorlando@gmail.com',
    // Pega aquí tu URL de LinkedIn cuando quieras habilitar el enlace directo (ej. 'https://www.linkedin.com/in/tu-usuario'):
    linkedinUrl: '',
  };

  const CATEGORIES = [
    { id: 'todos', label: 'Todos' },
    { id: 'computer-vision', label: 'Computer Vision' },
    { id: 'ia-agentes', label: 'IA & Agentes' },
    { id: 'automatizacion', label: 'Automatización' },
  ];

  const PROJECTS = [
    {
      id: 'cowtrack',
      title: 'Cowtrack',
      subtitle: 'Computer Vision & Drones',
      badge: 'Computer Vision',
      accent: 'cyan',
      categories: ['computer-vision'],
      metrics: ['Online & Offline', 'Video Aéreo / Drones', 'Re-ID & Mapeo'],
      summary:
        'Sistema de detección, conteo, re-identificación y mapeo de ganado a partir de imágenes y video aéreo de drones, diseñado para operar tanto online como offline.',
      stack: ['Python', 'OpenCV', 'Roboflow'],
      highlights: [
        'Detección y conteo automatizado sobre capturas aéreas de alta variabilidad lumínica y altitud.',
        'Módulo de re-identificación visual para evitar duplicación de cabezas en barridos consecutivos.',
        'Arquitectura híbrida preparada para inferencia en campo sin conectividad constante (modo offline) y sincronización posterior.',
      ],
      // Pega aquí la URL exacta del repo si deseas apuntar directamente al repositorio:
      repoUrl: GITHUB_PROFILE,
      repoHint: 'Perfil de GitHub (reemplazable por enlace directo al repo)',
      visualType: 'drone-grid',
    },
    {
      id: 'autonews',
      title: 'AutoNews',
      subtitle: 'Automatización con IA',
      badge: 'Automatización · IA',
      accent: 'violet',
      categories: ['automatizacion', 'ia-agentes'],
      metrics: ['Self-Hosted Docker', 'RSS → Gemini → Gmail', '100% Automatizado'],
      summary:
        'Pipeline self-hosted en n8n que ingiere feeds RSS, normaliza datos con JavaScript, genera resúmenes inteligentes con Google Gemini y los envía automáticamente vía Gmail API.',
      stack: ['n8n', 'JavaScript', 'Gemini API', 'Gmail API', 'Docker'],
      highlights: [
        'Ingesta programada de múltiples fuentes RSS con deduplicación y limpieza de payloads en JavaScript.',
        'Síntesis estructurada de noticias mediante prompts optimizados sobre Google Gemini API.',
        'Despliegue reproducible en contenedor Docker con entrega autenticada por OAuth2 vía Gmail API.',
      ],
      repoUrl: GITHUB_PROFILE,
      repoHint: 'Perfil de GitHub (reemplazable por enlace directo al repo)',
      visualType: 'pipeline',
    },
    {
      id: 'dorabella-cipher-ai',
      title: 'Dorabella Cipher AI',
      subtitle: 'Sistema Multi-Agente',
      badge: 'IA & Agentes',
      accent: 'violet',
      categories: ['ia-agentes'],
      metrics: ['4 Agentes Autónomos', 'Gemini 2.5 Flash', 'Criptoanálisis'],
      summary:
        'Arquitectura de 4 agentes autónomos en Python utilizando google-genai (Gemini 2.5 Flash) para criptoanálisis y evaluación de hipótesis de rotación dinámica sobre el famoso cifrado de Edward Elgar.',
      stack: ['Python', 'Google GenAI', 'Multi-Agent Systems'],
      highlights: [
        'Orquestación colaborativa de 4 agentes especializados: análisis de frecuencias, generador de hipótesis, validador lingüístico y síntesis crítica.',
        'Evaluación sistemática de esquemas de rotación dinámica sobre los 87 símbolos del cifrado histórico de 1897.',
        'Implementación modular con el SDK oficial google-genai aprovechando la baja latencia de Gemini 2.5 Flash.',
      ],
      repoUrl: GITHUB_PROFILE,
      repoHint: 'Perfil de GitHub (reemplazable por enlace directo al repo)',
      visualType: 'multi-agent',
    },
    {
      id: 'golden-ratio-detector',
      title: 'Golden Ratio & Fibonacci Detector',
      subtitle: 'Visión Geométrica en Arte',
      badge: 'Computer Vision',
      accent: 'cyan',
      categories: ['computer-vision'],
      metrics: ['φ ≈ 1.618', 'Espirales de Fibonacci', 'Análisis de Arte'],
      summary:
        'Proyecto de visión por computadora enfocado en la detección geométrica de la proporción áurea y espirales de Fibonacci aplicada a obras de arte (Mona Lisa).',
      stack: ['Python', 'OpenCV'],
      highlights: [
        'Extracción de contornos, bordes y puntos estructurales clave para ajustar superposiciones de rectángulos áureos.',
        'Cálculo geométrico de espirales logarítmicas de Fibonacci parametrizadas por escala y orientación.',
        'Visualización analítica sobre obras clásicas como la Mona Lisa para validar relaciones compositivas.',
      ],
      repoUrl: GITHUB_PROFILE,
      repoHint: 'Perfil de GitHub (reemplazable por enlace directo al repo)',
      visualType: 'fibonacci',
    },
    {
      id: 'ocr-invoice-benchmark',
      title: 'OCR Invoice Parser Benchmark',
      subtitle: 'Extracción Documental & CV',
      badge: 'Computer Vision · OCR',
      accent: 'cyan',
      categories: ['computer-vision', 'automatizacion'],
      metrics: ['EasyOCR vs PyTesseract', 'Gaussian Blur + Otsu', 'Benchmark Documental'],
      summary:
        'Evaluación y pipeline de extracción de datos de facturas comparando EasyOCR y PyTesseract mediante preprocesamiento de imágenes (desenfoque gaussiano y umbralización de Otsu).',
      stack: ['Python', 'EasyOCR', 'PyTesseract', 'OpenCV'],
      highlights: [
        'Preprocesamiento determinístico con OpenCV: escala de grises, desenfoque gaussiano y umbralización adaptativa de Otsu.',
        'Comparativa controlada de precisión y tiempos de inferencia entre EasyOCR (deep learning) y PyTesseract.',
        'Estructuración de campos críticos de facturación para automatizar carga administrativa y auditoría.',
      ],
      repoUrl: GITHUB_PROFILE,
      repoHint: 'Perfil de GitHub (reemplazable por enlace directo al repo)',
      visualType: 'ocr-scan',
    },
  ];

  /**
   * Ilustraciones SVG técnicas minimalistas y decorativas para cada proyecto.
   * Llevan aria-hidden="true" y prefijo único en los gradientes para evitar
   * IDs duplicados cuando una tarjeta y el modal coexisten en el DOM.
   */
  function getVisual(type, prefix = 'card') {
    const id = `${prefix}-${type}`;
    const templates = {
      'drone-grid': `
      <svg aria-hidden="true" viewBox="0 0 360 110" class="w-full h-full" fill="none">
        <defs>
          <linearGradient id="${id}" x1="0" y1="0" x2="360" y2="110" gradientUnits="userSpaceOnUse">
            <stop stop-color="var(--svg-accent-cyan)" stop-opacity="0.24"/>
            <stop offset="1" stop-color="var(--svg-accent-violet)" stop-opacity="0.06"/>
          </linearGradient>
        </defs>
        <rect width="360" height="110" fill="url(#${id})"/>
        <g stroke="var(--svg-accent-cyan)" stroke-opacity="0.22" stroke-width="1">
          <path d="M0 28H360M0 56H360M0 84H360"/>
          <path d="M60 0V110M120 0V110M180 0V110M240 0V110M300 0V110"/>
        </g>
        <!-- Bounding boxes de detección aérea -->
        <rect x="48" y="24" width="44" height="32" rx="4" stroke="var(--svg-accent-cyan)" stroke-width="1.6" stroke-dasharray="5 3"/>
        <circle cx="70" cy="40" r="4" fill="var(--svg-accent-cyan)"/>
        <rect x="158" y="42" width="52" height="36" rx="4" stroke="var(--svg-accent-cyan)" stroke-width="1.8"/>
        <circle cx="184" cy="60" r="4.5" fill="var(--svg-accent-cyan)"/>
        <rect x="256" y="18" width="46" height="34" rx="4" stroke="var(--svg-accent-violet)" stroke-width="1.6"/>
        <circle cx="279" cy="35" r="4" fill="var(--svg-accent-violet)"/>
        <path d="M70 40L184 60L279 35" stroke="var(--svg-accent-cyan)" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3 3"/>
        <text x="52" y="20" fill="var(--svg-accent-cyan)" font-family="JetBrains Mono, monospace" font-size="9">ID#01 0.96</text>
        <text x="160" y="38" fill="var(--svg-accent-cyan)" font-family="JetBrains Mono, monospace" font-size="9">ID#02 0.98</text>
        <text x="258" y="63" fill="var(--svg-accent-violet)" font-family="JetBrains Mono, monospace" font-size="9">RE-ID OK</text>
      </svg>`,
      pipeline: `
      <svg aria-hidden="true" viewBox="0 0 360 110" class="w-full h-full" fill="none">
        <defs>
          <linearGradient id="${id}" x1="0" y1="0" x2="360" y2="110" gradientUnits="userSpaceOnUse">
            <stop stop-color="var(--svg-accent-violet)" stop-opacity="0.24"/>
            <stop offset="1" stop-color="var(--svg-accent-cyan)" stop-opacity="0.07"/>
          </linearGradient>
        </defs>
        <rect width="360" height="110" fill="url(#${id})"/>
        <path d="M74 55H122M174 55H222M274 55H312" stroke="var(--svg-accent-cyan)" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="24" y="37" width="50" height="36" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-accent-cyan)" stroke-width="1.5"/>
        <text x="37" y="59" fill="var(--svg-label)" font-family="JetBrains Mono, monospace" font-size="10">RSS</text>
        <rect x="122" y="37" width="52" height="36" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-accent-violet)" stroke-width="1.5"/>
        <text x="134" y="59" fill="var(--svg-label)" font-family="JetBrains Mono, monospace" font-size="10">n8n</text>
        <rect x="222" y="37" width="52" height="36" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-accent-cyan)" stroke-width="1.5"/>
        <text x="234" y="59" fill="var(--svg-accent-cyan)" font-family="JetBrains Mono, monospace" font-size="9.5">LLM</text>
        <circle cx="322" cy="55" r="16" fill="var(--svg-node-bg)" stroke="var(--svg-accent-violet)" stroke-width="1.6"/>
        <path d="M315 51L322 56L329 51" stroke="var(--svg-accent-violet)" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="314" y="50" width="16" height="11" rx="2" stroke="var(--svg-accent-violet)" stroke-width="1.3"/>
      </svg>`,
      'multi-agent': `
      <svg aria-hidden="true" viewBox="0 0 360 110" class="w-full h-full" fill="none">
        <defs>
          <linearGradient id="${id}" x1="0" y1="0" x2="360" y2="110" gradientUnits="userSpaceOnUse">
            <stop stop-color="var(--svg-accent-violet)" stop-opacity="0.24"/>
            <stop offset="1" stop-color="var(--svg-accent-cyan)" stop-opacity="0.06"/>
          </linearGradient>
        </defs>
        <rect width="360" height="110" fill="url(#${id})"/>
        <circle cx="180" cy="55" r="34" stroke="var(--svg-accent-violet)" stroke-opacity="0.35" stroke-dasharray="4 4"/>
        <path d="M108 32L180 55M252 32L180 55M108 78L180 55M252 78L180 55" stroke="var(--svg-accent-cyan)" stroke-opacity="0.55" stroke-width="1.4"/>
        <circle cx="180" cy="55" r="14" fill="var(--svg-node-bg)" stroke="var(--svg-accent-cyan)" stroke-width="1.8"/>
        <text x="171" y="58" fill="var(--svg-accent-cyan)" font-family="JetBrains Mono, monospace" font-size="9">2.5</text>
        <circle cx="108" cy="32" r="12" fill="var(--svg-node-bg)" stroke="var(--svg-accent-violet)" stroke-width="1.5"/>
        <text x="102" y="35" fill="var(--svg-label)" font-family="JetBrains Mono, monospace" font-size="9">A1</text>
        <circle cx="252" cy="32" r="12" fill="var(--svg-node-bg)" stroke="var(--svg-accent-violet)" stroke-width="1.5"/>
        <text x="246" y="35" fill="var(--svg-label)" font-family="JetBrains Mono, monospace" font-size="9">A2</text>
        <circle cx="108" cy="78" r="12" fill="var(--svg-node-bg)" stroke="var(--svg-accent-cyan)" stroke-width="1.5"/>
        <text x="102" y="81" fill="var(--svg-label)" font-family="JetBrains Mono, monospace" font-size="9">A3</text>
        <circle cx="252" cy="78" r="12" fill="var(--svg-node-bg)" stroke="var(--svg-accent-cyan)" stroke-width="1.5"/>
        <text x="246" y="81" fill="var(--svg-label)" font-family="JetBrains Mono, monospace" font-size="9">A4</text>
      </svg>`,
      fibonacci: `
      <svg aria-hidden="true" viewBox="0 0 360 110" class="w-full h-full" fill="none">
        <defs>
          <linearGradient id="${id}" x1="0" y1="0" x2="360" y2="110" gradientUnits="userSpaceOnUse">
            <stop stop-color="var(--svg-accent-cyan)" stop-opacity="0.22"/>
            <stop offset="1" stop-color="var(--svg-accent-violet)" stop-opacity="0.09"/>
          </linearGradient>
        </defs>
        <rect width="360" height="110" fill="url(#${id})"/>
        <rect x="92" y="14" width="146" height="82" stroke="var(--svg-accent-cyan)" stroke-opacity="0.4" stroke-width="1.3"/>
        <line x1="182" y1="14" x2="182" y2="96" stroke="var(--svg-accent-cyan)" stroke-opacity="0.35"/>
        <line x1="182" y1="64" x2="238" y2="64" stroke="var(--svg-accent-violet)" stroke-opacity="0.4"/>
        <line x1="204" y1="64" x2="204" y2="96" stroke="var(--svg-accent-violet)" stroke-opacity="0.4"/>
        <path d="M92 96 A 82 82 0 0 1 182 14 A 50 50 0 0 1 238 64 A 32 32 0 0 1 204 96 A 20 20 0 0 1 182 76" stroke="var(--svg-accent-cyan)" stroke-width="2.2" stroke-linecap="round"/>
        <text x="252" y="52" fill="var(--svg-accent-cyan)" font-family="JetBrains Mono, monospace" font-size="11">φ = 1.618</text>
        <text x="252" y="68" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="9">CV GEOMETRY</text>
      </svg>`,
      'ocr-scan': `
      <svg aria-hidden="true" viewBox="0 0 360 110" class="w-full h-full" fill="none">
        <defs>
          <linearGradient id="${id}" x1="0" y1="0" x2="360" y2="110" gradientUnits="userSpaceOnUse">
            <stop stop-color="var(--svg-accent-cyan)" stop-opacity="0.22"/>
            <stop offset="1" stop-color="var(--svg-accent-violet)" stop-opacity="0.08"/>
          </linearGradient>
        </defs>
        <rect width="360" height="110" fill="url(#${id})"/>
        <rect x="64" y="16" width="112" height="78" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-accent-cyan)" stroke-opacity="0.5"/>
        <rect x="76" y="28" width="54" height="8" rx="2" fill="var(--svg-accent-cyan)" fill-opacity="0.35"/>
        <rect x="76" y="44" width="84" height="6" rx="2" fill="var(--svg-muted)" fill-opacity="0.3"/>
        <rect x="76" y="56" width="72" height="6" rx="2" fill="var(--svg-muted)" fill-opacity="0.3"/>
        <rect x="74" y="70" width="88" height="14" rx="3" stroke="var(--svg-accent-cyan)" stroke-width="1.3" fill="var(--svg-accent-cyan)" fill-opacity="0.12"/>
        <line x1="56" y1="54" x2="184" y2="54" stroke="var(--svg-accent-violet)" stroke-width="1.6"/>
        <text x="200" y="42" fill="var(--svg-accent-cyan)" font-family="JetBrains Mono, monospace" font-size="9.5">OTSU THRESHOLD</text>
        <text x="200" y="60" fill="var(--svg-label)" font-family="JetBrains Mono, monospace" font-size="9.5">EasyOCR vs</text>
        <text x="200" y="74" fill="var(--svg-accent-violet)" font-family="JetBrains Mono, monospace" font-size="9.5">PyTesseract</text>
      </svg>`,
    };
    return templates[type] || '';
  }

  return {
    CONTACT_CONFIG,
    CATEGORIES,
    PROJECTS,
    getVisual,
  };
})();
