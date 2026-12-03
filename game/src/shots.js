// The screenshot scenes behind ?shot=howto|play|round|final. Each one plays the real rules
// forward from a fresh game with a fixed seed, steered by a simple autopilot that picks a
// word the rack can spell (a weld when one is there, longer words first), so every frame is
// what a real game looks like and the same seed always gives the same frame.
import { ALL_WORDS, canSpell } from './words.js';
import {
  PHASE_FINAL, PHASE_ROUND_END, addLetter, currentWord, endRound, nextRound,
  startGame, submitWord,
} from './game.js';

/** The best word the autopilot can spell from this rack right now. */
export function pickWord(state) {
  const rack = state.rack;
  const previous = state.chain.length > 0 ? state.chain[state.chain.length - 1].word : null;
  const previousLetters = previous ? new Set(previous) : new Set();
  let best = null;
  let bestScore = -1;
  for (const word of ALL_WORDS) {
    if (word.length < 3 || word.length > 7) continue;
    if (previous && word.toUpperCase() === previous) continue;
    if (!canSpell(word, rack)) continue;
    const upper = word.toUpperCase();
    const welds = [...upper].filter((letter) => previousLetters.has(letter)).length;
    const score = upper.length * 10 + welds * 25;
    if (score > bestScore) {
      bestScore = score;
      best = upper;
    }
  }
  return best;
}

/** Play `count` words through the real forge: type each letter, press Enter. */
function playWords(state, count) {
  for (let index = 0; index < count; index += 1) {
    const word = pickWord(state);
    if (!word) return;
    for (const letter of word) addLetter(state, letter);
    if (currentWord(state) !== word) return;
    submitWord(state);
  }
}

/**
 * Set `state` to the named scene and return the note the screenshot script logs.
 * Any other name stages the title screen.
 */
export function stageShot(name, state) {
  startGame(state);
  if (name === 'howto') {
    // Title screen: startGame already ran, so step back to it — the title is the scene.
    state.phase = 'title';
    return 'title screen with the how-to-play panel';
  }
  if (name === 'play') {
    playWords(state, 3);
    // Leave a word half-built, so the shot shows the word being spelled as well.
    const next = pickWord(state);
    if (next) {
      addLetter(state, next[0]);
      addLetter(state, next[1]);
    }
    state.timeLeft = 47;
    return `round in progress: ${state.chain.length} words forged, ${state.roundScore} points`;
  }
  if (name === 'round') {
    playWords(state, 4);
    endRound(state);
    return `round ${state.roundIndex + 1} summary: ${state.roundScore} points`;
  }
  if (name === 'final') {
    for (let round = 0; round < 5; round += 1) {
      playWords(state, 4);
      endRound(state);
      if (state.phase === PHASE_ROUND_END) nextRound(state);
    }
    return `final screen: ${state.totalScore} points, ${state.roundsCleared} rounds cleared`;
  }
  state.phase = 'title';
  return 'title screen with the how-to-play panel';
}

export { PHASE_FINAL, PHASE_ROUND_END };
