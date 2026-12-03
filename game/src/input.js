// Input: keyboard and mouse, wired to the game's state. Every handler ends by asking the
// page to repaint and to announce the change; the game itself never touches the DOM.
import {
  PHASE_FINAL, PHASE_PAUSED, PHASE_PLAY, PHASE_ROUND_END, PHASE_TITLE,
  addLetter, addTile, clearCurrent, nextRound, pauseGame, removeLast, resumeGame,
  startGame, submitWord,
} from './game.js';

const $ = (id) => document.getElementById(id);

/**
 * Wire the page's buttons and keys to `state`. `hooks` is { render, announce, saveBest }:
 * render repaints, announce speaks the change, saveBest stores a new best total.
 */
export function createInput(state, hooks) {
  function changed(message) {
    hooks.render();
    if (message) hooks.announce(message);
  }

  function forge() {
    if (state.phase !== PHASE_PLAY) return;
    const before = state.roundScore;
    if (submitWord(state)) {
      changed(`Forged. Round score ${state.roundScore}, was ${before}.`);
    } else {
      changed(state.message.text);
    }
  }

  function start() {
    startGame(state);
    changed('Playing. Round 1: forge 40 points before the heat runs out.');
  }

  function advance() {
    nextRound(state);
    changed(state.phase === PHASE_FINAL
      ? `Finished. Total ${state.totalScore}.`
      : `Round ${state.roundIndex + 1}.`);
  }

  function toggleHowto() {
    state.showHowto = !state.showHowto;
    changed(state.showHowto ? 'How to play.' : 'Back to the forge.');
  }

  // Buttons.
  $('btn-start').addEventListener('click', start);
  $('btn-forge').addEventListener('click', forge);
  $('btn-clear').addEventListener('click', () => {
    clearCurrent(state);
    changed('Cleared.');
  });
  $('btn-howto').addEventListener('click', toggleHowto);
  $('btn-close-howto').addEventListener('click', toggleHowto);
  $('btn-pause').addEventListener('click', () => {
    pauseGame(state);
    changed('Paused.');
  });
  $('btn-resume').addEventListener('click', () => {
    resumeGame(state);
    changed('Resumed.');
  });
  $('btn-next-round').addEventListener('click', advance);
  $('btn-again').addEventListener('click', start);

  // Rack tiles: clicking one adds that exact tile.
  $('rack').addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (!tile || state.phase !== PHASE_PLAY) return;
    if (addTile(state, Number(tile.dataset.index))) changed();
  });

  // Keyboard.
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key;
    if (key === 'Enter') {
      if (state.phase === PHASE_TITLE) start();
      else if (state.phase === PHASE_ROUND_END) advance();
      else if (state.phase === PHASE_FINAL) start();
      else if (state.phase === PHASE_PLAY) forge();
      event.preventDefault();
      return;
    }
    if (state.phase === PHASE_PLAY) {
      // Every letter key types a tile — P and H are letters too, so pause and how-to live
      // on keys no word needs: Escape (pause when the word is empty) and '?'.
      if (/^[a-zA-Z]$/.test(key)) {
        if (addLetter(state, key)) changed();
        return;
      }
      if (key === 'Backspace') { removeLast(state); changed(); event.preventDefault(); return; }
      if (key === 'Escape') {
        if (state.showHowto) toggleHowto();
        else if (state.current.length > 0) { clearCurrent(state); changed('Cleared.'); }
        else { pauseGame(state); changed('Paused.'); }
        return;
      }
      if (key === '?') { toggleHowto(); return; }
      return;
    }
    if (state.phase === PHASE_PAUSED && (key === 'p' || key === 'P' || key === 'Escape')) {
      resumeGame(state);
      changed('Resumed.');
      return;
    }
    if (state.phase === PHASE_FINAL && (key === 'r' || key === 'R')) start();
    if (state.phase === PHASE_ROUND_END && (key === 'r' || key === 'R')) advance();
    if (key === 'Escape' && state.showHowto) toggleHowto();
  });
}
