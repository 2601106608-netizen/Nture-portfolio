/* ================= DUO PORTFOLIO DATA WITH PICTURES ================= */
const portfolioData = {
  projects: [
    {
      title: "Lanscape Art",
      desc: "Art of Asares.",
      tags: ["Own art", "Digital art", "Nature vibe"],
      btn: "Inspect Project",
      image: "v55.jpg"
    },
    {
      title: "D3arlord Fanart",
      desc: "Art of Redondo",
      tags: ["Digital Art", "Fanart", "Minecraft", "Digital"],
      btn: "Inspect Project",
      image: "art 3.png"
    },
    {
      title: "Digital character design",
      desc: "Art of asares.",
      tags: ["Illustration", "Character Design", "Line Art"],
      btn: "Inspect Project",
      image: "v11.jpg"
    },
    {
      title: "Webton fanart",
      desc: "Art of Redondo.",
      tags: ["pencil art", "Traditional Art", "Hand-drawn"],
      btn: "Inspect Project",
      image: "IMG_20261130_142020_290@-1999901560.jpg"
    },
    {
      title: "Naruto fanart",
      desc: "Art of Asares.",
      tags: ["sketch", "Pencil Art", "Anime"],
      btn: "Inspect Project",
      image: "asa.jpg"
    },
    {
      title: "Sketch",
      desc: "Art of Redondo.",
      tags: ["Sketch", "pencil art", "Traditional Art"],
      btn: "Inspect Project",
      image: "IMG_20261130_142136_961@-120596775.jpg"
    }
  ],
  asares: [
    {
      title: "Digital art",
      desc: "Digital character",
      tags: ["Asares", "Digital Art", "ibis paint"],
      btn: "View Artwork",
      image: "v22.jpg"
    },
    {
      title: "traditional art",
      desc: "traditional art inspriring from facebook",
      tags: ["Asares", "Traditional Art", "pencil art"],
      btn: "View Artwork",
      image: "Screenshot 2026-12-06 225745.png"
    },
    {
      title: "Background art",
      desc: "this art are from our animation project.",
      tags: ["Asares", "Background Art", "landscape"],
      btn: "View Artwork",
      image: "v66.jpg"
    },
    {
      title: "Commission",
      desc: "This art commission from my felloe cruchmate.",
      tags: ["Asares", "Commission", "Traditional"],
      btn: "View Artwork",
      image: "Screenshot 2026-12-06 225719.png"
    }
  ],
  redondo: [
    {
      title: "chainsawman fanart",
      desc: "Drew this on my sketchbook for only 1 hour ✍️(◔◡◔).",
      tags: ["sketch", "pencil art", "EMC-DAT"],
      btn: "View Artwork",
      image: "IMG_20261130_141904_946@-1883547030.jpg"
    },
    {
      title: "Fanart from bleach anime",
      desc: "sketchng that one bleach character.",
      tags: ["pencil art", "traditional art", "sketch"],
      btn: "View Artwork",
      image: "IMG_20261130_141925_366@-761857695.jpg"
    },
    {
      title: "Tabi fnf fanart",
      desc: "Fanart of Tabi from the FNF series.",
      tags: ["Digital Art", "Fanart", "fnf"],
      btn: "View Artwork",
      image: "Untitled79_20261120174912.png"
    },
    {
      title: "Ocean pastel art",
      desc: "Oil pastel artwork capturing the beauty of the sea.",
      tags: ["Redondo", "Storyboarding", "2D Animator"],
      btn: "View Artwork",
      image: "IMG_20261130_142039_319@-616853886.jpg"
    }
  ]
};

/* ================= INTERACTIVE BUKSU LANYARD ID FLIP & 3D TILT ================= */
function flipIdCard(wrapperEl) {
  wrapperEl.classList.toggle('flipped');
}

function tiltIdCard(event, wrapperEl) {
  if (wrapperEl.classList.contains('flipped')) return;
  const rect = wrapperEl.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  const inner = wrapperEl.querySelector('.id-card-inner');
  inner.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
}

