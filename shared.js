// Stars
function initStars() {
  const canvas = document.getElementById('starsCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 150; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random(),
      twinkle: Math.random() * 0.02 + 0.005
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.opacity += s.twinkle;
      if (s.opacity > 1 || s.opacity < 0.2) s.twinkle *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.opacity})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// Floating hearts
function initHearts() {
  const container = document.getElementById('floatingHearts');
  if (!container) return;
  const emojis = ['💕', '💖', '💗', '💝', '✨', '🌸', '🦋', '🌹'];
  setInterval(() => {
    const h = document.createElement('div');
    h.className = 'floating-heart';
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = Math.random() * 100 + '%';
    h.style.fontSize = (Math.random() * 18 + 12) + 'px';
    h.style.animationDuration = (Math.random() * 8 + 6) + 's';
    container.appendChild(h);
    setTimeout(() => h.remove(), 16000);
  }, 1000);
}

// Click sparkles
function initSparkles() {
  document.addEventListener('click', (e) => {
    const icons = ['✨', '💖', '⭐', '💕', '🦋'];
    for (let i = 0; i < 5; i++) {
      const sp = document.createElement('div');
      sp.className = 'sparkle';
      sp.textContent = icons[Math.floor(Math.random() * icons.length)];
      sp.style.left = (e.clientX + (Math.random() - 0.5) * 50) + 'px';
      sp.style.top = (e.clientY + (Math.random() - 0.5) * 50) + 'px';
      sp.style.fontSize = (Math.random() * 12 + 10) + 'px';
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 600);
    }
  });
}

// Global music player (persists across pages via sessionStorage)
function initMusic() {
  if (document.getElementById('musicToggle')) return;

  const btn = document.createElement('button');
  btn.className = 'music-toggle';
  btn.id = 'musicToggle';
  btn.title = 'Toggle Music';
  btn.textContent = '🎵';
  document.body.appendChild(btn);

  const audio = new Audio('song/the_metro_proposal.mp3');
  audio.loop = true;
  audio.volume = 0.5;

  const wasPlaying = sessionStorage.getItem('musicPlaying') === 'true';
  const savedTime = parseFloat(sessionStorage.getItem('musicTime') || '0');

  if (wasPlaying) {
    audio.currentTime = savedTime;
    audio.play().then(() => {
      btn.classList.add('playing');
      btn.textContent = '🎶';
    }).catch(() => {});
  }

  btn.addEventListener('click', e => {
    e.stopPropagation();
    if (audio.paused) {
      audio.play();
      btn.classList.add('playing');
      btn.textContent = '🎶';
      sessionStorage.setItem('musicPlaying', 'true');
    } else {
      audio.pause();
      btn.classList.remove('playing');
      btn.textContent = '🎵';
      sessionStorage.setItem('musicPlaying', 'false');
    }
  });

  window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('musicTime', audio.currentTime);
  });

  setInterval(() => {
    if (!audio.paused) {
      sessionStorage.setItem('musicTime', audio.currentTime);
    }
  }, 1000);
}

// Init all shared effects
document.addEventListener('DOMContentLoaded', () => {
  initStars();
  initHearts();
  initSparkles();
  initMusic();
});
