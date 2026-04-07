const reasons = [
  { text: "You're such a kind and wonderful person, and I feel lucky to share such a good bond with you.", left: "🌟", right: "💖", gif: "gifs/bubu-cute-dancing.gif" },
  { text: "May your day be filled with love, laughter, and endless joy.", left: "💗", right: "😊", gif: "gifs/020df91ae5d671fccf42491f45081ccf.gif" },
  { text: "Wishing you success, happiness, and everything your heart desires.", left: "💕", right: "✨", gif: "gifs/6816803b0df706f9f78966448d5eb9d3.gif" },
  { text: "You make every moment brighter just by being you, never change.", left: "🌸", right: "🥰", gif: "gifs/Cute Panda Gif.gif" },
  { text: "Thank you for being the most amazing person in my life, always.", left: "💝", right: "🐻", gif: "gifs/bubu-cute-dancing.gif" }
];

const endingSlide = document.getElementById('endingSlide');

reasons.forEach((r, i) => {
  const slide = document.createElement('div');
  slide.className = 'slide';

  const dotsHTML = reasons.map((_, di) =>
    `<div class="dot ${di <= i ? 'filled' : ''}"></div>`
  ).join('');

  const isLast = i === reasons.length - 1;
  const btnText = isLast ? "See the finale! 💖" : "Next 💕";

  slide.innerHTML = `
    <div class="reason-card-full">
      <img class="card-bg-gif" src="${r.gif}" alt="" onerror="this.style.display='none'" />
      <div class="card-overlay"></div>
      <p class="reason-num">Reason ${i + 1} of ${reasons.length}</p>
      <p class="reason-text-full">
        <span class="reason-emoji">${r.left}</span>
        ${r.text}
        <span class="reason-emoji">${r.right}</span>
      </p>
    </div>
    <button class="next-btn">${btnText}</button>
    <div class="dots">${dotsHTML}</div>
  `;

  endingSlide.parentNode.insertBefore(slide, endingSlide);
});

// Collect all slides in order: intro, reason1..5, ending
const allSlides = Array.from(document.querySelectorAll('.slide'));
const navNextBtn = document.getElementById('navNext');
let current = 0;

function unlockNavNext() {
  navNextBtn.style.background = 'linear-gradient(135deg,#ffd700,#ffab00)';
  navNextBtn.style.color = '#1a0a2e';
  navNextBtn.style.pointerEvents = 'auto';
  navNextBtn.style.opacity = '1';
  navNextBtn.style.boxShadow = '0 3px 15px rgba(255,215,0,0.3)';
}

function goToSlide(index) {
  if (index === current || index < 0 || index >= allSlides.length) return;

  allSlides[current].classList.remove('active');
  allSlides[current].classList.add('exit');

  const prev = current;
  current = index;

  setTimeout(() => {
    allSlides[prev].classList.remove('exit');
    allSlides[current].classList.add('active');

    if (current === allSlides.length - 1) {
      unlockNavNext();
    }
  }, 380);
}

// Wire up the intro "Click Here" button
document.getElementById('startBtn').addEventListener('click', () => goToSlide(1));

// Wire up all "Next" buttons on reason slides
allSlides.forEach((slide, idx) => {
  const btn = slide.querySelector('.next-btn');
  if (btn) {
    btn.addEventListener('click', () => goToSlide(idx + 1));
  }
});

// Custom cursor
const cursor = document.querySelector('.custom-cursor');
if (cursor && window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 14 + 'px';
    cursor.style.top = e.clientY - 14 + 'px';
  });
}

// Sparkle on click
document.addEventListener('click', (e) => {
  const sparkles = ['✨', '💖', '💕', '🦋', '🌸'];
  for (let i = 0; i < 4; i++) {
    const sp = document.createElement('div');
    sp.className = 'sparkle';
    sp.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
    sp.style.left = (e.clientX + (Math.random() - 0.5) * 50) + 'px';
    sp.style.top = (e.clientY + (Math.random() - 0.5) * 50) + 'px';
    sp.style.fontSize = (Math.random() * 12 + 10) + 'px';
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 600);
  }
});
