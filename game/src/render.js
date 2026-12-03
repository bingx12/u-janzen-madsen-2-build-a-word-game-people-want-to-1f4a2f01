// The page painter: turns the game state into DOM, and nothing else. It rebuilds only the
// parts that change (the rack tiles are built once and re-lettered), so a render is cheap
// enough to run every animation frame.
import { LETTER_VALUES } from './words.js';
import { comboMultiplier, sharedLetters } from './forge.js';
import {
  PHASE_FINAL, PHASE_PAUSED, PHASE_PLAY, PHASE_ROUND_END, PHASE_TITLE,
  gradeFor, roundTarget,
} from './game.js';
import { ROUNDS } from './config.js';

const $ = (id) => document.getElementById(id);

/** Build the renderer once: cache the elements and the nine rack buttons. */
export function createRenderer() {
  const rack = $('rack');
  const tiles = [];
  for (let index = 0; index < 9; index += 1) {
    const button = document.createElement('button');
    button.className = 'tile';
    button.type = 'button';
    button.dataset.index = String(index);
    button.append(document.createTextNode(''));
    const points = document.createElement('span');
    points.className = 'pts';
    button.append(points);
    rack.append(button);
    tiles.push(button);
  }
  return { tiles };
}

/** Fit the fixed 1280x720 stage into the window, keeping its shape. */
export function fitStage() {
  const stage = $('stage');
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

/** Paint the whole page from the state. */
export function render(renderer, state, best) {
  const phase = state.phase;
  $('screen-title').hidden = phase !== PHASE_TITLE;
  $('screen-play').hidden = !(phase === PHASE_PLAY || phase === PHASE_PAUSED);
  $('overlay-howto').hidden = !(state.showHowto === true);
  $('overlay-paused').hidden = phase !== PHASE_PAUSED;
  $('overlay-round').hidden = phase !== PHASE_ROUND_END;
  $('overlay-final').hidden = phase !== PHASE_FINAL;

  if (phase === PHASE_TITLE) {
    $('best-score').textContent = String(best);
    return;
  }

  // Top bar.
  $('hud-round').textContent = `${state.roundIndex + 1} / ${ROUNDS.length}`;
  $('hud-target').textContent = String(roundTarget(state));
  $('hud-score').textContent = String(state.roundScore);
  $('hud-combo').textContent = `×${comboMultiplier(state.combo).toFixed(state.combo === 0 ? 0 : 1)}`;
  $('hud-time').textContent = `${Math.ceil(state.timeLeft)}s`;
  $('heat-fill').style.width = `${Math.max(0, (state.timeLeft / ROUNDS[state.roundIndex].seconds) * 100)}%`;

  // The chain: each forged word, its weld letters underlined, its points beside it.
  const chainEl = $('chain');
  chainEl.innerHTML = '';
  $('chain-empty').hidden = state.chain.length > 0;
  $('chain-count').textContent = state.chain.length > 0 ? `(${state.chain.length})` : '';
  state.chain.forEach((entry, index) => {
    const previous = index > 0 ? state.chain[index - 1].word : null;
    const welds = new Set(sharedLetters(entry.word, previous));
    const chip = document.createElement('span');
    chip.className = `chain-word${entry.masterWeld ? ' master' : ''}`;
    for (const letter of entry.word) {
      const span = document.createElement('span');
      span.textContent = letter;
      if (welds.has(letter)) span.className = 'weld-letter';
      chip.append(span);
    }
    const points = document.createElement('span');
    points.className = 'pts';
    points.textContent = `+${entry.points}`;
    chip.append(points);
    chainEl.append(chip);
  });

  // The word being built, with a caret, and the last message.
  const currentEl = $('current-word');
  currentEl.textContent = '';
  for (const tile of state.current) {
    const span = document.createElement('span');
    span.textContent = tile.letter;
    currentEl.append(span);
  }
  const caret = document.createElement('span');
  caret.className = 'caret';
  currentEl.append(caret);
  const messageEl = $('message');
  messageEl.textContent = state.message.text;
  messageEl.className = `message ${state.message.kind}`;

  // The rack: each tile shows its letter and value; used tiles dim.
  const used = new Set(state.current.map((tile) => tile.rackIndex));
  state.rack.forEach((letter, index) => {
    const button = renderer.tiles[index];
    button.firstChild.textContent = letter;
    button.querySelector('.pts').textContent = String(LETTER_VALUES[letter] ?? 0);
    button.classList.toggle('used', used.has(index));
    button.classList.toggle('rare', (LETTER_VALUES[letter] ?? 0) >= 8);
    button.setAttribute('aria-label', `Tile ${letter}, ${LETTER_VALUES[letter] ?? 0} points`);
  });

  if (phase === PHASE_ROUND_END) {
    $('round-title').textContent = state.roundCleared
      ? `ROUND ${state.roundIndex + 1} COMPLETE`
      : `ROUND ${state.roundIndex + 1} — THE FORGE COOLS`;
    $('round-line').textContent = state.roundCleared
      ? `Target ${roundTarget(state)} cleared with ${state.roundScore} points.`
      : `You forged ${state.roundScore} of the ${roundTarget(state)} needed.`;
    $('round-score').textContent = String(state.roundScore);
    $('round-target').textContent = String(roundTarget(state));
    $('round-words').textContent = String(state.chain.length);
    $('round-chain').textContent = `×${comboMultiplier(state.bestCombo).toFixed(state.bestCombo === 0 ? 0 : 1)}`;
    $('round-total').textContent = String(state.totalScore);
    $('btn-next-round').textContent = state.roundIndex + 1 >= ROUNDS.length ? 'SEE THE FINAL' : 'NEXT ROUND';
  }

  if (phase === PHASE_FINAL) {
    const grade = gradeFor(state.totalScore);
    $('final-grade').textContent = grade.title;
    $('final-line').textContent = grade.line;
    $('final-score').textContent = String(state.totalScore);
    $('final-cleared').textContent = `${state.roundsCleared} / ${ROUNDS.length}`;
    $('final-words').textContent = String(state.wordsForged);
    $('final-best-word').textContent = state.bestWord
      ? `${state.bestWord.word} (+${state.bestWord.points})`
      : '—';
    $('final-best').textContent = String(Math.max(best, state.totalScore));
  }
}
