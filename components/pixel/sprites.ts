/** Une lettre par pixel ; un point laisse le pixel transparent. */
const palette: Record<string, string> = {
  H: '#241b22', // cheveux
  h: '#4d393e',
  S: '#e6b08a', // peau
  s: '#cf946f',
  t: '#b98463', // barbe naissante
  M: '#b4535a',
  K: '#15131c', // lunettes et contours sombres
  L: '#eef8ff',
  V: '#2a7554', // sweat vert
  D: '#1b5139',
  P: '#6d88d6', // jean
  p: '#5169b3',
  W: '#ffffff',
  w: '#c3cadb',
  g: '#7d86a0',
  R: '#ef2f45',
  r: '#b81f33',
  Y: '#ffd42a',
  y: '#fff3b0',
  O: '#ff8b3d',
  B: '#2f6bff',
  b: '#8aa0d0',
  m: '#b9f3d2',
  N: '#18a558',
  T: '#b8763f', // bois
  U: '#8a5429',
};

export type Sprite = { fills: { color: string; d: string }[]; edge: string };

function runs(cells: Iterable<string>) {
  const rows = new Map<number, number[]>();
  for (const cell of cells) {
    const [x, y] = cell.split(',').map(Number);
    rows.set(y, [...(rows.get(y) ?? []), x]);
  }
  let d = '';
  for (const [y, xs] of rows) {
    xs.sort((a, b) => a - b);
    let start = xs[0];
    xs.forEach((x, i) => {
      if (xs[i + 1] === x + 1) return;
      d += `M${start} ${y}h${x + 1 - start}v1H${start}z`;
      start = xs[i + 1];
    });
  }
  return d;
}

