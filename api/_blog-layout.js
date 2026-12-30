// Piezas de página compartidas por /api/blog.js y /api/blog/[slug].js: mismo header, footer, botón flotante de
// WhatsApp y aviso de cookies que ya tiene index.html, para que el blog se vea como una sección más del sitio.
const HEADER = `<div class="topbar"><div class="wrap"><span class="social-nav"><a href="https://www.instagram.com/thermotech_madrid/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07c-1.28.06-2.15.26-2.91.56a5.87 5.87 0 00-2.12 1.38A5.87 5.87 0 00.64 4.13c-.3.76-.5 1.63-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.31.79.72 1.46 1.38 2.12.66.66 1.33 1.07 2.12 1.38.76.3 1.63.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56a5.87 5.87 0 002.12-1.38 5.87 5.87 0 001.38-2.12c.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91a5.87 5.87 0 00-1.38-2.12A5.87 5.87 0 0019.86.63c-.76-.3-1.63-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1012 18.16 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1112 8a4 4 0 010 8zm6.41-10.4a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/></svg></a><a href="https://www.youtube.com/@ServicioTecnicoThermomix" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 00.5 6.19 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.81 3.02 3.02 0 002.12 2.14C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.55a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.81zM9.6 15.6V8.4l6.4 3.6-6.4 3.6z"/></svg></a></span></div></div>
<header class="header">
<div class="wrap nav">
  <a class="brand" href="/"><img class="logo" src="/assets/img/logo-thermotech.webp" width="562" height="119" alt="ThermomixTech"></a>
  <nav class="links" id="mainMenu">
    <a href="/#modelos">Modelos</a>
    <a href="/#problemas">Qué le pasa</a>
    <a href="/#rapidez">Reparación rápida</a>
    <a href="/servicios">Precios</a>
    <a href="/#recogida">Recogida</a>
    <a href="/blog">Blog</a>
    <a href="/#contacto">Contacto</a>
    <span class="social-nav"><a href="https://www.instagram.com/thermotech_madrid/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07c-1.28.06-2.15.26-2.91.56a5.87 5.87 0 00-2.12 1.38A5.87 5.87 0 00.64 4.13c-.3.76-.5 1.63-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.31.79.72 1.46 1.38 2.12.66.66 1.33 1.07 2.12 1.38.76.3 1.63.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56a5.87 5.87 0 002.12-1.38 5.87 5.87 0 001.38-2.12c.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91a5.87 5.87 0 00-1.38-2.12A5.87 5.87 0 0019.86.63c-.76-.3-1.63-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1012 18.16 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1112 8a4 4 0 010 8zm6.41-10.4a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/></svg></a><a href="https://www.youtube.com/@ServicioTecnicoThermomix" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 00.5 6.19 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.81 3.02 3.02 0 002.12 2.14C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.55a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.81zM9.6 15.6V8.4l6.4 3.6-6.4 3.6z"/></svg></a></span>
    <a class="navcita" href="/#cita"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>Pedir cita</a>
  </nav>
  <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="mainMenu">Menú</button>
</div>
</header><div class="disclaimer-bar">Somos un servicio técnico independiente. No vemos equipos en garantía.</div>`;

const FOOTER = `<footer>
<div class="wrap footer">
  <span class="brand"><img class="logo" src="/assets/img/logo-thermotech.webp" width="562" height="119" alt="ThermomixTech"></span>
  <div>ThermomixTech · Servicio Técnico Thermomix · Madrid</div>
  <a href="https://maps.app.goo.gl/ZHg9PC73ZWS8JSLF6" target="_blank" rel="noopener">Ubicación y reseñas</a>
</div>
</footer>`;

const FLOAT_WA = `<a class="float-wa" href="https://api.whatsapp.com/send?phone=34649970128&text=%C2%A1Hola%20ThermomixTech!" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3.5A12.4 12.4 0 0 0 5.3 22l-1.6 6.2 6.35-1.66A12.4 12.4 0 1 0 16 3.5Zm0 22.5a10.1 10.1 0 0 1-5.16-1.4l-.37-.22-3.77.99 1.01-3.66-.24-.39A10.1 10.1 0 1 1 16 26Zm5.54-7.55c-.3-.15-1.8-.89-2.08-.99-.28-.1-.49-.15-.69.15-.2.3-.8.99-.98 1.19-.18.2-.36.23-.67.08-.3-.15-1.29-.48-2.46-1.52-.91-.81-1.52-1.82-1.7-2.12-.18-.3-.02-.47.14-.62.14-.14.3-.36.46-.54.16-.18.2-.3.31-.51.1-.2.05-.39-.03-.54-.08-.15-.7-1.68-.96-2.3-.25-.6-.51-.52-.69-.53h-.6c-.2 0-.54.08-.82.39-.28.3-1.08 1.06-1.08 2.59 0 1.52 1.11 2.99 1.26 3.2.15.2 2.18 3.34 5.29 4.69.74.32 1.32.51 1.77.65.74.24 1.41.2 1.95.12.6-.09 1.8-.73 2.05-1.45.25-.71.25-1.32.18-1.45-.08-.13-.29-.2-.59-.35Z"/></svg></a>`;

