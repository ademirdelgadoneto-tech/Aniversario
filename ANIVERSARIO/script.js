/* ========================================
   SITE DE ANIVERSÁRIO — script.js
   ======================================== */

// ======================================================
// CONFIGURAÇÕES — edite aqui!
// ======================================================
const CONFIG = {
  // Data de nascimento: 25 de Março de 2005
  birthday: new Date(2005, 2, 25),   // mês começa em 0 → março = 2

  // Música (opcional)
  songTitle:  "Nossa Música",
  songArtist: "— Adicione sua música —",

  // Intervalo do slideshow em ms
  slideshowInterval: 4000,
};
// ======================================================


/* ============================================================
   INICIALIZAÇÃO
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  buildParticles();
  buildGlitterBackground();
  buildFloatingHearts();
  buildCardSparks();
  initSlideshow();
  initAge();
  updateSongInfo();
});


/* ============================================================
   PARTÍCULAS DE FUNDO
   ============================================================ */
function buildParticles() {
  const container = document.getElementById("particles");
  for (let i = 0; i < 30; i++) {
    const span = document.createElement("span");
    const size = 3 + Math.random() * 7;
    span.style.setProperty("--dur",   `${6 + Math.random() * 10}s`);
    span.style.setProperty("--delay", `${Math.random() * 14}s`);
    span.style.left   = `${Math.random() * 100}%`;
    span.style.width  = `${size}px`;
    span.style.height = `${size}px`;
    span.style.opacity = (0.18 + Math.random() * 0.5).toString();
    container.appendChild(span);
  }
}


/* ============================================================
   GLITTER FUNDO
   ============================================================ */
function buildGlitterBackground() {
  const container = document.getElementById("glitter-container");
  const symbols = ["✦", "✧", "⋆", "✸", "✺", "✹", "★", "✵", "◇", "◆"];
  const colors  = ["#c084fc", "#f472b6", "#a78bfa", "#ff6b9d", "#fbbf24", "#e879f9", "#818cf8"];

  for (let i = 0; i < 55; i++) {
    const dot = document.createElement("div");
    dot.classList.add("glitter-dot");
    dot.textContent  = symbols[Math.floor(Math.random() * symbols.length)];
    dot.style.color  = colors[Math.floor(Math.random() * colors.length)];
    dot.style.fontSize = `${0.5 + Math.random() * 1.3}rem`;
    dot.style.left   = `${Math.random() * 100}%`;
    dot.style.top    = `${Math.random() * 100}%`;
    dot.style.filter = `drop-shadow(0 0 4px currentColor)`;
    dot.style.setProperty("--gdur",   `${1.4 + Math.random() * 3.8}s`);
    dot.style.setProperty("--gdelay", `${Math.random() * 5}s`);
    container.appendChild(dot);
  }
}


/* ============================================================
   CORAÇÕES FLUTUANTES
   ============================================================ */
function buildFloatingHearts() {
  const container = document.getElementById("hearts-container");
  const emojis = ["💜", "💗", "✨", "💫", "🌟", "⭐", "🫧", "💜", "✦", "🌸"];

  for (let i = 0; i < 22; i++) {
    const span = document.createElement("span");
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.setProperty("--dur",   `${9 + Math.random() * 13}s`);
    span.style.setProperty("--delay", `${Math.random() * 18}s`);
    span.style.setProperty("--size",  `${0.8 + Math.random() * 1.7}rem`);
    span.style.left = `${Math.random() * 100}%`;
    container.appendChild(span);
  }
}


/* ============================================================
   SPARKS DE GLITTER DENTRO DO CARD
   ============================================================ */
function buildCardSparks() {
  const card = document.getElementById("mainCard");
  const symbols = ["✦", "✧", "⋆", "✸", "★", "✺", "◇"];
  const colors  = ["#c084fc", "#f472b6", "#a78bfa", "#ff6b9d", "#e879f9", "#fbbf24"];

  for (let i = 0; i < 20; i++) {
    const spark = document.createElement("span");
    spark.classList.add("card-spark");
    spark.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    spark.style.color  = colors[Math.floor(Math.random() * colors.length)];
    spark.style.left   = `${2 + Math.random() * 94}%`;
    spark.style.top    = `${2 + Math.random() * 94}%`;
    spark.style.filter = `drop-shadow(0 0 3px currentColor)`;
    spark.style.setProperty("--sz",     `${0.5 + Math.random() * 1}rem`);
    spark.style.setProperty("--sdur",   `${2 + Math.random() * 4}s`);
    spark.style.setProperty("--sdelay", `${Math.random() * 5}s`);
    card.appendChild(spark);
  }
}


/* ============================================================
   SLIDESHOW
   ============================================================ */
let currentSlide   = 0;
let slideshowTimer = null;
let slides         = [];

