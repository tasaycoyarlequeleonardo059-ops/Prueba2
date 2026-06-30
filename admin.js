const CREDS = { user: 'admin', pass: 'ffstore2024' };

function doLogin() {
  const u = document.getElementById('login-user').value.trim();
  const p = document.getElementById('login-pass').value;
  if (u === CREDS.user && p === CREDS.pass) {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('admin-panel').classList.remove('hidden');
    initPanel();
  } else {
    document.getElementById('login-error').classList.remove('hidden');
  }
}
document.getElementById('login-pass').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });

function doLogout() {
  document.getElementById('admin-panel').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
  document.getElementById('login-user').value = '';
  document.getElementById('login-pass').value = '';
}

function initPanel() {
  renderCuentas(); renderDiamantes(); renderOtros(); loadTextos(); loadContacto();
  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.nav-item').forEach(x => x.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(x => x.classList.add('hidden'));
      el.classList.add('active');
      document.getElementById('tab-' + el.dataset.tab).classList.remove('hidden');
    });
  });
}

// ── CUENTAS ──
function renderCuentas() {
  const d = getData();
  const el = document.getElementById('cuentas-list');
  const em = document.getElementById('cuentas-empty-admin');
  if (!d.cuentas || d.cuentas.length === 0) { el.innerHTML = ''; em.classList.remove('hidden'); return; }
  em.classList.add('hidden');
  el.innerHTML = '<div class="admin-list">' + d.cuentas.map(c => `
    <div class="admin-item">
      <div class="admin-item-img">${c.imagen ? `<img src="${c.imagen}"/>` : '🎮'}</div>
      <div class="admin-item-info">
        <strong>${c.nombre} ${c.badge ? `<span class="item-badge">${c.badge}</span>` : ''}</strong>
        <span>${c.nivel} · ${c.descripcion.substring(0,50)}${c.descripcion.length>50?'...':''}</span>
      </div>
      <div class="admin-item-price">${c.precio}</div>
      <div class="admin-item-actions">
        <button class="btn-edit" onclick="editCuenta(${c.id})">Editar</button>
        <button class="btn-delete" onclick="deleteCuenta(${c.id})">✕</button>
      </div>
    </div>`).join('') + '</div>';
}

