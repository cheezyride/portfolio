/**
 * Portfolio — navigation, scroll behavior, animations, parallax.
 */
(function () {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav__toggle');
  const animated = document.querySelectorAll('[data-animate]');
  const parallaxEls = document.querySelectorAll('[data-animate="parallax"]');

  // Navbar scroll state
  function onScroll() {
    const y = window.scrollY;
    if (nav) nav.classList.toggle('is-scrolled', y > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Smooth scroll
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (href.length <= 1) return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (nav) nav.classList.remove('is-open');
    }
  });

  // Mobile menu
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', nav.classList.contains('is-open'));
    });
  }

  // Scroll-triggered animations
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0 });
  animated.forEach(function (el) { observer.observe(el); });

  // Parallax
  function parallax() {
    parallaxEls.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const diff = (center - window.innerHeight / 2) * 0.03;
      el.style.transform = 'translateY(' + diff + 'px)';
    });
  }
  window.addEventListener('scroll', parallax, { passive: true });

  // Year in footer
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ----- Active nav highlight on scroll -----
  const navLinks = document.querySelectorAll('.nav__links a[href^="#"]');
  const sections = [];

  navLinks.forEach(function (link) {
    const id = link.getAttribute('href').slice(1);
    const section = document.getElementById(id);
    if (section) sections.push({ id: id, el: section, link: link });
  });

  function setActiveNav(id) {
    navLinks.forEach(function (link) { link.classList.remove('is-active'); });
    sections.forEach(function (s) {
      if (s.id === id) s.link.classList.add('is-active');
    });
  }

  function onScrollNav() {
    const viewHeight = window.innerHeight;
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight;

    // If user is near the bottom of the page — activate last section (Contact)
    if (scrollY + viewHeight >= docHeight - 60) {
      setActiveNav(sections[sections.length - 1].id);
      return;
    }

    // Otherwise find current section normally
    let current = null;
    sections.forEach(function (s) {
      const rect = s.el.getBoundingClientRect();
      if (rect.top <= viewHeight * 0.45) current = s.id;
    });
    if (current) setActiveNav(current);
  }

  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

})();