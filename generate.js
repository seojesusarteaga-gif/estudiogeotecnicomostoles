const fs = require('fs');
const path = require('path');

const PHONE = '927322578';
const PHONE_DISPLAY = '927 32 25 78';
const EMAIL = 'contacto@ingeotec2001.es';
const DOMAIN = 'https://www.ingeotec2001.es';

function navbar(active = '') {
  return `<nav class="navbar" id="navbar">
  <div class="container navbar-inner">
    <a href="/" class="navbar-brand">
      <img src="../assets/logo.png" alt="Ingeotec 2001" onerror="this.style.display='none'">
      <span class="navbar-brand-text">Ingeotec <span>2001</span></span>
    </a>
    <ul class="navbar-links" id="navLinks">
      <li><a href="/#servicios">Servicios</a></li>
      <li><a href="/#nosotros">Nosotros</a></li>
      <li><a href="/#zonas">Zonas</a></li>
      <li><a href="../precio-estudio-geotecnico/">Precio</a></li>
      <li><a href="/#contacto">Contacto</a></li>
    </ul>
    <a href="tel:${PHONE}" class="navbar-cta">
      <i class="fas fa-phone"></i> ${PHONE_DISPLAY}
    </a>
    <button class="navbar-menu-toggle" id="menuToggle" aria-label="Abrir menú">
      <i class="fas fa-bars"></i>
    </button>
  </div>
</nav>`;
}

function footer() {
  return `<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="footer-brand">Ingeotec <span>2001</span></div>
        <p class="footer-desc">Estudios geotécnicos, sondeos y reconocimiento del terreno en Móstoles y toda la zona sur y oeste de Madrid.</p>
      </div>
      <div>
        <h4>Servicios</h4>
        <ul class="footer-links">
          <li><a href="../estudios-geotecnicos-edificacion/">Geotecnia para edificación</a></li>
          <li><a href="../informes-geotecnicos-obra-civil/">Obra civil</a></li>
          <li><a href="../sondeos-geotecnicos/">Sondeos geotécnicos</a></li>
          <li><a href="../precio-estudio-geotecnico/">Precio estudio geotécnico</a></li>
        </ul>
      </div>
      <div>
        <h4>Municipios</h4>
        <ul class="footer-links">
          <li><a href="../estudio-geotecnico-alcorcon/">Alcorcón</a></li>
          <li><a href="../estudio-geotecnico-leganes/">Leganés</a></li>
          <li><a href="../estudio-geotecnico-fuenlabrada/">Fuenlabrada</a></li>
          <li><a href="../estudio-geotecnico-getafe/">Getafe</a></li>
          <li><a href="../estudio-geotecnico-parla/">Parla</a></li>
          <li><a href="/">Móstoles</a></li>
        </ul>
      </div>
      <div>
        <h4>Contacto</h4>
        <ul class="footer-links">
          <li><a href="tel:${PHONE}"><i class="fas fa-phone" style="width:16px"></i> ${PHONE_DISPLAY}</a></li>
          <li><a href="mailto:${EMAIL}"><i class="fas fa-envelope" style="width:16px"></i> ${EMAIL}</a></li>
          <li><a href="https://wa.me/34${PHONE}" target="_blank" rel="noopener"><i class="fab fa-whatsapp" style="width:16px"></i> WhatsApp</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; 2026 Ingeotec 2001 — Estudios Geotécnicos Móstoles.</span>
      <div class="footer-social">
        <a href="https://wa.me/34${PHONE}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
      </div>
    </div>
  </div>
</footer>
<a href="tel:${PHONE}" class="floating-phone"><i class="fas fa-phone"></i> Llamar — ${PHONE_DISPLAY}</a>`;
}

function script() {
  return `<script>
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
});
document.getElementById('menuToggle')?.addEventListener('click', () => {
  const links = document.getElementById('navLinks');
  const open = links.dataset.open === '1';
  links.dataset.open = open ? '0' : '1';
  Object.assign(links.style, {
    display: open ? 'none' : 'flex', position: open ? '' : 'absolute',
    top: open ? '' : '72px', left: open ? '' : '0', right: open ? '' : '0',
    flexDirection: open ? '' : 'column', background: open ? '' : 'white',
    padding: open ? '' : '16px 24px', boxShadow: open ? '' : '0 8px 32px rgba(0,0,0,0.1)',
    gap: open ? '' : '12px', zIndex: open ? '' : '99'
  });
});
function handleSubmit(e){ e.preventDefault(); document.getElementById('formSuccess').style.display='block'; return false; }
<\/script>`;
}

function ctaBanner(title = '¿Necesitas un estudio geotécnico?') {
  return `<section class="cta-banner">
  <div class="container">
    <h2>${title}</h2>
    <p>Presupuesto sin compromiso en menos de 24 horas.</p>
    <a href="tel:${PHONE}" class="cta-phone">${PHONE_DISPLAY}</a>
    <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
      <a href="tel:${PHONE}" class="btn btn-primary" style="font-size:16px;padding:16px 32px;"><i class="fas fa-phone"></i> Llamar ahora</a>
      <a href="https://wa.me/34${PHONE}" class="btn btn-accent" style="font-size:16px;padding:16px 32px;" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp</a>
    </div>
  </div>
</section>`;
}

function contactSection() {
  return `<section class="section" id="contacto">
  <div class="container">
    <div class="section-header reveal">
      <span class="section-label">Contacto</span>
      <h2>Cuéntanos tu proyecto</h2>
      <p>Te respondemos en menos de 24 horas</p>
    </div>
    <div class="contact-wrap reveal">
      <form class="contact-form" onsubmit="return handleSubmit(event)">
        <h3>Pide tu presupuesto gratuito</h3>
        <div class="form-hint">Te llamamos hoy mismo sin compromiso.</div>
        <input type="text" class="form-input" placeholder="Tu nombre" required>
        <input type="tel" class="form-input" placeholder="Tu teléfono" required>
        <input type="email" class="form-input" placeholder="Tu email (opcional)">
        <textarea class="form-input" placeholder="Cuéntanos tu proyecto..."></textarea>
        <button type="submit" class="btn-submit"><i class="fas fa-paper-plane"></i> Enviar</button>
        <p id="formSuccess" style="display:none;color:var(--brand);font-size:14px;margin-top:8px;">✓ Enviado. Te contactaremos en breve.</p>
      </form>
      <div class="contact-info">
        <h3>Contacto directo</h3>
        <div class="form-hint" style="margin-bottom:8px;">O contáctanos directamente:</div>
        <a class="contact-item" href="tel:${PHONE}">
          <div class="contact-icon"><i class="fas fa-phone"></i></div>
          <div><div class="label">Teléfono</div><div class="value">${PHONE_DISPLAY}</div></div>
        </a>
        <a class="contact-item" href="https://wa.me/34${PHONE}" target="_blank" rel="noopener">
          <div class="contact-icon" style="color:#25d366;background:rgba(37,211,102,0.1);"><i class="fab fa-whatsapp"></i></div>
          <div><div class="label">WhatsApp</div><div class="value">${PHONE_DISPLAY}</div></div>
        </a>
        <a class="contact-item" href="mailto:${EMAIL}">
          <div class="contact-icon"><i class="fas fa-envelope"></i></div>
          <div><div class="label">Email</div><div class="value">${EMAIL}</div></div>
        </a>
      </div>
    </div>
  </div>
</section>`;
}