function openModal(type) {
  if (type === 'cuenta') {
    document.getElementById('cuenta-modal-title').textContent = 'Agregar cuenta';
    ['c-nombre','c-nivel','c-desc','c-precio'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('c-badge').value = '';
    document.getElementById('c-edit-id').value = '';
    document.getElementById('c-imagen').value = '';
    document.getElementById('c-preview').style.display = 'none';
  } else if (type === 'diamante') {
    document.getElementById('d-modal-title').textContent = 'Agregar paquete';
    ['d-cantidad','d-precio','d-entrega'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('d-edit-id').value = '';
    document.getElementById('d-entrega').value = 'Inmediata';
  } else if (type === 'otro') {
    document.getElementById('o-modal-title').textContent = 'Agregar servicio';
    ['o-icono','o-nombre','o-precio','o-desc'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('o-edit-id').value = '';
  }
  document.getElementById('modal-' + type).classList.remove('hidden');
}
function closeModal(type) { document.getElementById('modal-' + type).classList.add('hidden'); }

function previewImg(input, previewId) {
  const file = input.files[0]; if (!file) return;
  const r = new FileReader();
  r.onload = e => { const img = document.getElementById(previewId); img.src = e.target.result; img.style.display = 'block'; };
  r.readAsDataURL(file);
}

function saveCuenta() {
  const nombre = document.getElementById('c-nombre').value.trim();
  if (!nombre) { alert('Escribe el nombre de la cuenta.'); return; }
  const d = getData();
  const editId = parseInt(document.getElementById('c-edit-id').value);
  const file = document.getElementById('c-imagen').files[0];
  const proceed = (imgData) => {
    const obj = { nombre, nivel: document.getElementById('c-nivel').value.trim(), descripcion: document.getElementById('c-desc').value.trim(), precio: document.getElementById('c-precio').value.trim(), badge: document.getElementById('c-badge').value };
    if (imgData) obj.imagen = imgData;
    if (editId) {
      const i = d.cuentas.findIndex(c => c.id === editId);
      if (i > -1) d.cuentas[i] = { ...d.cuentas[i], ...obj };
    } else {
      obj.id = Date.now(); obj.imagen = obj.imagen || '';
      d.cuentas.push(obj);
    }
    saveData(d); closeModal('cuenta'); renderCuentas();
  };
  if (file) { const r = new FileReader(); r.onload = e => proceed(e.target.result); r.readAsDataURL(file); }
  else proceed(null);
}

function editCuenta(id) {
  const d = getData(); const c = d.cuentas.find(x => x.id === id); if (!c) return;
  document.getElementById('cuenta-modal-title').textContent = 'Editar cuenta';
  document.getElementById('c-nombre').value = c.nombre;
  document.getElementById('c-nivel').value = c.nivel;
  document.getElementById('c-desc').value = c.descripcion;
  document.getElementById('c-precio').value = c.precio;
  document.getElementById('c-badge').value = c.badge || '';
  document.getElementById('c-edit-id').value = id;
  document.getElementById('c-imagen').value = '';
  const prev = document.getElementById('c-preview');
  if (c.imagen) { prev.src = c.imagen; prev.style.display = 'block'; } else { prev.style.display = 'none'; }
  document.getElementById('modal-cuenta').classList.remove('hidden');
}

function deleteCuenta(id) {
  if (!confirm('¿Eliminar esta cuenta?')) return;
  const d = getData(); d.cuentas = d.cuentas.filter(c => c.id !== id);
  saveData(d); renderCuentas();
}

// ── DIAMANTES ──
function renderDiamantes() {
  const d = getData(); const el = document.getElementById('diamantes-list'); const em = document.getElementById('diamantes-empty-admin');
  if (!d.diamantes || d.diamantes.length === 0) { el.innerHTML = ''; em.classList.remove('hidden'); return; }
  em.classList.add('hidden');
  el.innerHTML = '<div class="admin-list">' + d.diamantes.map(dm => `
    <div class="admin-item">
      <div class="admin-item-img">💎</div>
      <div class="admin-item-info"><strong>${dm.cantidad}</strong><span>Entrega: ${dm.entrega}</span></div>
      <div class="admin-item-price">${dm.precio}</div>
      <div class="admin-item-actions">
        <button class="btn-edit" onclick="editDiamante(${dm.id})">Editar</button>
        <button class="btn-delete" onclick="deleteDiamante(${dm.id})">✕</button>
      </div>
    </div>`).join('') + '</div>';
}

function saveDiamante() {
  const cantidad = document.getElementById('d-cantidad').value.trim();
  if (!cantidad) { alert('Escribe la cantidad de diamantes.'); return; }
  const d = getData(); const editId = parseInt(document.getElementById('d-edit-id').value);
  const obj = { cantidad, precio: document.getElementById('d-precio').value.trim(), entrega: document.getElementById('d-entrega').value.trim() || 'Inmediata' };
  if (editId) { const i = d.diamantes.findIndex(x => x.id === editId); if (i > -1) d.diamantes[i] = { ...d.diamantes[i], ...obj }; }
  else { obj.id = Date.now(); d.diamantes.push(obj); }
  saveData(d); closeModal('diamante'); renderDiamantes();
}

function editDiamante(id) {
  const d = getData(); const dm = d.diamantes.find(x => x.id === id); if (!dm) return;
  document.getElementById('d-modal-title').textContent = 'Editar paquete';
  document.getElementById('d-cantidad').value = dm.cantidad;
  document.getElementById('d-precio').value = dm.precio;
  document.getElementById('d-entrega').value = dm.entrega;
  document.getElementById('d-edit-id').value = id;
  document.getElementById('modal-diamante').classList.remove('hidden');
}

function deleteDiamante(id) {
  if (!confirm('¿Eliminar este paquete?')) return;
  const d = getData(); d.diamantes = d.diamantes.filter(x => x.id !== id);
  saveData(d); renderDiamantes();
}

// ── OTROS ──
function renderOtros() {
  const d = getData(); const el = document.getElementById('otros-list'); const em = document.getElementById('otros-empty-admin');
  if (!d.otros || d.otros.length === 0) { el.innerHTML = ''; em.classList.remove('hidden'); return; }
  em.classList.add('hidden');
  el.innerHTML = '<div class="admin-list">' + d.otros.map(o => `
    <div class="admin-item">
      <div class="admin-item-img">${o.icono}</div>
      <div class="admin-item-info"><strong>${o.nombre}</strong><span>${o.descripcion.substring(0,60)}</span></div>
      <div class="admin-item-price">${o.precio}</div>
      <div class="admin-item-actions">
        <button class="btn-edit" onclick="editOtro(${o.id})">Editar</button>
        <button class="btn-delete" onclick="deleteOtro(${o.id})">✕</button>
      </div>
    </div>`).join('') + '</div>';
}

function saveOtro() {
  const nombre = document.getElementById('o-nombre').value.trim();
  if (!nombre) { alert('Escribe el nombre del servicio.'); return; }
  const d = getData(); const editId = parseInt(document.getElementById('o-edit-id').value);
  const obj = { icono: document.getElementById('o-icono').value.trim() || '🎯', nombre, precio: document.getElementById('o-precio').value.trim(), descripcion: document.getElementById('o-desc').value.trim() };
  if (editId) { const i = d.otros.findIndex(x => x.id === editId); if (i > -1) d.otros[i] = { ...d.otros[i], ...obj }; }
  else { obj.id = Date.now(); d.otros.push(obj); }
  saveData(d); closeModal('otro'); renderOtros();
}

function editOtro(id) {
  const d = getData(); const o = d.otros.find(x => x.id === id); if (!o) return;
  document.getElementById('o-modal-title').textContent = 'Editar servicio';
  document.getElementById('o-icono').value = o.icono;
  document.getElementById('o-nombre').value = o.nombre;
  document.getElementById('o-precio').value = o.precio;
  document.getElementById('o-desc').value = o.descripcion;
  document.getElementById('o-edit-id').value = id;
  document.getElementById('modal-otro').classList.remove('hidden');
}

function deleteOtro(id) {
  if (!confirm('¿Eliminar este servicio?')) return;
  const d = getData(); d.otros = d.otros.filter(x => x.id !== id);
  saveData(d); renderOtros();
}

// ── TEXTOS ──
function loadTextos() {
  const d = getData(); const s = d.site;
  document.getElementById('txt-nombre').value = s.nombre || '';
  document.getElementById('txt-hero-title').value = s.heroTitle || '';
  document.getElementById('txt-hero-sub').value = s.heroSub || '';
  document.getElementById('txt-footer').value = s.footer || '';
}
function saveTextos() {
  const d = getData();
  d.site.nombre = document.getElementById('txt-nombre').value.trim();
  d.site.heroTitle = document.getElementById('txt-hero-title').value.trim();
  d.site.heroSub = document.getElementById('txt-hero-sub').value.trim();
  d.site.footer = document.getElementById('txt-footer').value.trim();
  saveData(d);
  const m = document.getElementById('textos-saved'); m.classList.remove('hidden'); setTimeout(() => m.classList.add('hidden'), 2500);
}

// ── CONTACTO ──
function loadContacto() {
  const d = getData();
  document.getElementById('txt-wa').value = d.site.whatsapp || '';
  document.getElementById('txt-wa-msg').value = d.site.whatsappMsg || '';
}
function saveContacto() {
  const d = getData();
  d.site.whatsapp = document.getElementById('txt-wa').value.trim();
  d.site.whatsappMsg = document.getElementById('txt-wa-msg').value.trim();
  saveData(d);
  const m = document.getElementById('contacto-saved'); m.classList.remove('hidden'); setTimeout(() => m.classList.add('hidden'), 2500);
}
