// Portfolio · Karina Ximena Izazaga — animaciones e interacción
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Titulares que suben palabra a palabra
  document.querySelectorAll('[data-split]').forEach((el) => {
    const lines = el.innerHTML.split(/<br\s*\/?>/i);
    let i = 0;
    el.innerHTML = lines.map((line) =>
      line.trim().split(/\s+/).map((word) => {
        const d = (i++ * 0.08).toFixed(2);
        return `<span class="w"><span style="animation-delay:${d}s">${word}</span></span>`;
      }).join(' ')
    ).join('<br>');
    el.classList.add('split');
  });

  // 2. Aparición al hacer scroll (con escalonado entre hermanos)
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const sibs = [...e.target.parentElement.children].filter((c) => c.classList.contains('reveal'));
        const idx = Math.max(0, sibs.indexOf(e.target));
        e.target.style.transitionDelay = Math.min(idx * 0.09, 0.45) + 's';
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  }

  // 3. Menú móvil
  const menu = document.getElementById('mobile-menu');
  const openBtn = document.querySelector('.burger');
  if (menu && openBtn) {
    const closeBtn = menu.querySelector('.close');
    const open = () => { menu.classList.add('open'); menu.setAttribute('aria-hidden', 'false'); openBtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; closeBtn.focus(); };
    const close = () => { menu.classList.remove('open'); menu.setAttribute('aria-hidden', 'true'); openBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; openBtn.focus(); };
    openBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    menu.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) close(); });
  }

  // 4. Letras del nombre gigante del pie
  document.querySelectorAll('.wordmark').forEach((el) => {
    el.innerHTML = [...el.textContent.trim()].map((c) => `<span>${c}</span>`).join('');
  });

  // 5. Las manzanas siguen un poco al ratón (solo escritorio)
  const apples = document.querySelectorAll('.apples');
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      apples.forEach((box) => {
        box.querySelectorAll('.apple').forEach((a, i) => {
          const k = i === 0 ? 18 : -12;
          a.style.transform = `translate(${x * k}px, ${y * k}px)`;
        });
      });
    });
  }

  // 6. Visor de imágenes (clic para ampliar)
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Imagen ampliada');
  lb.innerHTML = '<button type="button" aria-label="Cerrar">✕</button><img alt="">';
  document.body.appendChild(lb);
  const lbImg = lb.querySelector('img');
  const lbClose = () => lb.classList.remove('open');
  document.querySelectorAll('.gal img, .phones img, .how-box img').forEach((img) => {
    img.tabIndex = 0;
    const show = () => { lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.add('open'); lb.querySelector('button').focus(); };
    img.addEventListener('click', show);
    img.addEventListener('keydown', (e) => { if (e.key === 'Enter') show(); });
  });
  lb.addEventListener('click', (e) => { if (e.target !== lbImg) lbClose(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lbClose(); });

  // Año del pie
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
})();
