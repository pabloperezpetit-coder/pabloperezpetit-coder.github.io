"use strict";
const projects = [
  {
    "id": "vans",
    "name": "Vans — Comercial",
    "poster": "assets/thumb-vans.jpg",
    "video": "videos/Vans terminado.mp4",
    "tag": "Comercial",
    "tc": "",
    "g": "g3",
    "role": "Aprendizaje de edición, montaje y/o animación siguiendo un tutorial",
    "year": "—",
    "type": "Tutorial · Edición comercial",
    "desc": "Ejercicio de edición y montaje audiovisual con estética comercial de Vans, realizado siguiendo un tutorial paso a paso. Es una práctica de aprendizaje, no una campaña oficial ni una pieza producida íntegramente desde cero por mí.",
    "tags": [
      "Video",
      "Edición audiovisual",
      "Diseño multimedia"
    ],
    "categories": [
      "motion",
      "editing",
      "study"
    ],
    "client": false,
    "label": "Práctica con tutorial"
  },
  {
    "id": "airmax-v1",
    "name": "Air Max — Animación",
    "video": "videos/Airmax v1.mp4",
    "tag": "Motion",
    "tc": "",
    "g": "g2",
    "role": "Aprendizaje de edición, montaje y/o animación siguiendo un tutorial",
    "year": "2026",
    "type": "Tutorial · Animación de producto",
    "desc": "Práctica de animación de producto realizada siguiendo un tutorial de motion graphics. Se trabajaron técnicas de composición y animación; no es un encargo oficial de la marca ni una creación íntegra desde cero.",
    "tags": [
      "Motion Graphics",
      "Animación de producto",
      "Diseño multimedia"
    ],
    "categories": [
      "motion",
      "study"
    ],
    "client": false,
    "label": "Práctica con tutorial",
    "poster": "assets/thumb-airmax-v1.jpg"
  },
  {
    "id": "mojito",
    "name": "Hardrockexpert — Mojito",
    "video": "videos/Mojito v3.mp4",
    "poster": "assets/thumb-mojito.jpg",
    "tag": "Cliente",
    "client": true,
    "categories": [
      "clients",
      "editing"
    ],
    "label": "Trabajo para cliente",
    "type": "Contenido publicitario",
    "desc": "Pieza publicitaria para promocionar el cóctel Mojito en lata de Hardrockexpert Cocktails.",
    "role": "Edición audiovisual · Diseño visual",
    "year": "2023",
    "tags": [
      "Edición audiovisual",
      "Diseño visual",
      "Premiere Pro",
      "After Effects"
    ]
  },
  {
    "id": "compromiso",
    "name": "MasHumanos — Compromiso",
    "video": "videos/Compromiso comp.mp4",
    "poster": "assets/thumb-compromiso.jpg",
    "tag": "Cliente",
    "client": true,
    "categories": [
      "clients",
      "editing"
    ],
    "label": "Trabajo para cliente",
    "type": "Comunicación interna",
    "desc": "Edición y diseño visual para comunicación interna de MasHumanos.",
    "role": "Edición audiovisual · Diseño visual",
    "year": "2022–2024",
    "tags": [
      "Edición audiovisual",
      "Diseño visual",
      "Premiere Pro",
      "After Effects"
    ]
  },
  {
    "id": "sonora",
    "name": "AirPods",
    "poster": "assets/thumb-sonora.jpg",
    "video": "videos/airpods.mp4",
    "tag": "Video",
    "tc": "00:00:06:20",
    "g": "g2",
    "role": "Aprendizaje de edición, montaje y/o animación siguiendo un tutorial",
    "year": "—",
    "type": "Tutorial · Motion graphics",
    "desc": "Ejercicio de composición y animación en After Effects con temática AirPods, realizado siguiendo un tutorial. Es una práctica guiada de aprendizaje, no publicidad oficial ni una creación íntegra de los recursos utilizados.",
    "tags": [
      "Video",
      "After Effects"
    ],
    "categories": [
      "motion",
      "study"
    ],
    "client": false,
    "label": "Práctica con tutorial"
  },
  {
    "id": "open-deportes",
    "name": "Open Deportes — Animación",
    "video": "videos/Open Deportes.mp4",
    "tag": "Motion",
    "tc": "",
    "g": "g5",
    "role": "Aprendizaje de edición, montaje y/o animación siguiendo un tutorial",
    "year": "2026",
    "type": "Tutorial · Animación deportiva",
    "desc": "Práctica de apertura deportiva, edición y animación realizada siguiendo un tutorial. El objetivo fue aprender y aplicar técnicas audiovisuales, no presentar una producción original hecha íntegramente desde cero.",
    "tags": [
      "Motion Graphics",
      "Animación",
      "Edición audiovisual"
    ],
    "categories": [
      "motion",
      "editing",
      "study"
    ],
    "client": false,
    "label": "Práctica con tutorial",
    "poster": "assets/thumb-open-deportes.jpg"
  },
  {
    "id": "reel",
    "name": "Amazon — Motion",
    "poster": "assets/thumb-reel.jpg",
    "video": "videos/amazon-video.mp4",
    "tag": "Motion",
    "tc": "00:00:12:04",
    "g": "g5",
    "role": "Aprendizaje de edición, montaje y/o animación siguiendo un tutorial",
    "year": "2025",
    "type": "Tutorial · Motion graphics",
    "desc": "Ejercicio de motion graphics en After Effects realizado siguiendo un tutorial, con referencias visuales de Amazon. Es una práctica guiada, no una campaña oficial ni una pieza hecha íntegramente desde cero.",
    "tags": [
      "Motion",
      "After Effects"
    ],
    "categories": [
      "motion",
      "study"
    ],
    "client": false,
    "label": "Práctica con tutorial"
  },
  {
    "id": "einstein",
    "name": "Einstein — Documental",
    "video": "videos/Documental Einstein final.mp4",
    "tag": "Documental",
    "tc": "",
    "g": "g6",
    "role": "Aprendizaje de edición, montaje y/o animación siguiendo un tutorial",
    "year": "—",
    "type": "Tutorial · Edición documental",
    "desc": "Práctica de edición y narrativa documental sobre Albert Einstein realizada siguiendo un tutorial. Es un ejercicio guiado de aprendizaje, no un documental concebido y producido íntegramente desde cero.",
    "tags": [
      "Documental",
      "Edición audiovisual",
      "Diseño multimedia"
    ],
    "categories": [
      "editing",
      "study"
    ],
    "client": false,
    "label": "Práctica con tutorial",
    "poster": "assets/thumb-einstein.jpg"
  },
  {
    "id": "briefly",
    "name": "Nike — Comercial",
    "poster": "assets/thumb-briefly.jpg",
    "video": "videos/nike-comercial.mp4",
    "tag": "Comercial",
    "tc": "00:00:05:08",
    "g": "g1",
    "role": "Aprendizaje de edición, montaje y/o animación siguiendo un tutorial",
    "year": "—",
    "type": "Tutorial · Edición comercial",
    "desc": "Ejercicio de edición y motion graphics con estética comercial de Nike, realizado siguiendo un tutorial. No es una campaña oficial de la marca ni una producción creada íntegramente desde cero.",
    "tags": [
      "Comercial",
      "After Effects"
    ],
    "categories": [
      "motion",
      "editing",
      "study"
    ],
    "client": false,
    "label": "Práctica con tutorial"
  },
  {
    "id": "audiovisual",
    "name": "Pablo Escobar — Tutorial",
    "poster": "assets/thumb-audiovisual.jpg",
    "video": "videos/pablo-escobar-documental.mp4",
    "tag": "Tutorial",
    "tc": "00:00:20:13",
    "g": "g6",
    "role": "Aprendizaje de edición, montaje y/o animación siguiendo un tutorial",
    "year": "—",
    "type": "Tutorial · Edición documental",
    "desc": "Práctica de edición y composición sobre Pablo Escobar realizada siguiendo un tutorial de After Effects. Es un ejercicio guiado de aprendizaje, no un documental original ni una producción desarrollada íntegramente desde cero.",
    "tags": [
      "Tutorial",
      "After Effects"
    ],
    "categories": [
      "editing",
      "study"
    ],
    "client": false,
    "label": "Práctica con tutorial"
  },
  {
    "id": "passion",
    "name": "Hardrockexpert — Passion Fruit",
    "video": "videos/Passion fruit.mp4",
    "poster": "assets/thumb-passion.jpg",
    "tag": "Cliente",
    "client": true,
    "categories": [
      "clients",
      "editing"
    ],
    "label": "Trabajo para cliente",
    "type": "Contenido publicitario",
    "desc": "Edición y diseño visual de contenido publicitario para Hardrockexpert Cocktails.",
    "role": "Edición audiovisual · Diseño visual",
    "year": "2023",
    "tags": [
      "Edición audiovisual",
      "Diseño visual",
      "Premiere Pro",
      "After Effects"
    ]
  },
  {
    "id": "colada",
    "name": "Hardrockexpert — Piña Colada",
    "video": "videos/Piña colada .mp4",
    "poster": "assets/thumb-colada.jpg",
    "tag": "Cliente",
    "client": true,
    "categories": [
      "clients",
      "editing"
    ],
    "label": "Trabajo para cliente",
    "type": "Contenido publicitario",
    "desc": "Pieza audiovisual para promocionar Piña Colada de Hardrockexpert Cocktails.",
    "role": "Edición audiovisual · Diseño visual",
    "year": "2023",
    "tags": [
      "Edición audiovisual",
      "Diseño visual",
      "Premiere Pro",
      "After Effects"
    ]
  }
];
// Curated order: product motion, concept films and commissioned work.
const editorialOrder = ['vans','airmax-v1','mojito','compromiso','sonora','open-deportes','reel','einstein','briefly','audiovisual','passion','colada'];
projects.sort((a,b) => editorialOrder.indexOf(a.id)-editorialOrder.indexOf(b.id));
const $ = (id) => document.getElementById(id);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const saveData = navigator.connection?.saveData || false;
const mediaPath = (path) => path.split('/').map(encodeURIComponent).join('/');
const grid = $('project-grid');
const dialog = $('project-dialog');
const player = $('project-player');
const heroVideo = $('hero-video');
const heroChoices = [...document.querySelectorAll('[data-hero]')];
let activeId = heroChoices.find(button => button.classList.contains('selected')).dataset.hero;
let filter = 'all', expanded = false, dialogId = null, previousFocus = null;
let heroPlaying = false, heroShouldResume = false;
const filtered = () => projects.filter(p => filter === 'all' || p.categories.includes(filter));
const stopCardVideos = () => grid.querySelectorAll('.hover-preview').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); });
const revealedProjects = new Set();
const projectObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting || !entry.target.isConnected) continue;
    const card = entry.target;
    projectObserver.unobserve(card);
    revealedProjects.add(card.dataset.projectId);
    card.dataset.reveal = card.dataset.reveal === 'filter-pending' ? 'filter' : 'scroll';
  }
}, { threshold: 0.08 });

