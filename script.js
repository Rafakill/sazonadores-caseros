/* ============================================================
   SAZONADORES CASEROS — Members Area JavaScript
   ============================================================ */

/* ── Lesson Data ────────────────────────────────────────────── */
const lessons = [
  // Módulo 1 – Fundamentos y Especias Básicas
  { id: 'vcgM2upBCSY', title: 'Introducción a los sazonadores caseros',     module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'JuegwFa4BdE', title: 'Especias esenciales para tu cocina',         module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'EJ4nKYuCSJY', title: 'Sal de ajo y cebolla',                       module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'x_0ByQeHrt0', title: 'Pimienta y sus variedades',                  module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'jMvYgsmDKsY', title: 'Páprika y chile en polvo',                   module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'xVmn_nuizhQ', title: 'Comino y cilantro molido',                   module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'ssqFFjmIPpc', title: 'Orégano y hierbas secas',                    module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'xH_RN28eb_4', title: 'Cúrcuma y jengibre en polvo',                module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: '15v5W8rJLww', title: 'Ajo granulado y deshidratado',               module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'J8qierKEwCY', title: 'Cebolla en polvo perfecta',                  module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'ug31eVhi0-M', title: 'Apio y perejil deshidratado',                module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'mNUY9vFk7v0', title: 'Laurel molido y albahaca',                   module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  { id: 'BSKIGC0DGQQ', title: 'Tomillo y romero secos',                     module: 'mod1', moduleLabel: 'Módulo 1 – Fundamentos y Especias Básicas' },
  // Módulo 2 – Mezclas Clásicas Internacionales
  { id: 'JTuXZBdOvN8', title: 'Sazonador cajún casero',                     module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'FWjka9IuMNA', title: 'Mezcla italiana de hierbas',                 module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'H4OVYFFyOFc', title: 'Curry en polvo tradicional',                 module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'dywfLK4MpAU', title: 'Garam masala aromático',                     module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'lzERnX9YNJE', title: 'Cinco especias chinas',                      module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'HDHPU1CpLHQ', title: 'Baharat del medio oriente',                  module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'YAQ12w92IwA', title: 'Herbes de Provence francesas',               module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'uGQTg_v4Bkc', title: 'Zaatar mediterráneo',                        module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'Jkpd11VBBEA', title: 'Dukkah egipcio con frutos secos',            module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: '58P6cZ0UvVI', title: 'Ras el hanout marroquí',                     module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'N3dcJvtMxDk', title: 'Furikake japonés',                           module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'ENkpfsKREjI', title: 'Berbere etíope picante',                     module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  { id: 'KcixZWoGvdE', title: 'Sumac y mezclas turcas',                     module: 'mod2', moduleLabel: 'Módulo 2 – Mezclas Clásicas Internacionales' },
  // Módulo 3 – Sazonadores Latinoamericanos
  { id: '8xyLCTeWT1E', title: 'Sofrito en polvo caribeño',                  module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: 'tHwhA_jGPbg', title: 'Sazón completo criollo',                     module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: '4MfJreyUT_w', title: 'Adobo puertorriqueño',                       module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: 'rF7rnvC3pQY', title: 'Recado rojo yucateco',                       module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: 'ylcuEa9jo1Q', title: 'Condimento chimichurri seco',                module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: 'EBOWMInGw5Q', title: 'Sazonador para tacos mexicano',              module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: 'RPwyfiuJvmY', title: 'Aliño completo venezolano',                  module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: 'fUQH65uS_eU', title: 'Color peruano tradicional',                  module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: 'uV8dQgU3Jzo', title: 'Condimento argentino para carnes',           module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: 'VZMTK3ttfDE', title: 'Sazonador brasileño baiano',                 module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: 'aGYJbqweaaw', title: 'Mezcla colombiana hogareña',                 module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: '401ImCDzTVs', title: 'Condimento chileno merkén',                  module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  { id: 'BERJh_WwBE8', title: 'Sazón ecuatoriano andino',                   module: 'mod3', moduleLabel: 'Módulo 3 – Sazonadores Latinoamericanos' },
  // Módulo 4 – Especialidades y Conservación
  { id: '1iRXrAp8Hsw', title: 'Sazonador para carnes rojas',                module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
  { id: 'PGHrtNGLZYA', title: 'Condimento especial para pollo',             module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
  { id: 'Gjj0jELdIZI', title: 'Mezcla para pescados y mariscos',            module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
  { id: 'MWlGTeq3tCQ', title: 'Sazonador vegano universal',                 module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
  { id: 'TVKxWeOr6Fk', title: 'Condimento sin sal',                         module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
  { id: 'gDrNpd0sj68', title: 'Mezcla picante personalizada',               module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
  { id: 'Yw6PWvZvSfM', title: 'Sazonador dulce para postres',               module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
  { id: 'YMFgQdirp8w', title: 'Condimento ahumado casero',                  module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
  { id: 'ljt6h77PAxc', title: 'Sales aromáticas especiales',                module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
  { id: 'IHPWTpXzAx0', title: 'Aceites de especias infusionados',           module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
  { id: 'EQ6IkdxMeqM', title: 'Almacenamiento y conservación perfecta',    module: 'mod4', moduleLabel: 'Módulo 4 – Especialidades y Conservación' },
];

/* ── Social Proof Data ──────────────────────────────────────── */
const spPersonas = [
  { name: 'Carmen Mamani',   value: 'Bs. 35' },
  { name: 'Lucía Quispe',    value: 'Bs. 45' },
  { name: 'Rosa Condori',    value: 'Bs. 50' },
  { name: 'Ana Gutierrez',   value: 'Bs. 55' },
  { name: 'Patricia Vargas', value: 'Bs. 60' },
  { name: 'Elena Choque',    value: 'Bs. 65' },
  { name: 'Sandra Marca',    value: 'Bs. 35' },
  { name: 'Valeria Copa',    value: 'Bs. 45' },
  { name: 'Mónica Mamani',   value: 'Bs. 50' },
  { name: 'Isabel Torrez',   value: 'Bs. 55' },
];
const SP_MIN = 25000, SP_MAX = 45000, SP_DUR = 4500, SP_FIRST = 5000, SP_PAUSE = 5 * 60 * 1000;

/* ── State ──────────────────────────────────────────────────── */
const SHOW_COUNT = 10;
let visibleCount = SHOW_COUNT;
let currentFilter = 'all';
let currentLessonIndex = 0;
let doneLessons = JSON.parse(localStorage.getItem('doneLessons') || '[]');

/* ── Helpers ────────────────────────────────────────────────── */
function getFiltered() {
  return currentFilter === 'all' ? lessons : lessons.filter(l => l.module === currentFilter);
}

function updateHeroStats() {
  document.getElementById('heroCount').textContent    = lessons.length;
  document.getElementById('heroDone').textContent     = doneLessons.length;
  const pct = Math.round((doneLessons.length / lessons.length) * 100) || 0;
  document.getElementById('heroProgress').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressPct').textContent  = pct + '%';
}

/* ── Render Grid ────────────────────────────────────────────── */
function renderGrid() {
  const filtered = getFiltered();
  const grid = document.getElementById('videoGrid');
  grid.innerHTML = '';

  filtered.slice(0, visibleCount).forEach((l, i) => {
    const isDone    = doneLessons.includes(l.id);
    const realIdx   = lessons.indexOf(l);
    const card      = document.createElement('div');
    card.className  = 'video-card';
    card.style.animationDelay = (i % 10 * 0.04) + 's';

    card.innerHTML = `
      <div class="video-thumb">
        <img
          src="https://i.ytimg.com/vi/${l.id}/hqdefault.jpg"
          alt="${l.title}"
          loading="lazy"
          onerror="this.src='https://i.ytimg.com/vi/${l.id}/mqdefault.jpg';this.onerror=function(){this.style.display='none';}"
        >
        <div class="play-overlay">
          <div class="play-btn-circle">
            <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
        <div class="video-module-tag">${l.moduleLabel}</div>
        <div class="video-done-badge" style="display:${isDone ? 'flex' : 'none'}">✓</div>
      </div>
      <div class="video-info">
        <div class="video-num">Clase ${realIdx + 1}</div>
        <div class="video-title">${l.title}</div>
        <div class="video-meta">▶ Haz clic para ver</div>
      </div>
    `;

    card.addEventListener('click', () => openLesson(realIdx));
    grid.appendChild(card);
  });

  const btn    = document.getElementById('loadMoreBtn');
  const remain = filtered.length - visibleCount;
  if (remain > 0) {
    btn.style.display = 'inline-block';
    document.getElementById('remainCount').textContent = '(+' + remain + ')';
  } else {
    btn.style.display = 'none';
  }

  document.getElementById('subtitleCount').textContent =
    `${filtered.length} clase${filtered.length !== 1 ? 's' : ''} disponible${filtered.length !== 1 ? 's' : ''}`;

  updateHeroStats();
}

function loadMore() {
  visibleCount += 10;
  renderGrid();
}

function filterLessons(mod, btn) {
  currentFilter  = mod;
  visibleCount   = SHOW_COUNT;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGrid();
}

/* ── Modal ──────────────────────────────────────────────────── */
function openLesson(idx) {
  currentLessonIndex = idx;
  const l = lessons[idx];
  document.getElementById('modalModuleTag').textContent = l.moduleLabel;
  document.getElementById('modalTitle').textContent     = 'Clase ' + (idx + 1) + ': ' + l.title;
  document.getElementById('modalIframe').src =
    'https://www.youtube.com/embed/' + l.id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.getElementById('modalIframe').src = '';
  document.body.style.overflow = '';
}

function markDone() {
  const id = lessons[currentLessonIndex].id;
  if (!doneLessons.includes(id)) {
    doneLessons.push(id);
    localStorage.setItem('doneLessons', JSON.stringify(doneLessons));
    renderGrid();
  }
  nextLesson();
}

function nextLesson() {
  if (currentLessonIndex < lessons.length - 1) openLesson(currentLessonIndex + 1);
}

function prevLesson() {
  if (currentLessonIndex > 0) openLesson(currentLessonIndex - 1);
}

/* ── Navigation Menu ────────────────────────────────────────── */
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
  document.querySelector('.hamburger').classList.toggle('open');
}

function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
  document.querySelector('.hamburger').classList.remove('open');
}

/* ── FAQ ────────────────────────────────────────────────────── */
function toggleFaq(el) {
  const answer = el.nextElementSibling;
  const icon   = el.querySelector('.faq-icon');
  const isOpen = answer.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('open'));

  if (!isOpen) {
    answer.classList.add('open');
    icon.classList.add('open');
  }
}

/* ── Certificate ────────────────────────────────────────────── */
function drawCert(name) {
  const canvas = document.getElementById('certCanvas');
  const W = 794, H = 562;
  const DPR = Math.max(2, window.devicePixelRatio || 1);

  if (canvas.width !== W * DPR) {
    canvas.width  = W * DPR;
    canvas.height = H * DPR;
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';
  }

  const ctx = canvas.getContext('2d');
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.textBaseline       = 'alphabetic';
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.clearRect(0, 0, W, H);

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  // Outer border
  ctx.strokeStyle = '#1B365D'; ctx.lineWidth = 10;
  ctx.strokeRect(16, 16, W - 32, H - 32);

  // Inner gold border
  ctx.strokeStyle = '#C9A84C'; ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, W - 56, H - 56);

  // Header band
  ctx.fillStyle = '#0D1B2E';
  ctx.fillRect(16, 16, W - 32, 76);

  // Header text
  ctx.fillStyle = '#C9A84C';
  ctx.font = 'bold 22px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('SAZONADORES CASEROS', W / 2, 64);

  // Gold ornament line
  ctx.strokeStyle = '#C9A84C'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(80, 108); ctx.lineTo(W - 80, 108); ctx.stroke();

  // Certificate title
  ctx.fillStyle = '#0D1B2E'; ctx.font = 'bold 36px Georgia';
  ctx.fillText('Certificado de Conclusión', W / 2, 158);

  // Subtitle
  ctx.fillStyle = '#444444'; ctx.font = '18px Arial';
  ctx.fillText('Se otorga a', W / 2, 200);

  // Student name
  const studentName = name || 'Tu Nombre Aquí';
  ctx.fillStyle = '#000000'; ctx.font = 'bold 40px Georgia';
  ctx.fillText(studentName, W / 2, 256);

  // Underline name
  const tw = ctx.measureText(studentName).width;
  ctx.strokeStyle = '#C9A84C'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - tw / 2 - 10, 268);
  ctx.lineTo(W / 2 + tw / 2 + 10, 268);
  ctx.stroke();

  // Body text
  ctx.fillStyle = '#333333'; ctx.font = '18px Arial';
  ctx.fillText('por haber completado con éxito el curso', W / 2, 310);

  // Course name
  ctx.fillStyle = '#0D1B2E'; ctx.font = 'bold 24px Georgia';
  ctx.fillText('SAZONADORES CASEROS', W / 2, 346);

  // Divider
  ctx.strokeStyle = '#cccccc'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(80, 378); ctx.lineTo(W - 80, 378); ctx.stroke();

  // Details
  ctx.fillStyle = '#444444'; ctx.font = '15px Arial';
  ctx.fillText('Duración: 40 horas  |  Modalidad: Online', W / 2, 408);

  // Date
  const date = new Date().toLocaleDateString('es-BO', { day: '2-digit', month: 'long', year: 'numeric' });
  ctx.fillText('Emitido el ' + date, W / 2, 434);

  // Signature line
  ctx.strokeStyle = '#1B365D'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(W / 2 - 140, 484); ctx.lineTo(W / 2 + 140, 484); ctx.stroke();
  ctx.fillStyle = '#0D1B2E'; ctx.font = 'bold 16px Arial';
  ctx.fillText('SAZONADORES CASEROS', W / 2, 504);
  ctx.fillStyle = '#666666'; ctx.font = '13px Arial';
  ctx.fillText('Instructor(a)', W / 2, 522);

  // Corner ornaments
  [[52, 52], [W - 52, 52], [52, H - 52], [W - 52, H - 52]].forEach(([x, y]) => {
    ctx.fillStyle = '#C9A84C';
    ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1B365D'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.stroke();
  });
}

function updateCertPreview() {
  drawCert(document.getElementById('certName').value);
}

function downloadCert() {
  const name = document.getElementById('certName').value.trim();
  if (!name) { alert('Por favor, escribe tu nombre completo.'); return; }
  drawCert(name);
  const a = document.createElement('a');
  a.download = 'certificado-' + name.replace(/\s+/g, '-') + '.png';
  a.href = document.getElementById('certCanvas').toDataURL('image/png');
  a.click();

  const btn = document.getElementById('certBtn');
  btn.textContent = '✅ ¡Certificado Descargado!';
  btn.classList.add('success');
  setTimeout(() => {
    btn.textContent = '🎓 Emitir y Descargar Certificado';
    btn.classList.remove('success');
  }, 3500);
}

/* ── Social Proof Popup ─────────────────────────────────────── */
(function () {
  const popup = document.getElementById('social-proof');
  const nameEl  = document.getElementById('sp-name');
  const valueEl = document.getElementById('sp-value');
  const barEl   = document.getElementById('sp-bar');

  function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }
  let lista = shuffle(spPersonas);
  let idx = 0;

  function randInterval() {
    return Math.floor(Math.random() * (SP_MAX - SP_MIN + 1)) + SP_MIN;
  }

  function show() {
    const p = lista[idx++];
    nameEl.textContent  = p.name;
    valueEl.textContent = p.value;
    popup.classList.add('visible');

    // Progress bar animation
    barEl.style.transition = 'none';
    barEl.style.transform  = 'scaleX(1)';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      barEl.style.transition = `transform ${SP_DUR}ms linear`;
      barEl.style.transform  = 'scaleX(0)';
    }));

    setTimeout(() => popup.classList.remove('visible'), SP_DUR);

    if (idx >= lista.length) {
      idx   = 0;
      lista = shuffle(spPersonas);
      setTimeout(show, SP_PAUSE);
    } else {
      setTimeout(show, randInterval());
    }
  }

  setTimeout(show, SP_FIRST);
})();

/* ── Modal Click Outside ────────────────────────────────────── */
document.getElementById('modal').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

/* ── Keyboard Navigation ────────────────────────────────────── */
document.addEventListener('keydown', function (e) {
  if (!document.getElementById('modal').classList.contains('open')) return;
  if (e.key === 'Escape')      closeModal();
  if (e.key === 'ArrowRight')  nextLesson();
  if (e.key === 'ArrowLeft')   prevLesson();
});

/* ── Init ───────────────────────────────────────────────────── */
renderGrid();
drawCert('');
