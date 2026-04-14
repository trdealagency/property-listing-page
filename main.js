// ── Gallery data ──────────────────────────────────────────
const PHOTOS = [
    { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=90', caption: 'Open-plan living & kitchen' },
    { src: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1400&q=90',  caption: 'Heated pool & alfresco entertaining' },
    { src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&q=90',  caption: 'Master bedroom suite' },
    { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&q=90',     caption: "Chef's kitchen with stone island" },
    { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1400&q=90',  caption: 'Main ensuite with freestanding bath' },
    { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=90',  caption: 'Dedicated home office' },
    { src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400&q=90',  caption: 'Formal dining area' },
    { src: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1400&q=90',  caption: 'Front entrance & landscaped driveway' },
];

// ── Lightbox logic ────────────────────────────────────────
const lb       = document.getElementById('lightbox');
const lbImg    = document.getElementById('lb-img');
const lbCap    = document.getElementById('lb-caption');
const lbCount  = document.getElementById('lb-counter');
const lbThumbs = document.getElementById('lb-thumbs');
const lbClose  = document.getElementById('lb-close');
const lbPrev   = document.getElementById('lb-prev');
const lbNext   = document.getElementById('lb-next');
let current    = 0;

// Build thumbnails once
PHOTOS.forEach((p, i) => {
    const t = document.createElement('button');
    t.className = 'lb-thumb';
    t.setAttribute('aria-label', p.caption);
    t.innerHTML = `<img src="${p.src.replace('w=1400','w=160')}" alt="${p.caption}">`;
    t.addEventListener('click', () => goTo(i));
    lbThumbs.appendChild(t);
});

function goTo(idx) {
    current = (idx + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[current];
    lbImg.src = p.src;
    lbImg.alt = p.caption;
    lbCap.textContent = p.caption;
    lbCount.textContent = `${current + 1} / ${PHOTOS.length}`;
    lbThumbs.querySelectorAll('.lb-thumb').forEach((t, i) => {
    t.classList.toggle('lb-thumb-active', i === current);
    });
    // Scroll active thumb into view
    const active = lbThumbs.children[current];
    if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

function openLightbox(idx) {
    lb.classList.add('lb-open');
    document.body.style.overflow = 'hidden';
    goTo(idx);
}

function closeLightbox() {
    lb.classList.remove('lb-open');
    document.body.style.overflow = '';
}

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => goTo(current - 1));
lbNext.addEventListener('click', () => goTo(current + 1));

lb.addEventListener('click', e => {
    if (e.target === lb) closeLightbox();
});

document.addEventListener('keydown', e => {
    if (!lb.classList.contains('lb-open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
});

// Wire gallery items
document.querySelectorAll('.gallery-item').forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
    const idx = parseInt(el.dataset.index, 10);
    openLightbox(isNaN(idx) ? 0 : idx);
    });
});

// Touch swipe support
let touchStartX = 0;
lbImg.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
lbImg.addEventListener('touchend',   e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
});

// ── Form submit ───────────────────────────────────────────
function handleSubmit(e) {
    e.preventDefault();
    document.getElementById('form-success').style.display = 'flex';
    e.target.querySelector('.btn-submit').style.display = 'none';
}

// ── Smooth scroll ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
    e.preventDefault();
    const el = document.querySelector(a.getAttribute('href'));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ── Nav on scroll ─────────────────────────────────────────
window.addEventListener('scroll', () => {
    document.querySelector('.nav').classList.toggle('nav-scrolled', window.scrollY > 60);
});