const COOKIE_BANNER = `<div id="cookie-banner" class="cookie-banner" hidden>
  <p>Utilizamos cookies y tecnologías similares propias y de terceros, de sesión o persistentes, para hacer funcionar de manera segura nuestra página web y personalizar su contenido. Igualmente, utilizamos cookies para medir y obtener datos de la navegación que realizas y para ajustar la publicidad a tus gustos y preferencias. Puedes aceptar el uso de cookies a continuación.</p>
  <div class="cookie-actions">
    <button type="button" class="cookie-btn" id="cookie-accept">Aceptar</button>
    <button type="button" class="cookie-btn" id="cookie-reject">Rechazar</button>
    <a class="cookie-btn cookie-link" href="https://kelatos.com/privacy-policy/" target="_blank" rel="noopener">Política de privacidad</a>
  </div>
  <button type="button" class="cookie-close" id="cookie-close" aria-label="Cerrar">&times;</button>
</div>
<style>
.cookie-banner{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#22262f;color:#fff;padding:20px 56px 20px 20px;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px;text-align:center;box-shadow:0 -8px 30px rgba(0,0,0,.25);font-family:Arial,Helvetica,sans-serif}
.cookie-banner:not([hidden]){display:flex}
.cookie-banner p{margin:0;max-width:900px;font-size:13.5px;line-height:1.5;flex:1 1 500px;color:#fff}
.cookie-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;flex:0 0 auto}
.cookie-btn{display:inline-block;border:0;background:#1fb6ad;color:#fff!important;font-weight:700;font-size:13.5px;padding:10px 18px;border-radius:6px;cursor:pointer;text-decoration:none;white-space:nowrap}
.cookie-btn:hover{background:#189d95}
.cookie-close{position:absolute;top:10px;right:14px;background:transparent;border:0;color:#aab0bb;font-size:22px;line-height:1;cursor:pointer;padding:6px 8px}
.cookie-close:hover{color:#fff}
@media(max-width:700px){
  .cookie-banner{padding:18px 40px 18px 16px;text-align:left}
  .cookie-banner p{font-size:12.5px}
  .cookie-actions{flex-direction:column;align-items:stretch;width:100%}
  .cookie-btn{width:100%;text-align:center;padding:12px 16px}
}
</style>
<script>
(function(){
  var KEY='kelatos_cookie_consent';
  var banner=document.getElementById('cookie-banner');
  if(!banner) return;
  var already=false;
  try{ already=!!localStorage.getItem(KEY); }catch(e){}
  if(already){ banner.hidden=true; return; }
  banner.hidden=false;
  function setConsent(value){
    try{ localStorage.setItem(KEY,value); }catch(e){}
    banner.hidden=true;
  }
  var a=document.getElementById('cookie-accept'); if(a) a.addEventListener('click',function(){setConsent('accepted')});
  var r=document.getElementById('cookie-reject'); if(r) r.addEventListener('click',function(){setConsent('rejected')});
  var c=document.getElementById('cookie-close'); if(c) c.addEventListener('click',function(){setConsent('dismissed')});
})();
</script>`;

const MENU_SCRIPT = `<script>
const menuBtn=document.getElementById('menuBtn'),mainMenu=document.getElementById('mainMenu');
menuBtn?.addEventListener('click',()=>{const open=mainMenu.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open?'true':'false')});
mainMenu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainMenu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}));
</script>`;

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function paginaLayout({ title, description, canonical, ogImage, body, tipo = "website" }) {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description || "")}">
<link rel="canonical" href="${esc(canonical)}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css">
<link rel="stylesheet" href="/assets/blog.css">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description || "")}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:type" content="${tipo}">
${ogImage ? `<meta property="og:image" content="${esc(ogImage)}">` : ""}
<meta name="robots" content="index,follow">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-K4XP2RLCZN"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-K4XP2RLCZN');</script>
</head><body>
${HEADER}
<main>${body}</main>
${FOOTER}
${FLOAT_WA}
${COOKIE_BANNER}
${MENU_SCRIPT}
</body></html>`;
}

function tarjetaArticulo(p) {
  return `<a class="blog-card" href="/blog/${esc(p.slug)}">
    ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy">` : `<div class="blog-card-noimg" aria-hidden="true"></div>`}
    <div class="blog-card-body">
      <span class="blog-cat">${esc(p.category || "")}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description || "")}</p>
      <span class="blog-meta">${esc(p.date || "")} · ${esc(p.readingMinutes || 1)} min</span>
    </div>
  </a>`;
}

function pagina404() {
  return paginaLayout({
    title: "Artículo no encontrado | ThermomixTech",
    description: "El artículo que buscas no existe o ha sido movido.",
    canonical: "https://reparacionderobotcocina.com.es/blog",
    body: `<section class="blog-hero"><div class="wrap"><h1 class="title">Artículo no encontrado</h1><p class="lead">Puede que el enlace esté caducado o ya no exista. <a href="/blog">Vuelve al blog</a>.</p></div></section>`,
  });
}

module.exports = { paginaLayout, tarjetaArticulo, pagina404, esc };
