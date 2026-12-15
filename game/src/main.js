// Moyue Moon-Dust Spot the Difference — game logic.
// Tap either picture: a hit circles the difference on BOTH panels.
import { LEVELS, DIFFS_PER_LEVEL, HINTS_PER_LEVEL, VIEW } from './levels.js';
import { sceneSvg } from './scene.js';

const $ = (id) => document.getElementById(id);
const els = {
  left: $('panel-left'), right: $('panel-right'), title: $('level-title'),
  found: $('found-count'), remain: $('remain-count'), score: $('score'),
  timer: $('timer'), message: $('message'), hintBtn: $('hint-btn'),
  hintLeft: $('hint-left'), nextBtn: $('next-btn'), restartBtn: $('restart-btn'),
  levelBtns: [...document.querySelectorAll('[data-level]')],
  overlay: $('overlay'), overlayTitle: $('overlay-title'),
  overlayBody: $('overlay-body'), overlayBtn: $('overlay-btn'),
};

const state = {
  levelIndex: 0, found: new Set(), hints: HINTS_PER_LEVEL, hintId: null,
  score: 0, misses: 0, startedAt: 0, elapsed: 0, timerId: null, done: false,
  totalScore: 0, stars: {},
};

// Tiny WebAudio chimes; created lazily on first tap so autoplay rules pass.
let audio = null;
function beep(freq, dur = 0.12, type = 'sine', gain = 0.06) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(); const g = audio.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
  } catch { /* sound is optional */ }
}
const chime = () => { beep(880); setTimeout(() => beep(1318), 90); };
const buzz = () => beep(180, 0.16, 'triangle', 0.05);
const fanfare = () => [659, 784, 988, 1318].forEach((f, i) => setTimeout(() => beep(f, 0.2), i * 130));

function fmtTime(sec) {
  const m = Math.floor(sec / 60); const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function render() {
  const level = LEVELS[state.levelIndex];
  els.left.querySelector('.board').innerHTML = sceneSvg(level, 'left', state.found, state.hintId);
  els.right.querySelector('.board').innerHTML = sceneSvg(level, 'right', state.found, state.hintId);
  els.title.textContent = `Level ${state.levelIndex + 1} · ${level.name} ${level.nameZh}`;
  els.found.textContent = String(state.found.size);
  els.remain.textContent = String(DIFFS_PER_LEVEL - state.found.size);
  els.score.textContent = String(state.totalScore + state.score);
  els.hintLeft.textContent = String(state.hints);
  els.hintBtn.disabled = state.hints <= 0 || state.done;
  els.levelBtns.forEach((b, i) => {
    b.classList.toggle('active', i === state.levelIndex);
    b.textContent = `${i + 1}${state.stars[i] ? ' ' + '★'.repeat(state.stars[i]) : ''}`;
  });
}

function say(text) { els.message.textContent = text; }

function startTimer() {
  stopTimer();
  state.startedAt = Date.now() - state.elapsed * 1000;
  state.timerId = setInterval(() => {
    state.elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
    els.timer.textContent = fmtTime(state.elapsed);
  }, 500);
}
function stopTimer() { if (state.timerId) clearInterval(state.timerId); state.timerId = null; }

function startLevel(index) {
  state.levelIndex = index;
  state.found = new Set(); state.hints = HINTS_PER_LEVEL; state.hintId = null;
  state.score = 0; state.misses = 0; state.elapsed = 0; state.done = false;
  els.timer.textContent = '0:00';
  els.overlay.hidden = true;
  els.nextBtn.disabled = true;
  say(`Find ${DIFFS_PER_LEVEL} differences. Tap either picture!`);
  render(); startTimer();
}

function starsFor() {
  if (state.elapsed <= 90 && state.misses <= 3) return 3;
  if (state.elapsed <= 180 && state.misses <= 8) return 2;
  return 1;
}

function finishLevel() {
  state.done = true; stopTimer(); fanfare();
  const stars = starsFor();
  state.stars[state.levelIndex] = Math.max(state.stars[state.levelIndex] || 0, stars);
  const timeBonus = Math.max(0, 300 - state.elapsed * 2);
  state.score += timeBonus;
  state.totalScore += state.score; state.score = 0;
  const last = state.levelIndex === LEVELS.length - 1;
  els.overlayTitle.textContent = last ? 'All levels complete! 🎉' : 'Level complete! 🌙';
  els.overlayBody.innerHTML =
    `<div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`
    + `<p>Time ${fmtTime(state.elapsed)} · Misses ${state.misses} · Time bonus +${timeBonus}</p>`
    + `<p>Total score: <strong>${state.totalScore}</strong></p>`;
  els.overlayBtn.textContent = last ? 'Play again from Level 1' : 'Next level →';
  els.overlay.hidden = false;
  els.nextBtn.disabled = last;
  render();
}

// Convert a tap on a panel into viewBox coordinates.
function tapPoint(event, panel) {
  const svg = panel.querySelector('svg');
  const rect = svg.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.w,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.h,
  };
}

