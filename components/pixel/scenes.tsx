import { Cable } from '@/components/drawings/SiteDrawings';
import { Figure, Scene, bust, type Part } from './Figure';
import * as art from './sprites';

function R(props: { x: number; y: number; w: number; h: number; fill: string; move?: string }) {
  const { x, y, w, h, fill, move } = props;
  return <rect x={x} y={y} width={w} height={h} fill={fill} className={move} />;
}

const drawerColors = ['#ef2f45', '#ffd42a', '#2f6bff', '#18a558', '#ff8b3d', '#fff3dc'];

/** Accueil : l’atelier, avec l’imprimante 3D, l’oscilloscope et le fer à souder. */
export function Workshop() {
  return (
    <Scene name="workshop" width={124} height={76}>
      <path fill="#fff3dc" d="M2 0h120v1h1v1h1v72h-1v1h-1v1H2v-1H1v-1H0V2h1V1h1z" />
      <R x={2} y={2} w={120} h={58} fill="#1d3670" />
      <R x={2} y={60} w={120} h={14} fill="#8a5429" />
      {[2, 34, 66, 98].map((x) => (
        <R key={x} x={x} y={66} w={24} h={1} fill="#6f411d" />
      ))}

      {/* Panneau à outils */}
      <R x={36} y={7} w={28} h={18} fill="#b8763f" />
      <R x={37} y={8} w={26} h={16} fill="#d39a5e" />
      <path fill="#15131c" d="M40 10h1v3h2v-3h1v4h-1v8h-2v-8h-1zM54 10h2v6h-2zM60 10h1v7h-1z" />
      <path fill="#ef2f45" d="M47 16h2v6h-2zM53 16h4v6h-4z" />
      <R x={46} y={10} w={4} h={6} fill="#7d86a0" />
      <R x={59} y={17} w={3} h={5} fill="#2f6bff" />

      {/* Tiroirs de composants */}
      <R x={94} y={6} w={25} h={20} fill="#0a1230" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <R
            x={95 + (i % 4) * 6}
            y={7 + Math.floor(i / 4) * 6}
            w={5}
            h={5}
            fill={drawerColors[(i * 5 + Math.floor(i / 4)) % 6]}
          />
          <R x={97 + (i % 4) * 6} y={9 + Math.floor(i / 4) * 6} w={1} h={1} fill="#15131c" />
        </g>
      ))}

      {/* Lampe */}
      <R x={80} y={2} w={1} h={8} fill="#15131c" />
      <path fill="#ffd42a" opacity={0.16} d="M76 14h9v6h3v8h3v10h3v12H67V38h3V28h3v-8h3z" />
      <path fill="#ff8b3d" d="M78 9h5v1h2v2h2v2H74v-2h2v-2h2z" />
      <R x={78} y={14} w={5} h={1} fill="#fff3b0" />

      {/* Imprimante 3D */}
      <path fill="#b8763f" d="M5 50h28v3H5zM7 53h3v14H7zM28 53h3v14h-3z" />
      <path fill="#15131c" d="M7 24h24v26H7zM10 27v18h18V27z" fillRule="evenodd" />
      <R x={10} y={27} w={18} h={18} fill="#2b4a8f" />
      <R x={12} y={43} w={14} h={2} fill="#7d86a0" />
      <R x={9} y={47} w={3} h={1} fill="#18a558" move="px-led" />
      <R x={25} y={46} w={4} h={3} fill="#b9f3d2" />
      <g className="px-grow">
        <path fill="#ff8b3d" d="M16 41h6v2h-6zM17 38h4v3h-4zM16 35h6v3h-6z" />
      </g>
      <g className="px-print">
        <R x={10} y={30} w={18} h={1} fill="#c3cadb" />
        <g className="px-carriage">
          <R x={12} y={28} w={5} h={4} fill="#ef2f45" />
          <R x={14} y={32} w={1} h={2} fill="#ffd42a" />
        </g>
      </g>

      {/* Au travail */}
      <Figure
        parts={[
          ...bust(54, 28),
          { sprite: art.armReach, x: 64, y: 44, move: 'px-solder' },
          { sprite: art.armForward, x: 57, y: 45 },
        ]}
      />
      <g className="px-solder">
        <path fill="#2f6bff" d="M73 45h3v2h-3z" />
        <path fill="#c3cadb" d="M76 46h3v1h-3zM79 47h1v1h-1z" />
      </g>

      {/* Établi */}
      <R x={42} y={50} w={78} h={3} fill="#d39a5e" />
      <R x={44} y={53} w={74} h={14} fill="#b8763f" />
      <path fill="#8a5429" d="M46 55h22v10H46zM70 55h22v10H70zM94 55h22v10H94z" />
      <path fill="#ffd42a" d="M55 59h4v1h-4zM79 59h4v1h-4zM103 59h4v1h-4z" />

      {/* Carte en cours de soudure */}
      <R x={75} y={48} w={14} h={2} fill="#18a558" />
      <path fill="#15131c" d="M83 46h4v2h-4z" />
      <R x={77} y={47} w={1} h={1} fill="#ffd42a" move="px-led" />
      <R x={80} y={47} w={1} h={1} fill="#fff" move="px-spark" />
      {[0, 1, 2].map((i) => (
        <g key={i} className="px-smoke" style={{ animationDelay: `${i * -0.9}s` }}>
          <R x={79 + (i % 2)} y={44} w={2} h={2} fill="#dbe3f5" />
        </g>
      ))}

      {/* Oscilloscope */}
      <R x={94} y={34} w={24} h={16} fill="#c3cadb" />
      <R x={96} y={36} w={14} h={12} fill="#0a1230" />
      <svg x={96} y={36} width={14} height={12} viewBox="0 0 14 12">
        <path
          className="px-wave"
          fill="#5dfc9b"
          d={Array.from({ length: 4 }, (_, i) => {
            const x = i * 8;
            return `M${x} 5h1v2h-1zM${x + 1} 3h1v3h-1zM${x + 2} 2h2v1h-2zM${x + 4} 3h1v3h-1zM${x + 5} 6h1v3h-1zM${x + 6} 9h1v1h-1zM${x + 7} 6h1v3h-1z`;
          }).join('')}
        />
      </svg>
      <R x={112} y={37} w={3} h={3} fill="#ef2f45" />
      <R x={112} y={42} w={3} h={3} fill="#2f6bff" />
    </Scene>
  );
}

