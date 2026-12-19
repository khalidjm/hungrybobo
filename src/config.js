// Shared numbers. World units: the level core is 9 x 16, drawn on a 18 x 32 grid of 0.5 cells.
export const COLS = 18, ROWS = 32, CELL = 0.5, CORE_W = 9, CORE_H = 16;
export const RES = 0.1;          // sand field resolution
export const DEPTH = 1.6;        // sand thickness: front face z = 0, back wall z = -DEPTH
export const PLANE_Z = -DEPTH / 2; // everything that moves lives on this plane
export const ROCK_Z = 0.28;      // stone sticks out of the sand toward the camera
export const GRAVITY = -13;
export const STEP = 1 / 120;
export const CAT = { TERRAIN: 1, BLOB: 2, GERM: 4, PROP: 8, BEE: 16 };
export const ALL = 0xffff;
// germ radius by letter, player radius by symbol
export const GERM_R = { a: 0.2, b: 0.28, c: 0.36, d: 0.48, e: 0.62, f: 0.8 };
export const PLAYER_R = { '@': 0.45, '1': 0.36, '2': 0.56, '3': 0.7 };
export const BABY_R = 0.34;
export const GROW = 0.8;         // share of the eaten area that the eater keeps
export const EDGE = 0.97;        // eat only what is smaller than EDGE x own radius

export const WORLDS = [
  { key: 'garden', name: 'الحديقة', sky: ['#7fd3ff', '#d8f6ff'], sand: ['#c98b52', '#a8693a'], back: '#4a2f1f', rock: '#8c8f99', deco: 'hills', hill: ['#6cc86a', '#4fae5d'] },
  { key: 'beach', name: 'الشاطئ', sky: ['#3fc4f0', '#c9f3ff'], sand: ['#f1cf8c', '#dcb06c'], back: '#6b4a2c', rock: '#c97b63', deco: 'sea', hill: ['#25b3c9', '#1a93b5'] },
  { key: 'forest', name: 'الغابة', sky: ['#9fe3b0', '#effbe0'], sand: ['#9a6b45', '#7a5034'], back: '#33231a', rock: '#7d8a76', deco: 'trees', hill: ['#3f9a52', '#2f7d46'] },
  { key: 'cave', name: 'الكهف', sky: ['#2b1d4a', '#5b3f8c'], sand: ['#8d7aa8', '#6e5c8c'], back: '#211833', rock: '#5c5f7a', deco: 'crystals', hill: ['#3b2a63', '#2c1f4d'] },
  { key: 'volcano', name: 'البركان', sky: ['#ff8a4c', '#ffd9a0'], sand: ['#7a5a4e', '#5e4239'], back: '#2a1a16', rock: '#4a3f3d', deco: 'volcano', hill: ['#6b3a2e', '#4f2a22'] },
  { key: 'snow', name: 'الثلج', sky: ['#4b9cf0', '#cfe6ff'], sand: ['#a3bfe6', '#7493c4'], back: '#243656', rock: '#5f6f8c', deco: 'snow', hill: ['#b6cff0', '#8badde'] },
];
