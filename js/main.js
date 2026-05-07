/* ── Ambient Background ─────────────────────────── */
let glowLayer = null;
let ambientTimer = null;

function initAmbient() {
  glowLayer = document.createElement('div');
  glowLayer.id = 'glow-layer';
  document.body.insertBefore(glowLayer, document.body.firstChild);
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r,g,b), min = Math.min(r,g,b);
  let h, s, l = (max + min) / 2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      default: h = (r - g) / d + 4;
    }
    h /= 6;
  }
  return [h * 360, s * 100, l * 100];
}

function extractColor(src, cb) {
  const img = new Image();
  img.onload = () => {
    try {
      const c = document.createElement('canvas');
      c.width = c.height = 8;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, 8, 8);
      const d = ctx.getImageData(0, 0, 8, 8).data;
      let r = 0, g = 0, b = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i+1]; b += d[i+2]; }
      const n = d.length / 4;
      cb(r/n|0, g/n|0, b/n|0);
    } catch(e) { cb(100, 70, 40); }
  };
  img.onerror = () => cb(100, 70, 40);
  img.src = src;
}

function applyGlow(h, s, l) {
  if (!glowLayer) return;
  const gS = Math.max(s, 50);
  // Place glow at top-center for gallery pages, center for hero
  const isHero = !!document.getElementById('carousel-track');
  const yPos = isHero ? '50%' : '25%';
  const gradient = `radial-gradient(ellipse 110% 85% at 50% ${yPos}, hsl(${h|0},${gS|0}%,${l|0}%) 0%, #0c0c0c 65%)`;
  glowLayer.style.background = gradient;
  glowLayer.classList.add('active');
  // On homepage, hero-bg covers glow-layer, apply directly
  if (isHero) {
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) heroBg.style.background = gradient;
  }
}

function setAmbient(src, isVideo) {
  clearTimeout(ambientTimer);
  if (isVideo) { applyGlow(38, 70, 22); return; }
  if (!src) { clearAmbient(); return; }
  extractColor(src, (r, g, b) => {
    const [h, s] = rgbToHsl(r, g, b);
    applyGlow(h, s, 28);
  });
}

function clearAmbient() {
  clearTimeout(ambientTimer);
  ambientTimer = setTimeout(() => {
    glowLayer?.classList.remove('active');
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) heroBg.style.background = '';
  }, 200);
}

/* ── Nav ─────────────────────────────────────────── */
function initNav() {
  const burger = document.querySelector('.nav-burger');
  const menu   = document.querySelector('.nav-menu');
  if (!burger || !menu) return;

  burger.addEventListener('click', () => menu.classList.toggle('open'));

  const path = location.pathname.split('/').pop();
  menu.querySelectorAll('a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html') || href === '#contact') return;
    if (href === path) a.classList.add('active');
  });
}

/* ── Modal ───────────────────────────────────────── */
let modalItems = [];
let modalIndex = 0;
let modalVideo = null;

function openModal(items, index) {
  modalItems = items;
  modalIndex = index;
  renderModal();
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
  if (modalVideo) { modalVideo.pause(); modalVideo = null; }
}

function mimeForSrc(src) {
  if (src.endsWith('.mov')) return 'video/quicktime';
  if (src.endsWith('.mp4')) return 'video/mp4';
  if (src.endsWith('.webm')) return 'video/webm';
  return 'video/mp4';
}

function renderModal() {
  const item  = modalItems[modalIndex];
  const body  = document.getElementById('modal-body');
  const title = document.getElementById('modal-title');
  if (modalVideo) { modalVideo.pause(); modalVideo = null; }

  if (item.type === 'image') {
    body.innerHTML = `<img src="${item.src}" alt="${item.title}" />`;
  } else {
    const mime = mimeForSrc(item.src);
    body.innerHTML = `
      <video controls playsinline
        style="max-width:88vw;max-height:78vh;border-radius:10px;background:#000;display:block;">
        <source src="${item.src}" type="${mime}" />
        <p style="color:#888;padding:20px;text-align:center">
          浏览器不支持此格式，建议使用 Safari 播放 .mov 文件
        </p>
      </video>`;
    modalVideo = body.querySelector('video');
    // Delay play to allow the element to settle
    setTimeout(() => { if (modalVideo) modalVideo.play().catch(() => {}); }, 100);
  }
  title.textContent = item.title;

  const prev = document.getElementById('modal-prev');
  const next = document.getElementById('modal-next');
  if (prev) prev.style.visibility = modalIndex > 0 ? 'visible' : 'hidden';
  if (next) next.style.visibility = modalIndex < modalItems.length - 1 ? 'visible' : 'hidden';
}

function modalPrev() { if (modalIndex > 0) { modalIndex--; renderModal(); } }
function modalNext() { if (modalIndex < modalItems.length - 1) { modalIndex++; renderModal(); } }

