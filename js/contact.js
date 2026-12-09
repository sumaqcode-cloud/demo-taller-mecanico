(() => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const config = window.siteConfig;
    const data = new FormData(form);
    const message = `Hola, soy ${data.get('name')}.%0A%0AMi teléfono: ${data.get('phone')}%0A%0AConsulta: ${data.get('message')}`;
    window.open(`https://wa.me/${config.whatsapp}?text=${message}`, '_blank', 'noopener');
  });
})();