function resetIdTilt(wrapperEl) {
  const inner = wrapperEl.querySelector('.id-card-inner');
  if (wrapperEl.classList.contains('flipped')) {
    inner.style.transform = 'rotateY(180deg)';
  } else {
    inner.style.transform = 'rotateY(0deg) rotateX(0deg)';
  }
}

/* ================= SCROLL REVEAL OBSERVER ================= */
const revealEls = document.querySelectorAll('.reveal-morph');
const portraitStage = document.getElementById('portraitStage');
let introMorphedOnce = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.14 });

revealEls.forEach(el => observer.observe(el));

const portraitObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !introMorphedOnce) {
      introMorphedOnce = true;
      portraitStage.classList.add('morphed');
      setTimeout(() => portraitStage.classList.remove('morphed'), 1450);
    }
  });
}, { threshold: 0.45 });
portraitObserver.observe(portraitStage);

/* ================= NAVBAR PILL & DUO MASCOT MORPH ================= */
const navbar = document.getElementById('navbar');
const navPill = document.getElementById('navPill');
const navMascot = document.getElementById('navMascot');
const navItems = document.querySelectorAll('.nav-item');

function moveNavIndicator(target) {
  if (!target) return;
  const rect = target.getBoundingClientRect();
  const parentRect = navbar.getBoundingClientRect();
  const left = rect.left - parentRect.left;
  navPill.style.width = `${rect.width}px`;
  navPill.style.transform = `translateX(${left - 6}px)`;

  const mascotLeft = left + rect.width / 2 - 25;
  navMascot.style.transform = `translateX(${mascotLeft}px)`;
}

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(n => n.classList.remove('active'));
    item.classList.add('active');
    moveNavIndicator(item);
  });
});

window.addEventListener('load', () => {
  moveNavIndicator(document.querySelector('.nav-item.active'));
  moveTabPill(document.querySelector('.tab-btn.active'));
  updateScrollMorphs();
});

window.addEventListener('resize', () => {
  moveNavIndicator(document.querySelector('.nav-item.active'));
  moveTabPill(document.querySelector('.tab-btn.active'));
  updateScrollMorphs();
});

