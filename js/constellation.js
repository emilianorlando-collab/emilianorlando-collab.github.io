/**
 * Constelación Neuronal Interactiva en Canvas HTML5 (60fps).
 * - Reacciona suavemente al puntero conectando sinapsis dinámicas.
 * - Escala adaptativamente según el viewport y devicePixelRatio (cap 2x).
 * - Se pausa automáticamente fuera de pantalla o al cambiar de pestaña.
 * - Respeta prefers-reduced-motion y expone control de pausa/reanudación (WCAG 2.2.2).
 */

window.NeuralConstellation = (() => {
  function init(canvas, toggleBtn) {
    if (!canvas) return null;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return null;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const darkSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    let prefersReduced = reducedMotionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    let isHeroVisible = true;
    let isUserPaused = prefersReduced;

    const pointer = {
      x: null,
      y: null,
      active: false,
      radius: 175,
    };

    const PALETTES = {
      dark: {
        cyan: '56, 189, 248',   // #38BDF8
        violet: '129, 140, 248', // #818CF8
        lineAlpha: 0.28,
        pointerAlpha: 0.52,
        glowAlpha: 0.22,
      },
      light: {
        cyan: '2, 132, 199',    // #0284C7
        violet: '79, 70, 229',  // #4F46E5
        lineAlpha: 0.22,
        pointerAlpha: 0.42,
        glowAlpha: 0.16,
      },
    };

    const CONFIG = {
      connectionDist: 145,
      baseSpeed: 0.32,
    };

    function getActivePalette() {
      const meta = document.querySelector('meta[name="color-scheme"]')?.content;
      const isDark =
        meta === 'dark' || (meta !== 'light' && darkSchemeQuery.matches);
      return isDark ? PALETTES.dark : PALETTES.light;
    }

    function createParticles() {
      const area = width * height;
      const count = Math.max(28, Math.min(82, Math.floor(area / 14500)));
      particles = Array.from({ length: count }, (_, idx) => {
        const isViolet = idx % 3 === 0;
        const angle = Math.random() * Math.PI * 2;
        const speed = CONFIG.baseSpeed * (0.45 + Math.random() * 0.9);
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.4 + Math.random() * 1.9,
          role: isViolet ? 'violet' : 'cyan',
          alpha: 0.45 + Math.random() * 0.45,
        };
      });
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(320, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      drawFrame(false);
    }

    function updateParticles() {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active && pointer.x !== null && pointer.y !== null) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const maxR = pointer.radius;
          if (distSq > 1 && distSq < maxR * maxR) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / maxR) * 0.032;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Amortiguación suave para mantener movimiento orgánico estable
        p.vx *= 0.992;
        p.vy *= 0.992;

        // Mantener velocidad mínima para evitar congelamiento total
        const speed = Math.hypot(p.vx, p.vy);
        if (speed < 0.14) {
          const factor = 0.14 / (speed || 0.001);
          p.vx *= factor;
          p.vy *= factor;
        } else if (speed > 1.35) {
          const factor = 1.35 / speed;
          p.vx *= factor;
          p.vy *= factor;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Rebote suave en bordes con pequeño margen
        if (p.x < -10) {
          p.x = -10;
          p.vx = Math.abs(p.vx);
        } else if (p.x > width + 10) {
          p.x = width + 10;
          p.vx = -Math.abs(p.vx);
        }
        if (p.y < -10) {
          p.y = -10;
          p.vy = Math.abs(p.vy);
        } else if (p.y > height + 10) {
          p.y = height + 10;
          p.vy = -Math.abs(p.vy);
        }
      }
    }

    function drawFrame(advance = true) {
      if (advance) {
        updateParticles();
      }

      ctx.clearRect(0, 0, width, height);

      const palette = getActivePalette();
      const maxDist = CONFIG.connectionDist;
      const maxDistSq = maxDist * maxDist;

      // Conexiones entre nodos
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const aColor = palette[a.role];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const opacity = (1 - Math.sqrt(distSq) / maxDist) * palette.lineAlpha;
            ctx.strokeStyle = `rgba(${aColor}, ${opacity.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Conexiones reactivas hacia el puntero
        if (pointer.active && pointer.x !== null && pointer.y !== null) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const pRadiusSq = pointer.radius * pointer.radius;
          if (distSq < pRadiusSq) {
            const opacity = (1 - Math.sqrt(distSq) / pointer.radius) * palette.pointerAlpha;
            ctx.strokeStyle = `rgba(${palette.cyan}, ${opacity.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Dibujo de nodos
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = `rgba(${palette[p.role]}, ${p.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Halo sutil en la posición del cursor
      if (pointer.active && pointer.x !== null && pointer.y !== null) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          56
        );
        glow.addColorStop(0, `rgba(${palette.cyan}, ${palette.glowAlpha})`);
        glow.addColorStop(1, `rgba(${palette.cyan}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 56, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      if (isUserPaused || !isHeroVisible || document.hidden) {
        rafId = null;
        return;
      }
      drawFrame(true);
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (rafId !== null || isUserPaused || !isHeroVisible || document.hidden) return;
      rafId = window.requestAnimationFrame(loop);
    }

    function stop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function updateToggleLabel() {
      if (!toggleBtn) return;
      const lang = document.documentElement.lang === 'en' ? 'en' : 'es';
      const dict = window.PortfolioData?.I18N?.[lang]?.hero;
      const pauseLabel = dict?.pauseBg || 'Pausar fondo';
      const resumeLabel = dict?.resumeBg || 'Reanudar fondo';

      const labelEl = toggleBtn.querySelector('[data-motion-label]');
      const pauseIcon = toggleBtn.querySelector('[data-icon-pause]');
      const playIcon = toggleBtn.querySelector('[data-icon-play]');
      if (labelEl) {
        labelEl.textContent = isUserPaused ? resumeLabel : pauseLabel;
      }
      if (pauseIcon && playIcon) {
        pauseIcon.classList.toggle('hidden', isUserPaused);
        playIcon.classList.toggle('hidden', !isUserPaused);
      }
    }

    // Eventos de puntero sobre la sección Hero
    const heroSection = canvas.parentElement;
    heroSection.addEventListener(
      'pointermove',
      (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
        if (isUserPaused) {
          // Incluso pausado no reanima automáticamente; respeta elección del usuario
          return;
        }
      },
      { passive: true }
    );

    heroSection.addEventListener(
      'pointerleave',
      () => {
        pointer.active = false;
        pointer.x = null;
        pointer.y = null;
      },
      { passive: true }
    );

    // Pausar cuando la sección Hero sale del viewport para ahorrar recursos
    if ('IntersectionObserver' in window) {
      const visibilityObserver = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0]?.isIntersecting ?? true;
          if (isHeroVisible) {
            start();
          } else {
            stop();
          }
        },
        { threshold: 0.05 }
      );
      visibilityObserver.observe(heroSection);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    // Reaccionar a cambios dinámicos de prefers-reduced-motion
    reducedMotionQuery.addEventListener('change', (e) => {
      prefersReduced = e.matches;
      isUserPaused = prefersReduced;
      updateToggleLabel();
      if (isUserPaused) {
        stop();
        drawFrame(false);
      } else {
        start();
      }
    });

    // Botón de pausa / reanudación (WCAG 2.2.2)
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        isUserPaused = !isUserPaused;
        updateToggleLabel();
        if (isUserPaused) {
          stop();
        } else {
          start();
        }
      });
    }

    // Redibujar inmediatamente cuando cambie el esquema de color o el idioma
    const handleSchemeUpdate = () => drawFrame(false);
    darkSchemeQuery.addEventListener('change', handleSchemeUpdate);
    window.addEventListener('themechange', handleSchemeUpdate);
    window.addEventListener('langchange', updateToggleLabel);

    let resizeTimer = null;
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 150);
      },
      { passive: true }
    );

    resize();
    updateToggleLabel();
    if (!isUserPaused) {
      start();
    }

    return { start, stop, redraw: handleSchemeUpdate };
  }

  return { init };
})();