function renderProjects({ fromFilter = false } = {}) {
  grid.querySelectorAll('[data-reveal]').forEach(card => projectObserver.unobserve(card));
  stopCardVideos();
  const list = filtered();
  const visible = expanded ? list : list.slice(0, 6);
  grid.replaceChildren(...visible.map(p => {
    const article = document.createElement('article');
    article.className = 'project-card';
    article.dataset.projectId = p.id;
    if (fromFilter || !revealedProjects.has(p.id)) {
      article.dataset.reveal = fromFilter ? 'filter-pending' : 'pending';
    }
    const button = document.createElement('button');
    button.className = 'project-button';
    button.dataset.project = p.id;
    button.setAttribute('aria-label', `Ver ${p.name}`);
    // Project data is maintained locally; names and paths never come from visitor input.
    button.innerHTML = `<div class="project-visual"><div class="thumbnail-fallback" aria-hidden="true"><span>${p.client ? 'CLIENT WORK' : 'PRÁCTICA CON TUTORIAL'}</span>${p.name.split(' — ')[0]}</div><img class="project-thumbnail" src="${mediaPath(p.poster)}" alt="${p.name}" loading="eager" decoding="async" width="960" height="580"><span class="project-badge">${p.label.toUpperCase()}</span><span class="project-action" aria-hidden="true">↗</span></div><div class="project-meta"><div><h3>${p.name}</h3><p>${p.type}</p></div></div>`;
    const thumbnail = button.querySelector('.project-thumbnail');
    const fallback = button.querySelector('.thumbnail-fallback');
    const showThumbnail = () => { if (thumbnail.naturalWidth > 0) fallback.hidden = true; };
    thumbnail.addEventListener('load', showThumbnail);
    thumbnail.addEventListener('error', () => { thumbnail.hidden = true; fallback.hidden = false; });
    if (thumbnail.complete) showThumbnail();
    if (finePointer.matches && !reducedMotion.matches && !saveData) {
      let hoverTimer = null;
      const visual = button.querySelector('.project-visual');
      button.addEventListener('pointerenter', () => {
        hoverTimer = setTimeout(() => {
          if (dialog.open || visual.querySelector('video')) return;
          const v = document.createElement('video');
          v.className = 'hover-preview'; v.muted = true; v.loop = true; v.playsInline = true;
          v.setAttribute('aria-hidden','true'); v.tabIndex = -1; v.src = mediaPath(p.video);
          v.addEventListener('playing', () => v.classList.add('ready'), {once:true});
          visual.append(v); v.play().catch(() => v.remove());
        }, 220);
      });
      button.addEventListener('pointerleave', () => {
        clearTimeout(hoverTimer);
        const v = visual.querySelector('video');
        if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }
      });
    }
    article.append(button);
    const notes = document.createElement('details');
    notes.className = 'project-notes';
    notes.innerHTML = `<summary><span>Sobre este proyecto</span><span class="detail-icon" aria-hidden="true">＋</span></summary><div class="project-note-content"><p>${p.desc}</p><dl><div><dt>MI ROL</dt><dd>${p.role}</dd></div><div><dt>DISCIPLINAS</dt><dd>${p.tags.join(' · ')}</dd></div></dl><button data-project="${p.id}" class="note-watch">Ver <span aria-hidden="true">↗</span></button></div>`;
    const noteContent = notes.querySelector('.project-note-content');
    notes.addEventListener('toggle', () => {
      if (notes.open && !reducedMotion.matches) {
        noteContent.style.setProperty('--note-height', `${noteContent.scrollHeight}px`);
        noteContent.classList.add('note-enter');
      } else {
        noteContent.classList.remove('note-enter');
      }
    });
    noteContent.addEventListener('animationend', () => noteContent.classList.remove('note-enter'));
    article.append(notes);
    return article;
  }));
  grid.querySelectorAll('[data-reveal]').forEach(card => projectObserver.observe(card));
  $('project-count').textContent = `${list.length} PROYECTO${list.length === 1 ? '' : 'S'}`;
  $('show-more').hidden = list.length <= 6;
  $('show-more').innerHTML = expanded ? 'Mostrar menos <span aria-hidden="true">−</span>' : 'Ver todos los proyectos <span aria-hidden="true">＋</span>';
}
const filterBar = document.querySelector('.filters');
const filterButtons = [...filterBar.querySelectorAll('[data-filter]')];
filterButtons.forEach((b, index) => b.addEventListener('click', () => {
  if (filter === b.dataset.filter && !expanded) return;
  filter = b.dataset.filter; expanded = false;
  filterBar.style.setProperty('--filter-index', index);
  filterButtons.forEach(x => { const active = x === b; x.classList.toggle('active',active); x.setAttribute('aria-pressed',String(active)); });
  renderProjects({ fromFilter: true });
}));
$('show-more').addEventListener('click', () => {
  expanded = !expanded; renderProjects();
  if (!expanded) $('proyectos').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth'});
});
function setHeroState(playing) {
  heroPlaying = playing;
  $('preview-toggle').innerHTML = playing ? '<span aria-hidden="true">Ⅱ</span>' : '<span aria-hidden="true">▶</span>';
  $('preview-toggle').setAttribute('aria-label',playing?'Pausar vista previa':'Reproducir vista previa');
  $('preview-toggle').setAttribute('aria-pressed',String(playing));
}
async function playHero() {
  try { await heroVideo.play(); setHeroState(true); } catch { setHeroState(false); }
}
function pauseHero() { heroVideo.pause(); setHeroState(false); }
let heroWipe;
function createHeroWipe() {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, `
      attribute vec2 position;
      varying vec2 uv;
      void main() {
        uv = position * 0.5 + 0.5;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `],
    [gl.FRAGMENT_SHADER, `
      precision mediump float;
      varying vec2 uv;
      uniform float progress;
      void main() {
        float center = mix(-0.35, 1.35, progress);
        float wave = sin(uv.y * 7.0 + progress * 4.0) * 0.035;
        float distanceToEdge = abs(uv.x + (uv.y - 0.5) * 0.24 + wave - center);
        float glow = 1.0 - smoothstep(0.015, 0.19, distanceToEdge);
        float edge = 1.0 - smoothstep(0.0, 0.022, distanceToEdge);
        float alpha = glow * 0.48 + edge * 0.15;
        vec3 color = mix(vec3(0.32, 0.25, 0.70), vec3(0.72, 0.64, 0.96), edge);
        gl_FragColor = vec4(color * alpha, alpha);
      }
    `]
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

  gl.useProgram(program);
  const progress = gl.getUniformLocation(program, 'progress');
  const position = gl.getAttribLocation(program, 'position');
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'absolute', inset: '0', width: '100%', height: '100%', pointerEvents: 'none'
  });
  canvas.hidden = true;
  heroVideo.after(canvas);
  let frame;
  return () => {
    cancelAnimationFrame(frame);
    if (gl.isContextLost()) {
      canvas.hidden = true;
      return;
    }
    canvas.width = Math.max(1, Math.round(heroVideo.clientWidth / 2));
    canvas.height = Math.max(1, Math.round(heroVideo.clientHeight / 2));
    gl.viewport(0, 0, canvas.width, canvas.height);
    const start = performance.now();
    function draw(now) {
      const elapsed = (now - start) / 380;
      if (elapsed >= 1 || reducedMotion.matches || gl.isContextLost()) {
        canvas.hidden = true;
        return;
      }
      gl.uniform1f(progress, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.hidden = false;
      frame = requestAnimationFrame(draw);
    }
    canvas.hidden = true;
    frame = requestAnimationFrame(draw);
  };
}

