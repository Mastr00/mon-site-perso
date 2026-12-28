import type { ReactNode } from 'react';
import {
  Antenna,
  BLUE,
  Box,
  Breadboard,
  DARK,
  Dot,
  GREEN,
  GREY,
  ICE,
  Line,
  MINT,
  ORANGE,
  RED,
  SKY,
  VIOLET,
  WHITE,
  Wire,
  YELLOW,
  outline,
} from './shapes';

type Drawing = {
  body: ReactNode;
  /** Où les fils se branchent : bord gauche, bord droit, hauteur. */
  plugs: [left: number, right: number, top: number];
  /** Cadrage du dessin seul, sans les fils. */
  viewBox: string;
};

const heat = (distance: number) => {
  if (distance < 1.6) return RED;
  if (distance < 2.6) return ORANGE;
  if (distance < 3.6) return YELLOW;
  return distance < 4.8 ? MINT : '#3f8cff';
};

const trail: Drawing = {
  plugs: [124, 276, 160],
  viewBox: '108 -26 184 280',
  body: (
    <>
      <Box x={128} y={54} w={58} h={40} fill={BLUE} />
      <Box x={160} y={46} w={18} h={14} fill={GREY} rx={2} />
      <Antenna x={142} y={76} angle={-3} />
      <Box x={124} y={78} w={152} h={156} fill={BLUE} rx={7} />
      {[134, 145, 156, 255, 266].flatMap((x) =>
        Array.from({ length: 13 }, (_, row) => (
          <circle key={`${x}-${row}`} cx={x} cy={90 + row * 11} r={2.4} fill={WHITE} />
        ))
      )}
      <Wire d="M164 126C142 128 150 168 146 206" color={RED} width={4} />
      <Wire d="M240 112C268 96 274 142 256 204" color={ORANGE} width={4} />
      <Wire d="M240 140C258 144 260 172 236 196" color={MINT} width={4} />
      <Box x={162} y={70} w={84} h={112} fill={DARK} rx={6} />
      <Box x={170} y={80} w={68} h={86} fill="#b9f3d2" rx={3} />
      <Line d="M180 154C184 134 200 142 204 124S222 114 226 92" color={RED} width={5} />
      <g className="move move-slide">
        <Dot x={180} y={154} r={6} fill={YELLOW} />
      </g>
      <Box x={170} y={180} w={68} h={66} fill="#1747b5" rx={5} />
      <Box x={190} y={187} w={28} h={28} fill={GREY} rx={4} />
      <Dot x={204} y={201} r={9} fill={DARK} />
      <Box x={178} y={224} w={20} h={12} fill={RED} rx={3} />
      <Box x={210} y={224} w={20} h={12} fill={WHITE} rx={3} />
    </>
  ),
};

const weather: Drawing = {
  plugs: [92, 308, 188],
  viewBox: '74 20 252 230',
  body: (
    <>
      <g className="move move-spin">
        <Dot x={284} y={84} r={30} fill={YELLOW} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <path
            key={angle}
            d="M284 42v-12"
            transform={`rotate(${angle} 284 84)`}
            fill="none"
            {...outline}
          />
        ))}
      </g>
      <Breadboard />
      <Box x={108} y={84} w={62} h={92} fill={SKY} />
      {[100, 116, 132, 148].map((y) => (
        <Line key={y} d={`M120 ${y}h38`} />
      ))}
      <Box x={184} y={108} w={112} h={74} fill={DARK} rx={7} />
      <path
        d="M214 162q-14 0-14-12t14-12q4-16 20-16t20 14q18-2 18 13t-16 13Z"
        fill={WHITE}
        {...outline}
      />
      <Box x={150} y={190} w={90} h={30} fill={DARK} />
      <Box x={158} y={195} w={34} h={20} fill={GREY} rx={3} />
    </>
  ),
};

const camera: Drawing = {
  plugs: [170, 230, 190],
  viewBox: '120 -10 160 260',
  body: (
    <>
      <Box x={134} y={226} w={132} h={20} fill={DARK} rx={6} />
      <Box x={160} y={172} w={80} h={56} fill={BLUE} rx={8} />
      <Dot x={200} y={202} r={13} fill={GREY} />
      <g className="move move-look">
        <Antenna x={238} y={96} angle={16} />
        <Box x={140} y={62} w={112} h={112} fill={DARK} rx={9} />
        <Dot x={188} y={112} r={33} fill={GREY} />
        <Dot x={188} y={112} r={22} fill={ICE} />
        <Dot x={192} y={112} r={11} fill={DARK} />
        <circle cx={197} cy={107} r={4} fill="#fff" />
        <Box x={232} y={76} w={10} h={10} fill={RED} rx={2} />
        <Box x={156} y={154} w={64} h={10} fill={YELLOW} rx={2} />
      </g>
    </>
  ),
};