/* ================= SCROLL-LINKED HERO MORPH & DARK-TO-LIGHT WIPE ================= */
const medalBackdrop = document.getElementById('medalBackdrop');
const medalFloatCards = document.querySelectorAll('.medal-float-card');
const heroMorphFrame = document.getElementById('heroMorphFrame');
const heroBg = document.getElementById('heroBg');
const heroWelcome = document.getElementById('heroWelcome');
const heroCtaRow = document.getElementById('heroCtaRow');
const heroScrollHint = document.getElementById('heroScrollHint');
const morphBridge = document.getElementById('morphBridge');
const morphLightWipe = document.getElementById('morphLightWipe');
const morphWord = document.getElementById('morphWord');
const sections = ['home', 'about', 'portfolio', 'gallery', 'music', 'contact'].map(id => document.getElementById(id));

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function updateScrollMorphs() {
  const sy = window.scrollY;
  const vh = window.innerHeight;
  const vw = window.innerWidth;

  const heroSpan = Math.max(vh * 0.72, 1);
  const rawP = Math.max(0, Math.min(sy / heroSpan, 1));
  const p = easeOutCubic(rawP);

  const isMobile = vw <= 980;
  const startW = isMobile ? vw * 0.9 : Math.min(vw * 0.66, 1040);
  const startH = isMobile ? vh * 0.52 : vh * 0.58;
  const startRadius = isMobile ? 20 : 26;

  heroMorphFrame.style.width = `${startW + (vw - startW) * p}px`;
  heroMorphFrame.style.height = `${startH + (vh - startH) * p}px`;
  heroMorphFrame.style.maxWidth = 'none';
  heroMorphFrame.style.minHeight = '0';
  heroMorphFrame.style.borderRadius = `${startRadius * (1 - p)}px`;

  const backdropFade = Math.max(0, 1 - rawP * 1.45);
  medalBackdrop.style.opacity = backdropFade;
  medalBackdrop.style.pointerEvents = backdropFade < 0.2 ? 'none' : 'auto';

  medalFloatCards.forEach((card, i) => {
    const speed = parseFloat(card.dataset.speed || 1);
    const dirX = i % 2 === 0 ? -1 : 1;
    card.style.transform = `translate3d(${dirX * p * 110 * speed}px, ${-p * 75 * speed}px, 0) scale(${1 + p * 0.14})`;
  });

  heroBg.style.transform = `scale(${1.06 + p * 0.14})`;
  heroBg.style.filter = `brightness(${1 - p * 0.28})`;

  const fadeStart = 0.72;
  const textOpacity = rawP <= fadeStart ? 1 : Math.max(0, 1 - (rawP - fadeStart) / (1 - fadeStart));
  heroWelcome.style.opacity = textOpacity;
  heroWelcome.style.transform = `scale(${1 + p * 0.2})`;

  if (heroCtaRow) {
    heroCtaRow.style.opacity = Math.max(0, 1 - rawP * 2.4);
    heroCtaRow.style.pointerEvents = rawP > 0.35 ? 'none' : 'auto';
  }
  heroScrollHint.style.opacity = Math.max(0, 1 - sy / 140);

  const bridgeRect = morphBridge.getBoundingClientRect();
  if (bridgeRect.top < vh && bridgeRect.bottom > 0) {
    const progress = Math.max(0, Math.min(1, 1 - bridgeRect.bottom / (vh + bridgeRect.height)));
    const wipeRadius = Math.max(0, (progress - 0.18) * 190);
    morphLightWipe.style.clipPath = `circle(${wipeRadius}% at 50% 100%)`;
    morphWord.style.transform = `scale(${0.7 + progress * 0.55})`;
    morphWord.style.color = progress > 0.52 ? '#132a1e' : '#ffffff';
  }

  const portfolioTop = document.getElementById('portfolio').offsetTop - 130;
  navbar.classList.toggle('light-mode', sy >= portfolioTop);

  let currentId = 'home';
  sections.forEach(sec => {
    if (sec && sy >= sec.offsetTop - 280) currentId = sec.id;
  });
  const activeNav = document.querySelector(`.nav-item[data-section="${currentId}"]`);
  if (activeNav && !activeNav.classList.contains('active')) {
    navItems.forEach(n => n.classList.remove('active'));
    activeNav.classList.add('active');
    moveNavIndicator(activeNav);
  }
}

window.addEventListener('scroll', updateScrollMorphs, { passive: true });

/* ================= PORTRAIT CURSOR SPOTLIGHT MORPH ================= */
const heroMaskLayer = document.getElementById('heroMaskLayer');
const morphRing = document.getElementById('morphRing');

portraitStage.addEventListener('mousemove', (e) => {
  const rect = portraitStage.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;
  heroMaskLayer.style.setProperty('--mx', `${(px / rect.width) * 100}%`);
  heroMaskLayer.style.setProperty('--my', `${(py / rect.height) * 100}%`);
  heroMaskLayer.style.setProperty('--mr', `120px`);
  morphRing.style.left = `${px}px`;
  morphRing.style.top = `${py}px`;
});

portraitStage.addEventListener('mouseleave', () => {
  if (!portraitStage.classList.contains('morphed')) {
    heroMaskLayer.style.setProperty('--mr', `0px`);
  }
});

portraitStage.addEventListener('click', () => {
  portraitStage.classList.toggle('morphed');
});

/* ================= PORTFOLIO TABS & PICTURE CARDS ================= */
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPill = document.getElementById('tabPill');
const cardsTrack = document.getElementById('cardsTrack');
let currentTab = 'projects';

function moveTabPill(btn) {
  if (!btn || !tabPill) return;
  const rect = btn.getBoundingClientRect();
  const parentRect = btn.parentElement.getBoundingClientRect();
  tabPill.style.width = `${rect.width}px`;
  tabPill.style.transform = `translateX(${rect.left - parentRect.left - 6}px)`;
}