function selectHero(id) {
  const p = projects.find(p => p.id === id); if (!p) return;
  if (id !== activeId && !reducedMotion.matches && !saveData) {
    heroWipe ??= createHeroWipe() || (() => {});
    heroWipe();
  }
  const resume = heroPlaying;
  activeId = id; pauseHero();
  heroVideo.src = mediaPath(p.video); heroVideo.poster = mediaPath(p.poster);
  heroVideo.setAttribute('aria-label',`Vista previa del proyecto ${p.name}`);
  $('hero-title').textContent = p.name.split(' — ')[0];
  $('hero-kind').textContent = p.type.replace(' (no oficial)','');
  $('hero-open').setAttribute('aria-label',`Ver proyecto ${p.name} con sonido`);
  heroChoices.forEach(b => { const selected = b.dataset.hero === id; b.classList.toggle('selected',selected); b.setAttribute('aria-pressed',String(selected)); });
  if (resume && !reducedMotion.matches) playHero();
}
heroChoices.forEach(b => b.addEventListener('click', () => selectHero(b.dataset.hero)));
$('preview-toggle').addEventListener('click', () => heroPlaying ? pauseHero() : playHero());
heroVideo.addEventListener('pause', () => setHeroState(false));
heroVideo.addEventListener('play', () => setHeroState(true));

