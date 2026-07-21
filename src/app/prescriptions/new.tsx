import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Header } from '@/components/Header';
import { toast } from '@/components/Toast';
import { Button, Card, Chip, InputField, Row } from '@/components/ui';
import { usePrescriptions } from '@/store';
import { colors, text } from '@/theme';
import { Prescription } from '@/types';
import { shortDate } from '@/utils/format';

const RELATIONS = ['Self', 'Mother', 'Father', 'Spouse', 'Child', 'Other'];
const TYPES: Prescription['type'][] = ['Single Vision', 'Bifocal', 'Progressive'];

type EyeValues = { sph: string; cyl: string; axis: string; add: string };

function EyeInputs({
  label,
  value,
  onChange,
  showAdd,
}: {
  label: string;
  value: EyeValues;
  onChange: (v: EyeValues) => void;
  showAdd: boolean;
}) {
  return (
    <View>
      <Text style={[text.label, { marginBottom: 6 }]}>{label}</Text>
      <Row style={{ gap: 8 }}>
        <InputField
          label="SPH"
          value={value.sph}
          onChangeText={(v) => onChange({ ...value, sph: v })}
          placeholder="-1.25"
          keyboardType="numbers-and-punctuation"
          style={{ flex: 1 }}
        />
        <InputField
          label="CYL"
          value={value.cyl}
          onChangeText={(v) => onChange({ ...value, cyl: v })}
          placeholder="-0.50"
          keyboardType="numbers-and-punctuation"
          style={{ flex: 1 }}
        />
        <InputField
          label="Axis"
          value={value.axis}
          onChangeText={(v) => onChange({ ...value, axis: v })}
          placeholder="180"
          keyboardType="number-pad"
          style={{ flex: 1 }}
        />
        {showAdd ? (
          <InputField
            label="Add"
            value={value.add}
            onChangeText={(v) => onChange({ ...value, add: v })}
            placeholder="+2.00"
            keyboardType="numbers-and-punctuation"
            style={{ flex: 1 }}
          />
        ) : null}
      </Row>
    </View>
  );
}

export default function NewPrescriptionScreen() {
  const router = useRouter();
  const addPrescription = usePrescriptions((s) => s.addPrescription);

  const [memberName, setMemberName] = useState('');
  const [relation, setRelation] = useState('Self');
  const [type, setType] = useState<Prescription['type']>('Single Vision');
  const [od, setOd] = useState({ sph: '', cyl: '', axis: '', add: '' });
  const [os, setOs] = useState({ sph: '', cyl: '', axis: '', add: '' });
  const [pd, setPd] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const showAdd = type !== 'Single Vision';

  const save = () => {
    if (!memberName.trim()) {
      setError('Member name is required');
      return;
    }
    if (!od.sph.trim() || !os.sph.trim()) {
      setError('SPH is required for both eyes (enter 0.00 if none)');
      return;
    }
    addPrescription({
      memberName: memberName.trim(),
      relation,
      type,
      date: shortDate(new Date()) + ' 2026',
      od: { sph: od.sph, cyl: od.cyl || '0.00', axis: od.axis || '—', add: showAdd ? od.add || undefined : undefined },
      os: { sph: os.sph, cyl: os.cyl || '0.00', axis: os.axis || '—', add: showAdd ? os.add || undefined : undefined },
      pd: pd || undefined,
      notes: notes.trim() || undefined,
    });
    toast('Prescription saved');
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Add prescription" subtitle="Values exactly as on the Rx sheet" />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        <InputField
          label="Member name"
          value={memberName}
          onChangeText={(v) => {
            setMemberName(v);
            setError('');
          }}
          placeholder="e.g. Meera Shah"
        />
        <View>
          <Text style={[text.label, { marginBottom: 8 }]}>Relation</Text>
          <Row style={{ gap: 7, flexWrap: 'wrap' }}>
            {RELATIONS.map((r) => (
              <Chip key={r} label={r} small active={relation === r} onPress={() => setRelation(r)} />
            ))}
          </Row>
        </View>
        <View>
          <Text style={[text.label, { marginBottom: 8 }]}>Lens type</Text>
          <Row style={{ gap: 7 }}>
            {TYPES.map((t) => (
              <Chip key={t} label={t} small active={type === t} onPress={() => setType(t)} />
            ))}
          </Row>
        </View>

        <Card>
          <View style={{ gap: 14 }}>
            <EyeInputs label="Right eye — OD" value={od} onChange={setOd} showAdd={showAdd} />
            <EyeInputs label="Left eye — OS" value={os} onChange={setOs} showAdd={showAdd} />
            <InputField
              label="Pupillary distance — PD (optional, mm)"
              value={pd}
              onChangeText={setPd}
              placeholder="63"
              keyboardType="number-pad"
              maxLength={2}
            />
          </View>
        </Card>

        <InputField
          label="Notes (optional)"
          value={notes}
          onChangeText={setNotes}
          placeholder="e.g. prefers Blu coating"
          multiline
          numberOfLines={2}
        />

        {error ? <Text style={{ color: colors.danger, fontSize: 12.5, fontWeight: '600' }}>{error}</Text> : null}
        <Button title="Save prescription" onPress={save} />
      </ScrollView>
    </View>
  );
}
