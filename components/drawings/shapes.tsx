import type { ReactNode } from 'react';

export const INK = '#0a1230';
export const BLUE = '#2464ea';
export const SKY = '#35b6f2';
export const ICE = '#8ee6ff';
export const VIOLET = '#7b3ff2';
export const DARK = '#25222e';
export const WHITE = '#fff8ea';
export const GREY = '#d5d9e2';
export const YELLOW = '#ffd324';
export const RED = '#ee2f45';
export const GREEN = '#17a35a';
export const MINT = '#35d08a';
export const ORANGE = '#ff8a1f';

export const WIRES = [YELLOW, RED, GREEN];

export const outline = {
  stroke: INK,
  strokeWidth: 3,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const;

type BoxProps = { x: number; y: number; w: number; h: number; fill: string; rx?: number };

export function Box({ x, y, w, h, fill, rx = 5 }: BoxProps) {
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} {...outline} />;
}

export function Dot({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  return <circle cx={x} cy={y} r={r} fill={fill} {...outline} />;
}

export function Line({ d, color = INK, width = 3 }: { d: string; color?: string; width?: number }) {
  return <path d={d} {...outline} fill="none" stroke={color} strokeWidth={width} />;
}

export function Wire({ d, color, width = 5 }: { d: string; color: string; width?: number }) {
  return (
    <>
      <Line d={d} width={width + 5} />
      <Line d={d} color={color} width={width} />
    </>
  );
}

export function Antenna({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`rotate(${angle} ${x} ${y})`}>
      <Box x={x - 6} y={y - 14} w={12} h={16} fill={YELLOW} rx={2} />
      <path
        d={`M${x - 10} ${y - 14}L${x - 7} ${y - 88}Q${x} ${y - 98} ${x + 7} ${y - 88}L${x + 10} ${y - 14}Z`}
        fill={DARK}
        {...outline}
      />
    </g>
  );
}

/** Plaque d’essai, avec sa rangée de trous. */
export function Breadboard() {
  return (
    <>
      <Box x={84} y={158} w={232} h={82} fill={WHITE} rx={8} />
      {Array.from({ length: 19 }, (_, i) => (
        <circle key={i} cx={100 + i * 11} cy={226} r={1.8} fill={INK} />
      ))}
    </>
  );
}

/** Ajoute le liseré crème qui donne au dessin son allure d’autocollant. */
export function Sticker({ children }: { children: ReactNode }) {
  return (
    <>
      <g className="sticker-edge">{children}</g>
      {children}
    </>
  );
}
