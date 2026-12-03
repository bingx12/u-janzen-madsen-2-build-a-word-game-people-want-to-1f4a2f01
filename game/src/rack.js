// The tile bag and the player's rack: a seeded draw, so the same seed always deals the same
// letters, and a rack the game refills after every forged word.
import { BAG_COUNTS } from './words.js';

/** How many tiles the rack holds. */
export const RACK_SIZE = 9;

/** A small deterministic generator (mulberry32): same seed, same letters, every run. */
export function createRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fresh tile bag: one entry per tile, shuffled lazily by drawing at random. */
export function createBag(random) {
  const tiles = [];
  for (const [letter, count] of Object.entries(BAG_COUNTS)) {
    for (let index = 0; index < count; index += 1) tiles.push(letter);
  }
  return { tiles, random };
}

/** Draw one tile from the bag, refilling it from a full set when it runs out. */
export function drawTile(bag) {
  if (bag.tiles.length === 0) {
    for (const [letter, count] of Object.entries(BAG_COUNTS)) {
      for (let index = 0; index < count; index += 1) bag.tiles.push(letter);
    }
  }
  const at = Math.floor(bag.random() * bag.tiles.length);
  return bag.tiles.splice(at, 1)[0];
}

/** Deal a full rack of fresh tiles. */
export function dealRack(bag) {
  const rack = [];
  for (let index = 0; index < RACK_SIZE; index += 1) rack.push(drawTile(bag));
  return rack;
}

/**
 * Refill the rack after a forge: the used tiles are gone, fresh ones take their places, so the
 * rack is always full at the start of the next word.
 */
export function refillRack(bag, rack, usedIndexes) {
  const used = new Set(usedIndexes);
  const next = rack.map((tile, index) => (used.has(index) ? drawTile(bag) : tile));
  return next;
}