function fromPixels(pixels: Map<string, string>): Sprite {
  const byColor = new Map<string, string[]>();
  const edge = new Set<string>();
  for (const [cell, letter] of pixels) {
    byColor.set(letter, [...(byColor.get(letter) ?? []), cell]);
    const [x, y] = cell.split(',').map(Number);
    for (const [dx, dy] of [
      [0, 0],
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      edge.add(`${x + dx},${y + dy}`);
    }
  }
  return {
    fills: [...byColor].map(([letter, cells]) => ({ color: palette[letter], d: runs(cells) })),
    edge: runs(edge),
  };
}

function sprite(drawing: string): Sprite {
  const pixels = new Map<string, string>();
  drawing
    .trim()
    .split('\n')
    .forEach((row, y) =>
      [...row.trim()].forEach((letter, x) => {
        if (letter !== '.') pixels.set(`${x},${y}`, letter);
      })
    );
  return fromPixels(pixels);
}

type Shape = (set: (x: number, y: number, letter: string) => void) => void;

function plot(...shapes: Shape[]) {
  const pixels = new Map<string, string>();
  shapes.forEach((shape) =>
    shape((x, y, letter) => pixels.set(`${Math.round(x)},${Math.round(y)}`, letter))
  );
  return fromPixels(pixels);
}

const line =
  (letter: string, x1: number, y1: number, x2: number, y2: number, width = 1): Shape =>
  (set) => {
    const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
    for (let i = 0; i <= steps; i++)
      for (let w = 0; w < width; w++)
        set(x1 + ((x2 - x1) * i) / steps + w, y1 + ((y2 - y1) * i) / steps, letter);
  };

const ring =
  (letter: string, cx: number, cy: number, radius: number): Shape =>
  (set) => {
    for (let x = -radius; x <= radius; x++)
      for (let y = -radius; y <= radius; y++)
        if (Math.abs(Math.hypot(x, y) - radius + 0.3) < 0.62) set(cx + x, cy + y, letter);
  };

/* Le personnage : tête de 14 × 15, corps complet de 14 × 29. */

const hair = `
....HHHHHH....
..HHhhhhHHHH..
.HHhhHHHHHHHH.
.HHHHHHHHHHHH.
.HHHHSSSSHHHH.
.HHSSSSSSSSHH.
.HSHHHSSHHHSH.`;

export const head = sprite(`${hair}
sSKKKSSSSKKKSs
sKLLLKKKKLLLKs
.KLHLKSSKLHLK.
.SKKKSssSKKKS.
.SSSSSssSSSSS.
.SSSMSSSSMSSS.
..tSSMMMMSSt..
...tttttttt...`);

export const headAsleep = sprite(`${hair}
sSKKKSSSSKKKSs
sKSSSKKKKSSSKs
.KHHHKSSKHHHK.
.SKKKSssSKKKS.
.SSSSSssSSSSS.
.SSSSSMMSSSSS.
..tSSSSSSSSt..
...tttttttt...`);

export const eyelids = sprite(`
SSS....SSS
HHH....HHH`);

export const torso = sprite(`
.DDssDD.
VVDDDDVV
VVVVVVVV
VVVVVVVV
VVVVVVVV
VVVVVVVV
DDDDDDDD`);

export const armDown = sprite(`
VV
VV
VV
VV
DD
SS`);

export const armForward = sprite(`
VV......
VVVVVV..
.VVVVDSS
......SS`);

export const armReach = sprite(`
VV.........
VVVVVVVV...
.VVVVVVVDSS
.........SS`);

export const legs = sprite(`
PPPPPPPP
PPPPPPPP
PPPppPPP
PPP..PPP
PPP..PPP
PPP..PPP
RRR..RRR`);

export const legsStride = sprite(`
PPPPPPPP
PPPPPPPP
PPPppPPPP
pp...PPPP
pp....PPP
RRR...PP.
RR....RRR`);

export const legsPass = sprite(`
PPPPPPPP
.PPPPPP.
..PPPPP.
..PPPP..
..PPPP..
..PPP...
..RRRR..`);

export const legsSitting = sprite(`
PPPPPPPPPP
PPPPPPPPPP`);

export const shin = sprite(`
PPP
PPP
PPP
PPP
RRR
RRR`);

/* Les accessoires */

export const laptop = sprite(`
wwwwwwwwwwww
wggggggggggw
wggggOOggggw
wggggOOggggw
wggggggggggw
wggggggggggw
wwwwwwwwwwww`);

export const toolbox = sprite(`
...KKKK...
...K..K...
RRRRRRRRRR
RRRRYYRRRR
rrrrrrrrrr
RRRRRRRRRR
RRRRRRRRRR`);

export const paperPlane = sprite(`
W..........
WWWW.......
.WWWWWW....
.wwwwWWWWWW
..wwwwWWW..
..ww.......
..w........`);

export const torch = sprite(`
..YY
KKYY
KKYY
..YY`);

export const question = sprite(`
.YYYY.
YY..YY
....YY
..YYY.
..YY..
......
..YY..`);

export const letterZ = sprite(`
OOOOO
...O.
..O..
.O...
OOOOO`);

export const armRaised = plot(
  line('V', 0, 15, 4, 6, 2),
  line('V', 0, 16, 4, 7, 2),
  line('D', 4, 4, 4, 4, 2),
  line('S', 4, 1, 4, 3, 2)
);

export const ladder = plot(
  line('T', 7, 0, 0, 15, 2),
  line('U', 14, 0, 21, 15, 2),
  line('T', 5, 5, 17, 5),
  line('T', 3, 10, 19, 10),
  line('T', 6, 0, 16, 0),
  line('U', 6, 1, 16, 1)
);

export const bulbOff = sprite(`
..KKK..
..ggg..
..KKK..
.bbbbb.
bbwwbbb
bbwbbbb
bbbbbbb
bbbbbbb
.bbbbb.
..bbb..`);

export const bulbOn = sprite(`
..KKK..
..ggg..
..KKK..
.YYYYY.
YYyyyYY
YyyyyyY
YyyyyyY
YYyyyYY
.YYYYY.
..YYY..`);

export const wheel = plot(ring('K', 7, 7, 7), line('g', 7, 7, 7, 7));
export const spokesA = plot(line('w', 7, 2, 7, 12), line('w', 2, 7, 12, 7), line('g', 7, 7, 7, 7));
export const spokesB = plot(
  line('w', 4, 4, 10, 10),
  line('w', 10, 4, 4, 10),
  line('g', 7, 7, 7, 7)
);

export const bikeFrame = plot(
  line('R', 7, 14, 14, 4, 2),
  line('R', 14, 4, 26, 4),
  line('R', 14, 5, 26, 5),
  line('R', 26, 5, 17, 14, 2),
  line('R', 15, 5, 17, 14, 2),
  line('r', 8, 14, 18, 14),
  line('R', 26, 1, 30, 14, 2),
  line('K', 11, 1, 17, 1),
  line('K', 11, 2, 17, 2),
  line('K', 25, 0, 30, 0)
);

export const pedalLegsA = plot(
  line('p', 13, 0, 17, 5, 3),
  line('p', 17, 5, 14, 9, 3),
  line('K', 14, 10, 18, 10),
  line('P', 13, 0, 20, 6, 3),
  line('P', 20, 6, 18, 15, 3),
  line('K', 18, 16, 22, 16),
  line('K', 18, 17, 22, 17)
);

export const pedalLegsB = plot(
  line('p', 13, 0, 18, 7, 3),
  line('p', 18, 7, 16, 15, 3),
  line('K', 16, 16, 20, 16),
  line('P', 13, 0, 22, 3, 3),
  line('P', 22, 3, 19, 10, 3),
  line('K', 19, 11, 23, 11),
  line('K', 19, 12, 23, 12)
);

export const gps = sprite(`
KKKKK
KmmmK
KmRmK
KKKKK`);
