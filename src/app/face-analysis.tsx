import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, ScrollView, Text, View } from 'react-native';

import { FaceArt } from '@/components/FaceArt';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { Badge, Button, Card, Chip, Row } from '@/components/ui';
import { faceShapeInfo, SCAN_MESSAGES } from '@/data/misc';
import { recommendedProducts } from '@/data/products';
import { colors, radius, text } from '@/theme';
import { FaceShape } from '@/types';

const RESULT_ORDER: FaceShape[] = ['heart', 'oval', 'round', 'square', 'diamond', 'oblong'];

const MEASUREMENTS: Record<FaceShape, { width: number; length: number; pd: number }> = {
  oval: { width: 136, length: 188, pd: 63 },
  round: { width: 142, length: 174, pd: 62 },
  square: { width: 144, length: 182, pd: 64 },
  heart: { width: 138, length: 186, pd: 63 },
  diamond: { width: 132, length: 190, pd: 61 },
  oblong: { width: 130, length: 196, pd: 62 },
};

const STYLE_LABEL: Record<string, string> = {
  round: 'Round',
  square: 'Square',
  wayfarer: 'Wayfarer',
  cateye: 'Cat-Eye',
  aviator: 'Aviator',
  hexagon: 'Hexagon',
  clubmaster: 'Clubmaster',
  oval: 'Oval',
};

type Stage = 'intro' | 'scanning' | 'result';

