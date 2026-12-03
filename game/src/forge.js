// The forge itself: what a word earns, and what makes two words weld.
// A new word welds onto the previous one when they share at least one letter. Every shared
// letter in the new word scores triple, each weld in a row raises the combo, and a weld on a
// rare letter (J, Q, X, Z) is a master weld worth a flat bonus on top.
import { LETTER_VALUES, MASTER_LETTERS, basePoints, canSpell, isWord } from './words.js';

/** The letters two words share, each once, in the order they appear in `word`. */
export function sharedLetters(word, previousWord) {
  if (!previousWord) return [];
  const previous = new Set(previousWord.toUpperCase());
  const seen = new Set();
  const shared = [];
  for (const letter of word.toUpperCase()) {
    if (previous.has(letter) && !seen.has(letter)) {
      seen.add(letter);
      shared.push(letter);
    }
  }
  return shared;
}

/** The combo multiplier for a chain of `combo` welds in a row: x1, x1.5, x2, x2.5, ... */
export function comboMultiplier(combo) {
  return 1 + combo * 0.5;
}

/**
 * Forge a word. `previousWord` is the last word forged this round (or null), `combo` the
 * current run of consecutive welds. Returns the result the game shows the player:
 * { ok, points, weldLetters, masterWeld, combo, multiplier, message } — or { ok: false,
 * reason } when the word cannot be forged at all.
 */
export function forgeWord(word, rack, previousWord, combo) {
  const upper = word.toUpperCase();
  if (upper.length < 3) {
    return { ok: false, reason: 'Too short — forge words of 3 letters or more.' };
  }
  if (!isWord(upper)) {
    return { ok: false, reason: `"${upper}" is not a forge word — try another.` };
  }
  if (!canSpell(upper, rack)) {
    return { ok: false, reason: 'Those tiles are not in your rack.' };
  }
  const weldLetters = sharedLetters(upper, previousWord);
  const welded = weldLetters.length > 0;
  // Shared letters score triple: their base value plus twice more.
  let points = basePoints(upper);
  for (const letter of upper) {
    if (weldLetters.includes(letter)) points += 2 * (LETTER_VALUES[letter] ?? 0);
  }
  const masterWeld = weldLetters.some((letter) => MASTER_LETTERS.has(letter));
  if (masterWeld) points += 15;
  const multiplier = welded ? comboMultiplier(combo) : 1;
  points = Math.round(points * multiplier);
  const nextCombo = welded ? combo + 1 : 0;
  let message;
  if (masterWeld) {
    message = `MASTER WELD on ${weldLetters.join(', ')}! +${points}`;
  } else if (welded) {
    message = `Welded on ${weldLetters.join(', ')}! +${points}`;
  } else if (!previousWord) {
    message = `Forged ${upper} +${points} — the chain begins.`;
  } else {
    message = `Forged ${upper} +${points} — no shared letter, chain broken.`;
  }
  return { ok: true, points, weldLetters, masterWeld, combo: nextCombo, multiplier, message };
}
