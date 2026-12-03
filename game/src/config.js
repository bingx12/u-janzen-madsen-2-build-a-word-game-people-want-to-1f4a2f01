// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical area;
// the page scales it to the window, so no rule below depends on the screen size.

/** Seconds of forge heat (time) in each round, and the score that clears it. */
export const ROUNDS = [
  { target: 40, seconds: 75 },
  { target: 60, seconds: 75 },
  { target: 80, seconds: 75 },
  { target: 100, seconds: 75 },
  { target: 130, seconds: 75 },
];

/** The forge's ranks, by total score across all five rounds. */
export const GRADES = [
  { min: 500, title: 'GRAND FORGE-MASTER', line: 'The forge itself bows to you.' },
  { min: 350, title: 'MASTER SMITH', line: 'Your chains never break.' },
  { min: 200, title: 'JOURNEYMAN SMITH', line: 'A steady hand at the anvil.' },
  { min: 0, title: 'APPRENTICE SMITH', line: 'The fire is lit. Keep forging.' },
];

/** Where the best total is kept between visits (this browser only). */
export const BEST_KEY = 'letterforge.best';

export const PALETTE = {
  backdrop: '#171310',
  panel: '#241c17',
  panelEdge: '#4a3423',
  ember: '#ff7a1a',
  emberBright: '#ffb347',
  gold: '#f2c94c',
  text: '#f5ead9',
  muted: '#b8a58c',
  tile: '#3a2c20',
  tileEdge: '#6b4e2e',
  tileUsed: '#241a12',
  weld: '#ff5a3c',
  good: '#7ddc7d',
  bad: '#ff6b5e',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