function renderCards(tabName) {
  const items = portfolioData[tabName];
  if (!items) return;
  cardsTrack.classList.add('morphing-out');
  setTimeout(() => {
    cardsTrack.innerHTML = items.map((item, idx) => `
      <article class="portfolio-card">
        <div class="card-thumb" onclick="openFlipModal('${tabName}', ${idx}, this)">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <div class="thumb-hover-badge"><span>Click to View Picture</span></div>
        </div>
        <div class="card-body">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <button class="card-btn" onclick="openFlipModal('${tabName}', ${idx}, this)">
            ${item.btn}
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </article>
    `).join('');
    document.getElementById('cardsViewport').scrollLeft = 0;
    cardsTrack.classList.remove('morphing-out');
  }, 220);
}

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const nextTab = btn.dataset.tab;
    if (nextTab === currentTab) return;
    currentTab = nextTab;
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    moveTabPill(btn);
    renderCards(nextTab);
  });
});

function jumpToPortfolioTab(tabName) {
  document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
  const targetBtn = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
  if (targetBtn) {
    setTimeout(() => targetBtn.click(), 420);
  }
}

function scrollCarousel(offset) {
  document.getElementById('cardsViewport').scrollBy({ left: offset, behavior: 'smooth' });
}

renderCards('projects');

/* ================= FLIP MORPHING PICTURE LIGHTBOX MODAL ================= */
const modalBackdrop = document.getElementById('modalBackdrop');
const morphModal = document.getElementById('morphModal');

function playFlipIn(sourceEl) {
  const rect = sourceEl.getBoundingClientRect();
  modalBackdrop.classList.add('open');
  const modalRect = morphModal.getBoundingClientRect();
  const dx = rect.left + rect.width / 2 - (modalRect.left + modalRect.width / 2);
  const dy = rect.top + rect.height / 2 - (modalRect.top + modalRect.height / 2);
  const sx = rect.width / modalRect.width;
  const sy = rect.height / modalRect.height;

  morphModal.style.transition = 'none';
  morphModal.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
  morphModal.style.opacity = '0.35';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      morphModal.style.transition = 'transform 0.52s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.32s ease';
      morphModal.style.transform = 'translate(0, 0) scale(1, 1)';
      morphModal.style.opacity = '1';
    });
  });
}

function openFlipModal(tab, index, triggerEl) {
  const item = portfolioData[tab][index];
  document.getElementById('modalArt').innerHTML = `
    <img src="${item.image}" alt="${item.title}" />
    <button class="modal-close" onclick="closeMorphModal()">✕</button>
  `;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalTags').innerHTML = item.tags.map(t => `<span class="tech-pill">${t}</span>`).join('');
  playFlipIn(triggerEl.closest('.portfolio-card'));
}

function openPicLightbox(el, title, desc) {
  const img = el.tagName === 'IMG' ? el : el.querySelector('img');
  const src = img ? img.getAttribute('src') : '';
  document.getElementById('modalArt').innerHTML = `
    <img src="${src}" alt="${title}" />
    <button class="modal-close" onclick="closeMorphModal()">✕</button>
  `;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalTags').innerHTML = `<span class="tech-pill">BukSU Totoro Forest Duo</span>`;
  playFlipIn(el);
}

function closeMorphModal() {
  morphModal.style.transition = 'transform 0.28s ease, opacity 0.25s ease';
  morphModal.style.transform = 'scale(0.86)';
  morphModal.style.opacity = '0';
  setTimeout(() => modalBackdrop.classList.remove('open'), 260);
}

modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeMorphModal();
});

/* ================= CONTACT & LIVE COMMENTS ================= */
let comments = JSON.parse(localStorage.getItem('buksu_duo_comments_v1')) || [
  { name: "Camille R.", text: "Love the interactive BukSU lanyard IDs and Totoro forest vibe!", date: "Dec 5, 2026", photo: "" },
  { name: "Marco D.", text: "Clean animation and HCI portfolio combination!", date: "Dec 4, 2026", photo: "" },
  { name: "Sofia L.", text: "Proud BukSU EMC-DAT representation!", date: "Dec 3, 2026", photo: "" }
];

let uploadedPhotoURL = "";
document.getElementById('commentPhoto').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  document.getElementById('uploadLabel').textContent = file.name;
  const reader = new FileReader();
  reader.onload = () => { uploadedPhotoURL = reader.result; };
  reader.readAsDataURL(file);
});

