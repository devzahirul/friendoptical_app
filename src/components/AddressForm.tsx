import React, { useState } from 'react';
import { View } from 'react-native';

import { Button, Chip, InputField, Row } from '@/components/ui';
import { Address } from '@/types';

const LABELS = ['Home', 'Office', 'Other'];

export function AddressForm({
  onSave,
  onCancel,
}: {
  onSave: (a: Omit<Address, 'id'>) => void;
  onCancel?: () => void;
}) {
  const [label, setLabel] = useState('Home');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!/^\d{10}$/.test(phone.replace(/\s/g, ''))) e.phone = 'Enter a 10-digit mobile number';
    if (!line1.trim()) e.line1 = 'Address is required';
    if (!city.trim()) e.city = 'City is required';
    if (!state.trim()) e.state = 'State is required';
    if (!/^\d{6}$/.test(pincode)) e.pincode = 'Enter a 6-digit pincode';
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    onSave({ label, name: name.trim(), phone, line1: line1.trim(), line2: line2.trim() || undefined, city: city.trim(), state: state.trim(), pincode });
  };

  return (
    <View style={{ gap: 12 }}>
      <Row style={{ gap: 8 }}>
        {LABELS.map((l) => (
          <Chip key={l} label={l} small active={label === l} onPress={() => setLabel(l)} />
        ))}
      </Row>
      <InputField label="Full name" value={name} onChangeText={setName} error={errors.name} placeholder="e.g. Aarav Shah" />
      <InputField
        label="Mobile number"
        value={phone}
        onChangeText={setPhone}
        error={errors.phone}
        keyboardType="number-pad"
        maxLength={10}
        placeholder="10-digit mobile"
      />
      <InputField label="Flat / building / street" value={line1} onChangeText={setLine1} error={errors.line1} placeholder="House no., street" />
      <InputField label="Area / landmark (optional)" value={line2} onChangeText={setLine2} placeholder="Locality" />
      <Row style={{ gap: 10 }}>
        <InputField label="City" value={city} onChangeText={setCity} error={errors.city} style={{ flex: 1 }} placeholder="City" />
        <InputField label="State" value={state} onChangeText={setState} error={errors.state} style={{ flex: 1 }} placeholder="State" />
      </Row>
      <InputField
        label="Pincode"
        value={pincode}
        onChangeText={setPincode}
        error={errors.pincode}
        keyboardType="number-pad"
        maxLength={6}
        placeholder="6-digit pincode"
      />
      <Row style={{ gap: 10, marginTop: 2 }}>
        <Button title="Save address" onPress={submit} style={{ flex: 1 }} />
        {onCancel ? <Button title="Cancel" variant="outline" onPress={onCancel} /> : null}
      </Row>
    </View>
  );
}
