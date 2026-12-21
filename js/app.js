/**
 * Lógica interactiva principal del portafolio de Emiliano José Francisco Orlando.
 * Módulos: tema claro/oscuro sincronizado con color-scheme, navegación sticky + menú móvil,
 * filtros de proyectos, modal nativo <dialog> con fallbacks cross-browser, animaciones
 * de entrada (Intersection Observer), botón "Volver arriba" y acciones de contacto.
 */

(() => {
  'use strict';

  const { CONTACT_CONFIG, CATEGORIES, PROJECTS, getVisual } = window.PortfolioData;

  const elements = {
    navbar: document.getElementById('navbar'),
    themeToggle: document.getElementById('theme-toggle'),
    mobileToggle: document.getElementById('mobile-menu-toggle'),
    mobileMenu: document.getElementById('mobile-menu'),
    navLinks: Array.from(document.querySelectorAll('[data-nav-link]')),
    heroCanvas: document.getElementById('neural-canvas'),
    motionToggle: document.getElementById('toggle-constellation'),
    filterBar: document.getElementById('project-filters'),
    projectGrid: document.getElementById('projects-grid'),
    projectModal: document.getElementById('project-modal'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalFooterCloseBtn: document.getElementById('modal-footer-close'),
    modalVisual: document.getElementById('modal-visual'),
    modalBadge: document.getElementById('modal-badge'),
    modalTitle: document.getElementById('modal-project-title'),
    modalSubtitle: document.getElementById('modal-subtitle'),
    modalSummary: document.getElementById('modal-summary'),
    modalMetrics: document.getElementById('modal-metrics'),
    modalHighlights: document.getElementById('modal-highlights'),
    modalStack: document.getElementById('modal-stack'),
    modalRepoLink: document.getElementById('modal-repo-link'),
    modalRepoNote: document.getElementById('modal-repo-note'),
    backToTopBtn: document.getElementById('back-to-top'),
    copyEmailBtn: document.getElementById('copy-email-btn'),
    emailDisplay: document.getElementById('contact-email-display'),
    linkedinSlot: document.getElementById('linkedin-slot'),
    contactForm: document.getElementById('contact-form'),
    formStatus: document.getElementById('form-status'),
    toast: document.getElementById('toast-banner'),
    toastText: document.getElementById('toast-text'),
    liveRegion: document.getElementById('live-announcer'),
  };

  let activeCategory = 'todos';
  let toastTimeout = null;

  /* ========================================================================
     Utilidades: Escape HTML, Toast y Anunciador Accesible (aria-live)
     ======================================================================== */

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function announce(message) {
    if (!elements.liveRegion) return;
    elements.liveRegion.textContent = '';
    window.setTimeout(() => {
      elements.liveRegion.textContent = message;
    }, 50);
  }

  function showToast(message) {
    if (!elements.toast || !elements.toastText) return;
    elements.toastText.textContent = message;
    elements.toast.classList.add('is-visible');
    announce(message);

    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      elements.toast.classList.remove('is-visible');
    }, 3200);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* ========================================================================
     Selector de Tema Claro / Oscuro (sincronizado con <meta name="color-scheme">)
     ======================================================================== */

  function initThemeToggle() {
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    const darkSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function readStoredScheme() {
      try {
        const value = window.localStorage.getItem('color-scheme');
        return value === 'light' || value === 'dark' ? value : null;
      } catch {
        return null;
      }
    }

    function getResolvedScheme() {
      const content = colorSchemeMeta?.content;
      if (content === 'light' || content === 'dark') return content;
      return darkSchemeQuery.matches ? 'dark' : 'light';
    }

    function syncThemeChrome() {
      const resolved = getResolvedScheme();
      if (themeColorMeta) {
        themeColorMeta.content = resolved === 'dark' ? '#0B0F19' : '#F4F7FB';
      }
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: resolved } }));
    }

    function applyScheme(value) {
      if (colorSchemeMeta) {
        colorSchemeMeta.content = value || 'light dark';
      }
      syncThemeChrome();
    }

    elements.themeToggle?.addEventListener('click', () => {
      const current = getResolvedScheme();
      const target = current === 'dark' ? 'light' : 'dark';
      const system = darkSchemeQuery.matches ? 'dark' : 'light';

      // Si coincide con la preferencia actual del SO, eliminamos el override para volver a seguir al sistema
      const nextStored = target === system ? null : target;

      try {
        if (nextStored) {
          window.localStorage.setItem('color-scheme', nextStored);
        } else {
          window.localStorage.removeItem('color-scheme');
        }
      } catch {
        // Incluso si el almacenamiento está bloqueado, aplicamos el cambio en la sesión actual
      }

      applyScheme(nextStored ?? 'light dark');
      announce(target === 'dark' ? 'Modo oscuro activado.' : 'Modo claro activado.');
    });

    // Sincronizar si el usuario cambia el tema desde otra pestaña
    window.addEventListener('storage', (event) => {
      if (event.key !== 'color-scheme' && event.key !== null) return;
      applyScheme(readStoredScheme() ?? 'light dark');
    });

    // Actualizar barra del navegador y canvas si cambia el tema del sistema (sin borrar un override guardado)
    darkSchemeQuery.addEventListener('change', syncThemeChrome);

    syncThemeChrome();
  }

  /* ========================================================================
     Detección confiable de salida top-layer para <dialog> (Firefox/Safari)
     ======================================================================== */

  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    window.getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = window.getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  async function closeProjectModal() {
    const dialog = elements.projectModal;
    if (!dialog || !dialog.open) return;

    if (!supportsTopLayerExit()) {
      if (dialog.hasAttribute('data-closing')) return;
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 450)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }

    dialog.close();
  }

  /* ========================================================================
     Modal de Proyecto (<dialog> nativo)
     ======================================================================== */

  function openProjectModal(projectId) {
    const project = PROJECTS.find((item) => item.id === projectId);
    const dialog = elements.projectModal;
    if (!project || !dialog) return;

    dialog.removeAttribute('data-closing');

    const isViolet = project.accent === 'violet';
    elements.modalVisual.innerHTML = getVisual(project.visualType, 'modal');
    elements.modalBadge.textContent = project.badge;
    elements.modalBadge.className = `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-tech font-medium ${
      isViolet ? 'badge-violet' : 'badge-cyan'
    }`;

    elements.modalTitle.textContent = project.title;
    elements.modalSubtitle.textContent = project.subtitle;
    elements.modalSummary.textContent = project.summary;

    elements.modalMetrics.innerHTML = project.metrics
      .map(
        (metric) => `
        <li class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg surface-chip text-xs font-mono-tech text-heading">
          <span class="w-1.5 h-1.5 rounded-full" style="background-color: var(${
            isViolet ? '--accent-violet' : '--accent-cyan'
          })" aria-hidden="true"></span>
          ${escapeHtml(metric)}
        </li>`
      )
      .join('');

    elements.modalHighlights.innerHTML = project.highlights
      .map(
        (point) => `
        <li class="flex items-start gap-2.5 text-sm text-body leading-relaxed">
          <i data-lucide="check-circle-2" class="w-4 h-4 mt-0.5 shrink-0 ${
            isViolet ? 'text-violet-token' : 'text-cyan-token'
          }" aria-hidden="true"></i>
          <span>${escapeHtml(point)}</span>
        </li>`
      )
      .join('');

    elements.modalStack.innerHTML = project.stack
      .map(
        (tech) => `
        <li class="px-3 py-1 rounded-md text-xs font-mono-tech surface-chip text-cyan-token">
          ${escapeHtml(tech)}
        </li>`
      )
      .join('');

    elements.modalRepoLink.href = project.repoUrl;
    elements.modalRepoLink.setAttribute('aria-label', `Ver repositorio en GitHub de ${project.title}`);
    elements.modalRepoNote.textContent =
      project.repoUrl === CONTACT_CONFIG.githubUrl
        ? 'Apunta al perfil de GitHub (configurable con la URL directa del repo en js/data.js).'
        : 'Enlace directo al repositorio oficial en GitHub.';

    refreshIcons();
    dialog.showModal();
  }

  function initDialogBehavior() {
    const dialog = elements.projectModal;
    if (!dialog) return;

    elements.modalCloseBtn?.addEventListener('click', () => {
      closeProjectModal();
    });

    elements.modalFooterCloseBtn?.addEventListener('click', () => {
      closeProjectModal();
    });

    dialog.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeProjectModal();
      }
    });

    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
      dialog.removeAttribute('data-closing');
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) {
          closeProjectModal();
        }
        pressedOutside = false;
      });
    }
  }

  /* ========================================================================
     Galería de Proyectos y Filtros Interactivos
     ======================================================================== */

  function getFilteredProjects(categoryId) {
    if (categoryId === 'todos') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(categoryId));
  }

  function renderFilters() {
    if (!elements.filterBar) return;

    elements.filterBar.innerHTML = CATEGORIES.map((cat) => {
      const count = getFilteredProjects(cat.id).length;
      const isActive = cat.id === activeCategory;
      return `
        <button
          type="button"
          class="filter-btn inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium cursor-pointer"
          data-filter="${escapeHtml(cat.id)}"
          aria-pressed="${isActive ? 'true' : 'false'}"
        >
          <span>${escapeHtml(cat.label)}</span>
          <span class="font-mono-tech text-xs px-1.5 py-0.5 rounded-full ${
            isActive ? 'badge-cyan' : 'surface-chip text-muted-token'
          }">${count}</span>
        </button>
      `;
    }).join('');
  }

  function renderProjects(shouldAnnounce = false) {
    if (!elements.projectGrid) return;
    const filtered = getFilteredProjects(activeCategory);

    elements.projectGrid.innerHTML = filtered
      .map((project, index) => {
        const isViolet = project.accent === 'violet';
        const cardAccentClass = isViolet ? 'glass-card-violet' : '';
        const badgeClass = isViolet ? 'badge-violet' : 'badge-cyan';

        const stackHtml = project.stack
          .map(
            (tech) => `
            <li class="px-2.5 py-1 rounded-md text-xs font-mono-tech surface-chip">
              ${escapeHtml(tech)}
            </li>`
          )
          .join('');

        return `
          <article
            class="glass-card glass-card-interactive ${cardAccentClass} rounded-2xl overflow-hidden flex flex-col justify-between group"
            style="animation-delay: ${index * 45}ms"
          >
            <div>
              <!-- Encabezado visual técnico SVG -->
              <div class="relative h-28 surface-visual overflow-hidden">
                ${getVisual(project.visualType, 'card')}
                <span class="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-medium backdrop-blur-md ${badgeClass}">
                  ${escapeHtml(project.badge)}
                </span>
              </div>

              <!-- Cuerpo conciso de alto impacto -->
              <div class="p-6">
                <div class="mb-2">
                  <h3 class="font-display text-xl font-bold text-heading group-hover:text-[var(--accent-cyan-text)] transition-colors">
                    ${escapeHtml(project.title)}
                  </h3>
                  <p class="font-mono-tech text-xs text-muted-token mt-0.5">
                    ${escapeHtml(project.subtitle)}
                  </p>
                </div>

                <p class="text-sm text-body leading-relaxed mt-3">
                  ${escapeHtml(project.summary)}
                </p>

                <ul class="flex flex-wrap gap-1.5 mt-4" role="list" aria-label="Tecnologías de ${escapeHtml(project.title)}">
                  ${stackHtml}
                </ul>
              </div>
            </div>

            <!-- Acciones claras sin enlaces duplicados -->
            <div class="px-6 pb-6 pt-3 flex items-center justify-between gap-3 border-t border-token mt-auto">
              <button
                type="button"
                data-open-project="${escapeHtml(project.id)}"
                aria-label="Ver detalles de ${escapeHtml(project.title)}"
                class="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-token hover:opacity-80 transition-opacity cursor-pointer py-1"
              >
                <span>Ver detalles</span>
                <i data-lucide="arrow-up-right" class="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true"></i>
              </button>

              <a
                href="${escapeHtml(project.repoUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-tech surface-chip-interactive"
              >
                <i data-lucide="github" class="w-3.5 h-3.5" aria-hidden="true"></i>
                <span>GitHub</span>
                <span class="visually-hidden"> de ${escapeHtml(project.title)} (abre en pestaña nueva)</span>
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    refreshIcons();

    if (shouldAnnounce) {
      const catObj = CATEGORIES.find((c) => c.id === activeCategory);
      const label = catObj ? catObj.label : activeCategory;
      announce(`Mostrando ${filtered.length} ${filtered.length === 1 ? 'proyecto' : 'proyectos'} en ${label}.`);
    }
  }

  function initProjectsSection() {
    renderFilters();
    renderProjects(false);

    elements.filterBar?.addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-filter]');
      if (!btn) return;
      const nextCat = btn.getAttribute('data-filter');
      if (!nextCat || nextCat === activeCategory) return;

      activeCategory = nextCat;
      renderFilters();
      renderProjects(true);
    });

    elements.projectGrid?.addEventListener('click', (event) => {
      const trigger = event.target.closest('button[data-open-project]');
      if (!trigger) return;
      const projectId = trigger.getAttribute('data-open-project');
      if (projectId) {
        openProjectModal(projectId);
      }
    });
  }

  /* ========================================================================
     Animaciones de Entrada al Scroll (Intersection Observer)
     ======================================================================== */

  function initScrollReveals() {
    const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    if (!prefersMotion || !('IntersectionObserver' in window)) return;

    const targets = document.querySelectorAll('.reveal');
    if (targets.length === 0) return;

    document.documentElement.classList.add('js-reveal-ready');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     Navbar Sticky, Sección Activa, Menú Móvil y Botón "Volver arriba"
     ======================================================================== */

  function initNavigationAndScroll() {
    const updateScrollUI = () => {
      const y = window.scrollY;
      elements.navbar?.classList.toggle('is-scrolled', y > 24);
      elements.backToTopBtn?.classList.toggle('is-visible', y > 420);
    };

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    elements.backToTopBtn?.addEventListener('click', () => {
      const smooth = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      window.scrollTo({
        top: 0,
        behavior: smooth ? 'smooth' : 'auto',
      });
    });

    const setMobileMenuOpen = (isOpen) => {
      if (!elements.mobileMenu || !elements.mobileToggle) return;
      elements.mobileMenu.classList.toggle('hidden', !isOpen);
      elements.mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      elements.mobileToggle.setAttribute(
        'aria-label',
        isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
      const iconOpen = elements.mobileToggle.querySelector('[data-menu-open]');
      const iconClose = elements.mobileToggle.querySelector('[data-menu-close]');
      iconOpen?.classList.toggle('hidden', isOpen);
      iconClose?.classList.toggle('hidden', !isOpen);
    };

    elements.mobileToggle?.addEventListener('click', () => {
      const currentlyOpen = elements.mobileToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!currentlyOpen);
    });

    elements.mobileMenu?.addEventListener('click', (event) => {
      if (event.target.closest('a[href^="#"]')) {
        setMobileMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (
        event.key === 'Escape' &&
        elements.mobileToggle?.getAttribute('aria-expanded') === 'true'
      ) {
        setMobileMenuOpen(false);
        elements.mobileToggle.focus();
      }
    });

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if ('IntersectionObserver' in window && sections.length > 0) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            elements.navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${id}`;
              if (isMatch) {
                link.setAttribute('aria-current', 'location');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          });
        },
        {
          rootMargin: '-25% 0px -60% 0px',
          threshold: 0,
        }
      );

      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  /* ========================================================================
     Contacto: Copiar Email, Slot de LinkedIn y Formulario Interactivo
     ======================================================================== */

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    temp.remove();
    return ok;
  }

  function initContactSection() {
    if (elements.emailDisplay) {
      elements.emailDisplay.textContent = CONTACT_CONFIG.email;
    }

    elements.copyEmailBtn?.addEventListener('click', async () => {
      try {
        await copyText(CONTACT_CONFIG.email);
        const label = elements.copyEmailBtn.querySelector('[data-copy-label]');
        if (label) {
          label.textContent = '¡Email copiado!';
          window.setTimeout(() => {
            label.textContent = 'Copiar Email';
          }, 2200);
        }
        showToast(`Email copiado: ${CONTACT_CONFIG.email}`);
      } catch {
        showToast(`No se pudo copiar automáticamente. Email: ${CONTACT_CONFIG.email}`);
      }
    });

    if (elements.linkedinSlot) {
      if (CONTACT_CONFIG.linkedinUrl) {
        elements.linkedinSlot.innerHTML = `
          <a
            href="${escapeHtml(CONTACT_CONFIG.linkedinUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl surface-chip-interactive font-medium text-sm"
          >
            <i data-lucide="linkedin" class="w-4 h-4 text-violet-token" aria-hidden="true"></i>
            <span>LinkedIn</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5 text-muted-token" aria-hidden="true"></i>
          </a>`;
      } else {
        elements.linkedinSlot.innerHTML = `
          <button
            type="button"
            id="linkedin-placeholder-btn"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl surface-chip-interactive border-dashed font-medium text-sm cursor-pointer"
          >
            <i data-lucide="linkedin" class="w-4 h-4 text-violet-token" aria-hidden="true"></i>
            <span>LinkedIn</span>
            <span class="font-mono-tech text-[11px] px-1.5 py-0.5 rounded badge-violet">Listo</span>
          </button>`;

        document.getElementById('linkedin-placeholder-btn')?.addEventListener('click', () => {
          showToast('Espacio de LinkedIn listo: agrega tu URL en js/data.js (linkedinUrl).');
        });
      }
      refreshIcons();
    }

    elements.contactForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(elements.contactForm);
      const name = String(formData.get('name') || '').trim();
      const senderEmail = String(formData.get('email') || '').trim();
      const message = String(formData.get('message') || '').trim();

      if (!name || !senderEmail || !message) {
        if (elements.formStatus) {
          elements.formStatus.className =
            'mt-3 flex items-center gap-2 text-sm text-rose-500 bg-rose-500/10 border border-rose-500/35 rounded-xl px-3.5 py-2.5';
          elements.formStatus.innerHTML = `
            <i data-lucide="alert-circle" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
            <span>Completa tu nombre, email y mensaje antes de enviar.</span>`;
          refreshIcons();
        }
        return;
      }

      const subject = encodeURIComponent(`Contacto desde portafolio — ${name}`);
      const body = encodeURIComponent(
        `Hola Emiliano,\n\nSoy ${name} (${senderEmail}).\n\n${message}\n`
      );
      const mailtoUrl = `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;

      if (elements.formStatus) {
        elements.formStatus.className =
          'mt-3 flex items-center gap-2 text-sm badge-emerald rounded-xl px-3.5 py-2.5';
        elements.formStatus.innerHTML = `
          <i data-lucide="check-circle-2" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
          <span>Mensaje preparado. Se abrirá tu cliente de correo o puedes copiar el email directo.</span>`;
        refreshIcons();
      }

      announce('Mensaje preparado para envío por correo electrónico.');
      window.location.href = mailtoUrl;
      elements.contactForm.reset();
    });
  }

  /* ========================================================================
     Inicialización
     ======================================================================== */

  function bootstrap() {
    refreshIcons();
    initThemeToggle();
    if (window.NeuralConstellation && elements.heroCanvas) {
      window.NeuralConstellation.init(elements.heroCanvas, elements.motionToggle);
    }
    initProjectsSection();
    initDialogBehavior();
    initScrollReveals();
    initNavigationAndScroll();
    initContactSection();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
