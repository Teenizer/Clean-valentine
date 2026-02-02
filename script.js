// ============ SVG Templates ============
const heartSVG = `<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
const flameSVG = `<svg viewBox="0 0 24 24"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>`;
// ============ Create Floating Hearts ============
function createFloatingHearts() {
  const container = document.getElementById('floatingHearts');
  if (!container) return;
  
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = heartSVG;
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 8 + 's';
    heart.style.animationDuration = (6 + Math.random() * 4) + 's';
    
    const size = 16 + Math.random() * 24;
    heart.querySelector('svg').style.width = size + 'px';
    heart.querySelector('svg').style.height = size + 'px';
    
    container.appendChild(heart);
  }
}
// ============ Create Background Hearts for Question Section ============
function createQuestionBgHearts() {
  const container = document.getElementById('questionBgHearts');
  if (!container) return;
  
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('div');
    heart.className = 'question-bg-heart';
    heart.innerHTML = heartSVG;
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = Math.random() * 100 + '%';
    heart.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    const size = 20 + Math.random() * 40;
    heart.querySelector('svg').style.width = size + 'px';
    heart.querySelector('svg').style.height = size + 'px';
    
    container.appendChild(heart);
  }
}
// ============ Create Yes Response Hearts ============
function createYesFloatingHearts() {
  const container = document.getElementById('yesFloatingHearts');
  if (!container) return;
  
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement('div');
    heart.className = 'yes-floating-heart';
    heart.innerHTML = heartSVG;
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 7 + 's';
    heart.style.animationDuration = (5 + Math.random() * 4) + 's';
    heart.style.opacity = 0.3 + Math.random() * 0.4;
    
    const size = 20 + Math.random() * 30;
    heart.querySelector('svg').style.width = size + 'px';
    heart.querySelector('svg').style.height = size + 'px';
    
    container.appendChild(heart);
  }
}
// ============ Create No Response Flames ============
function createNoFlames() {
  const container = document.getElementById('noFlames');
  if (!container) return;
  
  for (let i = 0; i < 15; i++) {
    const flame = document.createElement('div');
    flame.className = 'flame';
    flame.innerHTML = flameSVG;
    flame.style.left = Math.random() * 100 + '%';
    flame.style.top = Math.random() * 100 + '%';
    flame.style.animationDelay = Math.random() * 2 + 's';
    
    const size = 30 + Math.random() * 50;
    flame.querySelector('svg').style.width = size + 'px';
    flame.querySelector('svg').style.height = size + 'px';
    
    container.appendChild(flame);
  }
}
// ============ Show/Hide Response Pages ============
function showYesResponse() {
  document.getElementById('yesResponse').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function showNoResponse() {
  document.getElementById('noResponse').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function hideResponses() {
  document.getElementById('yesResponse').classList.remove('active');
  document.getElementById('noResponse').classList.remove('active');
  document.body.style.overflow = 'auto';
}
// ============ Initialize ============
document.addEventListener('DOMContentLoaded', function() {
  createFloatingHearts();
  createQuestionBgHearts();
  createYesFloatingHearts();
  createNoFlames();
});

const canvas = document.getElementById("confetti");

if (canvas) {
  const ctx = canvas.getContext("2d");
  // keep ALL your confetti code inside this block
}


canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiPieces = [];

function createConfetti() {
  confettiPieces = [];
  for (let i = 0; i < 200; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 30 + 10,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`,
      tilt: Math.random() * 10 - 10,
      tiltAngle: 0,
      tiltAngleIncrement: Math.random() * 0.1 + 0.05
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces.forEach(p => {
    ctx.beginPath();
    ctx.fillStyle = p.color;
    ctx.moveTo(p.x + p.tilt, p.y);
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  updateConfetti();
}

function updateConfetti() {
  confettiPieces.forEach(p => {
    p.y += Math.cos(p.d) + 4;
    p.tiltAngle += p.tiltAngleIncrement;
    p.tilt = Math.sin(p.tiltAngle) * 15;

    if (p.y > canvas.height) {
      p.y = -10;
      p.x = Math.random() * canvas.width;
    }
  });
}

function startConfetti(duration = 3000) {
  createConfetti();
  const start = Date.now();

  (function animate() {
    drawConfetti();
    if (Date.now() - start < duration) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  })();
}

function showYesResponse() {
  document.getElementById("yesResponse").classList.add("active");
  document.getElementById("noResponse").classList.remove("active");
  document.getElementById("valentine-question").style.display = "none";

  startConfetti(); // 🎉 CONFETTI EXPLOSION
}


function showNoResponse() {
  document.getElementById("noResponse").classList.add("active");
  document.getElementById("yesResponse").classList.remove("active");
  document.getElementById("valentine-question").style.display = "none";

  triggerShake();
  spawnFire();
}


function hideResponses() {
  document.getElementById("yesResponse").classList.remove("active");
  document.getElementById("noResponse").classList.remove("active");
  document.getElementById("valentine-question").style.display = "flex";
}
function triggerShake() {
  document.body.classList.add("shake");
  setTimeout(() => {
    document.body.classList.remove("shake");
  }, 400);
}

function spawnFire() {
  const container = document.getElementById("noFlames");

  for (let i = 0; i < 40; i++) {
    const flame = document.createElement("div");
    flame.className = "fire";
    flame.style.left = Math.random() * window.innerWidth + "px";
    flame.style.animationDuration = Math.random() * 1 + 1 + "s";

    container.appendChild(flame);

    setTimeout(() => flame.remove(), 1500);
  }
}