function head({ title, desc, canonical, slug }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${DOMAIN}/${slug}/">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="${DOMAIN}/${slug}/">
<meta name="robots" content="index, follow">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<link rel="stylesheet" href="../assets/styles.css">`;
}

// ============================================================
// MUNICIPALITY PAGES
// ============================================================

const municipalities = [
  {
    slug: 'estudio-geotecnico-alcorcon',
    name: 'Alcorcón',
    provincia: 'Madrid',
    pop: '170.000',
    desc_short: 'municipio del área metropolitana sur de Madrid',
    characteristic: 'con importante actividad residencial y de rehabilitación de edificios',
    nearby: ['leganes','fuenlabrada','mostoles','getafe','madrid'],
  },
  {
    slug: 'estudio-geotecnico-leganes',
    name: 'Leganés',
    provincia: 'Madrid',
    pop: '195.000',
    desc_short: 'municipio limítrofe con Madrid capital y Getafe',
    characteristic: 'con alta densidad de edificación residencial e industrial',
    nearby: ['alcorcon','getafe','fuenlabrada','mostoles','madrid'],
  },
  {
    slug: 'estudio-geotecnico-fuenlabrada',
    name: 'Fuenlabrada',
    provincia: 'Madrid',
    pop: '190.000',
    desc_short: 'municipio del sur metropolitano de Madrid',
    characteristic: 'con suelos arcillosos expansivos frecuentes que requieren estudio detallado',
    nearby: ['mostoles','leganes','getafe','parla','humanes-de-madrid'],
  },
  {
    slug: 'estudio-geotecnico-getafe',
    name: 'Getafe',
    provincia: 'Madrid',
    pop: '193.000',
    desc_short: 'municipio industrial y residencial del sur de Madrid',
    characteristic: 'con crecimiento urbanístico activo en sus sectores norte y sur',
    nearby: ['leganes','fuenlabrada','parla','madrid','valdemoro'],
  },
  {
    slug: 'estudio-geotecnico-parla',
    name: 'Parla',
    provincia: 'Madrid',
    pop: '125.000',
    desc_short: 'municipio con fuerte crecimiento residencial en Madrid sur',
    characteristic: 'con terrenos variables que exigen caracterización geotécnica previa',
    nearby: ['fuenlabrada','getafe','valdemoro','torrejon-de-la-calzada','humanes-de-madrid'],
  },
  {
    slug: 'estudio-geotecnico-navalcarnero',
    name: 'Navalcarnero',
    provincia: 'Madrid',
    pop: '30.000',
    desc_short: 'capital comarcal del suroeste de Madrid',
    characteristic: 'con promotores de vivienda unifamiliar y expansión residencial activa',
    nearby: ['arroyomolinos','el-alamo','mostoles','villaviciosa-de-odon','brunete'],
  },
  {
    slug: 'estudio-geotecnico-arroyomolinos',
    name: 'Arroyomolinos',
    provincia: 'Madrid',
    pop: '31.000',
    desc_short: 'municipio en rápido crecimiento del oeste de Madrid',
    characteristic: 'con numerosas promociones de vivienda unifamiliar y pareada',
    nearby: ['navalcarnero','mostoles','brunete','villaviciosa-de-odon','boadilla-del-monte'],
  },
  {
    slug: 'estudio-geotecnico-villaviciosa-de-odon',
    name: 'Villaviciosa de Odón',
    provincia: 'Madrid',
    pop: '28.000',
    desc_short: 'municipio residencial del oeste metropolitano de Madrid',
    characteristic: 'con alta demanda de estudios geotécnicos para viviendas unifamiliares y chalets',
    nearby: ['navalcarnero','arroyomolinos','mostoles','boadilla-del-monte','majadahonda'],
  },
  {
    slug: 'estudio-geotecnico-brunete',
    name: 'Brunete',
    provincia: 'Madrid',
    pop: '12.000',
    desc_short: 'municipio del oeste de Madrid con nuevo desarrollo residencial',
    characteristic: 'con suelos graníticos y arcillosos en función de la zona de actuación',
    nearby: ['navalcarnero','arroyomolinos','mostoles','villaviciosa-de-odon','boadilla-del-monte'],
  },
  {
    slug: 'estudio-geotecnico-el-alamo',
    name: 'El Álamo',
    provincia: 'Madrid',
    pop: '9.000',
    desc_short: 'municipio del suroeste de Madrid con autoconstrucción y vivienda unifamiliar',
    characteristic: 'con terrenos arcillo-margosos que requieren estudio geotécnico previo a la cimentación',
    nearby: ['navalcarnero','arroyomolinos','mostoles','fuenlabrada','parla'],
  },
  {
    slug: 'estudio-geotecnico-pinto',
    name: 'Pinto',
    provincia: 'Madrid',
    pop: '52.000',
    desc_short: 'municipio con importante corredor industrial en el sur de Madrid',
    characteristic: 'con suelos heterogéneos por su actividad industrial y logística',
    nearby: ['valdemoro','getafe','parla','san-martin-de-la-vega','ciempozuelos'],
  },
  {
    slug: 'estudio-geotecnico-valdemoro',
    name: 'Valdemoro',
    provincia: 'Madrid',
    pop: '75.000',
    desc_short: 'municipio logístico y residencial en expansión al sur de Madrid',
    characteristic: 'con grandes áreas de desarrollo urbanístico y logístico',
    nearby: ['pinto','getafe','parla','ciempozuelos','san-martin-de-la-vega'],
  },
  {
    slug: 'estudio-geotecnico-torrejon-de-la-calzada',
    name: 'Torrejón de la Calzada',
    provincia: 'Madrid',
    pop: '22.000',
    desc_short: 'municipio residencial del corredor sur de Madrid',
    characteristic: 'con crecimiento de viviendas unifamiliares y bloques residenciales',
    nearby: ['parla','fuenlabrada','getafe','pinto','humanes-de-madrid'],
  },
  {
    slug: 'estudio-geotecnico-ciempozuelos',
    name: 'Ciempozuelos',
    provincia: 'Madrid',
    pop: '24.000',
    desc_short: 'municipio del extremo sur de la Comunidad de Madrid',
    characteristic: 'con suelos de vega y terrazas del río Jarama que requieren caracterización específica',
    nearby: ['valdemoro','pinto','san-martin-de-la-vega','getafe','parla'],
  },
  {
    slug: 'estudio-geotecnico-san-martin-de-la-vega',
    name: 'San Martín de la Vega',
    provincia: 'Madrid',
    pop: '18.000',
    desc_short: 'municipio del sur de Madrid con actividad industrial y residencial',
    characteristic: 'con terrenos aluviales del Jarama que presentan características geotécnicas especiales',
    nearby: ['valdemoro','pinto','ciempozuelos','getafe','arganda-del-rey'],
  },
  {
    slug: 'estudio-geotecnico-boadilla-del-monte',
    name: 'Boadilla del Monte',
    provincia: 'Madrid',
    pop: '53.000',
    desc_short: 'municipio residencial de alto valor en el oeste de Madrid',
    characteristic: 'con demanda de estudios geotécnicos para viviendas de alto standing y urbanizaciones',
    nearby: ['arroyomolinos','majadahonda','villaviciosa-de-odon','mostoles','pozuelo-de-alarcon'],
  },
  {
    slug: 'estudio-geotecnico-pozuelo-de-alarcon',
    name: 'Pozuelo de Alarcón',
    provincia: 'Madrid',
    pop: '87.000',
    desc_short: 'municipio residencial premium del oeste de la Comunidad de Madrid',
    characteristic: 'con suelos graníticos y alta demanda de informes geotécnicos para viviendas de lujo',
    nearby: ['boadilla-del-monte','majadahonda','las-rozas','mostoles','madrid'],
  },
  {
    slug: 'estudio-geotecnico-majadahonda',
    name: 'Majadahonda',
    provincia: 'Madrid',
    pop: '74.000',
    desc_short: 'municipio residencial del noroeste de Madrid con alta actividad constructiva',
    characteristic: 'con estudios geotécnicos frecuentes para rehabilitaciones y nuevas promociones',
    nearby: ['las-rozas','boadilla-del-monte','pozuelo-de-alarcon','arroyomolinos','mostoles'],
  },
  {
    slug: 'estudio-geotecnico-las-rozas',
    name: 'Las Rozas',
    provincia: 'Madrid',
    pop: '100.000',
    desc_short: 'municipio residencial y de negocios del noroeste de Madrid',
    characteristic: 'con crecimiento sostenido de nuevas promociones residenciales y terciarias',
    nearby: ['majadahonda','boadilla-del-monte','pozuelo-de-alarcon','galapagar','collado-villalba'],
  },
  {
    slug: 'estudio-geotecnico-humanes-de-madrid',
    name: 'Humanes de Madrid',
    provincia: 'Madrid',
    pop: '20.000',
    desc_short: 'municipio industrial y residencial entre Leganés y Fuenlabrada',
    characteristic: 'con actividad industrial y residencial en el corredor sur de Madrid',
    nearby: ['fuenlabrada','leganes','mostoles','parla','torrejon-de-la-calzada'],
  },
];

function muniPage(m) {
  const nearbyLinks = m.nearby.map(s => {
    const found = municipalities.find(x => x.slug.replace('estudio-geotecnico-','') === s);
    const label = found ? found.name : s.replace(/-/g,' ').replace(/\b\w/g, c => c.toUpperCase());
    return `<a href="../estudio-geotecnico-${s}/">${label}</a>`;
  }).join('\n      ');

  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": `Ingeotec 2001 — Estudio Geotécnico ${m.name}`,
    "description": `Estudios geotécnicos en ${m.name}. Sondeos, informes para edificación y obra civil en ${m.name} y alrededores.`,
    "url": `${DOMAIN}/${m.slug}/`,
    "telephone": `+34${PHONE}`,
    "email": EMAIL,
    "address": { "@type": "PostalAddress", "addressLocality": m.name, "addressRegion": "Madrid", "addressCountry": "ES" },
    "areaServed": [m.name, "Móstoles", "Madrid"],
    "priceRange": "€€"
  }, null, 2);

  return `${head({
    title: `Estudio Geotécnico en ${m.name} | Informe Geotécnico Rápido — Ingeotec 2001`,
    desc: `Estudios geotécnicos en ${m.name}, ${m.provincia}. Sondeos y reconocimiento del terreno para edificación y obra civil. Presupuesto sin compromiso en 24h. ☎ ${PHONE_DISPLAY}`,
    canonical: `${DOMAIN}/${m.slug}/`,
    slug: m.slug
  })}
<script type="application/ld+json">${schema}</script>
</head>
<body>

${navbar()}

<!-- HERO -->
<section class="muni-hero">
  <div class="container">
    <nav class="breadcrumb" style="padding-top:0;margin-bottom:24px;">
      <a href="/">Inicio</a><span>›</span>
      <a href="/#zonas">Municipios</a><span>›</span>
      <span>Estudio Geotécnico ${m.name}</span>
    </nav>
    <h1>Estudio Geotécnico en ${m.name}</h1>
    <p>Estudios geotécnicos acreditados en ${m.name}. Sondeos, calicatas e informes para edificación y obra civil con entrega en 3–7 días laborables.</p>
    <div class="muni-hero-actions">
      <a href="tel:${PHONE}" class="btn btn-primary"><i class="fas fa-phone"></i> Llamar ahora</a>
      <a href="https://wa.me/34${PHONE}" class="btn btn-accent" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp</a>
      <a href="#contacto" class="btn btn-outline"><i class="fas fa-envelope"></i> Presupuesto gratis</a>
    </div>
  </div>
</section>

<!-- MAIN CONTENT -->
<section class="section">
  <div class="container">
    <div class="muni-content">
      <div class="muni-main reveal">
        <h2>Estudios geotécnicos para proyectos en ${m.name}</h2>
        <p>Ingeotec 2001 ofrece servicios completos de geotecnia en ${m.name}, ${m.desc_short} ${m.characteristic}. Realizamos el reconocimiento del terreno con equipos propios y entregamos el informe geotécnico completo en 3–7 días laborables.</p>
        <p>Nuestros estudios geotécnicos en ${m.name} cumplen con el Código Técnico de la Edificación (CTE DB-SE-C) y son aceptados por todos los colegios profesionales, ayuntamientos y entidades bancarias de la Comunidad de Madrid.</p>

        <h3>¿Por qué necesitas un estudio geotécnico en ${m.name}?</h3>
        <p>El estudio geotécnico es obligatorio por ley para cualquier proyecto de construcción nueva en ${m.name}. Sin este informe, el arquitecto no puede redactar el proyecto de cimentación ni el ayuntamiento conceder la licencia de obra.</p>
        <p>En ${m.name}, las características del terreno varían según la zona: es imprescindible conocer la capacidad portante del suelo, la profundidad del nivel freático y la presencia de estratos blandos antes de diseñar la cimentación.</p>

        <h3>Servicios geotécnicos que ofrecemos en ${m.name}</h3>
        <ul>
          <li>Estudios geotécnicos para viviendas unifamiliares y bloques residenciales</li>
          <li>Informes geotécnicos para naves industriales y locales comerciales</li>
          <li>Sondeos mecánicos a rotación y percusión</li>
          <li>Calicatas con retroexcavadora</li>
          <li>Ensayos de penetración dinámica SPT y DPSH</li>
          <li>Ensayos de laboratorio geotécnico (granulometría, límites de Atterberg, consolidación)</li>
          <li>Informes geotécnicos para rehabilitación y refuerzo de cimentaciones</li>
          <li>Estudios para obra civil e infraestructuras</li>
        </ul>

        <h3>¿Cuánto cuesta un estudio geotécnico en ${m.name}?</h3>
        <p>El precio del estudio geotécnico en ${m.name} depende del tipo de obra y la extensión del terreno. Orientativamente:</p>
        <ul>
          <li>Vivienda unifamiliar: desde 350 € – 700 €</li>
          <li>Bloque residencial o nave industrial: desde 800 € – 2.500 €</li>
          <li>Obra civil o infraestructura: presupuesto personalizado</li>
        </ul>
        <p>Solicita tu presupuesto sin compromiso y te respondemos en menos de 24 horas.</p>

        <h3>¿Cuánto tarda el estudio geotécnico en ${m.name}?</h3>
        <p>Tras el reconocimiento del terreno (normalmente en 1–2 días desde la confirmación), entregamos el informe geotécnico completo en 3–7 días laborables. Para urgencias, consulta disponibilidad.</p>

        <div class="nearby-munis">
          <h3>También realizamos estudios geotécnicos en municipios cercanos:</h3>
          <div class="nearby-grid">
            ${nearbyLinks}
            <a href="/">Móstoles</a>
          </div>
        </div>
      </div>
      <div class="sidebar-card reveal">
        <h3>Pide presupuesto gratis</h3>
        <a href="tel:${PHONE}" class="btn btn-primary"><i class="fas fa-phone"></i> ${PHONE_DISPLAY}</a>
        <a href="https://wa.me/34${PHONE}" class="btn btn-accent" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp</a>
        <ul class="sidebar-links">
          <li><a href="../estudios-geotecnicos-edificacion/"><i class="fas fa-chevron-right"></i> Geotecnia para edificación</a></li>
          <li><a href="../sondeos-geotecnicos/"><i class="fas fa-chevron-right"></i> Sondeos geotécnicos</a></li>
          <li><a href="../informes-geotecnicos-obra-civil/"><i class="fas fa-chevron-right"></i> Obra civil</a></li>
          <li><a href="../precio-estudio-geotecnico/"><i class="fas fa-chevron-right"></i> Ver precios</a></li>
          <li><a href="../que-es-un-estudio-geotecnico/"><i class="fas fa-chevron-right"></i> ¿Qué es un estudio geotécnico?</a></li>
        </ul>
        <div style="margin-top:20px;padding:16px;background:rgba(0,128,0,0.06);border-radius:10px;font-size:13px;color:var(--ink-muted);">
          <strong style="color:var(--ink);display:block;margin-bottom:6px;">✓ Entrega en 3–7 días</strong>
          <strong style="color:var(--ink);display:block;margin-bottom:6px;">✓ Presupuesto en 24h</strong>
          <strong style="color:var(--ink);display:block;margin-bottom:6px;">✓ Precio cerrado</strong>
          <strong style="color:var(--ink);display:block;">✓ +500 proyectos en Madrid</strong>
        </div>
      </div>
    </div>
  </div>
</section>

${ctaBanner(`¿Necesitas un estudio geotécnico en ${m.name}?`)}
${contactSection()}
${footer()}
${script()}
</body>
</html>`;
}

// ============================================================
// SERVICE PAGES
// ============================================================

const servicios = [
  {
    slug: 'estudios-geotecnicos-edificacion',
    title: 'Estudios Geotécnicos para Edificación en Madrid | Ingeotec 2001',
    desc: 'Estudios geotécnicos para viviendas, bloques y naves en Madrid. Cumplimiento CTE DB-SE-C. Sondeos propios. Entrega en 3–7 días. ☎ 927 32 25 78',
    h1: 'Estudios Geotécnicos para Edificación en Madrid',
    badge: 'Edificación residencial',
    intro: 'Realizamos estudios geotécnicos completos para todo tipo de edificaciones en Móstoles y la zona sur y oeste de Madrid. Nuestros informes cumplen con el Código Técnico de la Edificación (CTE DB-SE-C) y son aceptados por arquitectos, colegios profesionales y ayuntamientos de toda la Comunidad de Madrid.',
    sections: [
      {
        h: '¿Para qué tipo de obras realizamos estudios de edificación?',
        body: `<ul>
          <li>Viviendas unifamiliares y chalets en parcela propia</li>
          <li>Bloques residenciales y edificios plurifamiliares</li>
          <li>Naves industriales y logísticas</li>
          <li>Locales comerciales y oficinas</li>
          <li>Ampliaciones y rehabilitaciones de edificios existentes</li>
          <li>Aparcamientos subterráneos y sótanos</li>
        </ul>`
      },
      {
        h: '¿Qué incluye el informe geotécnico para edificación?',
        body: `<p>El informe geotécnico para edificación incluye todos los datos necesarios para que el arquitecto pueda diseñar la cimentación más adecuada:</p>
        <ul>
          <li>Descripción y perfil del subsuelo (estratigrafía)</li>
          <li>Parámetros resistentes del terreno (capacidad portante, cohesión, ángulo de rozamiento)</li>
          <li>Nivel freático y agresividad del agua</li>
          <li>Asientos estimados y posibles problemas de expansividad</li>
          <li>Recomendaciones de tipo y profundidad de cimentación</li>
          <li>Resultados de todos los ensayos realizados (SPT, DPSH, laboratorio)</li>
        </ul>`
      },
      {
        h: '¿Por qué es obligatorio el estudio geotécnico para edificación?',
        body: `<p>El CTE DB-SE-C (Código Técnico de la Edificación, Documento Básico de Seguridad Estructural - Cimientos) exige explícitamente la realización de un estudio geotécnico previo al diseño de cualquier cimentación. Sin este informe:</p>
        <ul>
          <li>El arquitecto no puede redactar el proyecto de cimentación</li>
          <li>El ayuntamiento no concede la licencia de obra</li>
          <li>Los seguros de responsabilidad civil pueden no cubrir daños por patologías en la cimentación</li>
        </ul>`
      }
    ],
    price_hint: 'Para vivienda unifamiliar, desde 350 €. Para bloques o naves, desde 800 €.'
  },
  {
    slug: 'sondeos-geotecnicos',
    title: 'Sondeos Geotécnicos Madrid | Reconocimiento del Terreno — Ingeotec 2001',
    desc: 'Sondeos geotécnicos mecánicos, calicatas, ensayos SPT y DPSH en Madrid. Equipos compactos para zonas difíciles. Resultados rápidos. ☎ 927 32 25 78',
    h1: 'Sondeos Geotécnicos en Madrid y Zona Sur',
    badge: 'Sondeos y ensayos',
    intro: 'Realizamos sondeos geotécnicos mecánicos, calicatas y ensayos in situ en Móstoles y toda la zona sur y oeste de Madrid. Contamos con equipos propios de sondeo, incluyendo maquinaria compacta para acceder a parcelas de difícil acceso, patios interiores y zonas urbanas estrechas.',
    sections: [
      {
        h: 'Tipos de sondeos y ensayos que realizamos',
        body: `<ul>
          <li><strong>Sondeos a rotación:</strong> Extracción de testigos continuos del subsuelo hasta 20–30 m de profundidad</li>
          <li><strong>Calicatas:</strong> Excavaciones con retroexcavadora para inspección visual del perfil del terreno (hasta 3–4 m)</li>
          <li><strong>Ensayo SPT (Standard Penetration Test):</strong> Medición de la resistencia a la penetración en el interior del sondeo</li>
          <li><strong>Penetrómetro dinámico DPSH:</strong> Ensayo continuo de penetración sin necesidad de sondeo previo</li>
          <li><strong>Piezómetros:</strong> Control del nivel freático</li>
          <li><strong>Toma de muestras inalteradas:</strong> Para ensayos de laboratorio (consolidación, corte directo)</li>
        </ul>`
      },
      {
        h: 'Sondeos en zonas de difícil acceso',
        body: `<p>Disponemos de maquinaria compacta y autoportante especialmente diseñada para trabajar en:</p>
        <ul>
          <li>Patios interiores de edificios en rehabilitación</li>
          <li>Parcelas con entrada estrecha o rampa</li>
          <li>Solares entre medianeras en zonas urbanas de Móstoles, Alcorcón, Leganés o Getafe</li>
          <li>Zonas con restricciones de altura o anchura</li>
        </ul>`
      },
      {
        h: '¿Cuántos sondeos necesita mi proyecto?',
        body: `<p>El número de sondeos depende de la superficie y tipo de obra, según el CTE DB-SE-C:</p>
        <ul>
          <li>Vivienda unifamiliar en parcela hasta 300 m²: generalmente 2–3 sondeos o penetrómetros</li>
          <li>Edificio plurifamiliar: mínimo 3 sondeos, más si la superficie es grande</li>
          <li>Nave industrial: sondeos en los vértices y en el centro según dimensiones</li>
          <li>Obras lineales (viales, colectores): un punto de reconocimiento cada 50–100 m</li>
        </ul>`
      }
    ],
    price_hint: 'El precio de los sondeos está incluido en el estudio geotécnico. Consulta presupuesto.'
  },
  {
    slug: 'informes-geotecnicos-obra-civil',
    title: 'Informes Geotécnicos para Obra Civil Madrid — Ingeotec 2001',
    desc: 'Estudios geotécnicos para obra civil, infraestructuras, carreteras y proyectos industriales en Madrid. Empresas e instituciones. ☎ 927 32 25 78',
    h1: 'Informes Geotécnicos para Obra Civil en Madrid',
    badge: 'Obra civil e infraestructuras',
    intro: 'Elaboramos informes geotécnicos completos para proyectos de obra civil e infraestructuras en la Comunidad de Madrid. Trabajamos con empresas constructoras, promotoras, estudios de ingeniería y administraciones públicas, adaptando cada estudio a las exigencias técnicas específicas del proyecto.',
    sections: [
      {
        h: 'Tipos de obras civiles en las que trabajamos',
        body: `<ul>
          <li>Viales urbanos e interurbanos (carreteras, caminos rurales)</li>
          <li>Redes de saneamiento y abastecimiento (colectores, tuberías)</li>
          <li>Puentes y obras de paso</li>
          <li>Parques eólicos y plantas solares</li>
          <li>Instalaciones industriales y polígonos</li>
          <li>Equipamientos públicos (colegios, centros de salud, instalaciones deportivas)</li>
          <li>Aparcamientos subterráneos y parkings en superficie</li>
          <li>Taludes y desmontes</li>
        </ul>`
      },
      {
        h: '¿Qué incluye el informe geotécnico para obra civil?',
        body: `<p>El informe geotécnico para obra civil va más allá del estudio de edificación e incluye:</p>
        <ul>
          <li>Caracterización geotécnica del trazado o área de actuación</li>
          <li>Parámetros para el diseño de explanadas, terraplenes y desmontes</li>
          <li>Análisis de estabilidad de taludes</li>
          <li>Recomendaciones para pavimentación y firmes</li>
          <li>Estudio hidrogeológico cuando es necesario</li>
          <li>Análisis de expansividad y colapso del suelo</li>
          <li>Permeabilidad y aptitud para vertedero o relleno</li>
        </ul>`
      },
      {
        h: 'Colaboramos con arquitectos, ingenieros y promotoras',
        body: `<p>Ingeotec 2001 tiene larga experiencia colaborando con estudios de ingeniería y arquitectura, empresas promotoras, constructoras y administraciones públicas. Adaptamos el informe geotécnico al formato y contenidos que requiere cada proyecto, facilitando la integración con el resto de la documentación técnica.</p>`
      }
    ],
    price_hint: 'Los precios de obras civiles varían según alcance. Solicita presupuesto sin compromiso.'
  },
  {
    slug: 'reconocimiento-terreno',
    title: 'Reconocimiento del Terreno y Ensayos de Laboratorio Geotécnico — Ingeotec 2001',
    desc: 'Reconocimiento geotécnico del terreno con ensayos de laboratorio acreditados en Madrid. Granulometría, límites de Atterberg, consolidación, corte directo. ☎ 927 32 25 78',
    h1: 'Reconocimiento del Terreno y Ensayos de Laboratorio Geotécnico',
    badge: 'Laboratorio acreditado',
    intro: 'El reconocimiento geotécnico del terreno combina los trabajos de campo (sondeos, calicatas, ensayos in situ) con el análisis de muestras en laboratorio acreditado. En Ingeotec 2001 realizamos la caracterización geotécnica completa del subsuelo para que el proyectista cuente con todos los parámetros necesarios.',
    sections: [
      {
        h: 'Ensayos de laboratorio que realizamos',
        body: `<ul>
          <li><strong>Granulometría:</strong> Distribución de tamaños de partículas del suelo</li>
          <li><strong>Límites de Atterberg:</strong> Determinación de límite líquido, plástico e índice de plasticidad</li>
          <li><strong>Clasificación USCS y HRB:</strong> Clasificación geotécnica del suelo</li>
          <li><strong>Proctor Normal y Modificado:</strong> Compactación de rellenos</li>
          <li><strong>CBR:</strong> Índice California Bearing Ratio para diseño de firmes</li>
          <li><strong>Consolidación edométrica:</strong> Asientos en suelos arcillosos</li>
          <li><strong>Corte directo y triaxial:</strong> Parámetros de resistencia al corte</li>
          <li><strong>Expansividad:</strong> Suelos potencialmente expansivos</li>
          <li><strong>Análisis químico:</strong> Agresividad del suelo y agua al hormigón</li>
        </ul>`
      },
      {
        h: '¿Cuándo es necesario el ensayo de laboratorio?',
        body: `<p>Los ensayos de laboratorio son necesarios cuando el reconocimiento de campo detecta suelos con características especiales o cuando la importancia de la obra lo requiere:</p>
        <ul>
          <li>Suelos arcillosos o margosos con posible expansividad</li>
          <li>Proyectos con asientos previsiblemente importantes</li>
          <li>Diseño de terraplenes y rellenos controlados</li>
          <li>Diseño de firmes de viales</li>
          <li>Obras en zonas con agua agresiva al hormigón</li>
        </ul>`
      }
    ],
    price_hint: 'Los ensayos de laboratorio están incluidos en el estudio geotécnico completo cuando la obra lo requiere.'
  },
  {
    slug: 'precio-estudio-geotecnico',
    isPricing: true,
    title: 'Precio Estudio Geotécnico Madrid 2026 | Presupuesto Sin Compromiso — Ingeotec 2001',
    desc: 'Precio de un estudio geotécnico en Madrid en 2026. Desde 350 € para vivienda unifamiliar. Presupuesto personalizado sin compromiso en 24h. ☎ 927 32 25 78',
    h1: 'Precio del Estudio Geotécnico en Madrid 2026',
    badge: 'Precios orientativos',
    intro: 'El precio de un estudio geotécnico en Madrid depende del tipo de obra, la extensión del solar y la complejidad del reconocimiento necesario. A continuación te ofrecemos precios orientativos para los tipos de obra más habituales en Móstoles y la zona sur de Madrid.',
  },
  {
    slug: 'que-es-un-estudio-geotecnico',
    title: '¿Qué es un Estudio Geotécnico? Guía Completa 2026 — Ingeotec 2001',
    desc: '¿Qué es un estudio geotécnico, cuándo es obligatorio y cuánto cuesta? Guía completa con todo lo que necesitas saber antes de construir en Madrid.',
    h1: '¿Qué es un Estudio Geotécnico? Guía Completa',
    badge: 'Guía informativa',
    intro: 'Si estás pensando en construir, reformar o comprar un terreno para edificar, es muy probable que necesites un estudio geotécnico. En esta guía te explicamos qué es exactamente, por qué es obligatorio, cómo se realiza y cuánto cuesta.',
    sections: [
      {
        h: '¿Qué es exactamente un estudio geotécnico?',
        body: `<p>Un estudio geotécnico (también llamado informe geotécnico o reconocimiento geotécnico del terreno) es un documento técnico que analiza las características del suelo y el subsuelo de un terreno específico para determinar:</p>
        <ul>
          <li>La composición y estructura del subsuelo (estratigrafía)</li>
          <li>La capacidad portante del terreno (cuánta carga puede soportar)</li>
          <li>La profundidad del nivel freático (agua subterránea)</li>
          <li>Los posibles asientos que puede sufrir la estructura</li>
          <li>La agresividad del suelo y el agua al hormigón</li>
          <li>El tipo de cimentación más adecuado para el proyecto</li>
        </ul>`
      },
      {
        h: '¿Cuándo es obligatorio el estudio geotécnico?',
        body: `<p>El estudio geotécnico es obligatorio en España desde la aprobación del Código Técnico de la Edificación (CTE). Concretamente, el Documento Básico de Seguridad Estructural - Cimientos (CTE DB-SE-C) exige que todo proyecto de construcción nueva vaya acompañado de un estudio geotécnico firmado por un técnico competente.</p>
        <p>Es obligatorio para:</p>
        <ul>
          <li>Cualquier obra nueva, independientemente de su tamaño</li>
          <li>Ampliaciones significativas de edificios existentes</li>
          <li>Rehabilitaciones que afecten a la estructura o cimentación</li>
          <li>Cambios de uso que aumenten las cargas estructurales</li>
        </ul>
        <p>Sin el estudio geotécnico, el arquitecto no puede firmar el proyecto de cimentación y el ayuntamiento no concede la licencia de obra.</p>`
      },
      {
        h: '¿Cómo se realiza un estudio geotécnico?',
        body: `<p>Un estudio geotécnico completo tiene las siguientes fases:</p>
        <ul>
          <li><strong>1. Visita preliminar:</strong> Reconocimiento del terreno y recogida de información previa (cartografía, geología regional)</li>
          <li><strong>2. Trabajos de campo:</strong> Sondeos mecánicos, calicatas y ensayos in situ (SPT, DPSH, penetrómetros) según las necesidades del proyecto</li>
          <li><strong>3. Ensayos de laboratorio:</strong> Análisis de las muestras extraídas (granulometría, límites, consolidación, etc.)</li>
          <li><strong>4. Redacción del informe:</strong> Interpretación de los resultados y recomendaciones de cimentación</li>
        </ul>`
      },
      {
        h: '¿Cuánto cuesta un estudio geotécnico en Madrid?',
        body: `<p>El precio varía según el tipo y tamaño de la obra. Precios orientativos para Madrid y Móstoles:</p>
        <ul>
          <li>Vivienda unifamiliar (hasta 300 m² de solar): 350 € – 700 €</li>
          <li>Bloque residencial o nave industrial: 800 € – 2.500 €</li>
          <li>Obra civil o infraestructura: según alcance, solicitar presupuesto</li>
        </ul>
        <p><a href="../precio-estudio-geotecnico/" style="color:var(--brand);font-weight:600;">Ver página completa de precios →</a></p>`
      },
      {
        h: '¿Cuánto tarda un estudio geotécnico?',
        body: `<p>El plazo total suele ser de 1 a 2 semanas desde la contratación:</p>
        <ul>
          <li>Visita y trabajos de campo: 1–2 días desde confirmación</li>
          <li>Ensayos de laboratorio: 2–5 días</li>
          <li>Redacción del informe: 1–3 días</li>
        </ul>
        <p>En Ingeotec 2001 garantizamos la entrega del informe en 3–7 días laborables tras el reconocimiento del terreno.</p>`
      }
    ],
    price_hint: ''
  }
];

function servicePage(s) {
  if (s.isPricing) return pricingPage(s);

  const sectionsHTML = (s.sections || []).map(sec =>
    `<h3>${sec.h}</h3>\n${sec.body}`
  ).join('\n\n');

  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": s.h1,
    "provider": {
      "@type": "ProfessionalService",
      "name": "Ingeotec 2001",
      "telephone": `+34${PHONE}`,
      "url": DOMAIN
    },
    "areaServed": "Madrid",
    "description": s.desc
  });

  return `${head({ title: s.title, desc: s.desc, canonical: `${DOMAIN}/${s.slug}/`, slug: s.slug })}
<script type="application/ld+json">${schema}</script>
</head>
<body>

${navbar()}

<!-- HERO -->
<section class="service-detail-hero">
  <div class="container">
    <nav class="breadcrumb" style="padding-top:0;margin-bottom:24px;">
      <a href="/">Inicio</a><span>›</span>
      <a href="/#servicios">Servicios</a><span>›</span>
      <span>${s.badge}</span>
    </nav>
    <h1>${s.h1}</h1>
    <p>${s.intro}</p>
  </div>
</section>

<!-- CONTENT -->
<section class="section">
  <div class="container">
    <div class="service-body">
      <div class="service-main reveal">
        ${sectionsHTML}
        ${s.price_hint ? `<div style="margin-top:32px;padding:20px;background:rgba(0,128,0,0.06);border-radius:12px;border-left:3px solid var(--brand);">
          <strong style="color:var(--ink);">💶 Precios orientativos:</strong><br>
          <span style="color:var(--ink-muted);font-size:14px;">${s.price_hint} <a href="../precio-estudio-geotecnico/" style="color:var(--brand);">Ver página de precios →</a></span>
        </div>` : ''}
      </div>
      <div class="sidebar-card reveal">
        <h3>Solicitar presupuesto</h3>
        <a href="tel:${PHONE}" class="btn btn-primary"><i class="fas fa-phone"></i> ${PHONE_DISPLAY}</a>
        <a href="https://wa.me/34${PHONE}" class="btn btn-accent" target="_blank" rel="noopener" style="margin-top:0"><i class="fab fa-whatsapp"></i> WhatsApp</a>
        <ul class="sidebar-links">
          <li><a href="../estudios-geotecnicos-edificacion/"><i class="fas fa-chevron-right"></i> Geotecnia para edificación</a></li>
          <li><a href="../sondeos-geotecnicos/"><i class="fas fa-chevron-right"></i> Sondeos geotécnicos</a></li>
          <li><a href="../informes-geotecnicos-obra-civil/"><i class="fas fa-chevron-right"></i> Obra civil</a></li>
          <li><a href="../reconocimiento-terreno/"><i class="fas fa-chevron-right"></i> Reconocimiento del terreno</a></li>
          <li><a href="../precio-estudio-geotecnico/"><i class="fas fa-chevron-right"></i> Ver precios</a></li>
        </ul>
        <div style="margin-top:20px;padding:16px;background:rgba(0,128,0,0.06);border-radius:10px;font-size:13px;color:var(--ink-muted);">
          <strong style="color:var(--ink);display:block;margin-bottom:6px;">✓ Entrega en 3–7 días</strong>
          <strong style="color:var(--ink);display:block;margin-bottom:6px;">✓ Presupuesto en 24h</strong>
          <strong style="color:var(--ink);display:block;">✓ +500 proyectos en Madrid</strong>
        </div>
      </div>
    </div>
  </div>
</section>

${ctaBanner()}
${contactSection()}
${footer()}
${script()}
</body>
</html>`;
}

function pricingPage(s) {
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Cuánto cuesta un estudio geotécnico para una vivienda unifamiliar?",
        "acceptedAnswer": { "@type": "Answer", "text": "El precio para una vivienda unifamiliar en Madrid sur oscila entre 350 € y 700 €, dependiendo del tamaño del solar y la complejidad del terreno." }
      },
      {
        "@type": "Question",
        "name": "¿Cuánto cuesta un estudio geotécnico para un bloque de pisos?",
        "acceptedAnswer": { "@type": "Answer", "text": "Para un bloque residencial, los precios van desde 800 € a 2.500 € o más, según la superficie y el número de sondeos necesarios." }
      }
    ]
  });

  return `${head({ title: s.title, desc: s.desc, canonical: `${DOMAIN}/${s.slug}/`, slug: s.slug })}
<script type="application/ld+json">${schema}</script>
</head>
<body>

${navbar()}

<section class="service-detail-hero">
  <div class="container">
    <nav class="breadcrumb" style="padding-top:0;margin-bottom:24px;">
      <a href="/">Inicio</a><span>›</span><span>Precio Estudio Geotécnico Madrid</span>
    </nav>
    <h1>${s.h1}</h1>
    <p>${s.intro}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="section-label">Precios 2026</span>
      <h2>Precios orientativos del estudio geotécnico en Madrid</h2>
      <p>Los precios varían según el tipo y tamaño de la obra. Solicita presupuesto personalizado sin compromiso.</p>
    </div>
    <div class="pricing-table reveal">
      <div class="pricing-card">
        <h3>🏠 Vivienda Unifamiliar</h3>
        <div class="pricing-price">350€ <span>– 700€</span></div>
        <ul class="pricing-features">
          <li>Solar hasta 300–500 m²</li>
          <li>2–3 sondeos o penetrómetros</li>
          <li>Ensayos SPT incluidos</li>
          <li>Informe completo CTE DB-SE-C</li>
          <li>Entrega en 3–7 días laborables</li>
        </ul>
        <a href="tel:${PHONE}" class="btn btn-primary" style="width:100%;justify-content:center;"><i class="fas fa-phone"></i> Pedir presupuesto</a>
      </div>
      <div class="pricing-card featured">
        <h3>🏢 Bloque Residencial</h3>
        <div class="pricing-price">800€ <span>– 2.500€</span></div>
        <ul class="pricing-features">
          <li>Edificios plurifamiliares</li>
          <li>3–6 sondeos mecánicos</li>
          <li>Ensayos SPT y laboratorio</li>
          <li>Informe completo + annexo geológico</li>
          <li>Entrega en 5–10 días laborables</li>
        </ul>
        <a href="tel:${PHONE}" class="btn btn-primary" style="width:100%;justify-content:center;"><i class="fas fa-phone"></i> Pedir presupuesto</a>
      </div>
      <div class="pricing-card">
        <h3>🏭 Nave Industrial / Comercial</h3>
        <div class="pricing-price">900€ <span>– 3.000€</span></div>
        <ul class="pricing-features">
          <li>Naves, almacenes y locales</li>
          <li>Sondeos en vértices y centro</li>
          <li>Ensayos de laboratorio completos</li>
          <li>Estudio de cargas y asientos</li>
          <li>Entrega en 7–12 días laborables</li>
        </ul>
        <a href="tel:${PHONE}" class="btn btn-primary" style="width:100%;justify-content:center;"><i class="fas fa-phone"></i> Pedir presupuesto</a>
      </div>
      <div class="pricing-card">
        <h3>🛣️ Obra Civil</h3>
        <div class="pricing-price">Consultar</div>
        <ul class="pricing-features">
          <li>Viales, colectores, puentes</li>
          <li>Número de sondeos variable</li>
          <li>Ensayos CBR y Proctor</li>
          <li>Estudio hidrogeológico si es necesario</li>
          <li>Plazo según alcance</li>
        </ul>
        <a href="tel:${PHONE}" class="btn btn-primary" style="width:100%;justify-content:center;"><i class="fas fa-phone"></i> Pedir presupuesto</a>
      </div>
    </div>

    <div class="section" style="padding:60px 0 0;">
      <div class="section-header reveal">
        <h2>¿De qué depende el precio del estudio geotécnico?</h2>
      </div>
      <div class="service-body">
        <div class="reveal">
          <h3>Factores que influyen en el precio</h3>
          <ul>
            <li><strong>Tipo y tamaño de la obra:</strong> Una vivienda unifamiliar requiere menos sondeos que un bloque de 10 plantas</li>
            <li><strong>Extensión del solar:</strong> A mayor superficie, más puntos de reconocimiento necesarios</li>
            <li><strong>Profundidad de reconocimiento:</strong> Un edificio con sótanos requiere sondeos más profundos</li>
            <li><strong>Accesibilidad del solar:</strong> Los solares de difícil acceso pueden requerir maquinaria especial</li>
            <li><strong>Complejidad geológica:</strong> Terrenos heterogéneos requieren más ensayos de laboratorio</li>
            <li><strong>Urgencia:</strong> La entrega urgente puede tener un sobrecoste</li>
          </ul>

          <h3>¿Qué está incluido en el precio?</h3>
          <ul>
            <li>Desplazamiento al solar y trabajos de campo</li>
            <li>Sondeos mecánicos, calicatas o penetrómetros según el proyecto</li>
            <li>Ensayos in situ (SPT, DPSH u otros)</li>
            <li>Ensayos de laboratorio básicos</li>
            <li>Redacción del informe geotécnico completo</li>
            <li>Envío del informe en formato PDF</li>
          </ul>

          <h3>Preguntas frecuentes sobre el precio</h3>
          <details class="faq-item" style="margin-bottom:12px;">
            <summary>¿El estudio geotécnico más barato es peor?</summary>
            <p>No necesariamente, pero ten cuidado con ofertas muy por debajo de mercado. El informe debe estar firmado por un geólogo o ingeniero competente, incluir los ensayos suficientes y cumplir el CTE. Un informe incorrecto puede derivar en costosos problemas de cimentación.</p>
          </details>
          <details class="faq-item" style="margin-bottom:12px;">
            <summary>¿Puedo usar un estudio geotécnico ya existente del solar?</summary>
            <p>A veces sí, si el estudio es reciente (menos de 5 años), cubre el área de proyecto y fue realizado correctamente. Consúltanos y evaluamos si el estudio existente es válido para tu proyecto.</p>
          </details>
          <details class="faq-item">
            <summary>¿Necesito estudio geotécnico para una reforma?</summary>
            <p>Depende del tipo de reforma. Si afecta a la estructura, añade plantas o cambia significativamente las cargas, sí es necesario. Para una simple reforma interior sin cambios estructurales, generalmente no.</p>
          </details>
        </div>
        <div class="sidebar-card reveal">
          <h3>Solicitar presupuesto gratis</h3>
          <p style="font-size:13px;color:var(--ink-muted);margin-bottom:16px;">Te enviamos precio exacto en menos de 24 horas.</p>
          <a href="tel:${PHONE}" class="btn btn-primary"><i class="fas fa-phone"></i> ${PHONE_DISPLAY}</a>
          <a href="https://wa.me/34${PHONE}" class="btn btn-accent" target="_blank" rel="noopener" style="margin-top:0"><i class="fab fa-whatsapp"></i> WhatsApp</a>
          <ul class="sidebar-links">
            <li><a href="../estudios-geotecnicos-edificacion/"><i class="fas fa-chevron-right"></i> Estudio para edificación</a></li>
            <li><a href="../sondeos-geotecnicos/"><i class="fas fa-chevron-right"></i> Sondeos geotécnicos</a></li>
            <li><a href="../informes-geotecnicos-obra-civil/"><i class="fas fa-chevron-right"></i> Obra civil</a></li>
            <li><a href="../que-es-un-estudio-geotecnico/"><i class="fas fa-chevron-right"></i> ¿Qué es un estudio geotécnico?</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

${ctaBanner('Pide tu presupuesto de estudio geotécnico')}
${contactSection()}
${footer()}
${script()}
</body>
</html>`;
}

// ============================================================
// GENERATE ALL FILES
// ============================================================

let count = 0;

municipalities.forEach(m => {
  const dir = path.join(__dirname, m.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), muniPage(m), 'utf8');
  count++;
  console.log(`✓ ${m.slug}/index.html`);
});

servicios.forEach(s => {
  const dir = path.join(__dirname, s.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), servicePage(s), 'utf8');
  count++;
  console.log(`✓ ${s.slug}/index.html`);
});

console.log(`\nTotal: ${count} páginas generadas.`);
