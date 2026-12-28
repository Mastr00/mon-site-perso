import { projectDrawing } from './projectDrawings';
import { Sticker, WIRES, Wire } from './shapes';

/** Le dessin d’un projet, seul. */
export function ProjectSticker({ id }: { id: string }) {
  const { body, viewBox } = projectDrawing(id);
  return (
    <svg className="drawing" viewBox={viewBox} aria-hidden="true">
      <Sticker>{body}</Sticker>
    </svg>
  );
}

/**
 * Une case de l’accueil. Les trois fils entrent et sortent toujours à la même
 * hauteur : ils se prolongent d’un dessin à l’autre.
 */
export function WiredDrawing({ id }: { id?: string }) {
  const drawing = id ? projectDrawing(id) : null;
  return (
    <svg className="wired-drawing" viewBox="0 -24 400 284" aria-hidden="true">
      {WIRES.map((color, i) => {
        const edge = 170 + i * 16;
        if (!drawing) {
          const swing = 60 - i * 60;
          return (
            <Wire
              key={color}
              color={color}
              d={`M-2 ${edge}C130 ${edge + swing} 270 ${edge - swing} 402 ${edge}`}
            />
          );
        }
        const [left, right, top] = drawing.plugs;
        const plug = top + i * 13;
        const rest = 400 - right;
        return (
          <g key={color}>
            <Wire
              color={color}
              d={`M-2 ${edge}C${left * 0.45} ${edge} ${left * 0.35} ${plug + 38 - i * 30} ${left} ${plug}`}
            />
            <Wire
              color={color}
              d={`M${right} ${plug}C${right + rest * 0.6} ${plug - 34 + i * 28} ${right + rest * 0.55} ${edge} 402 ${edge}`}
            />
          </g>
        );
      })}
      {drawing && <Sticker>{drawing.body}</Sticker>}
    </svg>
  );
}