function initSlideshow() {
  slides = Array.from(document.querySelectorAll(".slide"));
  if (!slides.length) return;

  const indicatorsEl = document.getElementById("indicators");
  slides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("indicator");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => { goToSlide(i); resetAutoSlide(); });
    indicatorsEl.appendChild(dot);
  });

  startAutoSlide();
}

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  document.querySelectorAll(".indicator")[currentSlide]?.classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  document.querySelectorAll(".indicator")[currentSlide]?.classList.add("active");
}

function changeSlide(direction) {
  goToSlide(currentSlide + direction);
  resetAutoSlide();
}

function startAutoSlide() {
  slideshowTimer = setInterval(() => goToSlide(currentSlide + 1), CONFIG.slideshowInterval);
}

function resetAutoSlide() {
  clearInterval(slideshowTimer);
  startAutoSlide();
}


/* ============================================================
   PLAYER DE MÚSICA
   ============================================================ */
let isPlaying  = false;
const audioEl    = document.getElementById("audioPlayer");
const coverEl    = document.getElementById("coverArt");
const playIconEl = document.getElementById("playIcon");

function toggleMusic() {
  // Verifica se há source configurado
  const hasSource = audioEl.querySelector("source") !== null ||
                    (audioEl.src && audioEl.src !== window.location.href);

  if (!hasSource) {
    showToast("🎵 Adicione um arquivo .mp3 no index.html (tag <audio>)");
    return;
  }

  if (isPlaying) {
    audioEl.pause();
    isPlaying = false;
    playIconEl.textContent = "▶";
    coverEl.classList.remove("spinning");
  } else {
    audioEl.play().catch(() => showToast("Não foi possível reproduzir o áudio."));
    isPlaying = true;
    playIconEl.textContent = "⏸";
    coverEl.classList.add("spinning");
  }
}

function updateSongInfo() {
  document.getElementById("songTitle").textContent  = CONFIG.songTitle;
  document.getElementById("songArtist").textContent = CONFIG.songArtist;
}


/* ============================================================
   TOAST
   ============================================================ */
function showToast(msg) {
  // Remove toast existente
  document.querySelectorAll(".toast").forEach(t => t.remove());

  const toast = document.createElement("div");
  toast.classList.add("toast");
  toast.textContent = msg;
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.style.opacity = "1");
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 320);
  }, 3000);
}


/* ============================================================
   CONTAGEM REGRESSIVA ATÉ O ANIVERSÁRIO (25/03)
   ============================================================ */
function initAge() {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const now  = new Date();
  let bday   = new Date(now.getFullYear(), 2, 25, 0, 0, 0); // 25 de marco
  if (bday <= now) bday.setFullYear(now.getFullYear() + 1);

  const diff = bday - now;
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("years").textContent  = String(d).padStart(2, "0");
  document.getElementById("months").textContent = String(h).padStart(2, "0");
  document.getElementById("days").textContent   = String(m).padStart(2, "0");
  document.getElementById("secs").textContent   = String(s).padStart(2, "0");
}


/* ============================================================
   CHUVA DE CONFETES 🎊
   ============================================================ */
const CONFETTI_COLORS = [
  "#c084fc", "#f472b6", "#a855f7", "#ec4899",
  "#7c3aed", "#db2777", "#fbbf24", "#60a5fa", "#e879f9"
];

function launchConfetti() {
  const total = 140;
  for (let i = 0; i < total; i++) {
    setTimeout(() => createConfettiPiece(), i * 10);
  }
}

function createConfettiPiece() {
  const piece = document.createElement("div");
  piece.classList.add("confetti-piece");

  const color  = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
  const startX = Math.random() * window.innerWidth;
  const dx     = (Math.random() - 0.5) * 340;
  const dur    = (0.9 + Math.random() * 1.4).toFixed(2) + "s";
  const rot    = (Math.random() * 720 - 360).toFixed(0) + "deg";
  const size   = (6 + Math.random() * 11).toFixed(0) + "px";
  const shapes = ["2px", "50%", "0px"];
  const br     = shapes[Math.floor(Math.random() * shapes.length)];

  Object.assign(piece.style, {
    left: `${startX}px`, top: "-20px",
    width: size, height: size,
    background: color, borderRadius: br,
  });
  piece.style.setProperty("--dx",   `${dx}px`);
  piece.style.setProperty("--cdur", dur);
  piece.style.setProperty("--rot",  rot);

  document.body.appendChild(piece);
  setTimeout(() => piece.remove(), parseFloat(dur) * 1000 + 1600);
}


/* ============================================================
   ATALHO: Espaço = play/pause
   ============================================================ */
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && e.target === document.body) {
    e.preventDefault();
    toggleMusic();
  }
});
