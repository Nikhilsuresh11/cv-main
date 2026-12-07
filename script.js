/* ====================================================
   NIKHIL R — SYSTEMS
   Script: Animations, nav, interactions
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ========== Smooth scroll for anchor links ==========
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        closeMobileMenu();
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });

  // ========== Navbar scroll effect ==========
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ========== Mobile menu toggle ==========
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');

  function closeMobileMenu() {
    if (mobileToggle && mobileMenu) {
      mobileToggle.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // ========== Theme Toggle ==========
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      }

      if (!reduceMotion) {
        const maskInners = document.querySelectorAll('.mask-inner');
        maskInners.forEach(inner => {
          inner.style.animation = 'none';
          void inner.offsetWidth;
          inner.style.animation = '';
        });
      }
    });
  }

  // ========== Scroll Velocity Marquee ==========
  const velocityRows = document.querySelectorAll('.scroll-velocity-row');
  if (velocityRows.length > 0 && !reduceMotion) {
    let lastScrollY = window.scrollY;
    let targetVelocity = 0;
    let currentVelocity = 0;
    let marqueeRaf = 0;
    let marqueeVisible = true;

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      targetVelocity = delta * 0.15;
      lastScrollY = currentScrollY;
    }, { passive: true });

    const wrapper = document.querySelector('.scroll-velocity-wrapper');
    if (wrapper) {
      const marqueeIO = new IntersectionObserver(([entry]) => {
        marqueeVisible = entry.isIntersecting && document.visibilityState === 'visible';
        if (marqueeVisible && !marqueeRaf) marqueeRaf = requestAnimationFrame(animateAll);
      }, { threshold: 0.01 });
      marqueeIO.observe(wrapper);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        marqueeVisible = false;
      }
    });

    const rowState = Array.from(velocityRows).map(row => {
      const inner = row.querySelector('.scroll-velocity-inner');
      const spans = inner ? inner.querySelectorAll('span') : [];
      if (!spans.length) return null;
      const direction = parseFloat(row.getAttribute('data-direction')) || 1;
      const baseSpeed = parseFloat(row.getAttribute('data-speed')) || 1.5;
      let spanWidth = spans[0].offsetWidth;
      let position = direction === 1 ? -spanWidth : 0;
      window.addEventListener('resize', () => {
        spanWidth = spans[0].offsetWidth;
      }, { passive: true });
      return { inner, direction, baseSpeed, getSpanWidth: () => spanWidth, get position() { return position; }, set position(v) { position = v; } };
    }).filter(Boolean);

    function animateAll() {
      marqueeRaf = 0;
      if (!marqueeVisible) return;

      currentVelocity += (targetVelocity - currentVelocity) * 0.1;
      targetVelocity *= 0.9;

      rowState.forEach(state => {
        const spanWidth = state.getSpanWidth();
        let moveBy = state.direction * state.baseSpeed;
        moveBy += state.direction * Math.abs(currentVelocity) * 2;
        state.position += moveBy;

        if (state.position > 0) state.position -= spanWidth;
        else if (state.position < -spanWidth) state.position += spanWidth;

        state.inner.style.transform = `translate3d(${state.position}px, 0, 0)`;
      });

      marqueeRaf = requestAnimationFrame(animateAll);
    }

    marqueeRaf = requestAnimationFrame(animateAll);
  }

  // ========== Commit Grid ==========
  const commitGrid = document.getElementById('commit-grid');
  const commitTitle = document.getElementById('commit-title');
  if (commitGrid && commitTitle) {
    const totalCols = 19;
    const totalRows = 7;

    const patterns = [
      {
        title: '2023',
        grid: [
          '    #   #  #       ',
          '    ## ##  #       ',
          '    # # #  #       ',
          '    #   #  #       ',
          '    #   #  #       ',
          '    #   #  #       ',
          '    #   #  ####    '
        ]
      },
      {
        title: '2024',
        grid: [
          '  #   # #    ###   ',
          '  ##  # #    #  #  ',
          '  # # # #    #  #  ',
          '  #  ## #    ###   ',
          '  #   # #    #     ',
          '  #   # #    #     ',
          '  #   # #### #     '
        ]
      },
      {
        title: '2025',
        grid: [
          '  #    #    #   #  ',
          '  #    #    ## ##  ',
          '  #    #    # # #  ',
          '  #    #    #   #  ',
          '  #    #    #   #  ',
          '  #    #    #   #  ',
          '  #### #### #   #  '
        ]
      },
      {
        title: '2026',
        grid: [
          '     ###    ###    ',
          '    #   #    #     ',
          '    #   #    #     ',
          '    #####    #     ',
          '    #   #    #     ',
          '    #   #    #     ',
          '    #   #   ###    '
        ]
      }
    ];

    let currentPatternIdx = 0;
    const dots = [];
    for (let c = 0; c < totalCols; c++) {
      dots[c] = [];
      for (let r = 0; r < totalRows; r++) {
        const dot = document.createElement('div');
        dot.className = 'commit-dot';
        commitGrid.appendChild(dot);
        dots[c][r] = dot;
      }
    }

    function renderPattern(index) {
      const pattern = patterns[index];
      commitTitle.textContent = pattern.title;

      for (let c = 0; c < totalCols; c++) {
        for (let r = 0; r < totalRows; r++) {
          const char = pattern.grid[r][c];
          const dot = dots[c][r];
          if (char === '#') {
            dot.className = 'commit-dot active';
          } else {
            dot.className = Math.random() < 0.05 ? 'commit-dot active' : 'commit-dot';
          }
        }
      }
    }

    renderPattern(0);
    if (!reduceMotion) {
      setInterval(() => {
        currentPatternIdx = (currentPatternIdx + 1) % patterns.length;
        renderPattern(currentPatternIdx);
      }, 3000);
    }
  }

  // ========== Intersection Observer — Reveal animations ==========
  const revealElements = document.querySelectorAll(
    '.hero-card, .hero-headline, .hero-footer, ' +
    '.big-heading, .metric-card, .capability, .validate-row, ' +
    '.process-heading, .process-step, .process-banner, ' +
    '.product-card, .stack-section, .research-card, ' +
    '.contact-left, .contact-right, .detail-block, ' +
    '.achieve-panel, .achievements-lead, .cardA, .cardB'
  );

  if (reduceMotion) {
    revealElements.forEach(el => el.classList.add('visible'));
  } else {
    revealElements.forEach(el => {
      if (!el.classList.contains('achieve-panel')) el.classList.add('reveal');
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const siblings = Array.from(entry.target.parentElement.children).filter(
          child => child.classList.contains('reveal') || child.classList.contains('achieve-panel')
        );
        const index = siblings.indexOf(entry.target);
        const delay = Math.min(index * 80, 400);

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  }

  // Scroll-driven entry fallback for browsers without animation-timeline
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    !reduceMotion
  ) {
    // IntersectionObserver above already covers reveal; kept as explicit fallback path.
  }

  // ========== Animated counter for metrics ==========
  const metricNumbers = document.querySelectorAll('.metric-number');
  if (metricNumbers.length && !reduceMotion) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    metricNumbers.forEach(el => counterObserver.observe(el));
  }

  function animateCounter(el) {
    const numberMatch = el.childNodes[0].textContent.trim();
    const target = parseInt(numberMatch, 10);
    if (isNaN(target)) return;

    const duration = 1200;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) * (1 - progress);
      el.childNodes[0].textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ========== Hover parallax on hero headline ==========
  const heroHeadline = document.querySelector('.hero-headline h1');
  if (heroHeadline && window.matchMedia('(hover: hover)').matches && !reduceMotion) {
    const heroSection = document.querySelector('.hero-section');
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroHeadline.style.transform = `translate(${x * 6}px, ${y * 4}px)`;
    });

    heroSection.addEventListener('mouseleave', () => {
      heroHeadline.style.transform = 'translate(0, 0)';
      heroHeadline.style.transition = 'transform 0.5s ease';
      setTimeout(() => {
        heroHeadline.style.transition = '';
      }, 500);
    });
  }

  // ========== Active nav link on scroll ==========
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-center a:not(.nav-brand):not(.nav-cta)');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
        });
      }
    });
  }, { passive: true });
});