/** Hauteur du fil vert de `Cable` (en px) à une position donnée, de 0 à 1. */
function wireHeight(position: number) {
  const x = position * 1280;
  const curves = [
    [-5, 60, 200, 50, 330, 51, 560, 68],
    [560, 68, 790, 85, 950, 73, 1285, 62],
  ];
  const [x0, y0, x1, y1, x2, y2, x3, y3] = curves[x < 560 ? 0 : 1];
  const at = (t: number, a: number, b: number, c: number, d: number) =>
    (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 20; i++) {
    const middle = (low + high) / 2;
    if (at(middle, x0, x1, x2, x3) < x) low = middle;
    else high = middle;
  }
  return Math.round(at(low, y0, y1, y2, y3));
}

const bulbs = [
  { at: 0.07, cord: 9 },
  { at: 0.19, cord: 20, wide: true },
  { at: 0.3, cord: 6 },
  { at: 0.42, cord: 24, wide: true },
  { at: 0.54, cord: 11 },
  { at: 0.66, cord: 18, wide: true },
  { at: 0.82, cord: 9, held: true },
  { at: 0.94, cord: 14, wide: true },
];

/** Projets : des ampoules branchées sur les fils, et la dernière à visser. */
export function BulbCable() {
  return (
    <div className="cable-scene has-bulbs">
      <Cable />
      {bulbs.map(({ at, cord, wide, held }, i) => (
        <div
          key={at}
          className={wide ? 'px-spot only-wide' : 'px-spot'}
          style={{ left: `${at * 100}%`, top: wireHeight(at) }}
        >
          <Scene name="bulb" width={15} height={cord + 14}>
            <R x={7} y={0} w={1} h={cord} fill="#18a558" />
            <Figure parts={[{ sprite: art.bulbOff, x: 4, y: cord }]} />
            <g
              className={held ? 'px-flicker' : 'px-light'}
              style={{ animationDelay: held ? undefined : `${i * 0.35}s` }}
            >
              <path fill="#ffd42a" opacity={0.22} d={`M3 ${cord + 2}h9v2h2v7h-2v2H3v-2H1v-7h2z`} />
              <Figure parts={[{ sprite: art.bulbOn, x: 4, y: cord }]} />
            </g>
          </Scene>
        </div>
      ))}
      <div className="px-spot px-floor px-climber" style={{ left: '82%' }}>
        <Scene name="ladder" width={27} height={53}>
          <Figure
            parts={[
              { sprite: art.ladder, x: 2, y: 36 },
              { sprite: art.legs, x: 9, y: 29 },
              { sprite: art.armDown, x: 7, y: 23 },
              { sprite: art.armRaised, x: 17, y: 8, move: 'px-screw' },
              ...bust(6, 7),
            ]}
          />
        </Scene>
      </div>
    </div>
  );
}

function walker(x: number, y: number): Part[] {
  return [
    { sprite: art.legsStride, x: x + 3, y: y + 22, move: 'px-frame-a' },
    { sprite: art.legsPass, x: x + 3, y: y + 22, move: 'px-frame-b' },
  ];
}