const heroMute = $('hero-mute');
const heroVolume = $('hero-volume');
let lastAudibleVolume = 0.5;
heroVideo.volume = lastAudibleVolume;
// Some mobile browsers reserve media volume for the device controls.
const supportsHeroVolume = heroVideo.volume === lastAudibleVolume;
heroVolume.hidden = !supportsHeroVolume;

function syncHeroAudio() {
  const silent = heroVideo.muted || heroVideo.volume === 0;
  const percent = silent ? 0 : Math.round(heroVideo.volume * 100);
  heroMute.textContent = silent ? 'Activar sonido' : 'Silenciar';
  heroVolume.value = String(percent);
  heroVolume.setAttribute('aria-valuetext', `${percent}%`);
}

heroVolume.addEventListener('input', () => {
  const volume = Number(heroVolume.value) / 100;
  if (volume > 0) lastAudibleVolume = volume;
  heroVideo.volume = volume;
  heroVideo.muted = volume === 0;
  syncHeroAudio();
});

heroMute.addEventListener('click', () => {
  const silent = heroVideo.muted || heroVideo.volume === 0;
  if (silent && supportsHeroVolume) heroVideo.volume = lastAudibleVolume;
  heroVideo.muted = !silent;
  syncHeroAudio();
});

heroVideo.addEventListener('volumechange', syncHeroAudio);
syncHeroAudio();