function handleTap(event, panel) {
  if (state.done) return;
  const p = tapPoint(event, panel);
  const level = LEVELS[state.levelIndex];
  let best = null; let bestDist = Infinity;
  for (const d of level.diffs) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(p.x - d.x, p.y - d.y);
    if (dist <= Math.max(d.r, 26) && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    state.found.add(best.id);
    state.score += 100;
    if (state.hintId === best.id) state.hintId = null;
    chime();
    say(`Found it — ${best.label}! ${DIFFS_PER_LEVEL - state.found.size} to go.`);
    render();
    if (state.found.size === DIFFS_PER_LEVEL) finishLevel();
  } else {
    state.misses += 1;
    state.score = Math.max(0, state.score - 15);
    buzz();
    panel.classList.remove('shake'); void panel.offsetWidth; panel.classList.add('shake');
    say('Not there — keep looking! (−15)');
    render();
  }
}

els.left.addEventListener('pointerdown', (e) => handleTap(e, els.left));
els.right.addEventListener('pointerdown', (e) => handleTap(e, els.right));

els.hintBtn.addEventListener('click', () => {
  if (state.hints <= 0 || state.done) return;
  const level = LEVELS[state.levelIndex];
  const remaining = level.diffs.filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 30);
  state.hintId = remaining[Math.floor(Math.random() * remaining.length)].id;
  beep(1046);
  say('A golden ring marks one difference. (−30)');
  render();
  setTimeout(() => { if (state.hintId) { state.hintId = null; render(); } }, 2600);
});

els.nextBtn.addEventListener('click', () => {
  if (state.levelIndex < LEVELS.length - 1) startLevel(state.levelIndex + 1);
});
els.restartBtn.addEventListener('click', () => startLevel(state.levelIndex));
els.levelBtns.forEach((b, i) => b.addEventListener('click', () => startLevel(i)));
els.overlayBtn.addEventListener('click', () => {
  startLevel(state.levelIndex < LEVELS.length - 1 ? state.levelIndex + 1 : 0);
});

// Screenshot/demo mode: ?shot=1 pre-finds some differences so a still
// capture shows both pictures, found markers and the remaining counter.
const params = new URLSearchParams(location.search);
startLevel(Math.min(LEVELS.length - 1, Math.max(0, Number(params.get('level') || 0))));
if (params.has('shot')) {
  const level = LEVELS[state.levelIndex];
  const pre = Number(params.get('shot')) || 3;
  level.diffs.slice(0, pre).forEach((d) => state.found.add(d.id));
  state.score = pre * 100; state.elapsed = 42;
  els.timer.textContent = fmtTime(state.elapsed);
  say(`Found ${pre} — ${DIFFS_PER_LEVEL - pre} differences remain. Tap either picture!`);
  render();
}
