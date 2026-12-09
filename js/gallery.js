(() => {
  const target = document.querySelector('#gallery-list');
  const gallery = window.siteConfig?.gallery || [];
  if (!target) return;
  target.innerHTML = gallery.map((item, index) => `
    <article class="gallery-item gallery-item-${index + 1}">
      <img src="${item.path}" alt="${item.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;" />
      <div class="gallery-caption"><span>0${index + 1}</span><strong>${item.title}</strong></div>
    </article>`).join('');
})();
