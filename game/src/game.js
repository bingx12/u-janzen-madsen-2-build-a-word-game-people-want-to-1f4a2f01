// The game itself: five rounds at the forge, a rack of tiles, and a chain of welded words.
// This file holds no DOM: it is the state and the rules, so the page, the play-test and the
// screenshot scenes all drive the same code.
import { GRADES, ROUNDS } from './config.js';
import { forgeWord } from './forge.js';
import { createBag, dealRack, refillRack } from './rack.js';

export const PHASE_TITLE = 'title';
export const PHASE_PLAY = 'play';
export const PHASE_PAUSED = 'paused';
export const PHASE_ROUND_END = 'roundEnd';
export const PHASE_FINAL = 'final';

/** A fresh game, waiting on the title screen. */
export function createGame(random) {
  const bag = createBag(random);
  return {
    random,
    bag,
    phase: PHASE_TITLE,
    roundIndex: 0,
    roundScore: 0,
    totalScore: 0,
    combo: 0,
    bestCombo: 0,
    chain: [],
    rack: dealRack(bag),
    current: [],
    message: { text: 'Pick tiles or type letters, then press Enter to forge.', kind: 'info' },
    timeLeft: ROUNDS[0].seconds,
    roundsCleared: 0,
    wordsForged: 0,
    bestWord: null,
    roundCleared: false,
  };
}

/** The round's target score. */
export function roundTarget(state) {
  return ROUNDS[state.roundIndex].target;
}

/** The smith's rank for a total score. */
export function gradeFor(totalScore) {
  for (const grade of GRADES) {
    if (totalScore >= grade.min) return grade;
  }
  return GRADES[GRADES.length - 1];
}

/** Start a new game from the title screen: round one, a fresh rack, the heat full. */
export function startGame(state) {
  state.bag = createBag(state.random);
  state.roundIndex = 0;
  state.roundScore = 0;
  state.totalScore = 0;
  state.combo = 0;
  state.bestCombo = 0;
  state.chain = [];
  state.wordsForged = 0;
  state.bestWord = null;
  state.roundsCleared = 0;
  state.rack = dealRack(state.bag);
  state.current = [];
  state.timeLeft = ROUNDS[0].seconds;
  state.message = { text: 'Round 1: forge 40 points before the heat runs out.', kind: 'info' };
  state.phase = PHASE_PLAY;
}

/** Begin round `index` (0-based) after the previous round's summary. */
export function startRound(state, index) {
  state.roundIndex = index;
  state.roundScore = 0;
  state.combo = 0;
  state.chain = [];
  state.current = [];
  state.timeLeft = ROUNDS[index].seconds;
  state.message = {
    text: `Round ${index + 1}: forge ${ROUNDS[index].target} points before the heat runs out.`,
    kind: 'info',
  };
  state.phase = PHASE_PLAY;
}

/** The word the player is building, as a string. */
export function currentWord(state) {
  return state.current.map((tile) => tile.letter).join('');
}

/** Add one letter to the word being built, taking the first free rack tile showing it. */
export function addLetter(state, letter) {
  const upper = letter.toUpperCase();
  if (!/^[A-Z]$/.test(upper)) return false;
  const used = new Set(state.current.map((tile) => tile.rackIndex));
  for (let index = 0; index < state.rack.length; index += 1) {
    if (state.rack[index] === upper && !used.has(index)) {
      state.current.push({ letter: upper, rackIndex: index });
      return true;
    }
  }
  return false;
}

/** Add the rack tile at `index` to the word being built (mouse clicks use this). */
export function addTile(state, index) {
  if (index < 0 || index >= state.rack.length) return false;
  if (state.current.some((tile) => tile.rackIndex === index)) return false;
  state.current.push({ letter: state.rack[index], rackIndex: index });
  return true;
}

/** Take the last letter back off the word being built. */
export function removeLast(state) {
  state.current.pop();
}

/** Clear the word being built, leaving the rack untouched. */
export function clearCurrent(state) {
  state.current = [];
}

/**
 * Forge the word being built: score it, weld it onto the chain (or break the chain), refill
 * the rack with fresh tiles, and leave a message saying what happened. Returns true when a
 * word was forged; a word that cannot be forged leaves the rack alone and says why.
 */
export function submitWord(state) {
  const word = currentWord(state);
  const previous = state.chain.length > 0 ? state.chain[state.chain.length - 1].word : null;
  const result = forgeWord(word, state.rack, previous, state.combo);
  if (!result.ok) {
    state.message = { text: result.reason, kind: 'bad' };
    return false;
  }
  state.roundScore += result.points;
  state.combo = result.combo;
  if (state.combo > state.bestCombo) state.bestCombo = state.combo;
  state.chain.push({
    word: word.toUpperCase(),
    points: result.points,
    weldLetters: result.weldLetters,
    masterWeld: result.masterWeld,
  });
  state.wordsForged += 1;
  if (!state.bestWord || result.points > state.bestWord.points) {
    state.bestWord = { word: word.toUpperCase(), points: result.points };
  }
  const usedIndexes = state.current.map((tile) => tile.rackIndex);
  state.rack = refillRack(state.bag, state.rack, usedIndexes);
  state.current = [];
  state.message = { text: result.message, kind: result.weldLetters.length > 0 ? 'good' : 'info' };
  return true;
}

/** Let the forge heat run down; at zero the round ends. Returns true when the round ended. */
export function tick(state, seconds) {
  if (state.phase !== PHASE_PLAY) return false;
  state.timeLeft -= seconds;
  if (state.timeLeft > 0) return false;
  state.timeLeft = 0;
  endRound(state);
  return true;
}

/** Close the round: bank its score, note whether the target was cleared. */
export function endRound(state) {
  state.totalScore += state.roundScore;
  state.roundCleared = state.roundScore >= roundTarget(state);
  if (state.roundCleared) state.roundsCleared += 1;
  state.phase = PHASE_ROUND_END;
}

/** Move on after a round's summary: the next round, or the final screen after round five. */
export function nextRound(state) {
  if (state.roundIndex + 1 >= ROUNDS.length) {
    state.phase = PHASE_FINAL;
    return;
  }
  startRound(state, state.roundIndex + 1);
}

/** Pause from play; resume returns to play. */
export function pauseGame(state) {
  if (state.phase === PHASE_PLAY) state.phase = PHASE_PAUSED;
}

export function resumeGame(state) {
  if (state.phase === PHASE_PAUSED) state.phase = PHASE_PLAY;
}
