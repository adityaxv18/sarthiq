(() => {
  'use strict';

  const CONTACT_ENDPOINT = 'https://formspree.io/f/mgaypbjb';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('#site-header');
  const navShell = document.querySelector('#nav-shell');
  const menuButton = document.querySelector('.menu-trigger');
  const megaMenu = document.querySelector('#services-menu');
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const mobileMenu = document.querySelector('#mobile-menu');
  const contactDialog = document.querySelector('#contact-dialog');
  const caseDialog = document.querySelector('#case-dialog');
  const lightboxDialog = document.querySelector('#lightbox-dialog');
  const lightboxContent = document.querySelector('#lightbox-content');
  const contactForm = document.querySelector('#contact-form');
  const formStatus = document.querySelector('#form-status');

  document.body.classList.add('js-enabled');
  document.querySelector('#current-year').textContent = String(new Date().getFullYear());

  const themeToggle = document.querySelector('.theme-toggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
  const applyTheme = (theme, persist = false) => {
    document.documentElement.dataset.theme = theme;
    const dark = theme === 'dark';
    if (themeIcon) themeIcon.textContent = dark ? '☀' : '☾';
    themeToggle?.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
    themeToggle?.setAttribute('title', `Switch to ${dark ? 'light' : 'dark'} mode`);
    themeMeta?.setAttribute('content', dark ? '#101a15' : '#FAF7EF');
    if (persist) {
      try { localStorage.setItem('sarthiq-theme', theme); } catch { /* Storage can be disabled. */ }
    }
  };
  applyTheme(document.documentElement.dataset.theme || (colorScheme.matches ? 'dark' : 'light'));
  themeToggle?.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });
  colorScheme.addEventListener?.('change', (event) => {
    try { if (!localStorage.getItem('sarthiq-theme')) applyTheme(event.matches ? 'dark' : 'light'); } catch { applyTheme(event.matches ? 'dark' : 'light'); }
  });

  const socialMenuButton = document.querySelector('.social-menu-trigger');
  const socialMenu = document.querySelector('#social-menu');

  const setMenu = (open) => {
    menuButton?.setAttribute('aria-expanded', String(open));
    if (megaMenu) megaMenu.hidden = !open;
    if (open && socialMenu && !socialMenu.hidden) {
      socialMenu.hidden = true;
      socialMenuButton?.setAttribute('aria-expanded', 'false');
    }
  };

  const setSocialMenu = (open) => {
    socialMenuButton?.setAttribute('aria-expanded', String(open));
    if (socialMenu) socialMenu.hidden = !open;
    if (open && megaMenu && !megaMenu.hidden) {
      megaMenu.hidden = true;
      menuButton?.setAttribute('aria-expanded', 'false');
    }
  };

  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  socialMenuButton?.addEventListener('click', () => {
    setSocialMenu(socialMenuButton.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('click', (event) => {
    if (megaMenu && !megaMenu.hidden && !event.target.closest('.nav-services')) setMenu(false);
    if (socialMenu && !socialMenu.hidden && !event.target.closest('.nav-social')) setSocialMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMenu(false);
      setSocialMenu(false);
    }
  });

  mobileToggle?.addEventListener('click', () => {
    const open = mobileToggle.getAttribute('aria-expanded') !== 'true';
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.hidden = !open;
  });

  // The hero cluster is directly manipulable with pointer, touch, or keyboard.
  const heroCluster = document.querySelector('#hero-cluster');
  if (heroCluster) {
    let clusterDrag = null;
    let clusterRotationX = 0;
    let clusterRotationY = 0;
    const renderClusterRotation = () => {
      heroCluster.style.setProperty('--cluster-rx', `${clusterRotationX.toFixed(1)}deg`);
      heroCluster.style.setProperty('--cluster-ry', `${clusterRotationY.toFixed(1)}deg`);
    };
    heroCluster.addEventListener('pointerdown', (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      clusterDrag = { x: event.clientX, y: event.clientY };
      heroCluster.classList.add('is-dragging');
      heroCluster.setPointerCapture(event.pointerId);
    });
    heroCluster.addEventListener('pointermove', (event) => {
      if (!clusterDrag) return;
      const dx = event.clientX - clusterDrag.x;
      const dy = event.clientY - clusterDrag.y;
      clusterDrag = { x: event.clientX, y: event.clientY };
      clusterRotationY = Math.max(-18, Math.min(18, clusterRotationY + dx * 0.28));
      clusterRotationX = Math.max(-14, Math.min(14, clusterRotationX - dy * 0.22));
      renderClusterRotation();
    });
    const endClusterDrag = () => {
      clusterDrag = null;
      heroCluster.classList.remove('is-dragging');
    };
    heroCluster.addEventListener('pointerup', endClusterDrag);
    heroCluster.addEventListener('pointercancel', endClusterDrag);
    heroCluster.addEventListener('lostpointercapture', endClusterDrag);
    heroCluster.addEventListener('keydown', (event) => {
      const step = event.shiftKey ? 8 : 4;
      if (event.key === 'ArrowLeft') clusterRotationY = Math.max(-18, clusterRotationY - step);
      else if (event.key === 'ArrowRight') clusterRotationY = Math.min(18, clusterRotationY + step);
      else if (event.key === 'ArrowUp') clusterRotationX = Math.min(14, clusterRotationX + step);
      else if (event.key === 'ArrowDown') clusterRotationX = Math.max(-14, clusterRotationX - step);
      else return;
      event.preventDefault();
      renderClusterRotation();
    });
  }

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.hidden = true;
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.setAttribute('aria-label', 'Open navigation menu');
    });
  });

  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  document.querySelectorAll('[data-open-contact]').forEach((button) => {
    button.addEventListener('click', () => {
      setMenu(false);
      setSocialMenu(false);
      if (mobileMenu) mobileMenu.hidden = true;
      mobileToggle?.setAttribute('aria-expanded', 'false');
      if (caseDialog.open) caseDialog.close();
      if (!contactDialog.open) contactDialog.showModal();
      document.body.classList.add('dialog-open');
      const service = button.dataset.serviceSelect;
      if (service) contactForm.elements.service.value = `${service} — ${service === 'Build' ? 'Digital products & engineering' : service === 'Design' ? 'Brand & visual identity' : service === 'Create' ? 'Content & production' : 'Marketing & automation'}`;
    });
  });

  document.querySelectorAll('.dialog-close').forEach((button) => {
    button.addEventListener('click', () => button.closest('dialog')?.close());
  });

  [contactDialog, caseDialog, lightboxDialog].forEach((dialog) => {
    dialog?.addEventListener('close', () => {
      if (!contactDialog.open && !caseDialog.open) document.body.classList.remove('dialog-open');
    });
    dialog?.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  contactForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    formStatus.className = 'form-status field-wide';
    formStatus.textContent = '';

    if (!contactForm.reportValidity()) return;

    const payload = new FormData(contactForm);
    if (contactForm.elements.email?.value) payload.set('_replyto', contactForm.elements.email.value);

    const submitButton = contactForm.querySelector('[type="submit"]');
    submitButton.disabled = true;
    submitButton.setAttribute('aria-busy', 'true');
    submitButton.firstChild.textContent = 'Sending… ';
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        const detail = result?.errors?.map((error) => error.message).filter(Boolean).join(' ');
        throw new Error(detail || `Request failed (${response.status})`);
      }
      formStatus.textContent = 'Your enquiry was sent. Thank you for getting in touch.';
      formStatus.classList.add('is-success');
      contactForm.reset();
    } catch (error) {
      formStatus.textContent = error instanceof TypeError
        ? 'We could not connect to the enquiry service. Check your connection and try again.'
        : error.message || 'We could not send your enquiry. Please try again later.';
      formStatus.classList.add('is-error');
    } finally {
      submitButton.disabled = false;
      submitButton.removeAttribute('aria-busy');
      submitButton.firstChild.textContent = 'Send enquiry ';
    }
  });

  const serviceItems = [...document.querySelectorAll('.service-item')];
  const servicePreview = document.querySelector('#service-preview');
  const serviceList = document.querySelector('#service-list');
  const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Move preview onto body so no section overflow/stacking context can clip it.
  if (servicePreview && pointerFine) document.body.append(servicePreview);

  let previewFrame = 0;
  let activeService = null;
  let previewVisible = false;
  const previewTarget = { x: 0, y: 0, rot: 0 };
  const previewCurrent = { x: 0, y: 0, rot: 0, scale: 0.88 };

  const computePreviewTarget = (clientX, clientY) => {
    const pad = 28;
    const cardW = 268;
    const cardH = 208;
    const openLeft = clientX + cardW + pad + 24 > window.innerWidth;
    const tx = openLeft ? clientX - cardW - pad : clientX + pad;
    const ty = Math.max(90, Math.min(clientY - cardH * 0.5, window.innerHeight - cardH - 20));
    previewTarget.x = Math.max(16, Math.min(tx, window.innerWidth - cardW - 16));
    previewTarget.y = ty;
  };

  const renderPreview = () => {
    previewFrame = 0;
    if (!servicePreview) return;
    const prevX = previewCurrent.x;
    const ease = 0.16;
    previewCurrent.x += (previewTarget.x - previewCurrent.x) * ease;
    previewCurrent.y += (previewTarget.y - previewCurrent.y) * ease;
    const vx = previewTarget.x - prevX;
    previewTarget.rot = Math.max(-7, Math.min(7, vx * 0.08));
    previewCurrent.rot += (previewTarget.rot - previewCurrent.rot) * 0.14;
    const targetScale = previewVisible ? 1 : 0.88;
    previewCurrent.scale += (targetScale - previewCurrent.scale) * 0.18;

    servicePreview.style.transform =
      `translate3d(${previewCurrent.x.toFixed(1)}px, ${previewCurrent.y.toFixed(1)}px, 0) ` +
      `rotate(${previewCurrent.rot.toFixed(2)}deg) scale(${previewCurrent.scale.toFixed(3)})`;

    const remaining =
      Math.abs(previewTarget.x - previewCurrent.x) +
      Math.abs(previewTarget.y - previewCurrent.y) +
      Math.abs(previewTarget.rot - previewCurrent.rot) +
      Math.abs(targetScale - previewCurrent.scale) * 40;
    if (previewVisible || remaining > 0.4) {
      previewFrame = requestAnimationFrame(renderPreview);
    }
  };

  const setServicePreview = (service, visible, snap = false) => {
    if (!servicePreview || !pointerFine) return;
    if (service) servicePreview.dataset.active = service;
    previewVisible = visible;
    servicePreview.classList.toggle('is-visible', visible);
    if (snap) {
      previewCurrent.x = previewTarget.x;
      previewCurrent.y = previewTarget.y;
    }
    if (!previewFrame && !prefersReducedMotion) previewFrame = requestAnimationFrame(renderPreview);
    else if (prefersReducedMotion && visible) {
      servicePreview.style.transform = `translate3d(${previewTarget.x.toFixed(1)}px, ${previewTarget.y.toFixed(1)}px, 0)`;
    }
  };

  serviceList?.addEventListener('pointerleave', () => {
    if (!pointerFine) return;
    activeService = null;
    setServicePreview(null, false);
  });

  serviceItems.forEach((item) => {
    const trigger = item.querySelector('.service-trigger');
    const detail = item.querySelector('.service-detail');
    const service = item.dataset.service;
    const setExpanded = (expanded) => {
      trigger.setAttribute('aria-expanded', String(expanded));
      detail.hidden = !expanded;
      item.classList.toggle('is-expanded', expanded);
      if (expanded) {
        serviceItems.forEach((other) => {
          if (other !== item) {
            other.querySelector('.service-trigger').setAttribute('aria-expanded', 'false');
            other.querySelector('.service-detail').hidden = true;
            other.classList.remove('is-expanded');
          }
        });
      }
    };

    trigger.addEventListener('click', () => setExpanded(trigger.getAttribute('aria-expanded') !== 'true'));
    trigger.addEventListener('focus', () => {
      if (!pointerFine) return;
      const r = trigger.getBoundingClientRect();
      computePreviewTarget(r.right - 290, r.top + r.height * 0.5);
      activeService = service;
      setServicePreview(service, true, !previewVisible);
    });
    trigger.addEventListener('blur', () => {
      if (!pointerFine) return;
      activeService = null;
      setServicePreview(null, false);
    });
    item.addEventListener('pointerenter', (event) => {
      if (!pointerFine || event.pointerType === 'touch') return;
      const firstShow = !previewVisible;
      activeService = service;
      computePreviewTarget(event.clientX, event.clientY);
      setServicePreview(service, true, firstShow);
    });
    item.addEventListener('pointermove', (event) => {
      if (!pointerFine || event.pointerType === 'touch') return;
      if (activeService !== service) {
        activeService = service;
        servicePreview.dataset.active = service;
      }
      computePreviewTarget(event.clientX, event.clientY);
      if (!previewVisible) setServicePreview(service, true, true);
      else if (!previewFrame && !prefersReducedMotion) previewFrame = requestAnimationFrame(renderPreview);
    });
  });

  const projectData = {
    'doctor-portal': {
      title: 'Doctor Portal', category: 'Healthcare · Digital platform', status: 'Portfolio reference · details pending confirmation',
      problem: 'The supplied reference identifies fragmented appointment sheets and patient record folders as the problem context.',
      solution: 'A unified web application concept for appointment scheduling and patient records, based on the supplied reference.',
      features: 'Search, an appointment timeline and structured patient history. Final feature scope and delivery status require confirmation.',
      visual: 'visual-doctor'
    },
    'sarthiq-store': {
      title: 'SARTHIQ Store', category: 'E-commerce · Clothing storefront', status: 'Live site',
      problem: 'A modern online clothing store experience that keeps browsing, filtering, and checkout clean and fast.',
      solution: 'A live storefront web app deployed at sarthiq-store.vercel.app/#shop.',
      features: 'Shop catalog, collection browsing, filtering, shopping cart, and checkout flow.',
      visual: 'visual-store',
      liveUrl: 'https://sarthiq-store.vercel.app/#shop'
    },
    pawcare: {
      title: 'PawCare', category: 'Animal healthcare · Web & mobile', status: 'GitHub · Live site',
      problem: 'Bridging the gap between farmers/owners and veterinary service providers with scattered care records and bookings.',
      solution: 'An integrated animal service platform built with Flutter (Web & Mobile) and a backend service, hosted on GitHub Pages.',
      features: 'Real-time booking, GPS-based tracking, professional profile management, and animal healthcare records.',
      visual: 'visual-paw',
      repoUrl: 'https://github.com/Dev-Santo44/animal-service-platform',
      liveUrl: 'https://dev-santo44.github.io/animal-service-platform/'
    },
    'preference-ai': {
      title: 'PreferenceAI', category: 'AI & ML · Preference system', status: 'GitHub · Live site',
      problem: 'Generic recommendation experiences can be repetitive and hard to tune to user preferences.',
      solution: 'A preference system web app built and deployed on Vercel with source available on GitHub.',
      features: 'Interactive preference-based recommendations and web interface hosted at prefrence-system.vercel.app.',
      visual: 'visual-ai',
      repoUrl: 'https://github.com/Dev-Santo44/prefrence_system',
      liveUrl: 'https://prefrence-system.vercel.app'
    },
    'smart-pricing': {
      title: 'Smart Pricing Dashboard', category: 'B2B SaaS · Price intelligence', status: 'GitHub · Live site',
      problem: 'Manual competitor price tracking and pricing recommendations slow down B2B teams.',
      solution: 'Smart Price Intelligence — a B2B platform for automated competitor price analysis and recommendation.',
      features: 'Automated competitor price monitoring, pricing analysis, and recommendation workflow powered by Python.',
      visual: 'visual-pricing',
      repoUrl: 'https://github.com/Dev-Santo44/smart-price-intelligence',
      liveUrl: 'https://smart-price-intelligence-6j4a.vercel.app/'
    },
    sfms: {
      title: 'SFMS File Manager', category: 'Enterprise software · Java', status: 'GitHub · Live site',
      problem: 'Teams need structured, centralized file management and organization across workflows.',
      solution: 'Smart File Management System built with Java and deployed on Vercel with Docker/Railway support.',
      features: 'File browsing, organization, backend API, and containerized deployment configuration.',
      visual: 'visual-sfms',
      repoUrl: 'https://github.com/Dev-Santo44/smart_file_management_system',
      liveUrl: 'https://smart-file-management-system.vercel.app'
    }
  };

  const openCase = (key) => {
    const data = projectData[key];
    if (!data || !caseDialog) return;
    document.querySelector('#case-category').textContent = `${data.category} · ${data.status}`;
    document.querySelector('#case-title').textContent = data.title;
    document.querySelector('#case-overview').textContent = data.problem;
    document.querySelector('#case-challenge').textContent = data.solution;
    document.querySelector('#case-objectives').textContent = data.features;

    const source = document.querySelector(`.project-open[data-case-open="${key}"] .project-visual`);
    const visual = document.querySelector('#case-dialog-visual');
    visual.replaceChildren();
    if (source) visual.append(source.cloneNode(true));
    const repoLink = document.querySelector('#case-repo-link');
    if (repoLink) {
      if (data.repoUrl) {
        repoLink.href = data.repoUrl;
        repoLink.hidden = false;
      } else {
        repoLink.hidden = true;
        repoLink.removeAttribute('href');
      }
    }
    const liveLink = document.querySelector('#case-live-link');
    if (liveLink) {
      if (data.liveUrl) {
        liveLink.href = data.liveUrl;
        liveLink.hidden = false;
      } else {
        liveLink.hidden = true;
        liveLink.removeAttribute('href');
      }
    }
    if (!caseDialog.open) caseDialog.showModal();
    document.body.classList.add('dialog-open');
  };

  document.querySelectorAll('[data-case-open]').forEach((button) => {
    button.addEventListener('click', () => openCase(button.dataset.caseOpen));
  });

  const openLightbox = () => {
    const projectVisual = document.querySelector('#case-dialog-visual .project-visual');
    if (!projectVisual || !lightboxDialog || !lightboxContent) return;
    lightboxContent.replaceChildren(projectVisual.cloneNode(true));
    if (!lightboxDialog.open) lightboxDialog.showModal();
    document.body.classList.add('dialog-open');
  };

  document.querySelector('#case-dialog-visual')?.addEventListener('click', openLightbox);
  document.querySelector('#case-dialog-visual')?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLightbox();
    }
  });

  const pointerOrbit = document.querySelector('#pointer-orbit');
  if (pointerOrbit && window.matchMedia('(hover: hover) and (pointer: fine)').matches && (prefersReducedMotion || !window.gsap || !window.ScrollTrigger)) {
    document.body.classList.add('has-cursor');
    window.addEventListener('pointermove', (event) => {
      pointerOrbit.style.left = `${event.clientX}px`;
      pointerOrbit.style.top = `${event.clientY}px`;
    }, { passive: true });
    document.addEventListener('pointerover', (event) => {
      pointerOrbit.classList.toggle('is-over-link', Boolean(event.target.closest('a, button, summary')));
    });
  }

  // Hash links remain native so direct links and browser history keep working.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      setMenu(false);
      if (mobileMenu) mobileMenu.hidden = true;
      mobileToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.matches('.team-card')) {
            const index = [...entry.target.parentElement.children].indexOf(entry.target);
            entry.target.style.setProperty('--team-delay', `${index * 70}ms`);
            window.setTimeout(() => entry.target.style.removeProperty('--team-delay'), 900 + index * 70);
          }
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((element) => revealObserver.observe(element));
  } else {
    revealItems.forEach((element) => element.classList.add('is-visible'));
  }

  // THE STUDIO EFFECT — magnetic 3D tilt, spotlight, floating parallax, and mobile tap-to-activate.
  const studioCards = [...document.querySelectorAll('.team-card')];
  const isTabletOrSmaller = () => window.innerWidth <= 1100;
  studioCards.forEach((card) => {
    let frame = 0;
    let pointX = 0;
    let pointY = 0;
    let bounds = null;
    const target = { rx: 0, ry: 0, fx: 0, fy: 0 };
    const current = { rx: 0, ry: 0, fx: 0, fy: 0 };
    let settling = false;

    const applyVars = () => {
      card.style.setProperty('--studio-rx', `${current.rx.toFixed(2)}deg`);
      card.style.setProperty('--studio-ry', `${current.ry.toFixed(2)}deg`);
      card.style.setProperty('--float-x', `${current.fx.toFixed(2)}px`);
      card.style.setProperty('--float-y', `${current.fy.toFixed(2)}px`);
    };

    const tick = () => {
      frame = 0;
      const ease = settling ? 0.12 : 0.16;
      current.rx += (target.rx - current.rx) * ease;
      current.ry += (target.ry - current.ry) * ease;
      current.fx += (target.fx - current.fx) * ease;
      current.fy += (target.fy - current.fy) * ease;
      applyVars();

      const remaining =
        Math.abs(target.rx - current.rx) +
        Math.abs(target.ry - current.ry) +
        Math.abs(target.fx - current.fx) +
        Math.abs(target.fy - current.fy);
      if (remaining > 0.04) frame = requestAnimationFrame(tick);
      else if (settling) {
        current.rx = current.ry = current.fx = current.fy = 0;
        applyVars();
        settling = false;
      }
    };

    const schedule = () => {
      if (!frame && !prefersReducedMotion) frame = requestAnimationFrame(tick);
    };

    const updateTargetFromPointer = () => {
      if (!bounds || !bounds.width || !bounds.height) return;
      const x = Math.max(0, Math.min(1, (pointX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (pointY - bounds.top) / bounds.height));
      const maxTilt = isTabletOrSmaller() ? 2.2 : 4;
      const maxFloat = isTabletOrSmaller() ? 5 : 10;
      card.style.setProperty('--spot-x', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--spot-y', `${(y * 100).toFixed(1)}%`);
      target.rx = (0.5 - y) * maxTilt * 2;
      target.ry = (x - 0.5) * maxTilt * 2;
      target.fx = (x - 0.5) * maxFloat * 2;
      target.fy = (y - 0.5) * maxFloat * 2;
      settling = false;
      schedule();
    };

    if (pointerFine && !prefersReducedMotion) {
      card.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'touch') return;
        bounds = card.getBoundingClientRect();
        pointX = event.clientX;
        pointY = event.clientY;
        card.classList.add('is-active');
        updateTargetFromPointer();
      }, { passive: true });

      card.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        if (!bounds) bounds = card.getBoundingClientRect();
        pointX = event.clientX;
        pointY = event.clientY;
        updateTargetFromPointer();
      }, { passive: true });

      card.addEventListener('pointerleave', () => {
        bounds = null;
        card.classList.remove('is-active');
        target.rx = target.ry = target.fx = target.fy = 0;
        settling = true;
        schedule();
      });
    }

    // Touch / mobile tap-to-activate (no hover dependency)
    card.addEventListener('click', (event) => {
      if (pointerFine && event.pointerType !== 'touch') return;
      const willActivate = !card.classList.contains('is-active');
      studioCards.forEach((other) => other.classList.remove('is-active'));
      if (willActivate) {
        card.style.setProperty('--spot-x', '50%');
        card.style.setProperty('--spot-y', '28%');
        card.classList.add('is-active');
      }
    });

    card.addEventListener('focus', () => card.classList.add('is-active'));
    card.addEventListener('blur', () => card.classList.remove('is-active'));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') card.classList.remove('is-active');
    });
  });

  // Velocity-reactive liquid SVG edge transitions between major sections.
  const liquidPaths = [...document.querySelectorAll('.liquid-edge path')];
  if (liquidPaths.length && !prefersReducedMotion) {
    let lastScrollY = window.scrollY;
    let velocity = 0;
    let smoothed = 0;
    let liquidFrame = 0;

    const renderLiquid = () => {
      liquidFrame = 0;
      smoothed += (velocity - smoothed) * 0.16;
      velocity *= 0.82;
      const bend = Math.max(-52, Math.min(52, smoothed * 1.4));

      liquidPaths.forEach((path, index) => {
        const dir = index % 2 === 0 ? 1 : -1;
        const leftY = 70 - bend * 0.22 * dir;
        const rightY = 66 + bend * 0.22 * dir;
        const c1y = Math.max(2, Math.min(118, 34 + bend * 1.1 * dir));
        const c2y = Math.max(2, Math.min(118, 102 - bend * 1.1 * dir));
        path.setAttribute(
          'd',
          `M0,120 L0,${leftY.toFixed(1)} C420,${c1y.toFixed(1)} 1020,${c2y.toFixed(1)} 1440,${rightY.toFixed(1)} L1440,120 Z`
        );
      });

      if (Math.abs(velocity) > 0.15 || Math.abs(smoothed) > 0.15) {
        liquidFrame = requestAnimationFrame(renderLiquid);
      } else {
        velocity = 0;
        smoothed = 0;
      }
    };

    window.addEventListener('scroll', () => {
      const nowY = window.scrollY;
      const delta = nowY - lastScrollY;
      lastScrollY = nowY;
      velocity = Math.max(-44, Math.min(44, velocity + delta * 0.35));
      if (!liquidFrame) liquidFrame = requestAnimationFrame(renderLiquid);
    }, { passive: true });
  }

  const faqAnimations = new WeakMap();
  const faqOpenIntent = new WeakMap();
  document.querySelectorAll('.faq-list details').forEach((item) => {
    const summary = item.querySelector('summary');
    const answer = item.querySelector('.faq-answer');
    const icon = summary?.querySelector('span');
    if (!summary || !answer) return;

    faqOpenIntent.set(item, item.open);
    if (item.open) {
      answer.style.height = 'auto';
      answer.style.opacity = '1';
      if (icon) icon.textContent = '×';
    } else if (icon) {
      answer.style.height = '0px';
      answer.style.opacity = '0';
      icon.textContent = '+';
    }

    summary.addEventListener('click', (event) => {
      event.preventDefault();
      const shouldOpen = !faqOpenIntent.get(item);
      faqOpenIntent.set(item, shouldOpen);
      const currentHeight = answer.getBoundingClientRect().height;
      const currentOpacity = getComputedStyle(answer).opacity;
      faqAnimations.get(item)?.cancel();

      if (shouldOpen) {
        item.open = true;
        answer.style.height = `${currentHeight}px`;
        answer.style.opacity = currentOpacity;
        if (icon) icon.textContent = '×';
        if (prefersReducedMotion) {
          answer.style.height = 'auto';
          answer.style.opacity = '1';
          return;
        }
        const endHeight = answer.scrollHeight;
        const animation = answer.animate(
          [{ height: `${currentHeight}px`, opacity: currentOpacity }, { height: `${endHeight}px`, opacity: 1 }],
          { duration: 300, easing: 'cubic-bezier(.16,1,.3,1)' }
        );
        faqAnimations.set(item, animation);
        animation.onfinish = () => {
          if (faqAnimations.get(item) !== animation) return;
          answer.style.height = 'auto';
          answer.style.opacity = '1';
          faqAnimations.delete(item);
        };
      } else {
        if (icon) icon.textContent = '+';
        if (prefersReducedMotion) {
          item.open = false;
          answer.style.height = '0px';
          answer.style.opacity = '0';
          return;
        }
        answer.style.height = `${currentHeight}px`;
        answer.style.opacity = currentOpacity;
        const animation = answer.animate(
          [{ height: `${currentHeight}px`, opacity: currentOpacity }, { height: '0px', opacity: 0 }],
          { duration: 260, easing: 'cubic-bezier(.16,1,.3,1)' }
        );
        faqAnimations.set(item, animation);
        animation.onfinish = () => {
          if (faqAnimations.get(item) !== animation) return;
          item.open = false;
          answer.style.height = '0px';
          answer.style.opacity = '0';
          faqAnimations.delete(item);
        };
      }
    });
  });

  const navTargets = [...document.querySelectorAll('[data-nav-target]')];
  const navSections = navTargets
    .map((item) => document.querySelector(item.dataset.navTarget))
    .filter(Boolean);
  if ('IntersectionObserver' in window && navSections.length) {
    const activeSections = new Set();
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeSections.add(entry.target.id);
        else activeSections.delete(entry.target.id);
      });
      const current = Array.from(activeSections).pop();
      navTargets.forEach((item) => {
        item.classList.toggle('is-active', item.dataset.navTarget === `#${current}`);
      });
    }, { rootMargin: '-34% 0px -56% 0px', threshold: 0 });
    navSections.forEach((section) => navObserver.observe(section));
  }

  if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const splitIntoChars = (element) => {
      const sourceNodes = [...element.childNodes].filter(
        (node) => node.nodeType === Node.ELEMENT_NODE || (node.nodeType === Node.TEXT_NODE && node.textContent.trim())
      );
      const fragment = document.createDocumentFragment();
      const labelParts = [];

      sourceNodes.forEach((node) => {
        const isAccent = node.nodeType === Node.ELEMENT_NODE && node.classList.contains('accent-text');
        const lineText = node.textContent.replace(/\s+/g, ' ').trim();
        if (!lineText) return;
        labelParts.push(lineText);

        const lineWrap = document.createElement('span');
        lineWrap.className = isAccent ? 'hero-line accent-text' : 'hero-line';
        lineWrap.setAttribute('aria-hidden', 'true');

        const words = lineText.split(' ');
        words.forEach((word, wordIndex) => {
          const wordWrap = document.createElement('span');
          wordWrap.className = isAccent ? 'kinetic-word accent-text' : 'kinetic-word';
          Array.from(word).forEach((character) => {
            const charWrap = document.createElement('span');
            const char = document.createElement('span');
            charWrap.className = 'kinetic-char-wrap';
            char.className = 'kinetic-char';
            char.textContent = character;
            charWrap.append(char);
            wordWrap.append(charWrap);
          });
          lineWrap.append(wordWrap);
          if (wordIndex < words.length - 1) lineWrap.append(document.createTextNode(' '));
        });

        fragment.append(lineWrap);
      });

      element.setAttribute('aria-label', labelParts.join(' '));
      element.replaceChildren(fragment);
      return [...element.querySelectorAll('.kinetic-char')];
    };

    // Per-character headline entrance, a typed mission line, and pointer-reactive art.
    const heroTitle = document.querySelector('#hero-title');
    const heroChars = heroTitle ? splitIntoChars(heroTitle) : [];
    if (heroChars.length) {
      gsap.fromTo(
        heroChars,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power3.out',
          stagger: 0.009,
          delay: 0.04,
          clearProps: 'transform,opacity'
        }
      );
      // Safety net: ensure every hero character is fully visible even if tab is throttled.
      window.setTimeout(() => {
        heroChars.forEach((glyph) => {
          glyph.style.opacity = '1';
          if (glyph.style.transform.includes('translate')) glyph.style.transform = '';
        });
      }, 1200);
      const mission = document.querySelector('[data-mission-text]');
      if (mission) {
        const fullText = mission.textContent.trim();
        const typed = { length: 0 };
        const caret = document.createElement('span');
        caret.className = 'typing-caret';
        caret.setAttribute('aria-hidden', 'true');
        mission.setAttribute('aria-label', fullText);
        mission.textContent = '';
        mission.append(caret);
        gsap.to(typed, { length: fullText.length, duration: 2.8, delay: 0.65, ease: 'none', onUpdate: () => {
          mission.textContent = fullText.slice(0, Math.round(typed.length));
          mission.append(caret);
        } });
      }
      if (finePointer) {
        const hero = document.querySelector('#home');
        const artLayers = [...document.querySelectorAll('.hero-art .art-browser, .hero-art .art-phone, .hero-art .art-sphere, .hero-art .art-tag, .hero-art .art-spark')];
        const artMotion = artLayers.map((layer, index) => ({
          x: gsap.quickTo(layer, 'x', { duration: 0.8, ease: 'power3.out' }),
          y: gsap.quickTo(layer, 'y', { duration: 0.8, ease: 'power3.out' }),
          depth: 8 + index * 3
        }));
        let heroPointerFrame = 0;
        let heroPointerX = 0;
        let heroPointerY = 0;
        const updateHeroPointer = () => {
          heroPointerFrame = 0;
          heroChars.forEach((glyph) => {
            const rect = glyph.getBoundingClientRect();
            const distance = Math.hypot(heroPointerX - (rect.left + rect.width / 2), heroPointerY - (rect.top + rect.height / 2));
            const proximity = Math.max(0, 1 - distance / 170);
            glyph.style.setProperty('--proximity-scale', (1 + proximity * 0.12).toFixed(3));
            glyph.style.setProperty('--proximity-green', `${(proximity * 55).toFixed(1)}%`);
            glyph.style.setProperty('--proximity-blur', `${(proximity * 14).toFixed(1)}px`);
          });
          const rect = hero.getBoundingClientRect();
          const nx = (heroPointerX - rect.left) / rect.width - 0.5;
          const ny = (heroPointerY - rect.top) / rect.height - 0.5;
          artMotion.forEach((motion) => {
            motion.x(-nx * motion.depth);
            motion.y(-ny * motion.depth);
          });
        };
        hero?.addEventListener('pointermove', (event) => {
          if (event.pointerType === 'touch') return;
          heroPointerX = event.clientX;
          heroPointerY = event.clientY;
          if (!heroPointerFrame) heroPointerFrame = requestAnimationFrame(updateHeroPointer);
        }, { passive: true });
        hero?.addEventListener('pointerleave', () => {
          heroChars.forEach((glyph) => {
            glyph.style.setProperty('--proximity-scale', '1');
            glyph.style.setProperty('--proximity-green', '0%');
            glyph.style.setProperty('--proximity-blur', '0px');
          });
          artMotion.forEach((motion) => { motion.x(0); motion.y(0); });
        });
      }
    }

    // Let the Why copy zoom out of focus and settle into its original layout as it scrolls into view.
    const whyStatement = document.querySelector('.why-statement');
    if (whyStatement) {
      const words = whyStatement.textContent.trim().split(/\s+/);
      const highlighted = new Set(['design', 'build', 'grow']);
      const fragment = document.createDocumentFragment();
      words.forEach((word, index) => {
        const span = document.createElement('span');
        span.className = 'why-word';
        span.textContent = word;
        if (highlighted.has(word.toLowerCase().replace(/[^a-z]/g, ''))) span.classList.add('is-highlight');
        fragment.append(span);
        if (index < words.length - 1) fragment.append(document.createTextNode(' '));
      });
      whyStatement.replaceChildren(fragment);
      const wordSpans = [...whyStatement.querySelectorAll('.why-word')];
      whyStatement.setAttribute('aria-label', words.join(' '));
      wordSpans.forEach((word) => word.setAttribute('aria-hidden', 'true'));
      const zoomStart = window.innerWidth <= 700 ? 1.28 : 1.65;
      const timeline = gsap.timeline({ scrollTrigger: { trigger: '#why', start: 'top 84%', end: 'center 48%', scrub: 0.7, invalidateOnRefresh: true } });
      timeline.fromTo('.why-lead .eyebrow, .why-lead h2',
        { opacity: 0, scale: 1.14, y: 14, transformOrigin: 'left center', filter: 'blur(5px)' },
        { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: 0.55, stagger: 0.08, ease: 'power2.out' }, 0)
        .fromTo(wordSpans,
          { scale: zoomStart, y: 10, opacity: 0, filter: 'blur(8px)', transformOrigin: 'center center' },
          { scale: 1, y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power2.out', stagger: { each: 0.045, from: 'start' } }, 0.06)
        .fromTo('.why-word.is-highlight', { backgroundSize: '0% 42%' },
          { backgroundSize: '100% 42%', duration: 0.4, ease: 'power2.out', stagger: 0.08 }, 0.34)
        .fromTo('.why-copy .body-copy, .why-copy .text-link',
          { opacity: 0, scale: 1.08, y: 12, transformOrigin: 'left center', filter: 'blur(4px)' },
          { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: 0.45, stagger: 0.1, ease: 'power2.out' }, 0.48);
    }

    // Native, keyboard-safe project showcase. Animation is optional; visibility is not.
    const projectTrack = document.querySelector('#work-track');
    if (projectTrack) {
      const cards = [...projectTrack.querySelectorAll('.project-card')];
      cards.forEach((card) => card.classList.add('is-visible'));
      const progress = document.querySelector('.work-progress i');
      const scene = document.querySelector('#work-scene');
      const previous = document.querySelector('.work-prev');
      const next = document.querySelector('.work-next');
      let scrollFrame = 0;

      const updateProjectNav = () => {
        scrollFrame = 0;
        const maxScroll = Math.max(0, projectTrack.scrollWidth - projectTrack.clientWidth);
        const fraction = maxScroll ? projectTrack.scrollLeft / maxScroll : 0;
        let index = 0;
        if (window.innerWidth > 900 && cards.length) {
          const viewportCenter = projectTrack.scrollLeft + projectTrack.clientWidth / 2;
          index = cards.reduce((nearest, card, candidate) => {
            const cardLeft = card.offsetLeft;
            const nearestLeft = cards[nearest].offsetLeft;
            return Math.abs(cardLeft + card.offsetWidth / 2 - viewportCenter) < Math.abs(nearestLeft + cards[nearest].offsetWidth / 2 - viewportCenter) ? candidate : nearest;
          }, 0);
        } else if (cards.length) {
          index = cards.reduce((nearest, card, candidate) => {
            const rect = card.getBoundingClientRect();
            const nearestRect = cards[nearest].getBoundingClientRect();
            const distance = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2);
            const nearestDistance = Math.abs(nearestRect.top + nearestRect.height / 2 - window.innerHeight / 2);
            return distance < nearestDistance ? candidate : nearest;
          }, 0);
        }
        if (progress) progress.style.transform = `scaleX(${maxScroll ? fraction : (index + 1) / cards.length})`;
        if (scene) scene.textContent = `Project ${index + 1} of ${cards.length}`;
        if (previous) previous.disabled = projectTrack.scrollLeft <= 2;
        if (next) next.disabled = projectTrack.scrollLeft >= maxScroll - 2;
      };
      const scheduleUpdate = () => {
        if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProjectNav);
      };
      const moveProject = (direction) => {
        if (window.innerWidth <= 900) {
          const target = cards[Math.max(0, Math.min(cards.length - 1, direction > 0 ? 1 : 0))];
          target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
          return;
        }
        const maxIndex = cards.length - 1;
        const current = Math.round((projectTrack.scrollLeft / Math.max(1, projectTrack.scrollWidth - projectTrack.clientWidth)) * maxIndex);
        const targetIndex = Math.max(0, Math.min(maxIndex, current + direction));
        projectTrack.scrollTo({ left: cards[targetIndex].offsetLeft, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      };
      previous?.addEventListener('click', () => moveProject(-1));
      next?.addEventListener('click', () => moveProject(1));
      projectTrack.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('resize', scheduleUpdate, { passive: true });
      updateProjectNav();
    }
  }
  // Particle-built service glyphs sit around the hero mockups and disperse from the pointer.
  const heroParticleCanvas = document.querySelector('.hero-particle-field');
  const heroArtwork = heroParticleCanvas?.closest('.hero-art');
  const particlePointerEnabled = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (heroParticleCanvas && heroArtwork && window.innerWidth > 900) {
    const context = heroParticleCanvas.getContext('2d', { alpha: true });
    if (context) {
      const makeCircle = (cx, cy, radius, count = 24) => Array.from({ length: count + 1 }, (_, index) => {
        const angle = (index / count) * Math.PI * 2;
        return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];
      });
      const glyphs = [
        { x: .17, y: .22, size: 62, paths: [[[30, 18], [14, 18], [14, 82], [30, 82]], [[70, 18], [86, 18], [86, 82], [70, 82]]] },
        { x: .82, y: .18, size: 58, paths: [[[15, 32], [26, 32], [34, 20], [66, 20], [74, 32], [85, 32], [85, 76], [15, 76], [15, 32]], makeCircle(50, 53, 14, 20)] },
        { x: .15, y: .76, size: 66, paths: [[[15, 82], [15, 20], [85, 20]], [[25, 72], [25, 58], [40, 58], [40, 72]], [[48, 72], [48, 43], [63, 43], [63, 72]], [[71, 72], [71, 30], [86, 30], [86, 72]], [[20, 49], [42, 37], [60, 42], [82, 24]]] },
        { x: .84, y: .76, size: 58, paths: [[[25, 28], [50, 50], [76, 24]], [[25, 72], [50, 50], [76, 76]], makeCircle(25, 28, 8, 12), makeCircle(76, 24, 8, 12), makeCircle(25, 72, 8, 12), makeCircle(76, 76, 8, 12), makeCircle(50, 50, 9, 14)] }
      ];
      const particles = [];
      let width = 0;
      let height = 0;
      let pixelRatio = 1;
      let frame = 0;
      let lastFrameTime = 0;
      let visible = false;
      let pointerStrength = 0;
      let targetStrength = 0;
      const pointer = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };

      const resize = () => {
        const bounds = heroArtwork.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        width = bounds.width;
        height = bounds.height;
        pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        heroParticleCanvas.width = Math.round(width * pixelRatio);
        heroParticleCanvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        particles.length = 0;
        glyphs.forEach((glyph, glyphIndex) => {
          const centerX = glyph.x * width;
          const centerY = glyph.y * height;
          const size = glyph.size * Math.min(1, Math.min(width, height) / 480);
          glyph.paths.forEach((path) => {
            for (let segment = 1; segment < path.length; segment += 1) {
              const from = path[segment - 1];
              const to = path[segment];
              const dx = (to[0] - from[0]) * size / 100;
              const dy = (to[1] - from[1]) * size / 100;
              const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 7));
              for (let step = 0; step <= steps; step += 1) {
                const progress = step / steps;
                particles.push({
                  x: centerX + (from[0] + (to[0] - from[0]) * progress - 50) * size / 100,
                  y: centerY + (from[1] + (to[1] - from[1]) * progress - 50) * size / 100,
                  phase: particles.length * .37 + glyphIndex * 1.8,
                  glyphIndex
                });
              }
            }
          });
        });
        draw(performance.now(), true);
      };

      const draw = (time, staticFrame = false) => {
        context.clearRect(0, 0, width, height);
        pointer.x += (pointer.targetX - pointer.x) * .16;
        pointer.y += (pointer.targetY - pointer.y) * .16;
        pointerStrength += (targetStrength - pointerStrength) * .14;
        const seconds = time * .001;
        particles.forEach((particle) => {
          const floatX = staticFrame || prefersReducedMotion ? 0 : Math.sin(seconds * .8 + particle.phase) * 1.3;
          const floatY = staticFrame || prefersReducedMotion ? 0 : Math.cos(seconds * .75 + particle.phase * .7) * 1.8;
          const baseX = particle.x + floatX;
          const baseY = particle.y + floatY;
          const deltaX = baseX - pointer.x;
          const deltaY = baseY - pointer.y;
          const distance = Math.hypot(deltaX, deltaY);
          const radius = 112;
          const influence = particlePointerEnabled && distance < radius ? (1 - distance / radius) ** 2 * pointerStrength : 0;
          const spread = influence * 34;
          const x = baseX + (distance ? deltaX / distance * spread : 0);
          const y = baseY + (distance ? deltaY / distance * spread : 0);
          const dotRadius = 1.05 + influence * 1.1;
          context.beginPath();
          context.arc(x, y, dotRadius, 0, Math.PI * 2);
          context.fillStyle = `rgba(0, 95, 58, ${.42 + influence * .5})`;
          if (influence > .08) {
            context.shadowColor = 'rgba(0, 121, 72, .62)';
            context.shadowBlur = influence * 9;
          } else {
            context.shadowBlur = 0;
          }
          context.fill();
        });
        context.shadowBlur = 0;
      };

      const animate = (time) => {
        frame = 0;
        if (!visible || document.hidden) return;
        if (time - lastFrameTime >= 33) {
          draw(time);
          lastFrameTime = time;
        }
        frame = requestAnimationFrame(animate);
      };
      const start = () => {
        if (!prefersReducedMotion && visible && !document.hidden && !frame) frame = requestAnimationFrame(animate);
      };

      if (particlePointerEnabled && !prefersReducedMotion) {
        heroArtwork.addEventListener('pointermove', (event) => {
          const bounds = heroArtwork.getBoundingClientRect();
          pointer.targetX = event.clientX - bounds.left;
          pointer.targetY = event.clientY - bounds.top;
          targetStrength = 1;
        }, { passive: true });
        heroArtwork.addEventListener('pointerleave', () => { targetStrength = 0; });
      }
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else if (frame) { cancelAnimationFrame(frame); frame = 0; }
      }, { rootMargin: '100px' });
      observer.observe(heroArtwork);
      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && frame) { cancelAnimationFrame(frame); frame = 0; }
        else start();
      });
      resize();
    }
  }

  // Connect the hero pause/play button to sarthiq-background.js.
  const ambientToggle = document.querySelector('.hero-motion-toggle');
  if (ambientToggle) {
    let bgPaused = prefersReducedMotion;
    const syncBgToggle = () => {
      ambientToggle.setAttribute('aria-pressed', String(bgPaused));
      ambientToggle.setAttribute('aria-label', bgPaused ? 'Play background animation' : 'Pause background animation');
      const icon = ambientToggle.querySelector('span');
      const label = ambientToggle.querySelector('small');
      if (icon) icon.textContent = bgPaused ? '▶' : 'Ⅱ';
      if (label) label.textContent = bgPaused ? 'Play' : 'Pause';
    };
    syncBgToggle();
    ambientToggle.addEventListener('click', () => {
      if (window.sarthiqBackground?.toggle) {
        bgPaused = window.sarthiqBackground.toggle();
      } else {
        bgPaused = !bgPaused;
      }
      syncBgToggle();
    });
  }

  // Round floating Back to Top button with live scroll-progress ring.
  const backToTop = document.querySelector('#back-to-top');
  if (backToTop) {
    const progressRing = backToTop.querySelector('.btt-progress');
    const circumference = 2 * Math.PI * 21;
    let bttFrame = 0;

    if (progressRing) {
      progressRing.style.strokeDasharray = `${circumference}`;
      progressRing.style.strokeDashoffset = `${circumference}`;
    }

    const updateBackToTop = () => {
      bttFrame = 0;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, scrollTop / maxScroll));
      backToTop.classList.toggle('is-visible', scrollTop > 320);
      if (progressRing) progressRing.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
    };

    window.addEventListener('scroll', () => {
      if (!bttFrame) bttFrame = requestAnimationFrame(updateBackToTop);
    }, { passive: true });
    window.addEventListener('resize', updateBackToTop, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    updateBackToTop();
  }
})();
