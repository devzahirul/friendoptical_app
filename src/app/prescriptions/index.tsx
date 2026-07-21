import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Header } from '@/components/Header';
import { toast } from '@/components/Toast';
import { Badge, Button, Card, EmptyState, Row } from '@/components/ui';
import { usePrescriptions } from '@/store';
import { colors, radius, text } from '@/theme';
import { Prescription } from '@/types';

function RxTable({ rx }: { rx: Prescription }) {
  const cols = ['SPH', 'CYL', 'AXIS', 'ADD'];
  const rows: { eye: string; v: (string | undefined)[] }[] = [
    { eye: 'OD (R)', v: [rx.od.sph, rx.od.cyl, rx.od.axis, rx.od.add] },
    { eye: 'OS (L)', v: [rx.os.sph, rx.os.cyl, rx.os.axis, rx.os.add] },
  ];
  return (
    <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, overflow: 'hidden' }}>
      <Row style={{ backgroundColor: colors.bg }}>
        <Text style={[cellStyle, { fontWeight: '800', color: colors.body }]}>Eye</Text>
        {cols.map((c) => (
          <Text key={c} style={[cellStyle, { fontWeight: '800', color: colors.body }]}>
            {c}
          </Text>
        ))}
      </Row>
      {rows.map((r) => (
        <Row key={r.eye} style={{ borderTopWidth: 1, borderTopColor: colors.border }}>
          <Text style={[cellStyle, { fontWeight: '700' }]}>{r.eye}</Text>
          {r.v.map((v, i) => (
            <Text key={i} style={cellStyle}>
              {v ?? '—'}
            </Text>
          ))}
        </Row>
      ))}
    </View>
  );
}

const cellStyle = {
  flex: 1,
  paddingVertical: 7,
  textAlign: 'center' as const,
  fontSize: 11.5,
  color: colors.ink,
};

export default function PrescriptionsScreen() {
  const router = useRouter();
  const prescriptions = usePrescriptions((s) => s.prescriptions);
  const removePrescription = usePrescriptions((s) => s.removePrescription);
  const [deleteArm, setDeleteArm] = useState<string | null>(null);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header
        title="Prescriptions"
        subtitle="For you & your family"
        right={
          <Button title="Add" small icon="add" onPress={() => router.push('/prescriptions/new')} />
        }
      />
      {prescriptions.length === 0 ? (
        <EmptyState
          icon="document-text-outline"
          title="No prescriptions saved"
          sub="Save prescriptions for yourself and family — attach them to any order in one tap."
          ctaTitle="Add prescription"
          onCta={() => router.push('/prescriptions/new')}
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 30 }}>
          {prescriptions.map((rx) => (
            <Card key={rx.id}>
              <Row style={{ justifyContent: 'space-between', marginBottom: 4 }}>
                <Row style={{ gap: 8 }}>
                  <Text style={text.h3}>{rx.memberName}</Text>
                  <Badge label={rx.relation.toUpperCase()} tone="navy" />
                </Row>
                <Pressable
                  hitSlop={8}
                  onPress={() => {
                    if (deleteArm === rx.id) {
                      removePrescription(rx.id);
                      setDeleteArm(null);
                      toast('Prescription deleted');
                    } else {
                      setDeleteArm(rx.id);
                    }
                  }}
                >
                  <Ionicons
                    name="trash-outline"
                    size={17}
                    color={deleteArm === rx.id ? colors.danger : colors.muted}
                  />
                </Pressable>
              </Row>
              {deleteArm === rx.id ? (
                <Text style={{ color: colors.danger, fontSize: 11, marginBottom: 6 }}>
                  Tap the bin again to confirm delete
                </Text>
              ) : null}
              <Text style={[text.small, { marginBottom: 10 }]}>
                {rx.type} · {rx.date}
                {rx.pd ? ` · PD ${rx.pd} mm` : ''}
              </Text>
              <RxTable rx={rx} />
              {rx.notes ? (
                <Text style={[text.small, { marginTop: 8, fontStyle: 'italic' }]}>“{rx.notes}”</Text>
              ) : null}
            </Card>
          ))}
          <Text style={[text.small, { textAlign: 'center', fontSize: 11, paddingHorizontal: 16 }]}>
            Prescriptions are sensitive health data — in production they're encrypted at rest and
            never leave secure storage.
          </Text>
        </ScrollView>
      )}
    </View>
  );
}
