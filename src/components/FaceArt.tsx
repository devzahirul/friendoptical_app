import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

import { FaceShape } from '@/types';

/**
 * Illustrated model face for the try-on studio and face-analysis screens.
 * Parametric across 6 face shapes × any skin tone. Replaced by the live
 * camera feed in the P2 AR build.
 */

export const SKIN_TONES = ['#F3D3B3', '#E0B088', '#B37E55'];
const HAIR = '#33291F';
const SHIRT = '#DCE3EE';
const FEATURE = '#243042';

const VIEW_W = 200;
const VIEW_H = 250;

/** Eye line sits at this fraction of the rendered height — used to anchor glasses overlays. */
export const EYE_LINE_RATIO = 108 / VIEW_H;
export const FACE_ASPECT = VIEW_H / VIEW_W;

const GEO: Record<FaceShape, { rx: number; top: number }> = {
  oval: { rx: 62, top: 34 },
  round: { rx: 69, top: 46 },
  square: { rx: 64, top: 42 },
  heart: { rx: 58, top: 34 },
  diamond: { rx: 52, top: 32 },
  oblong: { rx: 54, top: 26 },
};

function headNode(shape: FaceShape, skin: string) {
  switch (shape) {
    case 'oval':
      return <Ellipse cx={100} cy={112} rx={62} ry={78} fill={skin} />;
    case 'round':
      return <Ellipse cx={100} cy={116} rx={69} ry={70} fill={skin} />;
    case 'square':
      return <Rect x={36} y={42} width={128} height={148} rx={36} fill={skin} />;
    case 'heart':
      return (
        <Path
          d="M100,34 C142,34 162,64 158,102 C154,146 128,178 100,194 C72,178 46,146 42,102 C38,64 58,34 100,34 Z"
          fill={skin}
        />
      );
    case 'diamond':
      return (
        <Path
          d="M100,32 C122,44 148,78 152,112 C148,148 124,182 100,198 C76,182 52,148 48,112 C52,78 78,44 100,32 Z"
          fill={skin}
        />
      );
    case 'oblong':
      return <Ellipse cx={100} cy={112} rx={54} ry={86} fill={skin} />;
  }
}

export function FaceArt({
  faceShape = 'oval',
  skinTone = SKIN_TONES[0],
  width = 260,
}: {
  faceShape?: FaceShape;
  skinTone?: string;
  width?: number;
}) {
  const { rx, top } = GEO[faceShape];
  const height = width * FACE_ASPECT;
  const lx = 100 - rx;
  const rgx = 100 + rx;
  const fringe = [
    `M ${lx + 3},${top + 58}`,
    `Q ${lx + 1},${top + 6} 100,${top + 2}`,
    `Q ${rgx - 1},${top + 6} ${rgx - 3},${top + 58}`,
    `Q ${rgx - 18},${top + 26} 100,${top + 24}`,
    `Q ${lx + 18},${top + 26} ${lx + 3},${top + 58}`,
    'Z',
  ].join(' ');

  return (
    <View pointerEvents="none">
      <Svg width={width} height={height} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
        {/* hair behind head */}
        <Ellipse cx={100} cy={top + 44} rx={rx + 10} ry={50} fill={HAIR} />
        {/* neck */}
        <Rect x={86} y={176} width={28} height={46} rx={10} fill={skinTone} />
        {/* ears */}
        <Circle cx={lx} cy={112} r={10} fill={skinTone} />
        <Circle cx={rgx} cy={112} r={10} fill={skinTone} />
        {/* head */}
        {headNode(faceShape, skinTone)}
        {/* fringe */}
        <Path d={fringe} fill={HAIR} />
        {/* brows */}
        <Path d="M62,97 Q72,90 84,95" stroke={HAIR} strokeWidth={4} strokeLinecap="round" fill="none" />
        <Path d="M116,95 Q128,90 138,97" stroke={HAIR} strokeWidth={4} strokeLinecap="round" fill="none" />
        {/* eyes */}
        <Circle cx={73} cy={108} r={4.5} fill={FEATURE} />
        <Circle cx={127} cy={108} r={4.5} fill={FEATURE} />
        {/* nose */}
        <Path d="M100,114 Q96,126 100,131 Q104,130 105,127" stroke="#C99B72" strokeWidth={3} strokeLinecap="round" fill="none" />
        {/* mouth */}
        <Path d="M85,152 Q100,161 115,152" stroke="#B96A5E" strokeWidth={4} strokeLinecap="round" fill="none" />
        {/* shoulders */}
        <Path d="M14,250 Q24,204 72,197 L128,197 Q176,204 186,250 Z" fill={SHIRT} />
      </Svg>
    </View>
  );
}
