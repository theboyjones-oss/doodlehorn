/* Five leagues, four rounds each. Everything is made from seeds, so every phone has identical tracks. */
import { course, build, PW, clamp } from './track.js';
export const POINTS = [10, 8, 6, 4, 2, 1], UP = 3;
const R = (name, seed, diff, len, pal) => ({ name, seed, diff, len, pal });
export const LEAGUES = [
  { name: 'Village League', blurb: 'Wide open hills and friendly rivals', skill: 0.80, riders: ['Dot', 'Barry', 'Fern', 'Skids', 'Old Pete'], rounds: [R('Duckpond Down', 11, 0.0, 1300, 0), R('Haystack Hill', 23, 0.08, 1400, 7), R('Vicarage Lane', 5, 0.14, 1400, 6), R('Pub Run', 31, 0.2, 1500, 1)] },
  { name: 'County League', blurb: 'The first real hairpins', skill: 0.835, riders: ['Rusty', 'Priya', 'Tank', 'Marlowe', 'Jinx'], rounds: [R('Quarry Drop', 41, 0.28, 1600, 2), R('Foxglove', 52, 0.32, 1600, 10), R('Millstone', 67, 0.36, 1650, 5), R('The Dogleg', 73, 0.42, 1700, 3)] },
  { name: 'National League', blurb: 'Faster riders, less room for mistakes', skill: 0.872, riders: ['Magnus', 'Isla', 'Boom', 'Kestrel', 'Dai'], rounds: [R('Black Tor', 83, 0.48, 1800, 4), R('Cwm Sharp', 97, 0.52, 1800, 1), R('Glen Fury', 101, 0.56, 1850, 6), R('Ridgeback', 113, 0.62, 1900, 9)] },
  { name: 'Continental Cup', blurb: 'Big mountains and long descents', skill: 0.915, riders: ['Lena', 'Matteo', 'Sven', 'Colette', 'Dragan'], rounds: [R('Col du Crash', 127, 0.68, 2000, 8), R('Zigzagspitze', 131, 0.72, 2000, 7), R('Monte Mayhem', 149, 0.76, 2050, 0), R('Fjord Fall', 157, 0.8, 2100, 4)] },
  { name: 'World Series', blurb: 'The best riders on the hardest hills', skill: 0.955, riders: ['Akira', 'Nova', 'Zeke', 'Valentina', 'The Ghost'], rounds: [R('Dragon Spine', 163, 0.86, 2200, 9), R('Lightning Gulch', 179, 0.9, 2200, 11), R('Devils Staircase', 191, 0.95, 2250, 3), R('Doodlehorn', 199, 1.0, 2400, 8)] }
];
export const trackId = (l, r) => `l${l}r${r}`, trackOf = id => { const m = /^l(\d)r(\d)$/.exec(id); return m ? { id, l: +m[1], r: +m[2], ...LEAGUES[+m[1]].rounds[+m[2]] } : null; };
export const rivalsFor = (l, tweak) => LEAGUES[l].riders.map((name, i) => ({ name, skill: LEAGUES[l].skill + (tweak || 0) + [0.012, 0.004, -0.008, -0.022, -0.04][i] }));
/* The outline of a track, left to right, for its poster. */
export function outline(pts) { const zs = pts.map(p => p[1]), xs = pts.map(p => p[0]), z0 = Math.min(...zs), z1 = Math.max(...zs), x0 = Math.min(...xs), x1 = Math.max(...xs), o = new Array(PW).fill(null), w = Math.max(70, x1 - x0); for (const [x, z] of pts) { const i = Math.round((z - z0) / (z1 - z0) * (PW - 1)), v = 0.16 + 0.78 * (x1 - x) / w; o[i] = o[i] == null ? v : Math.max(o[i], v); } let l = 0.16; return o.map(v => (l = v == null ? l : clamp(v, 0, 1))); }
export const PALETTES = 12;
