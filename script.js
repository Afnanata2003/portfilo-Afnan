(function () {
  'use strict';

  /* ========================================
     Theme Toggle
     ======================================== */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  if (savedTheme) {
    setTheme(savedTheme);
  } else if (prefersDark) {
    setTheme('dark');
  }

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ========================================
     Navbar
     ======================================== */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNavLink();
  });

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinkItems.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  /* ========================================
     Smooth Scrolling
     ======================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ========================================
     Scroll Reveal Animations
     ======================================== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 80);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  /* ========================================
     Butterfly Cursor
     ======================================== */
  const butterfly = document.getElementById('butterflyCursor');
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isTouchDevice || prefersReducedMotion || window.innerWidth <= 768) {
    document.body.classList.add('custom-cursor-disabled');
    if (butterfly) butterfly.style.display = 'none';
  } else {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      butterfly.style.left = cursorX + 'px';
      butterfly.style.top = cursorY + 'px';
      requestAnimationFrame(animateCursor);
    }

    animateCursor();

    const interactiveElements = document.querySelectorAll(
      'a, button, .skill-card, .project-card, .service-card, .social-link, .testimonial-card, .exp-card, .timeline-card'
    );

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => butterfly.classList.add('hovering'));
      el.addEventListener('mouseleave', () => butterfly.classList.remove('hovering'));
    });

    document.addEventListener('mousedown', () => butterfly.classList.add('clicking'));
    document.addEventListener('mouseup', () => butterfly.classList.remove('clicking'));
  }

  /* ========================================
     Testimonial Slider
     ======================================== */
  const testimonialTrack = document.getElementById('testimonialTrack');
  const testimonialPrev = document.getElementById('testimonialPrev');
  const testimonialNext = document.getElementById('testimonialNext');
  const testimonialDots = document.getElementById('testimonialDots');
  const testimonialCards = testimonialTrack.querySelectorAll('.testimonial-card');
  let testimonialIndex = 0;

  testimonialCards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('slider-dot');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => scrollToTestimonial(i));
    testimonialDots.appendChild(dot);
  });

  const dots = testimonialDots.querySelectorAll('.slider-dot');

  function scrollToTestimonial(index) {
    testimonialIndex = index;
    const card = testimonialCards[index];
    const scrollLeft = card.offsetLeft - (testimonialTrack.offsetWidth - card.offsetWidth) / 2;
    testimonialTrack.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    updateDots();
  }

  function updateDots() {
    dots.forEach((dot, i) => dot.classList.toggle('active', i === testimonialIndex));
  }

  testimonialPrev.addEventListener('click', () => {
    testimonialIndex = testimonialIndex > 0 ? testimonialIndex - 1 : testimonialCards.length - 1;
    scrollToTestimonial(testimonialIndex);
  });

  testimonialNext.addEventListener('click', () => {
    testimonialIndex = testimonialIndex < testimonialCards.length - 1 ? testimonialIndex + 1 : 0;
    scrollToTestimonial(testimonialIndex);
  });

  testimonialTrack.addEventListener('scroll', () => {
    const trackCenter = testimonialTrack.scrollLeft + testimonialTrack.offsetWidth / 2;
    let closest = 0;
    let closestDist = Infinity;

    testimonialCards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(trackCenter - cardCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    });

    if (closest !== testimonialIndex) {
      testimonialIndex = closest;
      updateDots();
    }
  });

  /* ========================================
     Services Slider
     ======================================== */
  const servicesTrack = document.getElementById('servicesTrack');
  const servicesPrev = document.getElementById('servicesPrev');
  const servicesNext = document.getElementById('servicesNext');
  const serviceCards = servicesTrack.querySelectorAll('.service-card');
  let servicesIndex = 0;

  function getVisibleServices() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function updateServicesSlider() {
    const visible = getVisibleServices();
    const maxIndex = Math.max(0, serviceCards.length - visible);
    servicesIndex = Math.min(servicesIndex, maxIndex);

    const cardWidth = serviceCards[0].offsetWidth + 24;
    servicesTrack.style.transform = `translateX(-${servicesIndex * cardWidth}px)`;
  }

  servicesPrev.addEventListener('click', () => {
    servicesIndex = Math.max(0, servicesIndex - 1);
    updateServicesSlider();
  });

  servicesNext.addEventListener('click', () => {
    const visible = getVisibleServices();
    const maxIndex = Math.max(0, serviceCards.length - visible);
    servicesIndex = Math.min(maxIndex, servicesIndex + 1);
    updateServicesSlider();
  });

  window.addEventListener('resize', updateServicesSlider);
  updateServicesSlider();

  /* ========================================
     Auto-advance Services (optional subtle motion)
     ======================================== */
  let servicesAutoTimer;

  function startServicesAuto() {
    servicesAutoTimer = setInterval(() => {
      const visible = getVisibleServices();
      const maxIndex = Math.max(0, serviceCards.length - visible);
      servicesIndex = servicesIndex >= maxIndex ? 0 : servicesIndex + 1;
      updateServicesSlider();
    }, 5000);
  }

  function stopServicesAuto() {
    clearInterval(servicesAutoTimer);
  }

  const servicesSection = document.querySelector('.services-slider');
  if (servicesSection) {
    servicesSection.addEventListener('mouseenter', stopServicesAuto);
    servicesSection.addEventListener('mouseleave', startServicesAuto);
    startServicesAuto();
  }

  /* ========================================
     Init
     ======================================== */
  updateActiveNavLink();
})();
