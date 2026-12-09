(() => {
  const config = window.siteConfig || {};
  document.title = `${config.businessName || 'AUTO SERVICE'} | Taller mecánico`;
  document.querySelectorAll('[data-config]').forEach((element) => {
    const value = config[element.dataset.config];
    if (value) element.textContent = value;
  });
  document.querySelectorAll('[data-phone-link]').forEach((element) => element.href = `tel:+${config.phone}`);
  document.querySelectorAll('[data-email-link]').forEach((element) => element.href = `mailto:${config.email}`);
  document.querySelectorAll('[data-social]').forEach((element) => element.href = config.social?.[element.dataset.social] || '#');
  document.querySelectorAll('[data-social]').forEach((element) => {
    element.removeAttribute('target');
    element.removeAttribute('onclick');
  });
  document.querySelectorAll('[data-whatsapp]').forEach((element) => {
    const message = config.messages?.[element.dataset.whatsapp] || config.messages?.general || '';
    element.href = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
    element.target = '_blank';
    element.rel = 'noopener noreferrer';
  });
  document.querySelector('#current-year').textContent = new Date().getFullYear();
  const footerCopyright = document.querySelector('.footer-bottom span');
  if (footerCopyright?.firstChild) footerCopyright.firstChild.nodeValue = '© ';

  const mapFrame = document.querySelector('#map-frame');
  if (mapFrame && config.mapEmbedUrl) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        mapFrame.src = config.mapEmbedUrl;
        observer.disconnect();
      }
    }, { rootMargin: '200px' });
    observer.observe(mapFrame);
  }

  const testimonials = document.querySelector('#testimonials-list');
  if (testimonials) testimonials.innerHTML = (config.testimonials || []).map((item) => `<article class="testimonial-card"><div class="stars" aria-label="5 estrellas">★★★★★</div><blockquote>“${item.quote}”</blockquote><strong>${item.name}</strong><small>${item.detail}</small></article>`).join('');

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('is-open'); toggle?.classList.remove('is-open'); toggle?.setAttribute('aria-expanded', 'false');
  }));

  const backToTop = document.querySelector('.back-to-top');
  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const updateScrollState = () => {
    backToTop?.classList.toggle('is-visible', window.scrollY > 500);
    const current = sections.find((section) => window.scrollY >= section.offsetTop - 150)?.id;
    navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
