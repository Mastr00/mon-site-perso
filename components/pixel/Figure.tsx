import type { CSSProperties, ReactNode } from 'react';
import { eyelids, head, torso, type Sprite } from './sprites';

export type Part = {
  sprite: Sprite;
  x: number;
  y: number;
  /** Animation de `styles/pixel.css`. Les animations se cumulent en imbriquant les groupes. */
  move?: string;
  style?: CSSProperties;
};

/** Assemble des sprites avec un seul contour crème autour de l’ensemble. */
export function Figure({ parts }: { parts: Part[] }) {
  return (
    <>
      {(['edge', 'fill'] as const).map((layer) =>
        parts.map(({ sprite, x, y, move, style }, i) => (
          <g key={`${layer}-${i}`} transform={`translate(${x} ${y})`}>
            <g className={move} style={style}>
              {layer === 'edge' ? (
                <path fill="#fff3dc" d={sprite.edge} />
              ) : (
                sprite.fills.map(({ color, d }) => <path key={color} fill={color} d={d} />)
              )}
            </g>
          </g>
        ))
      )}
    </>
  );
}

/** La tête et le buste, communs à toutes les poses. */
export function bust(x: number, y: number, face: Sprite = head): Part[] {
  const awake = face === head;
  return [
    { sprite: torso, x: x + 3, y: y + 15 },
    { sprite: face, x, y, move: 'px-nod' },
    ...(awake ? [{ sprite: eyelids, x: x + 2, y: y + 8, move: 'px-blink' }] : []),
  ];
}

export function Scene({
  name,
  width,
  height,
  children,
}: {
  name: string;
  width: number;
  height: number;
  children: ReactNode;
}) {
  return (
    <svg
      className={`px-scene px-${name}`}
      viewBox={`0 0 ${width} ${height}`}
      style={{ '--w': width, '--h': height } as CSSProperties}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
