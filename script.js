// 1. Set Zairon's Christening Date & Time
const eventDate = new Date("January 9, 2027 6:00:00").getTime();

// 2. Bokeh Background Generator
const bokehLayer = document.getElementById("bokehLayer");
for (let i = 0; i < 16; i++) {
  const dot = document.createElement("div");
  const size = Math.random() * 70 + 24;
  dot.className = "bokeh-dot";
  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.style.left = `${Math.random() * 100}%`;
  dot.style.top = `${Math.random() * 100}%`;
  dot.style.animationDuration = `${Math.random() * 7 + 6}s`;
  dot.style.animationDelay = `${Math.random() * 4}s`;
  bokehLayer.appendChild(dot);
}

// 3. Confetti Particle System
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const palette = ["#7fb2e5", "#b8d8f5", "#c9a96e", "#f7e7c4", "#ffffff", "#4f86ba"];

function burstConfetti(x, y, count = 45) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      size: Math.random() * 7 + 4,
      color: palette[Math.floor(Math.random() * palette.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      life: 1,
      decay: Math.random() * 0.012 + 0.008
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter(p => p.life > 0);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.14; // gravity
    p.rotation += p.vRot;
    p.life -= p.decay;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  }
  requestAnimationFrame(animateConfetti);
}
animateConfetti();

// 4. Opening Curtain Interaction
const introOverlay = document.getElementById("introOverlay");
const openBtn = document.getElementById("openBtn");
const reveals = document.querySelectorAll(".reveal");

openBtn.addEventListener("click", (e) => {
  getAudioContext();
  startMusicBox();
  musicToggle.classList.remove("hidden");
  playSparkleSound();

  introOverlay.classList.add("opened");
  burstConfetti(e.clientX, e.clientY, 75);

  reveals.forEach((el, idx) => {
    setTimeout(() => el.classList.add("visible"), 260 + idx * 200);
  });
});

// 5. Poppable Floating Balloons (Left & Right edges)
const balloonField = document.getElementById("balloonField");
const balloonConfigs = [
  { left: "-10px", top: "75px",  w: 48, h: 60, bg: "#9ec8f0", dur: "4.2s" },
  { left: "26px",  top: "120px", w: 38, h: 48, bg: "#e8d2a6", dur: "5.0s" },
  { right: "-10px",top: "82px",  w: 50, h: 62, bg: "#7eb3e6", dur: "4.5s" },
  { right: "28px", top: "132px", w: 36, h: 46, bg: "#c5e1fa", dur: "3.9s" },
  { left: "-12px", top: "240px", w: 40, h: 50, bg: "#bddbf7", dur: "4.8s" },
  { right: "-12px",top: "235px", w: 42, h: 52, bg: "#edd8ad", dur: "4.3s" }
];

balloonConfigs.forEach(cfg => {
  const b = document.createElement("div");
  b.className = "balloon";
  b.title = "Pop me!";
  b.style.width = `${cfg.w}px`;
  b.style.height = `${cfg.h}px`;
  b.style.background = cfg.bg;
  b.style.top = cfg.top;
  if (cfg.left) b.style.left = cfg.left;
  if (cfg.right) b.style.right = cfg.right;
  b.style.animationDuration = cfg.dur;

  b.addEventListener("click", () => {
  playPopSound();
  const rect = b.getBoundingClientRect();
  burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
  b.classList.add("popped");

  setTimeout(() => b.classList.remove("popped"), 4000);
});

  balloonField.appendChild(b);
});

// 6. Sparkle Burst on Photo & Celebrate Button
document.getElementById("photoFrame").addEventListener("click", (e) => {
  playSparkleSound();
  const rect = e.currentTarget.getBoundingClientRect();
  burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 35);
});

document.getElementById("celebrateBtn").addEventListener("click", (e) => {
  playSparkleSound();
  const rect = e.currentTarget.getBoundingClientRect();
  burstConfetti(rect.left + rect.width / 2, rect.top, 80);
});

// 7. Live Countdown Timer
function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML =
      "<strong style='color:#3d6387;padding:4px 8px;'>Today is Zairon's Big Day!</strong>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// --- Built-in Default Music-Box Lullaby (No MP3 Needed) ---
const musicToggle = document.getElementById("musicToggle");
let audioCtx = null;
let isMuted = false;
let musicTimer = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// Plays one soft music-box note
function playBellNote(freq, duration = 0.9, volume = 0.1) {
  if (isMuted || !freq) return;
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.05);
}

// Gentle Brahms' Lullaby melody: [frequency in Hz, beat length in seconds]
const lullaby = [
  [329.63, 0.38], [329.63, 0.38], [392.00, 0.85], [0, 0.15],
  [329.63, 0.38], [329.63, 0.38], [392.00, 0.85], [0, 0.15],
  [329.63, 0.38], [392.00, 0.38], [523.25, 0.72], [493.88, 0.50],
  [440.00, 0.50], [440.00, 0.50], [392.00, 0.85], [0, 0.25],

  [293.66, 0.38], [329.63, 0.38], [349.23, 0.72], [293.66, 0.55], [0, 0.15],
  [293.66, 0.38], [329.63, 0.38], [349.23, 0.85], [0, 0.15],
  [293.66, 0.38], [349.23, 0.38], [493.88, 0.45], [440.00, 0.45],
  [392.00, 0.50], [493.88, 0.50], [523.25, 1.15], [0, 0.6]
];

let noteIndex = 0;

function startMusicBox() {
  if (musicTimer) return;
  const playNext = () => {
    const [freq, waitSec] = lullaby[noteIndex];
    if (freq > 0) playBellNote(freq, Math.max(0.9, waitSec * 1.6), 0.1);
    noteIndex = (noteIndex + 1) % lullaby.length;
    musicTimer = setTimeout(playNext, waitSec * 1000);
  };
  playNext();
}

// Soft balloon "pop" sound effect
function playPopSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);

  gain.gain.setValueAtTime(0.32, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

// Sparkle / chime sound effect
function playSparkleSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  const now = ctx.currentTime;
  [659.25, 880, 1174.66].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now + i * 0.06);

    gain.gain.setValueAtTime(0.12, now + i * 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.06);
    osc.stop(now + i * 0.06 + 0.36);
  });
}

// Mute / Unmute toggle
musicToggle.addEventListener("click", () => {
  isMuted = !isMuted;
  musicToggle.textContent = isMuted ? "🔇" : "🔊";
});
