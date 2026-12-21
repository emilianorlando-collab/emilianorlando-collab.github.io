/**
 * Datos centralizados y diccionario bilingüe (ES / EN) del portafolio de
 * Emiliano José Francisco Orlando.
 * Edita CONTACT_CONFIG o las URLs `repoUrl` cuando quieras apuntar a repositorios específicos.
 */

window.PortfolioData = (() => {
  const GITHUB_PROFILE = 'https://github.com/emilianorlando-collab';

  const CONTACT_CONFIG = {
    githubUrl: GITHUB_PROFILE,
    // Email de contacto:
    email: 'emilianorlando@gmail.com',
    // Perfil oficial de LinkedIn:
    linkedinUrl: 'https://www.linkedin.com/in/emiliano-orlando-13405758/',
  };

  const I18N = {
    es: {
      meta: {
        title: 'Emiliano José Francisco Orlando | Data Scientist & AI Specialist',
        description:
          'Portafolio profesional de Emiliano José Francisco Orlando, Técnico Superior en Ciencia de Datos e Inteligencia Artificial y estudiante de la Licenciatura en Ciencia de Datos. Especialista en Computer Vision, LLMs y Automatización.',
      },
      nav: {
        skipLink: 'Saltar al contenido principal',
        homeAria: 'Inicio — Emiliano Orlando',
        primaryAria: 'Principal',
        mobileAria: 'Móvil',
        about: 'Sobre mí',
        projects: 'Proyectos',
        trajectory: 'Trayectoria',
        stack: 'Stack',
        stackFull: 'Stack Tecnológico',
        contact: 'Contacto',
        openMenu: 'Abrir menú de navegación',
        closeMenu: 'Cerrar menú de navegación',
        themeLightShort: 'Claro',
        themeLightAria: 'Cambiar a modo claro',
        themeDarkShort: 'Oscuro',
        themeDarkAria: 'Cambiar a modo oscuro',
        langSwitchShort: 'EN',
        langSwitchAria: 'Switch language to English',
      },
      hero: {
        status: 'Buenos Aires, Argentina · Data Science & IA',
        subtitle:
          'Transformo datos complejos y modelos de inteligencia artificial en sistemas funcionales, desde visión por computadora en drones hasta arquitecturas multi-agente y automatización.',
        ctaProjects: 'Explorar Proyectos',
        metricProjectsLabel: 'Proyectos IA',
        metricProjectsUnit: 'sistemas',
        metricFocusLabel: 'Foco Técnico',
        metricEducationLabel: 'Formación',
        pauseBg: 'Pausar fondo',
        resumeBg: 'Reanudar fondo',
      },
      about: {
        eyebrow: '01 // Sobre mí',
        title: 'Perfil técnico y perspectiva humana',
        card1Badge: 'Buenos Aires, AR',
        card1Title: 'Perfil Técnico',
        card1Body:
          'Graduado en Ciencia de Datos e IA (<strong class="text-heading font-semibold">IFTS N° 11</strong>) y cursando la Licenciatura en Ciencia de Datos (<strong class="text-heading font-semibold">UniCABA</strong>). Ubicado en Buenos Aires, Argentina.',
        card1Tag1: 'Técnico Superior en Data & IA',
        card1Tag2: 'Lic. Ciencia de Datos (En curso)',
        card2Badge: 'AI Training',
        card2Title: 'IA en Producción',
        card2Body:
          'Experiencia actual en entrenamiento, evaluación y anotación de modelos de IA (<strong class="text-heading font-semibold">Alignerr / DataAnnotation</strong>) y formación en <em class="text-cyan-token not-italic font-medium" lang="en">Generative AI</em> (Google Cloud) y <em class="text-violet-token not-italic font-medium">Computación Cuántica</em>.',
        card2Tag1: 'RLHF & Eval',
        card2Tag2: 'Google Cloud GenAI',
        card2Tag3: 'Quantum',
        card3Badge: 'Enfoque Práctico',
        card3Title: 'Resolución y Soporte',
        card3Body:
          'Años de trayectoria en soporte técnico y gestión (<strong class="text-heading font-semibold">Google Developers Group</strong>, <strong class="text-heading font-semibold">Canon Argentina</strong>), lo que me da una visión práctica orientada al usuario final.',
        card3Tag1: 'GDG',
        card3Tag2: 'Canon Argentina',
        card3Tag3: 'User-First',
        card4Badge: 'Lado Humano',
        card4Title: 'Más allá del código',
        card4Body:
          'Escritor de misterio y poesía, jugador de ajedrez y apasionado por la historia antigua y la criptografía.',
        card4Chip1: 'Misterio',
        card4Chip2: 'Ajedrez',
        card4Chip3: 'Historia',
        card4Chip4: 'Criptografía',
      },
      projects: {
        eyebrow: '02 // Proyectos Destacados',
        title: 'Sistemas de IA, Visión y Automatización',
        filterGroupAria: 'Filtrar proyectos por categoría',
        viewDetails: 'Ver detalles',
        viewDetailsOf: 'Ver detalles de',
        githubOf: 'de',
        opensNewTab: '(abre en pestaña nueva)',
        techOf: 'Tecnologías de',
        showingCount: (count, category) =>
          `Mostrando ${count} ${count === 1 ? 'proyecto' : 'proyectos'} en ${category}.`,
        modalCloseAria: 'Cerrar detalle del proyecto',
        modalHighlightsHeading: 'Arquitectura y puntos clave',
        modalStackHeading: 'Stack tecnológico',
        modalViewGithub: 'Ver en GitHub',
        modalViewRepoAria: 'Ver repositorio en GitHub de',
        modalCloseBtn: 'Cerrar',
        modalRepoProfileNote:
          'Apunta al perfil de GitHub (configurable con la URL directa del repo en js/data.js).',
        modalRepoDirectNote: 'Enlace directo al repositorio oficial en GitHub.',
      },
      trajectory: {
        eyebrow: '03 // Trayectoria',
        title: 'Evolución académica y profesional',
        m1Period: '2026 – Presente',
        m1Status: 'En curso',
        m1Title: 'Licenciatura en Ciencia de Datos (UniCABA) & AI Training',
        m1Body:
          'Cursando el Ciclo de Complementación Curricular y trabajando en proyectos de entrenamiento de IA (Alignerr).',
        m2Period: '2024 – 2026',
        m2Status: 'Graduado',
        m2Title: 'Tecnicatura Superior en Ciencia de Datos e IA (IFTS N° 11)',
        m2Body:
          'Graduado. Especialización en Python, SQL, Machine Learning, Computer Vision y Power BI.',
        m3Period: '2018 – 2022',
        m3Status: 'Comunidad & Web',
        m3Title: 'Google Developers Group',
        m3Body:
          'Soporte técnico remoto y asistencia administrativa para usuarios de web, YouTube y Blogger.',
        m4Period: '2014 – 2017',
        m4Status: 'Operaciones & Soporte',
        m4Title: 'Canon Argentina',
        m4Body: 'Asistencia administrativa, soporte al cliente y gestión de presupuestos.',
      },
      stack: {
        eyebrow: '04 // Stack Tecnológico',
        title: 'Herramientas agrupadas por dominio',
        d1Title: 'Lenguajes & Datos',
        d1Subtitle: 'Análisis, modelado y consultas',
        d2Title: 'IA & Computer Vision',
        d2Subtitle: 'Deep Learning, OCR y LLMs',
        d3Title: 'BI & Automatización',
        d3Subtitle: 'Pipelines, contenedores y dashboards',
      },
      contact: {
        eyebrow: '05 // Contacto',
        title: '¿Construimos algo inteligente juntos?',
        subtitle:
          'Disponible para colaborar en proyectos de <strong class="text-heading font-semibold">Data Science</strong>, <strong class="text-heading font-semibold">Computer Vision</strong>, sistemas <strong class="text-heading font-semibold">Multi-Agente con LLMs</strong> o automatización de flujos.',
        directEmailLabel: 'Email directo',
        copyEmail: 'Copiar Email',
        emailCopied: '¡Email copiado!',
        emailCopiedToast: (email) => `Email copiado: ${email}`,
        emailCopyFailToast: (email) => `No se pudo copiar automáticamente. Email: ${email}`,
        linkedinReady: 'Listo',
        linkedinToast: 'Espacio de LinkedIn listo: agrega tu URL en js/data.js (linkedinUrl).',
        formNameLabel: 'Nombre',
        formNamePlaceholder: 'Tu nombre o empresa',
        formEmailLabel: 'Email',
        formEmailPlaceholder: 'tu@email.com',
        formMessageLabel: 'Mensaje',
        formMessagePlaceholder: 'Cuéntame sobre tu proyecto, rol o idea de colaboración...',
        formSubmit: 'Preparar mensaje por correo',
        formError: 'Completa tu nombre, email y mensaje antes de enviar.',
        formSuccess:
          'Mensaje preparado. Se abrirá tu cliente de correo o puedes copiar el email directo.',
        formAnnounce: 'Mensaje preparado para envío por correo electrónico.',
        mailtoSubject: (name) => `Contacto desde portafolio — ${name}`,
        mailtoBody: (name, email, message) =>
          `Hola Emiliano,\n\nSoy ${name} (${email}).\n\n${message}\n`,
      },
      footer: {
        rights:
          '© 2026 <span class="text-heading font-medium">Emiliano José Francisco Orlando</span>. Todos los derechos reservados.',
        tagline: 'Data Science · Computer Vision · LLMs · Buenos Aires, AR',
        backToTopAria: 'Volver arriba',
      },
      announcements: {
        darkActivated: 'Modo oscuro activado.',
        lightActivated: 'Modo claro activado.',
        langChanged: 'Idioma cambiado a español.',
      },
    },

    en: {
      meta: {
        title: 'Emiliano José Francisco Orlando | Data Scientist & AI Specialist',
        description:
          'Professional portfolio of Emiliano José Francisco Orlando, Higher Technician in Data Science & AI and B.S. in Data Science student. Specialist in Computer Vision, LLMs, and Automation.',
      },
      nav: {
        skipLink: 'Skip to main content',
        homeAria: 'Home — Emiliano Orlando',
        primaryAria: 'Primary',
        mobileAria: 'Mobile',
        about: 'About',
        projects: 'Projects',
        trajectory: 'Journey',
        stack: 'Stack',
        stackFull: 'Tech Stack',
        contact: 'Contact',
        openMenu: 'Open navigation menu',
        closeMenu: 'Close navigation menu',
        themeLightShort: 'Light',
        themeLightAria: 'Switch to light mode',
        themeDarkShort: 'Dark',
        themeDarkAria: 'Switch to dark mode',
        langSwitchShort: 'ES',
        langSwitchAria: 'Cambiar idioma a español',
      },
      hero: {
        status: 'Buenos Aires, Argentina · Data Science & AI',
        subtitle:
          'I transform complex data and AI models into functional systems — from aerial drone computer vision to multi-agent architectures and workflow automation.',
        ctaProjects: 'Explore Projects',
        metricProjectsLabel: 'AI Projects',
        metricProjectsUnit: 'systems',
        metricFocusLabel: 'Core Focus',
        metricEducationLabel: 'Education',
        pauseBg: 'Pause background',
        resumeBg: 'Resume background',
      },
      about: {
        eyebrow: '01 // About Me',
        title: 'Technical profile & human perspective',
        card1Badge: 'Buenos Aires, AR',
        card1Title: 'Technical Profile',
        card1Body:
          'Graduate in Data Science & AI (<strong class="text-heading font-semibold">IFTS N° 11</strong>) and currently pursuing a B.S. in Data Science (<strong class="text-heading font-semibold">UniCABA</strong>). Based in Buenos Aires, Argentina.',
        card1Tag1: 'Higher Tech. in Data & AI',
        card1Tag2: 'B.S. Data Science (In Progress)',
        card2Badge: 'AI Training',
        card2Title: 'AI in Production',
        card2Body:
          'Hands-on experience training, evaluating, and annotating AI models (<strong class="text-heading font-semibold">Alignerr / DataAnnotation</strong>), plus training in <em class="text-cyan-token not-italic font-medium">Generative AI</em> (Google Cloud) and <em class="text-violet-token not-italic font-medium">Quantum Computing</em>.',
        card2Tag1: 'RLHF & Eval',
        card2Tag2: 'Google Cloud GenAI',
        card2Tag3: 'Quantum',
        card3Badge: 'Practical Focus',
        card3Title: 'Problem Solving & Support',
        card3Body:
          'Years of experience in technical support and operations (<strong class="text-heading font-semibold">Google Developers Group</strong>, <strong class="text-heading font-semibold">Canon Argentina</strong>), giving me a pragmatic, end-user-oriented mindset.',
        card3Tag1: 'GDG',
        card3Tag2: 'Canon Argentina',
        card3Tag3: 'User-First',
        card4Badge: 'Human Side',
        card4Title: 'Beyond the Code',
        card4Body:
          'Mystery and poetry writer, chess player, and enthusiast of ancient history and cryptography.',
        card4Chip1: 'Mystery',
        card4Chip2: 'Chess',
        card4Chip3: 'History',
        card4Chip4: 'Cryptography',
      },
      projects: {
        eyebrow: '02 // Featured Projects',
        title: 'AI, Vision & Automation Systems',
        filterGroupAria: 'Filter projects by category',
        viewDetails: 'View details',
        viewDetailsOf: 'View details of',
        githubOf: 'for',
        opensNewTab: '(opens in a new tab)',
        techOf: 'Technologies used in',
        showingCount: (count, category) =>
          `Showing ${count} ${count === 1 ? 'project' : 'projects'} in ${category}.`,
        modalCloseAria: 'Close project details',
        modalHighlightsHeading: 'Architecture & key highlights',
        modalStackHeading: 'Tech stack',
        modalViewGithub: 'View on GitHub',
        modalViewRepoAria: 'View GitHub repository for',
        modalCloseBtn: 'Close',
        modalRepoProfileNote:
          'Links to GitHub profile (configurable with the direct repo URL in js/data.js).',
        modalRepoDirectNote: 'Direct link to the official GitHub repository.',
      },
      trajectory: {
        eyebrow: '03 // Journey',
        title: 'Academic & professional evolution',
        m1Period: '2026 – Present',
        m1Status: 'In Progress',
        m1Title: 'B.S. in Data Science (UniCABA) & AI Training',
        m1Body:
          'Pursuing the Bachelor’s degree completion cycle while working on AI model training projects (Alignerr).',
        m2Period: '2024 – 2026',
        m2Status: 'Graduated',
        m2Title: 'Higher Technical Degree in Data Science & AI (IFTS N° 11)',
        m2Body:
          'Graduated. Specialized in Python, SQL, Machine Learning, Computer Vision, and Power BI.',
        m3Period: '2018 – 2022',
        m3Status: 'Community & Web',
        m3Title: 'Google Developers Group',
        m3Body:
          'Remote technical support and administrative assistance for Web, YouTube, and Blogger users.',
        m4Period: '2014 – 2017',
        m4Status: 'Operations & Support',
        m4Title: 'Canon Argentina',
        m4Body: 'Administrative assistance, customer support, and budget management.',
      },
      stack: {
        eyebrow: '04 // Tech Stack',
        title: 'Tools grouped by domain',
        d1Title: 'Languages & Data',
        d1Subtitle: 'Analysis, modeling & querying',
        d2Title: 'AI & Computer Vision',
        d2Subtitle: 'Deep Learning, OCR & LLMs',
        d3Title: 'BI & Automation',
        d3Subtitle: 'Pipelines, containers & dashboards',
      },
      contact: {
        eyebrow: '05 // Contact',
        title: 'Let’s build something intelligent together?',
        subtitle:
          'Available to collaborate on <strong class="text-heading font-semibold">Data Science</strong>, <strong class="text-heading font-semibold">Computer Vision</strong>, <strong class="text-heading font-semibold">LLM Multi-Agent</strong> systems, or workflow automation projects.',
        directEmailLabel: 'Direct email',
        copyEmail: 'Copy Email',
        emailCopied: 'Email copied!',
        emailCopiedToast: (email) => `Email copied: ${email}`,
        emailCopyFailToast: (email) => `Could not copy automatically. Email: ${email}`,
        linkedinReady: 'Ready',
        linkedinToast: 'LinkedIn slot ready: add your URL in js/data.js (linkedinUrl).',
        formNameLabel: 'Name',
        formNamePlaceholder: 'Your name or company',
        formEmailLabel: 'Email',
        formEmailPlaceholder: 'you@email.com',
        formMessageLabel: 'Message',
        formMessagePlaceholder: 'Tell me about your project, role, or collaboration idea...',
        formSubmit: 'Prepare email message',
        formError: 'Please fill in your name, email, and message before sending.',
        formSuccess:
          'Message ready. Your email client will open, or you can copy the direct email.',
        formAnnounce: 'Email draft prepared for sending.',
        mailtoSubject: (name) => `Portfolio inquiry — ${name}`,
        mailtoBody: (name, email, message) =>
          `Hi Emiliano,\n\nI'm ${name} (${email}).\n\n${message}\n`,
      },
      footer: {
        rights:
          '© 2026 <span class="text-heading font-medium">Emiliano José Francisco Orlando</span>. All rights reserved.',
        tagline: 'Data Science · Computer Vision · LLMs · Buenos Aires, AR',
        backToTopAria: 'Back to top',
      },
      announcements: {
        darkActivated: 'Dark mode enabled.',
        lightActivated: 'Light mode enabled.',
        langChanged: 'Language switched to English.',
      },
    },
  };

  const CATEGORIES = [
    { id: 'todos', label: { es: 'Todos', en: 'All' } },
    { id: 'computer-vision', label: { es: 'Computer Vision', en: 'Computer Vision' } },
    { id: 'ia-agentes', label: { es: 'IA & Agentes', en: 'AI & Agents' } },
    { id: 'automatizacion', label: { es: 'Automatización', en: 'Automation' } },
  ];

  const PROJECTS = [
    {
      id: 'cowtrack',
      title: 'Cowtrack',
      accent: 'cyan',
      categories: ['computer-vision'],
      stack: ['Python', 'OpenCV', 'Roboflow'],
      repoUrl: 'https://github.com/emilianorlando-collab/cow-tracker-mvp',
      visualType: 'drone-grid',
      i18n: {
        es: {
          subtitle: 'Computer Vision & Drones',
          badge: 'Computer Vision',
          metrics: ['Online & Offline', 'Video Aéreo / Drones', 'Re-ID & Mapeo'],
          summary:
            'Sistema de detección, conteo, re-identificación y mapeo de ganado a partir de imágenes y video aéreo de drones, diseñado para operar tanto online como offline.',
          highlights: [
            'Detección y conteo automatizado sobre capturas aéreas de alta variabilidad lumínica y altitud.',
            'Módulo de re-identificación visual para evitar duplicación de cabezas en barridos consecutivos.',
            'Arquitectura híbrida preparada para inferencia en campo sin conectividad constante (modo offline) y sincronización posterior.',
          ],
        },
        en: {
          subtitle: 'Computer Vision & Drones',
          badge: 'Computer Vision',
          metrics: ['Online & Offline', 'Aerial Drone Video', 'Re-ID & Mapping'],
          summary:
            'Livestock detection, counting, re-identification, and mapping system built from aerial drone imagery and video, engineered to operate both online and offline.',
          highlights: [
            'Automated detection and counting across aerial footage with high lighting and altitude variability.',
            'Visual re-identification module to prevent duplicate livestock counts across consecutive flight passes.',
            'Hybrid architecture built for field inference without constant connectivity (offline mode) and later sync.',
          ],
        },
      },
    },
    {
      id: 'autonews',
      title: 'AutoNews',
      accent: 'violet',
      categories: ['automatizacion', 'ia-agentes'],
      stack: ['n8n', 'JavaScript', 'Gemini API', 'Gmail API', 'Docker'],
      repoUrl: 'https://github.com/emilianorlando-collab/AutoNews',
      visualType: 'pipeline',
      i18n: {
        es: {
          subtitle: 'Automatización con IA',
          badge: 'Automatización · IA',
          metrics: ['Self-Hosted Docker', 'RSS → Gemini → Gmail', '100% Automatizado'],
          summary:
            'Pipeline self-hosted en n8n que ingiere feeds RSS, normaliza datos con JavaScript, genera resúmenes inteligentes con Google Gemini y los envía automáticamente vía Gmail API.',
          highlights: [
            'Ingesta programada de múltiples fuentes RSS con deduplicación y limpieza de payloads en JavaScript.',
            'Síntesis estructurada de noticias mediante prompts optimizados sobre Google Gemini API.',
            'Despliegue reproducible en contenedor Docker con entrega autenticada por OAuth2 vía Gmail API.',
          ],
        },
        en: {
          subtitle: 'AI Automation',
          badge: 'Automation · AI',
          metrics: ['Self-Hosted Docker', 'RSS → Gemini → Gmail', '100% Automated'],
          summary:
            'Self-hosted n8n pipeline that ingests RSS feeds, normalizes payloads with JavaScript, generates smart summaries using Google Gemini, and delivers them automatically via Gmail API.',
          highlights: [
            'Scheduled ingestion across multiple RSS feeds with deduplication and payload cleanup in JavaScript.',
            'Structured news synthesis using tailored prompts on Google Gemini API.',
            'Reproducible Docker container deployment with OAuth2-authenticated delivery via Gmail API.',
          ],
        },
      },
    },
    {
      id: 'dorabella-cipher-ai',
      title: 'Dorabella Cipher AI',
      accent: 'violet',
      categories: ['ia-agentes'],
      stack: ['Python', 'Google GenAI', 'Multi-Agent Systems'],
      repoUrl: 'https://github.com/emilianorlando-collab/dorabella_ai_decoder',
      visualType: 'multi-agent',
      i18n: {
        es: {
          subtitle: 'Sistema Multi-Agente',
          badge: 'IA & Agentes',
          metrics: ['4 Agentes Autónomos', 'Gemini 2.5 Flash', 'Criptoanálisis'],
          summary:
            'Arquitectura de 4 agentes autónomos en Python utilizando google-genai (Gemini 2.5 Flash) para criptoanálisis y evaluación de hipótesis de rotación dinámica sobre el famoso cifrado de Edward Elgar.',
          highlights: [
            'Orquestación colaborativa de 4 agentes especializados: análisis de frecuencias, generador de hipótesis, validador lingüístico y síntesis crítica.',
            'Evaluación sistemática de esquemas de rotación dinámica sobre los 87 símbolos del cifrado histórico de 1897.',
            'Implementación modular con el SDK oficial google-genai aprovechando la baja latencia de Gemini 2.5 Flash.',
          ],
        },
        en: {
          subtitle: 'Multi-Agent System',
          badge: 'AI & Agents',
          metrics: ['4 Autonomous Agents', 'Gemini 2.5 Flash', 'Cryptanalysis'],
          summary:
            '4-agent autonomous architecture in Python powered by google-genai (Gemini 2.5 Flash) for cryptanalysis and dynamic rotation hypothesis evaluation on Edward Elgar’s famous cipher.',
          highlights: [
            'Collaborative orchestration of 4 specialized agents: frequency analysis, hypothesis generation, linguistic validation, and critical synthesis.',
            'Systematic testing of dynamic rotation schemes across the 87 symbols of the historic 1897 cipher.',
            'Modular implementation with the official google-genai SDK leveraging Gemini 2.5 Flash low latency.',
          ],
        },
      },
    },
    {
      id: 'golden-ratio-detector',
      title: 'Golden Ratio & Fibonacci Detector',
      accent: 'cyan',
      categories: ['computer-vision'],
      stack: ['Python', 'OpenCV'],
      repoUrl: 'https://github.com/emilianorlando-collab/golden-ratio-fibonacci-detector',
      visualType: 'fibonacci',
      i18n: {
        es: {
          subtitle: 'Visión Geométrica en Arte',
          badge: 'Computer Vision',
          metrics: ['φ ≈ 1.618', 'Espirales de Fibonacci', 'Análisis de Arte'],
          summary:
            'Proyecto de visión por computadora enfocado en la detección geométrica de la proporción áurea y espirales de Fibonacci aplicada a obras de arte (Mona Lisa).',
          highlights: [
            'Extracción de contornos, bordes y puntos estructurales clave para ajustar superposiciones de rectángulos áureos.',
            'Cálculo geométrico de espirales logarítmicas de Fibonacci parametrizadas por escala y orientación.',
            'Visualización analítica sobre obras clásicas como la Mona Lisa para validar relaciones compositivas.',
          ],
        },
        en: {
          subtitle: 'Geometric Vision in Art',
          badge: 'Computer Vision',
          metrics: ['φ ≈ 1.618', 'Fibonacci Spirals', 'Artwork Analysis'],
          summary:
            'Computer vision project focused on geometric detection of the golden ratio and Fibonacci spirals applied to classical artworks (Mona Lisa).',
          highlights: [
            'Contour, edge, and structural landmark extraction to align golden rectangle overlays.',
            'Geometric computation of logarithmic Fibonacci spirals parameterized by scale and orientation.',
            'Analytical visual overlays on classical masterpieces such as the Mona Lisa to evaluate compositional ratios.',
          ],
        },
      },
    },
    {
      id: 'ocr-invoice-benchmark',
      title: 'OCR Invoice Parser Benchmark',
      accent: 'cyan',
      categories: ['computer-vision', 'automatizacion'],
      stack: ['Python', 'EasyOCR', 'PyTesseract', 'OpenCV'],
      repoUrl: 'https://github.com/emilianorlando-collab/ocr-invoice-parser-benchmark',
      visualType: 'ocr-scan',
      i18n: {
        es: {
          subtitle: 'Extracción Documental & CV',
          badge: 'Computer Vision · OCR',
          metrics: ['EasyOCR vs PyTesseract', 'Gaussian Blur + Otsu', 'Benchmark Documental'],
          summary:
            'Evaluación y pipeline de extracción de datos de facturas comparando EasyOCR y PyTesseract mediante preprocesamiento de imágenes (desenfoque gaussiano y umbralización de Otsu).',
          highlights: [
            'Preprocesamiento determinístico con OpenCV: escala de grises, desenfoque gaussiano y umbralización adaptativa de Otsu.',
            'Comparativa controlada de precisión y tiempos de inferencia entre EasyOCR (deep learning) y PyTesseract.',
            'Estructuración de campos críticos de facturación para automatizar carga administrativa y auditoría.',
          ],
        },
        en: {
          subtitle: 'Document Extraction & CV',
          badge: 'Computer Vision · OCR',
          metrics: ['EasyOCR vs PyTesseract', 'Gaussian Blur + Otsu', 'Document Benchmark'],
          summary:
            'Benchmark and invoice data extraction pipeline comparing EasyOCR and PyTesseract with image preprocessing (Gaussian blur and Otsu thresholding).',
          highlights: [
            'Deterministic OpenCV preprocessing: grayscale conversion, Gaussian blur, and Otsu thresholding.',
            'Controlled accuracy and inference-time comparison between EasyOCR (deep learning) and PyTesseract.',
            'Structured parsing of key billing fields to automate administrative data entry and auditing.',
          ],
        },
      },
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
    I18N,
    CATEGORIES,
    PROJECTS,
    getVisual,
  };
})();
