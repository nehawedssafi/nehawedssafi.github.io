const cover = document.getElementById('cover');
const openBtn = document.getElementById('open');
const invite = document.getElementById('invite');
const music = document.getElementById('music');
const soundBtn = document.getElementById('sound');
const soundLabel = document.getElementById('sound-label');
const countdownEl = document.getElementById('countdown');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

let opened = false;

function reveal() {
  if (opened) return;
  opened = true;
  cover.hidden = true;
  document.documentElement.classList.add('opened');
  scrollTo(0, 0);
  invite.focus({ preventScroll: true });
}

openBtn.addEventListener('click', (e) => {
  e.preventDefault();
  music.play().then(() => { soundBtn.hidden = false; }).catch(() => {});
  if (cover.classList.contains('opening')) return;
  if (reduceMotion) return reveal();

  cover.classList.add('opening');
  const rightPanel = cover.querySelector('.cover-panel.right');
  rightPanel.addEventListener('transitionend', reveal, { once: true });
  setTimeout(reveal, 1800);
});

soundBtn.addEventListener('click', () => {
  const isPaused = music.paused;
  isPaused ? music.play() : music.pause();
  soundBtn.setAttribute('aria-pressed', String(isPaused));
  soundLabel.textContent = isPaused ? 'Music On' : 'Music Off';
});

const countdownTarget = new Date('2027-01-14T11:30:00+05:30').getTime();
const daysEl = document.getElementById('cd-days');
const hoursEl = document.getElementById('cd-hours');
const minsEl = document.getElementById('cd-mins');
const secsEl = document.getElementById('cd-secs');
let countdownTimer;

function updateCountdown() {
  if (!countdownEl) return;
  const diff = countdownTarget - Date.now();

  if (diff <= 0) {
    clearTimeout(countdownTimer);
    countdownEl.outerHTML = '<p class="countdown-note">Today is the day — we can\u2019t wait to celebrate with you.</p>';
    return;
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  daysEl.textContent = String(days);
  hoursEl.textContent = String(hours).padStart(2, '0');
  minsEl.textContent = String(mins).padStart(2, '0');
  secsEl.textContent = String(secs).padStart(2, '0');

  countdownTimer = setTimeout(updateCountdown, (diff % 1000) + 15);
}

if (countdownEl) {
  updateCountdown();
}