function openProject(id) {
  const p = projects.find(p => p.id === id); if (!p) return;
  if (!dialog.open) { previousFocus = document.activeElement; heroShouldResume = heroPlaying; pauseHero(); dialog.showModal(); document.body.classList.add('modal-open'); }
  stopCardVideos(); dialogId = id;
  player.pause(); player.removeAttribute('src');
  player.poster = mediaPath(p.poster); player.src = mediaPath(p.video);
  player.setAttribute('aria-label',p.name); player.load();
  $('video-error').hidden = true; $('video-direct').href = mediaPath(p.video);
  $('modal-category').textContent = p.client ? 'TRABAJO PARA CLIENTE' : p.label.toUpperCase();
  $('modal-label').textContent = p.year === '—' ? 'PORTFOLIO AUDIOVISUAL' : `PORTFOLIO / ${p.year}`;
  $('modal-title').textContent = p.name; $('modal-description').textContent = p.desc;
  $('modal-role').textContent = p.role; $('modal-type').textContent = p.type;
  $('modal-tags').replaceChildren(...p.tags.map(t => { const span = document.createElement('span'); span.textContent = t; return span; }));
  const list = filtered(), position = list.findIndex(p => p.id === id);
  $('modal-position').textContent = `${String((position < 0 ? projects.findIndex(p=>p.id===id) : position)+1).padStart(2,'0')} / ${String(position < 0 ? projects.length : list.length).padStart(2,'0')}`;
  player.play().catch(() => {});
}
player.addEventListener('error', () => { $('video-error').hidden = !player.getAttribute('src'); });
document.addEventListener('click', e => { const b = e.target.closest('[data-project]'); if (b) openProject(b.dataset.project); });
$('hero-open').addEventListener('click', () => openProject(activeId));
$('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) { const r=dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => {
  player.pause(); player.removeAttribute('src'); player.load(); document.body.classList.remove('modal-open'); dialogId = null;
  previousFocus?.focus({preventScroll:true});
  if (heroShouldResume && !document.hidden && heroInView) playHero();
  else if (heroShouldResume) resumeOnView = true;
});
function navigateProject(direction) {
  let list = filtered(); if (!list.some(p => p.id === dialogId)) list = projects;
  const i = list.findIndex(p => p.id === dialogId);
  openProject(list[(i+direction+list.length)%list.length].id);
}
$('previous-project').addEventListener('click', () => navigateProject(-1));
$('next-project').addEventListener('click', () => navigateProject(1));
dialog.addEventListener('keydown', e => { if (e.target === player) return; if(e.key==='ArrowRight'){e.preventDefault();navigateProject(1)}if(e.key==='ArrowLeft'){e.preventDefault();navigateProject(-1)} });
$('formulario-contacto')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const subject = 'Consulta desde el portfolio';
  const body = [
    `Nombre: ${fields.get('nombre').trim()}`,
    `Correo: ${fields.get('correo').trim()}`,
    '',
    fields.get('mensaje').trim()
  ].join('\r\n');

  window.location.href = `${form.action}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
$('copy-email').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('pablo.perezpetit@gmail.com'); $('copy-status').textContent='Mail copiado. ¡Hablemos!'; }
  catch { $('copy-status').textContent='Podés escribir a pablo.perezpetit@gmail.com o tocar el enlace.'; }
});
$('year').textContent = new Date().getFullYear();
let scrollTick = false;
window.addEventListener('scroll', () => { if(scrollTick)return; scrollTick=true;requestAnimationFrame(()=>{const d=document.documentElement;header.classList.toggle('is-scrolled', d.scrollTop > 12);const max=d.scrollHeight-d.clientHeight;document.querySelector('.reading-progress').style.width=`${max>0?d.scrollTop/max*100:0}%`;scrollTick=false;}); },{passive:true});
const header = document.querySelector('.site-header');
const navLinks = [...header.querySelectorAll('nav a')];
const navObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of navLinks) {
      const current = link.hash === `#${entry.target.id}`;
      link.classList.toggle('current', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-20% 0px -50% 0px' });
['inicio', 'proyectos', 'sobre-mi', 'contacto'].forEach(id => navObserver.observe($(id)));
header.classList.toggle('is-scrolled', window.scrollY > 12);
let heroInView = true, resumeOnView = false;
new IntersectionObserver(entries=>{
 heroInView=entries[0].isIntersecting;
 if(!heroInView){resumeOnView=heroPlaying;pauseHero();}
 else if(resumeOnView&&!dialog.open&&!document.hidden){resumeOnView=false;playHero();}
},{threshold:.08}).observe(heroVideo);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){resumeOnView=heroPlaying;pauseHero();player.pause();stopCardVideos();}
 else if(resumeOnView&&heroInView&&!dialog.open){resumeOnView=false;playHero();}
});
reducedMotion.addEventListener('change',()=>{if(reducedMotion.matches){pauseHero();stopCardVideos();}});
renderProjects();
if (!reducedMotion.matches && !saveData) playHero();