const fall: Drawing = {
  plugs: [122, 278, 184],
  viewBox: '60 44 280 210',
  body: (
    <>
      <Line d="M92 92q-16 34-6 66M74 104q-10 24-4 44M308 92q16 34 6 66M326 104q10 24 4 44" />
      <g className="move move-tilt">
        <Box x={112} y={56} w={176} h={186} fill={WHITE} rx={24} />
        <Box x={134} y={78} w={132} h={142} fill={BLUE} rx={10} />
        <Line d="M200 80v138M136 149h128" color={WHITE} width={12} />
        <Line d="M194 80v63h-58M206 80v63h58M194 218v-63h-58M206 218v-63h58" />
        {[
          [126, 70],
          [274, 70],
          [126, 228],
          [274, 228],
        ].map(([x, y]) => (
          <Dot key={`${x}-${y}`} x={x} y={y} r={5} fill={GREY} />
        ))}
        <Box x={150} y={96} w={28} h={28} fill={DARK} rx={3} />
        <Box x={224} y={174} w={26} h={20} fill={YELLOW} rx={3} />
        <Dot x={163} y={188} r={9} fill={RED} />
      </g>
    </>
  ),
};

const lidar: Drawing = {
  plugs: [66, 326, 172],
  viewBox: '46 52 300 190',
  body: (
    <>
      <path d="M112 146L186 66V226Z" fill={WHITE} opacity={0.6} />
      <Box x={56} y={110} w={62} h={100} fill={VIOLET} />
      <Box x={68} y={130} w={38} h={36} fill={DARK} rx={4} />
      <Dot x={80} y={148} r={6} fill={RED} />
      <Dot x={95} y={148} r={6} fill={RED} />
      <g className="move move-grow">
        <Box x={182} y={62} w={152} h={168} fill={DARK} rx={8} />
        {Array.from({ length: 64 }, (_, i) => {
          const column = i % 8;
          const row = Math.floor(i / 8);
          return (
            <rect
              key={i}
              x={190 + column * 17}
              y={78 + row * 17}
              width={16}
              height={16}
              rx={2}
              fill={heat(Math.hypot(column - 4.3, row - 3.4))}
            />
          );
        })}
      </g>
    </>
  ),
};

const website: Drawing = {
  plugs: [92, 308, 176],
  viewBox: '74 52 252 192',
  body: (
    <>
      <Box x={84} y={62} w={232} h={172} fill={WHITE} rx={10} />
      <path d="M85 92V72q0-9 9-9h212q9 0 9 9v20Z" fill={VIOLET} {...outline} />
      <Dot x={102} y={78} r={5} fill={RED} />
      <Dot x={119} y={78} r={5} fill={YELLOW} />
      <Dot x={136} y={78} r={5} fill={MINT} />
      <Line d="M104 118h86M104 136h62" width={7} />
      <Box x={104} y={160} w={54} h={22} fill={ORANGE} rx={11} />
      <Box x={214} y={112} w={80} h={96} fill={ICE} rx={6} />
      <path d="M216 206l26-40 18 22 12-14 20 32Z" fill={MINT} {...outline} />
      <Dot x={272} y={134} r={9} fill={YELLOW} />
      <path className="move move-slide" d="M166 176l8 46 12-14 18-2Z" fill="#fff" {...outline} />
    </>
  ),
};

/** Carte électronique passe-partout, pour les projets ajoutés depuis l’admin. */
function circuitBoard(color: string): Drawing {
  return {
    plugs: [92, 308, 172],
    viewBox: '74 44 252 206',
    body: (
      <>
        <Box x={84} y={64} w={232} h={170} fill={color} rx={14} />
        {[
          [102, 82],
          [298, 82],
          [102, 216],
          [298, 216],
        ].map(([x, y]) => (
          <Dot key={`${x}-${y}`} x={x} y={y} r={6} fill={WHITE} />
        ))}
        <Line d="M146 130h-30v-22M146 150h-34M146 170h-26v24M254 130h24v-24M254 150h34M254 170h28v22" />
        <g className="move move-grow">
          <Line d="M168 102v-14M189 102v-14M211 102v-14M232 102v-14M168 210v-14M189 210v-14M211 210v-14M232 210v-14" />
          <Box x={146} y={100} w={108} h={98} fill={DARK} rx={8} />
          <Dot x={166} y={120} r={6} fill={GREY} />
          <Line d="M184 150h50M184 168h34" color={WHITE} width={6} />
        </g>
        <Dot x={278} y={106} r={8} fill={YELLOW} />
        <Dot x={116} y={108} r={8} fill={RED} />
      </>
    ),
  };
}

const boards = [circuitBoard(GREEN), circuitBoard(BLUE), circuitBoard(VIOLET)];

const drawings: Record<string, Drawing> = {
  'trail-gps': trail,
  'esp32-weather': weather,
  'ia-cam': camera,
  'fall-guard': fall,
  'lidar-radar': lidar,
  'portfolio-v2': website,
};

export function projectDrawing(id: string): Drawing {
  if (Object.hasOwn(drawings, id)) return drawings[id];
  const sum = [...id].reduce((total, letter) => total + letter.charCodeAt(0), 0);
  return boards[sum % boards.length];
}
