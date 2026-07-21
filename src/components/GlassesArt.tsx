import React from 'react';
import { View, ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { ColorVariant, FrameShape, Product } from '@/types';

/**
 * Parametric eyewear art. Every SKU in the mock catalog renders through this —
 * in production this component swaps to CDN photography / GLB renders behind
 * the same props.
 */

interface GlassesArtProps {
  shape: FrameShape;
  frameColor: string;
  lensColor?: string;
  lensOpacity?: number;
  width?: number;
  style?: ViewStyle;
}

const VIEW_W = 220;
const VIEW_H = 84;

export function GlassesArt({
  shape,
  frameColor,
  lensColor = '#A8CFE0',
  lensOpacity = 0.22,
  width = 160,
  style,
}: GlassesArtProps) {
  const height = (width * VIEW_H) / VIEW_W;
  const sw = 5;
  const lens = {
    fill: lensColor,
    fillOpacity: lensOpacity,
    stroke: frameColor,
    strokeWidth: sw,
    strokeLinejoin: 'round' as const,
  };

  let leftLens: React.ReactNode = null;
  let bridge: React.ReactNode = (
    <Path d="M92,42 Q110,32 128,42" stroke={frameColor} strokeWidth={sw} fill="none" strokeLinecap="round" />
  );

  switch (shape) {
    case 'round':
      leftLens = <Circle cx={57} cy={44} r={32} {...lens} />;
      break;
    case 'oval':
      leftLens = <Ellipse cx={57} cy={44} rx={37} ry={26} {...lens} />;
      break;
    case 'square':
      leftLens = <Rect x={21} y={15} width={73} height={57} rx={12} {...lens} />;
      break;
    case 'wayfarer':
      leftLens = (
        <Path
          d="M21,24 Q20,13 33,13 L86,15 Q94,16 93,26 L89,58 Q87,70 73,70 L37,68 Q25,67 23,55 Z"
          {...lens}
        />
      );
      break;
    case 'cateye':
      leftLens = (
        <Path
          d="M23,42 Q14,20 40,21 Q68,12 88,27 Q95,35 92,49 Q86,66 59,66 Q31,66 25,53 Q22,48 23,42 Z"
          {...lens}
        />
      );
      break;
    case 'aviator':
      leftLens = (
        <Path
          d="M21,27 Q23,13 56,13 Q92,13 92,31 Q92,53 76,64 Q60,72 45,66 Q23,56 21,27 Z"
          {...lens}
        />
      );
      bridge = (
        <>
          <Path d="M92,34 Q110,24 128,34" stroke={frameColor} strokeWidth={4} fill="none" strokeLinecap="round" />
          <Path d="M92,44 Q110,37 128,44" stroke={frameColor} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </>
      );
      break;
    case 'hexagon':
      leftLens = <Path d="M39,15 L75,15 L93,43 L75,71 L39,71 L21,43 Z" {...lens} />;
      break;
    case 'clubmaster':
      leftLens = (
        <>
          <Circle cx={57} cy={47} r={29} {...lens} strokeWidth={3} />
          <Path
            d="M25,32 Q26,19 41,19 L86,21 Q94,22 93,31 L92,38 Q74,31 42,33 Q31,34 26,39 Z"
            fill={frameColor}
          />
        </>
      );
      bridge = (
        <Path d="M90,28 L130,28" stroke={frameColor} strokeWidth={7} strokeLinecap="round" fill="none" />
      );
      break;
  }

  const temple = (
    <Path d="M22,36 L6,28" stroke={frameColor} strokeWidth={sw} strokeLinecap="round" fill="none" />
  );

  return (
    <View style={style} pointerEvents="none">
      <Svg width={width} height={height} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
        <G>
          {leftLens}
          {temple}
        </G>
        <G transform="translate(220,0) scale(-1,1)">
          {leftLens}
          {temple}
        </G>
        {bridge}
      </Svg>
    </View>
  );
}

export function ContactsArt({ width = 110 }: { width?: number }) {
  return (
    <View pointerEvents="none">
      <Svg width={width} height={width} viewBox="0 0 120 120">
        <Path d="M24,94 Q60,108 96,94" stroke="#B5DCE6" strokeWidth={4} fill="none" strokeLinecap="round" />
        <Circle cx={60} cy={58} r={38} fill="#DFF3F8" stroke="#7FC4D6" strokeWidth={3} />
        <Circle cx={60} cy={58} r={22} fill="#BFE6F0" stroke="#9AD3E2" strokeWidth={2} />
        <Ellipse cx={47} cy={43} rx={9} ry={5.5} fill="#FFFFFF" opacity={0.9} />
      </Svg>
    </View>
  );
}

/** Resolve the lens tint for a product/colourway. */
export function lensFillFor(product: Product, v: ColorVariant): { color: string; opacity: number } {
  if (v.lensColor) {
    return { color: v.lensColor, opacity: product.category === 'sunglasses' ? 0.9 : 0.45 };
  }
  if (product.category === 'sunglasses') return { color: '#33383F', opacity: 0.9 };
  if (product.isBlu) return { color: '#93C5FD', opacity: 0.35 };
  return { color: '#A8CFE0', opacity: 0.22 };
}

export function variantOf(product: Product, colorId?: string): ColorVariant {
  return product.colors.find((c) => c.id === colorId) ?? product.colors[0];
}

/** Product hero/thumbnail art — contacts get lens-disc art, frames get glasses art. */
export function ProductArt({
  product,
  colorId,
  width = 150,
}: {
  product: Product;
  colorId?: string;
  width?: number;
}) {
  if (product.category === 'contacts') {
    return <ContactsArt width={width * 0.62} />;
  }
  const v = variantOf(product, colorId);
  const fill = lensFillFor(product, v);
  return (
    <GlassesArt
      shape={product.shape}
      frameColor={v.frameColor}
      lensColor={fill.color}
      lensOpacity={fill.opacity}
      width={width}
    />
  );
}
