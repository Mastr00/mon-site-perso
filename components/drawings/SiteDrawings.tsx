import {
  Antenna,
  BLUE,
  Box,
  DARK,
  Dot,
  GREY,
  ICE,
  INK,
  Line,
  MINT,
  ORANGE,
  RED,
  Sticker,
  WHITE,
  WIRES,
  Wire,
  YELLOW,
  outline,
} from './shapes';

export function Logo({ size = 72 }: { size?: number }) {
  return (
    <svg viewBox="0 0 72 62" width={size} height={(size * 62) / 72} aria-hidden="true">
      <path
        d="M10 52V11L36 37L62 11V52"
        fill="none"
        stroke="#fff3dc"
        strokeWidth={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="#10214f" stroke="#ff8b3d" strokeWidth={5}>
        <circle cx={10} cy={11} r={6.5} />
        <circle cx={62} cy={11} r={6.5} />
        <circle cx={36} cy={37} r={6.5} />
      </g>
    </svg>
  );
}

/** Les trois fils qui traversent la page au-dessus du pied de page. */
export function Cable() {
  return (
    <svg className="cable" viewBox="0 0 1280 90" preserveAspectRatio="none" aria-hidden="true">
      {WIRES.map((color, i) =>
        [INK, color].map((stroke, layer) => (
          <path
            key={stroke}
            d={`M-5 ${30 + i * 15}C200 ${-10 + i * 30} 330 ${95 - i * 22} 560 ${44 + i * 12}S950 ${5 + i * 34} 1285 ${34 + i * 14}`}
            fill="none"
            stroke={stroke}
            strokeWidth={layer ? 5 : 10}
            vectorEffect="non-scaling-stroke"
          />
        ))
      )}
    </svg>
  );
}

/** Un connecteur débranché, autour du code d’erreur. */
export function Unplugged({ code }: { code: string }) {
  return (
    <svg className="unplugged" viewBox="0 0 1280 260" role="img" aria-label={code}>
      {WIRES.map((color, i) => {
        const y = 108 + i * 16;
        return (
          <Wire
            key={color}
            color={color}
            width={6}
            d={`M-600 ${y - 30}C-200 ${y - 60} 40 ${y + 50} 250 ${y}M1880 ${y + 20}C1500 ${y - 50} 1240 ${y + 60} 1040 ${y + 14}`}
          />
        );
      })}
      <Sticker>
        <Box x={240} y={86} w={84} h={78} fill={DARK} rx={8} />
        {[98, 118, 138].map((y) => (
          <Box key={y} x={324} y={y} w={34} h={8} fill={GREY} rx={2} />
        ))}
        <g transform="rotate(8 980 130)">
          <Box x={956} y={96} w={90} h={80} fill={DARK} rx={8} />
          {[106, 128, 150].map((y) => (
            <Box key={y} x={964} y={y} w={22} h={12} fill="#5b6072" rx={2} />
          ))}
        </g>
      </Sticker>
      <Line
        d="M430 74l-22-22M424 128h-30M430 182l-22 22M880 74l22-22M886 134h30M880 186l22 22"
        color={YELLOW}
        width={6}
      />
      <text x={655} y={205} textAnchor="middle">
        {code}
      </text>
    </svg>
  );
}

export function Envelope() {
  return (
    <svg className="drawing" viewBox="50 -12 260 256" aria-hidden="true">
      <Sticker>
        <Antenna x={276} y={92} angle={14} />
        <Box x={60} y={88} w={232} h={146} fill={WHITE} rx={12} />
        <Line d="M64 94l98 78q14 11 28 0l98-78M64 228l78-68M288 228l-78-68" />
        <Dot x={176} y={186} r={20} fill={ORANGE} />
        <Line d="M168 186l6 7 11-14" width={4} />
      </Sticker>
    </svg>
  );
}

const bikeFrame =
  'M74 160L112 92H180L206 160M112 92L138 160H74M138 160L180 92L174 70M104 74L112 92M138 160';

const hobbies = {
  camera: (
    <>
      <Box x={95} y={56} w={70} h={30} fill={DARK} rx={8} />
      <Box x={40} y={80} w={200} h={130} fill={DARK} rx={16} />
      <Dot x={140} y={145} r={46} fill={GREY} />
      <Dot x={140} y={145} r={30} fill={ICE} />
      <Dot x={150} y={136} r={8} fill="#fff" />
      <Box x={196} y={96} w={24} h={16} fill={YELLOW} rx={3} />
    </>
  ),
  bike: (
    <>
      <Dot x={74} y={160} r={50} fill={ICE} />
      <Dot x={74} y={160} r={8} fill={DARK} />
      <Dot x={206} y={160} r={50} fill={ICE} />
      <Dot x={206} y={160} r={8} fill={DARK} />
      <Line d={bikeFrame} width={15} />
      <Line d={bikeFrame} color={RED} width={8} />
      <Line d="M88 72h34M174 70h26" width={11} />
    </>
  ),
  palette: (
    <>
      <path
        d="M140 52c-66 0-104 38-104 82 0 42 36 74 78 74 26 0 18-24 26-36 10-15 104 12 104-46 0-46-46-74-104-74Z"
        fill={WHITE}
        {...outline}
      />
      <Dot x={84} y={112} r={14} fill={RED} />
      <Dot x={124} y={84} r={14} fill={YELLOW} />
      <Dot x={176} y={86} r={14} fill={BLUE} />
      <Dot x={208} y={120} r={14} fill={MINT} />
      <Dot x={84} y={158} r={12} fill={ORANGE} />
    </>
  ),
};

export type Hobby = keyof typeof hobbies;

export function HobbyDrawing({ name }: { name: Hobby }) {
  return (
    <svg className="drawing" viewBox="14 40 252 184" aria-hidden="true">
      <Sticker>{hobbies[name]}</Sticker>
    </svg>
  );
}