export default function FaceAnalysisScreen() {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>('intro');
  const [msgIdx, setMsgIdx] = useState(0);
  const [shape, setShape] = useState<FaceShape>('heart');
  const attemptRef = useRef(0);
  const progress = useRef(new Animated.Value(0)).current;
  const scanY = useRef(new Animated.Value(0)).current;

  const start = () => {
    const next = RESULT_ORDER[attemptRef.current % RESULT_ORDER.length];
    attemptRef.current += 1;
    setShape(next);
    setMsgIdx(0);
    setStage('scanning');
    progress.setValue(0);
    Animated.timing(progress, { toValue: 1, duration: 3200, useNativeDriver: false }).start(
      ({ finished }) => {
        if (finished) setStage('result');
      }
    );
  };

  useEffect(() => {
    if (stage !== 'scanning') return;
    const t = setInterval(() => setMsgIdx((i) => (i + 1) % SCAN_MESSAGES.length), 800);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scanY, { toValue: 1, duration: 1100, useNativeDriver: true }),
        Animated.timing(scanY, { toValue: 0, duration: 1100, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => {
      clearInterval(t);
      loop.stop();
    };
  }, [stage, scanY]);

  const info = faceShapeInfo(shape);
  const m = MEASUREMENTS[shape];
  const recs = recommendedProducts(shape);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="AI Face Analysis" subtitle="Find frames made for your face" />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 34, gap: 14 }} showsVerticalScrollIndicator={false}>
        {stage === 'intro' ? (
          <>
            <Card style={{ alignItems: 'center', paddingVertical: 26 }}>
              <FaceArt width={170} />
              <Text style={[text.h2, { marginTop: 16, textAlign: 'center' }]}>
                What's your face shape?
              </Text>
              <Text style={[text.body, { textAlign: 'center', marginTop: 6, paddingHorizontal: 12 }]}>
                A quick scan measures your face proportions and matches you with frame styles that
                genuinely flatter.
              </Text>
              <Button title="Start face scan" icon="scan-outline" style={{ marginTop: 18, alignSelf: 'stretch' }} onPress={start} />
            </Card>
            <Card>
              <Row style={{ gap: 9 }}>
                <Ionicons name="lock-closed-outline" size={16} color={colors.primaryDark} />
                <Text style={[text.small, { flex: 1 }]}>
                  Analysis runs on your device — your selfie is never uploaded. (Simulated in this
                  preview build.)
                </Text>
              </Row>
            </Card>
          </>
        ) : null}

        {stage === 'scanning' ? (
          <Card style={{ alignItems: 'center', paddingVertical: 26 }}>
            <View style={{ overflow: 'hidden', borderRadius: radius.md }}>
              <FaceArt width={190} />
              <Animated.View
                style={{
                  position: 'absolute',
                  left: 6,
                  right: 6,
                  height: 3,
                  borderRadius: 2,
                  backgroundColor: colors.primary,
                  opacity: 0.9,
                  transform: [
                    {
                      translateY: scanY.interpolate({
                        inputRange: [0, 1],
                        outputRange: [24, 190 * 1.25 - 30],
                      }),
                    },
                  ],
                }}
              />
            </View>
            <View
              style={{
                height: 6,
                alignSelf: 'stretch',
                backgroundColor: colors.border,
                borderRadius: 3,
                marginTop: 22,
                overflow: 'hidden',
              }}
            >
              <Animated.View
                style={{
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: colors.primary,
                  width: progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
                }}
              />
            </View>
            <Text style={[text.body, { marginTop: 12, fontWeight: '600' }]}>
              {SCAN_MESSAGES[msgIdx]}
            </Text>
          </Card>
        ) : null}

        {stage === 'result' ? (
          <>
            <Card>
              <Row style={{ gap: 16 }}>
                <View
                  style={{
                    backgroundColor: colors.primarySoft,
                    borderRadius: radius.md,
                    padding: 8,
                  }}
                >
                  <FaceArt faceShape={shape} width={92} />
                </View>
                <View style={{ flex: 1 }}>
                  <Badge label="YOUR FACE SHAPE" />
                  <Text style={[text.h1, { marginTop: 5 }]}>{info.title}</Text>
                  <Text style={{ color: colors.success, fontWeight: '800', fontSize: 12.5, marginTop: 2 }}>
                    92% confidence
                  </Text>
                </View>
              </Row>
              <Text style={[text.body, { marginTop: 12 }]}>{info.blurb}</Text>
            </Card>

            <Card>
              <Text style={[text.h3, { marginBottom: 10 }]}>Measurements</Text>
              <Row style={{ justifyContent: 'space-between' }}>
                {[
                  { label: 'Face width', value: `${m.width} mm` },
                  { label: 'Face length', value: `${m.length} mm` },
                  { label: 'Est. PD', value: `${m.pd} mm` },
                ].map((x) => (
                  <View key={x.label} style={{ alignItems: 'center', flex: 1 }}>
                    <Text style={{ fontSize: 16, fontWeight: '800', color: colors.ink }}>{x.value}</Text>
                    <Text style={[text.small, { fontSize: 11 }]}>{x.label}</Text>
                  </View>
                ))}
              </Row>
            </Card>

            <Card>
              <Text style={[text.h3, { marginBottom: 8 }]}>Styles that flatter you</Text>
              <Row style={{ gap: 7, flexWrap: 'wrap' }}>
                {info.styles.map((s) => (
                  <Chip key={s} label={STYLE_LABEL[s] ?? s} small active />
                ))}
              </Row>
              <Text style={[text.small, { marginTop: 10 }]}>Heads-up: {info.avoid}</Text>
            </Card>

            {recs.length > 0 ? (
              <View>
                <Text style={[text.h3, { marginBottom: 10 }]}>Picked for {info.title.toLowerCase()} faces</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
                  {recs.map((p) => (
                    <ProductCard key={p.id} product={p} width={152} />
                  ))}
                </ScrollView>
              </View>
            ) : null}

            <Button
              title="Shop all recommended"
              icon="bag-handle-outline"
              onPress={() => router.push(`/category/all?rec=${shape}`)}
            />
            <Button title="Scan again" variant="outline" icon="refresh-outline" onPress={start} />
            <Text style={[text.small, { textAlign: 'center', fontSize: 10.5 }]}>
              Results are simulated in this Phase-0 preview. Production uses on-device face
              landmarks — see docs/SPEC.md §10.2.
            </Text>
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}
