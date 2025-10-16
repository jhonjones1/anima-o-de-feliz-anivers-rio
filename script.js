const layers = document.querySelectorAll('.layer');
const candles = document.querySelector('.candles');
const flames = document.querySelectorAll('.flame');
const msg = document.querySelector('.message');
const confettiContainer = document.querySelector('.confetti');
const colors = ['#ff6b6b', '#ffd166', '#06d6a0', '#60a5fa', '#f472b6', '#fbbf24'];

// 1️⃣ bolo desce em sequência
layers.forEach((layer, i) => {
  setTimeout(() => {
    layer.style.animation = `dropLayer 0.8s ease-out forwards`;
  }, i * 600);
});

// 2️⃣ velas descem depois do bolo
setTimeout(() => {
  candles.style.opacity = 1;
  candles.style.transform = "translateY(0)";
}, 2300);

// 3️⃣ chamas acendem
setTimeout(() => {
  flames.forEach((f, i) => {
    f.style.animation = `flameUp 0.4s ease-out ${i * 0.2}s forwards, flicker 0.6s infinite alternate ease-in-out ${1.8 + i * 0.1}s`;
  });
}, 2800);

// 4️⃣ confete explode
setTimeout(() => {
  for (let i = 0; i < 80; i++) {
    const sp = document.createElement('span');
    sp.style.background = colors[Math.floor(Math.random() * colors.length)];
    sp.style.left = Math.random() * 100 + '%';
    sp.style.top = '-20px';
    sp.style.transform = `rotate(${Math.random() * 360}deg)`;
    sp.style.animationDelay = (Math.random() * 0.4) + 's';
    sp.style.animationDuration = (2 + Math.random() * 1) + 's';
    confettiContainer.appendChild(sp);
  }
}, 3500);

// 5️⃣ mensagem aparece
setTimeout(() => {
  msg.style.animation = "showMsg 0.8s ease-out forwards";
}, 3700);
