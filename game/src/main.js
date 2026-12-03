// Boot and the one loop: the state advances in real time (the forge heat drains), the
// renderer paints what is there, and input writes straight into the state.
// ?seed=N fixes the tile deals. ?shot=howto|play|round|final (with &seed=N) stages that
// scene instead of running the loop, paints it twice and sets window.__shotReady.
import { BEST_KEY } from './config.js';
import { createGame, tick } from './game.js';
import { createInput } from './input.js';
import { createRandom } from './rack.js';
import { createRenderer, fitStage, render } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const state = createGame(createRandom(seed));
const renderer = createRenderer();
const status = document.getElementById('status');

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best then lasts this visit only.
  }
}

let best = readBest();

function announce(message) {
  status.textContent = message;
}

function repaint() {
  render(renderer, state, best);
}

createInput(state, {
  render: repaint,
  announce,
  saveBest,
});

// The play-test and the screenshot script read the live game through this handle.
window.__game = {
  state,
  get phase() { return state.phase; },
  get roundIndex() { return state.roundIndex; },
  get roundScore() { return state.roundScore; },
  get totalScore() { return state.totalScore; },
  get combo() { return state.combo; },
  get chain() { return state.chain.map((entry) => entry.word); },
  get rack() { return [...state.rack]; },
  get current() { return state.current.map((tile) => tile.letter).join(''); },
  get timeLeft() { return state.timeLeft; },
  get message() { return state.message.text; },
};

fitStage();
window.addEventListener('resize', fitStage);

function runShot(name) {
  const note = stageShot(name, state);
  window.__shotNote = note;
  let painted = 0;
  function paint() {
    repaint();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let last = performance.now();
  let finalHandled = false;
  function frame(now) {
    const dt = Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    if (state.phase === 'play' && tick(state, dt)) {
      announce(`Round ${state.roundIndex + 1} over. ${state.roundScore} points.`);
    }
    if (state.phase === 'final' && !finalHandled) {
      finalHandled = true;
      if (state.totalScore > best) {
        best = state.totalScore;
        saveBest(best);
      }
      announce(`Finished. Total ${state.totalScore}.`);
    }
    if (state.phase === 'play') finalHandled = false;
    repaint();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
repaint();