// The film controls follow the selected preview without forcing a slideshow.
function updateFilmProgress() {
 const duration = heroVideo.duration;
 const current = heroVideo.currentTime || 0;
 const format = n => `${String(Math.floor(n/60)).padStart(2,'0')}:${String(Math.floor(n%60)).padStart(2,'0')}`;
 $('film-progress-fill').style.width = `${Number.isFinite(duration)&&duration>0?current/duration*100:0}%`;
 $('hero-time').textContent = `${format(current)} / ${Number.isFinite(duration)?format(duration):'00:00'}`;
}
heroVideo.addEventListener('timeupdate',updateFilmProgress);
heroVideo.addEventListener('loadedmetadata',updateFilmProgress);
heroVideo.addEventListener('emptied',updateFilmProgress);
heroChoices.forEach((button,index) => button.addEventListener('keydown',event=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
 event.preventDefault();
 const next = event.key==='Home'?0:event.key==='End'?heroChoices.length-1:(index+(event.key==='ArrowRight'?1:-1)+heroChoices.length)%heroChoices.length;
 heroChoices[next].focus(); heroChoices[next].click();
}));

// Use the stationary card or figure to measure pointer position while its image tilts.
const depthSurfaces = '.project-button, .portrait';

document.addEventListener('pointermove', event => {
  if (!finePointer.matches || reducedMotion.matches || event.pointerType !== 'mouse') return;

  const surface = event.target.closest(depthSurfaces);
  if (!surface) return;

  const bounds = surface.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
  surface.style.setProperty('--depth-tilt-x', `${(0.5 - y) * 10}deg`);
  surface.style.setProperty('--depth-tilt-y', `${(x - 0.5) * 10}deg`);
  surface.style.setProperty('--depth-light-x', `${x * 100}%`);
  surface.style.setProperty('--depth-light-y', `${y * 100}%`);
}, { passive: true });

