import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { AddressForm } from '@/components/AddressForm';
import { Header } from '@/components/Header';
import { toast } from '@/components/Toast';
import { Badge, Button, Card, EmptyState, Row } from '@/components/ui';
import { useUser } from '@/store';
import { colors, text } from '@/theme';

export default function AddressesScreen() {
  const addresses = useUser((s) => s.addresses);
  const defaultAddressId = useUser((s) => s.defaultAddressId);
  const setDefaultAddress = useUser((s) => s.setDefaultAddress);
  const removeAddress = useUser((s) => s.removeAddress);
  const addAddress = useUser((s) => s.addAddress);
  const [adding, setAdding] = useState(false);
  const [deleteArm, setDeleteArm] = useState<string | null>(null);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Saved addresses" subtitle={`${addresses.length} saved`} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 30 }}>
        {addresses.length === 0 && !adding ? (
          <EmptyState
            icon="location-outline"
            title="No addresses yet"
            sub="Add a delivery address to speed through checkout."
            ctaTitle="Add address"
            onCta={() => setAdding(true)}
          />
        ) : (
          addresses.map((a) => (
            <Card key={a.id}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Row style={{ gap: 8 }}>
                  <Text style={text.h3}>{a.label}</Text>
                  {a.id === defaultAddressId ? <Badge label="DEFAULT" /> : null}
                </Row>
                <Pressable
                  hitSlop={8}
                  onPress={() => {
                    if (deleteArm === a.id) {
                      removeAddress(a.id);
                      setDeleteArm(null);
                      toast('Address removed');
                    } else {
                      setDeleteArm(a.id);
                    }
                  }}
                >
                  <Ionicons
                    name="trash-outline"
                    size={17}
                    color={deleteArm === a.id ? colors.danger : colors.muted}
                  />
                </Pressable>
              </Row>
              {deleteArm === a.id ? (
                <Text style={{ color: colors.danger, fontSize: 11, marginTop: 2 }}>
                  Tap the bin again to confirm
                </Text>
              ) : null}
              <Text style={[text.body, { fontSize: 13, marginTop: 6 }]}>
                {a.name} · {a.phone}
              </Text>
              <Text style={[text.small, { marginTop: 2 }]}>
                {[a.line1, a.line2, `${a.city}, ${a.state} ${a.pincode}`].filter(Boolean).join(', ')}
              </Text>
              {a.id !== defaultAddressId ? (
                <Button
                  title="Set as default"
                  variant="soft"
                  small
                  style={{ alignSelf: 'flex-start', marginTop: 10 }}
                  onPress={() => {
                    setDefaultAddress(a.id);
                    toast('Default address updated');
                  }}
                />
              ) : null}
            </Card>
          ))
        )}

        {adding ? (
          <Card>
            <Text style={[text.h3, { marginBottom: 12 }]}>New address</Text>
            <AddressForm
              onSave={(a) => {
                addAddress(a);
                setAdding(false);
                toast('Address saved');
              }}
              onCancel={() => setAdding(false)}
            />
          </Card>
        ) : addresses.length > 0 ? (
          <Button title="Add new address" icon="add" variant="outline" onPress={() => setAdding(true)} />
        ) : null}
      </ScrollView>
    </View>
  );
}