function renderComments() {
  const list = document.getElementById('commentsList');
  document.getElementById('commentCount').textContent = `(${comments.length})`;
  list.innerHTML = comments.map(c => `
    <div class="comment-item">
      <div class="comment-avatar">
        ${c.photo ? `<img src="${c.photo}" alt="${c.name}">` : c.name.charAt(0).toUpperCase()}
      </div>
      <div style="flex:1;">
        <div class="comment-meta">
          <span class="comment-name">${c.name}</span>
          <span class="comment-date">${c.date}</span>
        </div>
        <div class="comment-text">${c.text}</div>
      </div>
    </div>
  `).join('');
}
renderComments();

document.getElementById('commentForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('commentName').value.trim();
  const text = document.getElementById('commentText').value.trim();
  if (!name || !text) return;

  comments.unshift({
    name,
    text,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    photo: uploadedPhotoURL
  });
  localStorage.setItem('buksu_duo_comments_v1', JSON.stringify(comments));
  renderComments();
  e.target.reset();
  uploadedPhotoURL = "";
  document.getElementById('uploadLabel').textContent = "Choose Profile Photo (Max File Size: 5MB)";
  showToast("Comment posted!");
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.reset();
  showToast("Message sent to our BukSU Duo!");
});

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* =================== LOGIN (OWNER / GUEST) =================== */
const OWNER_ACCOUNTS = [
  { user: 'owner1', pass: 'changeme1' },
  { user: 'owner2', pass: 'changeme2' }
];

const loginScreen = document.getElementById('loginScreen');
const roleBadge = document.getElementById('roleBadge');
let currentRole = sessionStorage.getItem('role');

function applyRole(role) {
  currentRole = role;
  if (role) sessionStorage.setItem('role', role); else sessionStorage.removeItem('role');
  document.body.classList.toggle('is-owner', role === 'owner');
  document.body.classList.toggle('locked', !role);
  loginScreen.classList.toggle('hide', !!role);
  roleBadge.classList.toggle('show', !!role);
  document.getElementById('roleText').textContent = role === 'owner' ? '👑 Owner mode' : '🍃 Guest mode';
  renderGallery(); renderTracks();
}

document.querySelectorAll('.login-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  const owner = tab.dataset.tab === 'owner';
  document.getElementById('ownerForm').hidden = !owner;
  document.getElementById('guestPanel').hidden = owner;
}));

document.getElementById('ownerForm').addEventListener('submit', e => {
  e.preventDefault();
  const u = document.getElementById('ownerUser').value.trim();
  const p = document.getElementById('ownerPass').value;
  if (OWNER_ACCOUNTS.some(a => a.user === u && a.pass === p)) {
    document.getElementById('loginError').textContent = '';
    e.target.reset();
    applyRole('owner');
    showToast('Welcome back, Owner! Edit mode unlocked.');
  } else {
    document.getElementById('loginError').textContent = 'Wrong username or password (╥﹏╥)';
  }
});
document.getElementById('guestBtn').addEventListener('click', () => {
  applyRole('guest');
  showToast('Entered Totoro Forest as Guest (View Only).');
});
document.getElementById('logoutBtn').addEventListener('click', () => applyRole(null));

/* =================== STORAGE (IndexedDB, saved in this browser) =================== */
const dbReady = new Promise((res, rej) => {
  const req = indexedDB.open('totoroPortfolio', 1);
  req.onupgradeneeded = () => {
    req.result.createObjectStore('images', { keyPath: 'id', autoIncrement: true });
    req.result.createObjectStore('songs', { keyPath: 'id', autoIncrement: true });
  };
  req.onsuccess = () => res(req.result);
  req.onerror = () => rej(req.error);
});
async function dbAll(store) {
  const db = await dbReady;
  return new Promise(r => { const q = db.transaction(store).objectStore(store).getAll(); q.onsuccess = () => r(q.result); });
}
async function dbPut(store, val) {
  const db = await dbReady;
  return new Promise(r => { const tx = db.transaction(store, 'readwrite'); tx.objectStore(store).add(val); tx.oncomplete = r; });
}
async function dbDel(store, id) {
  const db = await dbReady;
  return new Promise(r => { const tx = db.transaction(store, 'readwrite'); tx.objectStore(store).delete(id); tx.oncomplete = r; });
}