/* ── Gallery Grid ────────────────────────────────── */
function buildGallery(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const countEl = document.getElementById('work-count');
  if (countEl) countEl.textContent = '';

  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    // Text works with external links open in new tab
    if (item.link) {
      card.addEventListener('click', () => window.open(item.link, '_blank'));
    } else {
      card.addEventListener('click', () => openModal(items, i));
    }

    if (item.type === 'image') {
      const overlayStyle = item.link
        ? 'opacity:1;background:linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 60%)'
        : '';
      card.innerHTML = `
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
        <div class="gallery-card-overlay" style="${overlayStyle}">
          <span class="gallery-card-title">${item.title}</span>
        </div>`;

      // Ambient effect on hover for image cards
      card.addEventListener('mouseenter', () => setAmbient(item.src));
      card.addEventListener('mouseleave', clearAmbient);
    } else if (item.cover) {
      card.innerHTML = `
        <img src="${item.cover}" alt="${item.title}" loading="lazy" />
        <div class="play-btn" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;">▶</div>
        <div class="gallery-card-overlay"
          style="opacity:1;background:linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 60%)">
          <span class="gallery-card-title">${item.title}</span>
        </div>`;

      card.addEventListener('mouseenter', () => setAmbient(item.cover));
      card.addEventListener('mouseleave', clearAmbient);
    } else {
      card.innerHTML = `
        <div class="video-thumb">
          <div class="play-btn">▶</div>
        </div>
        <div class="gallery-card-overlay"
          style="opacity:1;background:linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 60%)">
          <span class="gallery-card-title">${item.title}</span>
        </div>`;

      card.addEventListener('mouseenter', () => setAmbient(null, true));
      card.addEventListener('mouseleave', clearAmbient);
    }

    container.appendChild(card);
  });
}

/* ── Homepage Carousel ───────────────────────────── */
function buildCarousel(items) {
  const track   = document.getElementById('carousel-track');
  const dotsEl  = document.getElementById('carousel-dots');
  const counter = document.getElementById('carousel-counter');
  if (!track) return;

  let current   = 0;
  const total   = items.length;
  let autoTimer = null;

  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'carousel-card';
    card.dataset.index = i;

    const label = CATEGORY_LABELS[item.category] || '';

    if (item.type === 'image') {
      card.innerHTML = `
        <img src="${item.src}" alt="${item.title}" />
        <div class="card-info">
          <div class="card-category">${label}</div>
          <div class="card-title">${item.title}</div>
        </div>`;
    } else if (item.cover) {
      card.innerHTML = `
        <img src="${item.cover}" alt="${item.title}" />
        <div class="play-icon" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;">▶</div>
        <div class="card-info">
          <div class="card-category">${label}</div>
          <div class="card-title">${item.title}</div>
        </div>`;
    } else {
      card.innerHTML = `
        <div class="card-cover-placeholder">
          <div class="play-icon">▶</div>
        </div>
        <div class="card-info">
          <div class="card-category">${label}</div>
          <div class="card-title">${item.title}</div>
        </div>`;
    }

    card.addEventListener('click', () => {
      const pos = parseInt(card.dataset.pos);
      if (pos === 2) openModal(items, i);
      else if (pos < 2) goTo(current - (2 - pos));
      else goTo(current + (pos - 2));
    });

    track.appendChild(card);
  });

  items.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });

  function update() {
    const cards = track.querySelectorAll('.carousel-card');
    cards.forEach((card, i) => {
      const offset = i - current;
      let pos;
      if      (offset === -2) pos = '0';
      else if (offset === -1) pos = '1';
      else if (offset === 0)  pos = '2';
      else if (offset === 1)  pos = '3';
      else if (offset === 2)  pos = '4';
      else if (offset < -2)   pos = 'hidden-left';
      else                    pos = 'hidden-right';
      card.dataset.pos = pos;
    });

    dotsEl.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
    if (counter) counter.textContent =
      `${String(current + 1).padStart(2,'0')} / ${String(total).padStart(2,'0')}`;

    // Update ambient from center card
    const activeItem = items[current];
    if (activeItem.type === 'image') {
      setAmbient(activeItem.src);
    } else if (activeItem.cover) {
      setAmbient(activeItem.cover);
    } else {
      setAmbient(null, true);
    }
  }

  function goTo(index) {
    current = ((index % total) + total) % total;
    update();
    resetAuto();
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 4500);
  }

  document.getElementById('btn-prev')?.addEventListener('click', () => goTo(current - 1));
  document.getElementById('btn-next')?.addEventListener('click', () => goTo(current + 1));

  update();
  resetAuto();

  track.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.addEventListener('mouseleave', resetAuto);
}

/* ── Contact Copy ────────────────────────────────── */
function initContactCopy() {
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', () => {
      navigator.clipboard.writeText(el.dataset.copy).then(() => {
        const orig = el.textContent;
        el.textContent = '已复制 ✓';
        setTimeout(() => el.textContent = orig, 1500);
      });
    });
  });
}

/* ── Bootstrap ───────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initAmbient();
  initNav();
  initContactCopy();

  const modal = document.getElementById('modal');
  if (modal) {
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  }

  document.addEventListener('keydown', e => {
    const modal = document.getElementById('modal');
    if (!modal?.classList.contains('open')) return;
    if (e.key === 'Escape')      closeModal();
    if (e.key === 'ArrowLeft')   modalPrev();
    if (e.key === 'ArrowRight')  modalNext();
  });
});