/** TrailNav : à vélo, avec le GPS sur le guidon. */
export function BikeRide() {
  return (
    <div className="px-travel">
      <Scene name="bike" width={42} height={43}>
        <Figure
          parts={[
            { sprite: art.wheel, x: 2, y: 27 },
            { sprite: art.wheel, x: 25, y: 27 },
            { sprite: art.spokesA, x: 2, y: 27, move: 'px-frame-a' },
            { sprite: art.spokesB, x: 2, y: 27, move: 'px-frame-b' },
            { sprite: art.spokesA, x: 25, y: 27, move: 'px-frame-a' },
            { sprite: art.spokesB, x: 25, y: 27, move: 'px-frame-b' },
            { sprite: art.bikeFrame, x: 2, y: 20 },
            { sprite: art.pedalLegsA, x: 2, y: 22, move: 'px-frame-a px-slow' },
            { sprite: art.pedalLegsB, x: 2, y: 22, move: 'px-frame-b px-slow' },
            ...bust(9, 1),
            { sprite: art.armReach, x: 17, y: 17 },
            { sprite: art.gps, x: 30, y: 15 },
          ]}
        />
      </Scene>
    </div>
  );
}

/** Autres projets : en route vers le suivant, la caisse à outils à la main. */
export function ToolboxWalk() {
  return (
    <div className="px-travel">
      <Scene name="walk" width={27} height={32}>
        <Figure
          parts={[
            ...walker(2, 2),
            ...bust(2, 2),
            { sprite: art.toolbox, x: 12, y: 21 },
            { sprite: art.armDown, x: 14, y: 17 },
          ]}
        />
      </Scene>
    </div>
  );
}

/** 404 : à la recherche de la page avec une lampe torche. */
export function TorchSearch() {
  return (
    <div className="px-spot px-floor px-search">
      <Scene name="torch" width={90} height={46}>
        <g className="px-beam">
          <path
            fill="#ffe98a"
            opacity={0.42}
            d="M26 33h8v-2h10v-2h12v-2h14v-2h18v20H70v-2H56v-2H44v-2H34v-2h-8z"
          />
        </g>
        <Figure
          parts={[
            { sprite: art.legs, x: 5, y: 38 },
            { sprite: art.armDown, x: 3, y: 32 },
            ...bust(2, 16),
            { sprite: art.torch, x: 21, y: 32, move: 'px-aim' },
            { sprite: art.armForward, x: 12, y: 32, move: 'px-aim' },
            { sprite: art.question, x: 19, y: 4, move: 'px-pop' },
          ]}
        />
      </Scene>
    </div>
  );
}

function sitting(x: number, y: number): Part[] {
  return [
    { sprite: art.shin, x: x + 2, y: y + 24, move: 'px-swing' },
    { sprite: art.shin, x: x + 9, y: y + 24, move: 'px-swing px-late' },
    { sprite: art.legsSitting, x: x + 2, y: y + 22 },
  ];
}

/** CV : assis sur la feuille, en train de le mettre à jour. */
export function LaptopSitter() {
  return (
    <Scene name="sitter" width={20} height={33}>
      <Figure
        parts={[
          ...sitting(3, 2),
          ...bust(3, 2),
          { sprite: art.armDown, x: 4, y: 18, move: 'px-type' },
          { sprite: art.armDown, x: 14, y: 18, move: 'px-type px-late' },
          { sprite: art.laptop, x: 4, y: 18 },
        ]}
      />
    </Scene>
  );
}

/** Pages légales : la lecture a eu raison de lui. */
export function Sleeper() {
  return (
    <Scene name="sitter" width={34} height={40}>
      <Figure
        parts={[
          ...sitting(3, 9),
          { sprite: art.armDown, x: 4, y: 25 },
          { sprite: art.armDown, x: 14, y: 25 },
          ...bust(3, 9, art.headAsleep),
          { sprite: art.letterZ, x: 19, y: 10, move: 'px-dream' },
          { sprite: art.letterZ, x: 25, y: 3, move: 'px-dream px-late' },
        ]}
      />
    </Scene>
  );
}

/** Contact : le courrier part en avion en papier. */
export function PaperPlanes() {
  return (
    <Scene name="planes" width={74} height={46}>
      <Figure
        parts={[
          { sprite: art.legs, x: 5, y: 38 },
          { sprite: art.armDown, x: 3, y: 32 },
          ...bust(2, 16),
          { sprite: art.armForward, x: 12, y: 31, move: 'px-throw' },
          { sprite: art.paperPlane, x: 17, y: 25, move: 'px-fly' },
        ]}
      />
    </Scene>
  );
}