document.addEventListener('pointerout', event => {
  const surface = event.target.closest(depthSurfaces);
  if (!surface || surface.contains(event.relatedTarget)) return;

  for (const property of ['--depth-tilt-x', '--depth-tilt-y', '--depth-light-x', '--depth-light-y']) {
    surface.style.removeProperty(property);
  }
});

(()=>{const s=document.querySelector("#proceso"),stage=document.querySelector("#story-stage");if(!s||!stage)return;const fill=document.querySelector("#story-progress-fill"),step=document.querySelector("#story-step"),frame=document.querySelector("#story-frame"),labels=["01 — La imagen","02 — El movimiento","03 — Todo encuentra su lugar","04 — La pieza completa"];let busy=false;function update(){const r=s.getBoundingClientRect(),p=matchMedia("(prefers-reduced-motion: reduce)").matches?1:Math.max(0,Math.min(1,-r.top/Math.max(1,s.offsetHeight-innerHeight)));stage.style.setProperty("--story-progress",p);if(fill)fill.style.width=(p*100)+"%";const i=Math.min(3,Math.floor(p*4));if(step)step.textContent=labels[i];if(frame)frame.textContent=String(i+1).padStart(2,"0");busy=false}addEventListener("scroll",()=>{if(!busy){busy=true;requestAnimationFrame(update)}},{passive:true});addEventListener("resize",update);update})();