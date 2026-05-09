(() => {
  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clamp = (num, min, max) => Math.min(Math.max(num, min), max);

  function bootLoader() {
    const loader = qs('#loader');
    const progress = qs('#loaderProgress');
    if (!loader) return;
    if (prefersReduced) {
      loader.classList.add('is-hidden');
      return;
    }
    let value = 8;
    const timer = window.setInterval(() => {
      value = Math.min(value + Math.random() * 17, 100);
      if (progress) progress.style.width = `${value}%`;
      if (value >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => loader.classList.add('is-hidden'), 360);
      }
    }, 120);
    window.setTimeout(() => loader.classList.add('is-hidden'), 2300);
  }

  function initClock() {
    const node = qs('#localClock');
    if (!node) return;
    const render = () => {
      node.textContent = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date()) + ' IST';
    };
    render();
    window.setInterval(render, 30000);
  }

  function initMobileNav() {
    const toggle = qs('#mobileToggle');
    const panel = qs('#mobilePanel');
    if (!toggle || !panel) return;
    toggle.addEventListener('click', () => {
      const open = panel.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    qsa('a', panel).forEach((link) => {
      link.addEventListener('click', () => {
        panel.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initCursor() {
    if (!window.matchMedia('(pointer: fine)').matches || prefersReduced) return;
    const dot = qs('.cursor-dot');
    const ring = qs('.cursor-ring');
    if (!dot || !ring) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    window.addEventListener('pointermove', (event) => {
      x = event.clientX;
      y = event.clientY;
      dot.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(tick);
    };
    tick();
    qsa('a, button, .magnetic, .project-button, .liquid-card').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-active'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
    });
  }

  function initMagnetic() {
    if (!window.matchMedia('(pointer: fine)').matches || prefersReduced) return;
    qsa('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (event) => {
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.16}px, ${y * 0.22}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  }

  function initLiquidCards() {
    qsa('.liquid-card, .timeline-card, .service-card, .achievement-card, .contact-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x}%`);
        card.style.setProperty('--my', `${y}%`);
      });
    });
  }

  function initTilt() {
    if (!window.matchMedia('(pointer: fine)').matches || prefersReduced) return;
    qsa('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `rotateX(${clamp(-py * 9, -8, 8)}deg) rotateY(${clamp(px * 10, -9, 9)}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = 'rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  const projectData = {
    audit360: {
      title: 'Audit360 Portal',
      eyebrow: 'Angular 16 enterprise interface',
      copy: 'A responsive enterprise platform shaped around reusable Angular components, SCSS architecture, dense dashboard workflows, and maintainable UI patterns.',
      tags: ['Angular 16', 'SCSS', 'Enterprise UI', 'Responsive'],
      metric: 'portal.architecture()'
    },
    digilocker: {
      title: 'DigiLocker',
      eyebrow: 'Government digital services UI',
      copy: 'Responsive frontend implementation for a high-trust government platform, with attention to accessibility, device coverage, and cross-browser polish.',
      tags: ['Government', 'Responsive', 'Accessibility', 'Frontend'],
      metric: 'citizen.service.ui()'
    },
    sidbi: {
      title: 'SIDBI',
      eyebrow: 'Accessible frontend components',
      copy: 'Optimized frontend components for enterprise-grade journeys, focusing on UI consistency, accessibility-minded implementation, and performance-aware layouts.',
      tags: ['WCAG', 'Components', 'Performance', 'Enterprise'],
      metric: 'component.library()'
    },
    vertel: {
      title: 'Vertel Portal',
      eyebrow: 'Telecom dashboard experience',
      copy: 'Angular-based portal and dashboard development for complex operational data, built with modular views and responsive interaction states.',
      tags: ['Angular', 'Dashboard', 'API UI', 'Portal'],
      metric: 'telecom.dashboard()'
    },
    ux4g: {
      title: 'UX4G Government Platforms',
      eyebrow: 'Accessibility-focused platforms',
      copy: 'Responsive government applications with accessibility-oriented implementation, scalable UI structure, and cross-functional design/back-end collaboration.',
      tags: ['UX4G', 'A11y', 'Responsive', 'Government'],
      metric: 'a11y.first()'
    },
    apaar: {
      title: 'APAAR Education Portal',
      eyebrow: 'Education platform frontend',
      copy: 'Frontend development with responsive SCSS architecture and reusable interface decisions for education-sector platform workflows.',
      tags: ['Education', 'SCSS', 'Responsive', 'UI Architecture'],
      metric: 'education.portal()'
    },
    nixi: {
      title: 'NIXI & IndiaIGF',
      eyebrow: 'WordPress responsive platforms',
      copy: 'Responsive WordPress-based web platforms combining UI design experience, frontend implementation, content flexibility, and cross-device layout tuning.',
      tags: ['WordPress', 'Responsive', 'UI Design', 'Web Platforms'],
      metric: 'wp.platforms()'
    }
  };

  function initProjects() {
    const buttons = qsa('[data-project]');
    const screen = qs('#projectScreen');
    if (!buttons.length || !screen) return;
    const title = qs('#projectTitle');
    const eyebrow = qs('#projectEyebrow');
    const copy = qs('#projectCopy');
    const tags = qs('#projectTags');
    const metric = qs('#projectMetric');

    const setProject = (key) => {
      const data = projectData[key];
      if (!data) return;
      buttons.forEach((button) => button.classList.toggle('is-active', button.dataset.project === key));
      screen.style.opacity = '0.35';
      screen.style.transform = 'translateY(10px)';
      window.setTimeout(() => {
        if (title) title.textContent = data.title;
        if (eyebrow) eyebrow.textContent = data.eyebrow;
        if (copy) copy.textContent = data.copy;
        if (metric) metric.textContent = data.metric;
        if (tags) tags.innerHTML = data.tags.map((tag) => `<span class="tag">${tag}</span>`).join('');
        screen.style.opacity = '1';
        screen.style.transform = 'translateY(0)';
      }, prefersReduced ? 0 : 170);
    };

    buttons.forEach((button) => button.addEventListener('click', () => setProject(button.dataset.project)));
    setProject('audit360');
  }

  function initContactForm() {
    const form = qs('#contactForm');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const message = String(formData.get('message') || '').trim();
      const subject = encodeURIComponent(`Portfolio inquiry${name ? ` from ${name}` : ''}`);
      const body = encodeURIComponent(`Hi Ershad,\n\n${message || 'I would like to discuss a frontend / Angular opportunity.'}\n\n${email ? `Reply email: ${email}\n` : ''}${name ? `Name: ${name}\n` : ''}`);
      window.location.href = `mailto:ershadalam92@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  function initGsap() {
    if (prefersReduced || !window.gsap) {
      qsa('[data-reveal]').forEach((el) => el.classList.add('revealed'));
      qsa('.skill-fill').forEach((bar) => { bar.style.width = `${bar.dataset.skill || 88}%`; });
      return;
    }
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    gsap.from('.hero-kicker', { y: 22, opacity: 0, duration: .7, delay: .25, ease: 'power3.out' });
    gsap.from('.hero-title span', { yPercent: 110, opacity: 0, duration: .9, stagger: .08, delay: .38, ease: 'power4.out' });
    gsap.from('.hero-lede, .hero-cta, .hero-stats', { y: 26, opacity: 0, duration: .8, stagger: .12, delay: .72, ease: 'power3.out' });
    gsap.from('.visual-shell', { rotateY: -10, rotateX: 8, y: 44, opacity: 0, duration: 1.1, delay: .5, ease: 'power3.out' });
    gsap.to('.visual-shell', { y: -18, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.float-terminal', { y: 28, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.float-chip', { y: -24, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    qsa('[data-reveal]').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: .8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 84%' }
      });
    });

    qsa('.skill-fill').forEach((bar) => {
      gsap.to(bar, {
        width: `${bar.dataset.skill || 88}%`,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: bar, start: 'top 86%' }
      });
    });

    const timeline = qs('.timeline-wrap');
    const progress = qs('.timeline-progress');
    if (timeline && progress) {
      gsap.to(progress, {
        height: '100%',
        ease: 'none',
        scrollTrigger: { trigger: timeline, start: 'top 68%', end: 'bottom 70%', scrub: true }
      });
    }

    qsa('.timeline-card, .achievement-card, .service-card').forEach((card, index) => {
      gsap.from(card, {
        y: 38,
        opacity: 0,
        duration: .7,
        delay: (index % 3) * .06,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 86%' }
      });
    });
  }

  function initActiveNav() {
    const links = qsa('.nav-link[href^="#"]');
    const sections = links
      .map((link) => qs(link.getAttribute('href')))
      .filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 });
    sections.forEach((section) => observer.observe(section));
  }

  window.addEventListener('DOMContentLoaded', () => {
    bootLoader();
    initClock();
    initMobileNav();
    initCursor();
    initMagnetic();
    initLiquidCards();
    initTilt();
    initProjects();
    initContactForm();
    initGsap();
    initActiveNav();
  });
})();