/* =================== GALLERY =================== */
const urls = [];
function blobUrl(b) { const u = URL.createObjectURL(b); urls.push(u); return u; }

async function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  const items = await dbAll('images');
  grid.innerHTML = '';
  document.getElementById('galleryEmpty').style.display = items.length ? 'none' : 'block';
  items.forEach(it => {
    const div = document.createElement('div');
    div.className = 'g-item';
    const img = document.createElement('img');
    img.src = blobUrl(it.file); img.alt = it.name;
    div.appendChild(img);
    div.addEventListener('click', () => {
      const v = document.createElement('div');
      v.className = 'g-view';
      v.innerHTML = `<img src="${img.src}" alt="">`;
      v.onclick = () => v.remove();
      document.body.appendChild(v);
    });
    if (currentRole === 'owner') {
      const del = document.createElement('button');
      del.className = 'del-btn'; del.textContent = '✕'; del.title = 'Delete';
      del.onclick = async e => { e.stopPropagation(); await dbDel('images', it.id); renderGallery(); };
      div.appendChild(del);
    }
    grid.appendChild(div);
  });
}

document.getElementById('galleryUpload').addEventListener('change', async e => {
  if (currentRole !== 'owner') return;
  for (const f of e.target.files) await dbPut('images', { name: f.name, file: f });
  e.target.value = '';
  renderGallery();
  showToast('Added image(s) to Totoro Gallery!');
});

/* =================== MUSIC =================== */
const audio = document.getElementById('audioPlayer');
const disc = document.getElementById('playerDisc');
const fab = document.getElementById('musicFab');
let tracks = [], currentTrack = -1;

async function renderTracks() {
  tracks = await dbAll('songs');
  const list = document.getElementById('trackList');
  list.innerHTML = '';
  document.getElementById('musicEmpty').style.display = tracks.length ? 'none' : 'block';
  tracks.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = 'track' + (i === currentTrack ? ' playing' : '');
    li.innerHTML = `<b>♪</b><span></span>`;
    li.querySelector('span').textContent = t.name.replace(/\.[^.]+$/, '');
    li.onclick = () => playTrack(i);
    if (currentRole === 'owner') {
      const del = document.createElement('button');
      del.className = 'del-btn'; del.textContent = '✕';
      del.onclick = async e => { e.stopPropagation(); if (i === currentTrack) { audio.pause(); currentTrack = -1; } await dbDel('songs', t.id); renderTracks(); };
      li.appendChild(del);
    }
    list.appendChild(li);
  });
}

function playTrack(i) {
  if (!tracks[i]) return;
  currentTrack = i;
  audio.src = blobUrl(tracks[i].file);
  audio.play();
  document.getElementById('nowPlaying').textContent = '♪ ' + tracks[i].name.replace(/\.[^.]+$/, '');
  renderTracks();
}
audio.addEventListener('play', () => { disc.classList.add('spin'); fab.classList.add('spin'); });
audio.addEventListener('pause', () => { disc.classList.remove('spin'); fab.classList.remove('spin'); });
audio.addEventListener('ended', () => playTrack((currentTrack + 1) % tracks.length));

fab.addEventListener('click', () => {
  if (!tracks.length) { document.getElementById('music').scrollIntoView({ behavior: 'smooth' }); return; }
  if (currentTrack < 0) playTrack(0); else audio.paused ? audio.play() : audio.pause();
});

document.getElementById('musicUpload').addEventListener('change', async e => {
  if (currentRole !== 'owner') return;
  for (const f of e.target.files) await dbPut('songs', { name: f.name, file: f });
  e.target.value = '';
  renderTracks();
  showToast('Added song(s) to Totoro Music!');
});

/* =================== FLOATING FOREST LEAVES =================== */
setInterval(() => {
  const layer = document.getElementById('sakuraLayer');
  if (!layer || document.hidden) return;
  const p = document.createElement('div');
  p.className = 'petal';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
  p.style.animationDuration = (6 + Math.random() * 6) + 's';
  layer.appendChild(p);
  setTimeout(() => p.remove(), 13000);
}, 700);

applyRole(currentRole);




