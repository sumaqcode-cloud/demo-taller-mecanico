(() => {
  const target = document.querySelector('#services-list');
  const services = window.siteConfig?.services || [];
  if (!target) return;
  target.innerHTML = services.map((service, index) => `
    <article class="service-card">
      <span class="service-number">0${index + 1}</span><span class="service-icon" aria-hidden="true">${service.icon}</span>
      <h3>${service.title}</h3><p>${service.text}</p><a href="#contacto" aria-label="Consultar por ${service.title}">Consultar <span>→</span></a>
    </article>`).join('');
})();
