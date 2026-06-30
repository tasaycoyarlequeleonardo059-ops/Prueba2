const DEFAULT_DATA = {
  site: {
    nombre: "FF Store Perú",
    tagline: "Cuentas premium y diamantes al mejor precio",
    heroTitle: "Tu cuenta de Free Fire al siguiente nivel",
    heroSub: "Cuentas con skins, pases de élite y diamantes. Entrega inmediata y garantizada.",
    footer: "FF Store Perú — Vendedor verificado",
    whatsapp: "51999999999",
    whatsappMsg: "Hola, quiero comprar una cuenta / diamantes"
  },
  cuentas: [
    { id: 1, nombre: "Cuenta Starter", nivel: "Nivel 30", precio: "S/ 25", descripcion: "Ideal para empezar. Incluye personaje desbloqueado y algunas skins básicas.", badge: "", imagen: "" },
    { id: 2, nombre: "Cuenta Pro", nivel: "Nivel 60+", precio: "S/ 80", descripcion: "Con skins épicas, emotes y pase de élite activo. Lista para competir.", badge: "POPULAR", imagen: "" },
    { id: 3, nombre: "Cuenta Elite", nivel: "Nivel 80+", precio: "S/ 150", descripcion: "Cuenta top con colecciones exclusivas, diamantes acumulados y rango Heroico.", badge: "TOP", imagen: "" }
  ],
  diamantes: [
    { id: 1, cantidad: "100 💎", precio: "S/ 8", entrega: "Inmediata" },
    { id: 2, cantidad: "310 💎", precio: "S/ 20", entrega: "Inmediata" },
    { id: 3, cantidad: "520 💎", precio: "S/ 32", entrega: "Inmediata" },
    { id: 4, cantidad: "1060 💎", precio: "S/ 60", entrega: "Inmediata" },
    { id: 5, cantidad: "2180 💎", precio: "S/ 110", entrega: "Inmediata" }
  ],
  otros: [
    { id: 1, icono: "🏆", nombre: "Pase de Élite", precio: "S/ 15", descripcion: "Activa el pase de élite en tu cuenta existente." },
    { id: 2, icono: "👤", nombre: "Cambio de nombre", precio: "S/ 5", descripcion: "Cambia el nombre de tu cuenta cuantas veces quieras." },
    { id: 3, icono: "🎯", nombre: "Subida de rango", precio: "Consultar", descripcion: "Te ayudamos a subir de rango con jugadores expertos." }
  ]
};

function getData() {
  try {
    const raw = localStorage.getItem('ff_data');
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_DATA));
    return JSON.parse(raw);
  } catch(e) {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData(data) {
  localStorage.setItem('ff_data', JSON.stringify(data));
}

function getWALink(data, extra) {
  const num = data.site.whatsapp || '51999999999';
  const msg = encodeURIComponent(extra || data.site.whatsappMsg || 'Hola');
  return `https://wa.me/${num}?text=${msg}`;
}
