const d = getData();
const s = d.site;
const waLink = getWALink(d);

// Textos generales
document.getElementById('page-title').textContent = s.nombre;
document.getElementById('nav-logo').textContent = '🔥 ' + s.nombre;
document.getElementById('hero-title').textContent = s.heroTitle;
document.getElementById('hero-sub').textContent = s.heroSub;
document.getElementById('footer-text').textContent = s.footer;
['nav-wa','hero-cta','cta-final-btn'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.href = waLink;
});

// CUENTAS
const cg = document.getElementById('cuentas-grid');
const ce = document.getElementById('cuentas-empty');
if (d.cuentas && d.cuentas.length > 0) {
  cg.innerHTML = d.cuentas.map(c => {
    const badge = c.badge ? `<div class="card-badge ${c.badge === 'TOP' ? 'top' : ''}">${c.badge}</div>` : '';
    const img = c.imagen
      ? `<img src="${c.imagen}" alt="${c.nombre}"/>`
      : `<span>🎮</span>`;
    const waMsg = getWALink(d, `Hola, quiero comprar la cuenta: ${c.nombre} (${c.precio})`);
    return `
      <div class="account-card ${c.badge === 'POPULAR' ? 'featured' : ''}">
        ${badge}
        <div class="card-img">${img}</div>
        <div class="card-body">
          <p class="card-level">${c.nivel}</p>
          <h3>${c.nombre}</h3>
          <p>${c.descripcion}</p>
          <div class="card-price">${c.precio}</div>
          <a class="btn-buy" href="${waMsg}" target="_blank">Comprar ahora</a>
        </div>
      </div>`;
  }).join('');
} else {
  ce.classList.remove('hidden');
}

// DIAMANTES
const dg = document.getElementById('diamantes-grid');
const de = document.getElementById('diamantes-empty');
if (d.diamantes && d.diamantes.length > 0) {
  dg.innerHTML = d.diamantes.map(dm => {
    const waMsg = getWALink(d, `Hola, quiero recargar ${dm.cantidad} por ${dm.precio}`);
    return `
      <div class="diamond-card">
        <div class="d-amount">${dm.cantidad}</div>
        <div class="d-price">${dm.precio}</div>
        <div class="d-delivery">⚡ ${dm.entrega}</div>
        <a class="btn-diamond" href="${waMsg}" target="_blank">Recargar</a>
      </div>`;
  }).join('');
} else {
  de.classList.remove('hidden');
}

// OTROS
const og = document.getElementById('otros-grid');
const oe = document.getElementById('otros-empty');
if (d.otros && d.otros.length > 0) {
  og.innerHTML = d.otros.map(o => {
    const waMsg = getWALink(d, `Hola, me interesa el servicio: ${o.nombre} (${o.precio})`);
    return `
      <div class="otro-card">
        <div class="otro-icon">${o.icono}</div>
        <div class="otro-info">
          <h4>${o.nombre}</h4>
          <p>${o.descripcion}</p>
          <span class="otro-price">${o.precio}</span><br/>
          <a class="btn-diamond" style="display:inline-block;margin-top:8px;padding:0.35rem 0.9rem;text-decoration:none;" href="${waMsg}" target="_blank">Consultar</a>
        </div>
      </div>`;
  }).join('');
} else {
  oe.classList.remove('hidden');
}

// Animaciones
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity='1'; e.target.style.transform='translateY(0)'; obs.unobserve(e.target); }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.account-card, .diamond-card, .otro-card, .g-item').forEach(el => {
  el.style.opacity = '0'; el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  obs.observe(el);
});
