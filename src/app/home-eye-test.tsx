import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { AddressForm } from '@/components/AddressForm';
import { Header } from '@/components/Header';
import { toast } from '@/components/Toast';
import { Badge, Button, Card, Chip, Divider, Row } from '@/components/ui';
import { CITIES, EYE_TEST_FEE, EYE_TEST_STEPS, SLOTS } from '@/data/misc';
import { useBookings, useUser } from '@/store';
import { colors, radius, text } from '@/theme';
import { addDays, inr } from '@/utils/format';

function nextDays() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = addDays(new Date(), i + 1);
    return {
      key: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
    };
  });
}

export default function HomeEyeTestScreen() {
  const router = useRouter();
  const isGold = useUser((s) => s.isGold);
  const addresses = useUser((s) => s.addresses);
  const addAddress = useUser((s) => s.addAddress);
  const bookings = useBookings((s) => s.bookings);
  const addBooking = useBookings((s) => s.addBooking);
  const cancelBooking = useBookings((s) => s.cancelBooking);

  const [days] = useState(nextDays);
  const [city, setCity] = useState<string | null>(null);
  const [addressId, setAddressId] = useState(addresses[0]?.id ?? '');
  const [addingAddress, setAddingAddress] = useState(false);
  const [date, setDate] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [bookedId, setBookedId] = useState<string | null>(null);
  const [cancelArm, setCancelArm] = useState<string | null>(null);

  const fee = isGold ? 0 : EYE_TEST_FEE;
  const address = addresses.find((a) => a.id === addressId);
  const upcoming = bookings.filter((b) => b.status === 'upcoming');
  const booked = bookings.find((b) => b.id === bookedId);
  const ready = city && address && date && slot;

  const book = () => {
    if (!ready || !address) return;
    const dayLabel = days.find((d) => d.key === date)?.label ?? date!;
    const id = addBooking({ city: city!, address, date: dayLabel, slot: slot!, fee });
    setBookedId(id);
    toast('Home eye test booked!');
  };

  if (booked) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Header title="Home eye test" />
        <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
          <Card style={{ alignItems: 'center', paddingVertical: 26 }}>
            <Ionicons name="checkmark-circle" size={72} color={colors.success} />
            <Text style={[text.h2, { marginTop: 12 }]}>Visit booked!</Text>
            <Text style={[text.body, { textAlign: 'center', marginTop: 4 }]}>
              Booking <Text style={{ fontWeight: '800', color: colors.ink }}>{booked.id}</Text>
            </Text>
          </Card>
          <Card>
            <Row style={{ gap: 10, marginBottom: 8 }}>
              <Ionicons name="calendar-outline" size={17} color={colors.primaryDark} />
              <Text style={text.body}>
                {booked.date} · {booked.slot}
              </Text>
            </Row>
            <Row style={{ gap: 10, marginBottom: 8 }}>
              <Ionicons name="location-outline" size={17} color={colors.primaryDark} />
              <Text style={[text.body, { flex: 1 }]}>
                {booked.address.line1}, {booked.address.city} — {booked.city}
              </Text>
            </Row>
            <Row style={{ gap: 10 }}>
              <Ionicons name="wallet-outline" size={17} color={colors.primaryDark} />
              <Text style={text.body}>
                {booked.fee === 0 ? 'FREE (Gold member)' : inr(booked.fee) + ' — pay after the test'}
              </Text>
            </Row>
            <Divider style={{ marginVertical: 12 }} />
            <Text style={text.small}>
              Our optician will call 30 minutes before arriving with the test kit and a trunk of
              100+ frames.
            </Text>
          </Card>
          <Button title="Done" onPress={() => router.back()} />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Home eye test" subtitle="Optician + 100 frames at your door" />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        {/* Existing bookings */}
        {upcoming.length > 0 ? (
          <Card>
            <Text style={[text.h3, { marginBottom: 8 }]}>Your upcoming visits</Text>
            {upcoming.map((b) => (
              <Row key={b.id} style={{ justifyContent: 'space-between', paddingVertical: 6 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: '700', color: colors.ink }}>
                    {b.date} · {b.slot}
                  </Text>
                  <Text style={[text.small, { fontSize: 11 }]}>
                    {b.id} · {b.city}
                  </Text>
                </View>
                <Chip
                  small
                  label={cancelArm === b.id ? 'Confirm cancel?' : 'Cancel'}
                  onPress={() => {
                    if (cancelArm === b.id) {
                      cancelBooking(b.id);
                      setCancelArm(null);
                      toast('Booking cancelled');
                    } else {
                      setCancelArm(b.id);
                    }
                  }}
                />
              </Row>
            ))}
          </Card>
        ) : null}

        {/* How it works */}
        <Card>
          <Row style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <Text style={text.h3}>How it works</Text>
            <Badge label={isGold ? 'FREE FOR GOLD' : inr(EYE_TEST_FEE)} tone={isGold ? 'gold' : 'primary'} />
          </Row>
          <View style={{ gap: 10 }}>
            {EYE_TEST_STEPS.map((s, i) => (
              <Row key={s.title} style={{ gap: 10, alignItems: 'flex-start' }}>
                <View
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    backgroundColor: colors.primarySoft,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 1,
                  }}
                >
                  <Text style={{ fontSize: 11.5, fontWeight: '800', color: colors.primaryDark }}>
                    {i + 1}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13.5, fontWeight: '700', color: colors.ink }}>{s.title}</Text>
                  <Text style={[text.small, { fontSize: 12 }]}>{s.text}</Text>
                </View>
              </Row>
            ))}
          </View>
        </Card>

        {/* City */}
        <View>
          <Text style={[text.label, { marginBottom: 8 }]}>1 · Select your city</Text>
          <Row style={{ gap: 7, flexWrap: 'wrap' }}>
            {CITIES.map((c) => (
              <Chip key={c} label={c} small active={city === c} onPress={() => setCity(c)} />
            ))}
          </Row>
        </View>

        {/* Address */}
        <View>
          <Text style={[text.label, { marginBottom: 8 }]}>2 · Where should we come?</Text>
          <View style={{ gap: 8 }}>
            {addresses.map((a) => {
              const active = a.id === addressId;
              return (
                <Pressable
                  key={a.id}
                  onPress={() => setAddressId(a.id)}
                  style={{
                    borderWidth: active ? 2 : 1.2,
                    borderColor: active ? colors.primary : colors.border,
                    backgroundColor: active ? colors.primarySoft : colors.surface,
                    borderRadius: radius.md,
                    padding: 12,
                    flexDirection: 'row',
                    gap: 10,
                    alignItems: 'center',
                  }}
                >
                  <Ionicons
                    name={active ? 'radio-button-on' : 'radio-button-off'}
                    size={19}
                    color={active ? colors.primaryDark : colors.muted}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: '700', color: colors.ink }}>
                      {a.label} · {a.pincode}
                    </Text>
                    <Text style={[text.small, { fontSize: 11.5 }]} numberOfLines={1}>
                      {a.line1}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
            {addingAddress ? (
              <Card>
                <AddressForm
                  onSave={(a) => {
                    const id = addAddress(a);
                    setAddressId(id);
                    setAddingAddress(false);
                    toast('Address saved');
                  }}
                  onCancel={() => setAddingAddress(false)}
                />
              </Card>
            ) : (
              <Button
                title="Add new address"
                variant="outline"
                icon="add"
                small
                style={{ alignSelf: 'flex-start' }}
                onPress={() => setAddingAddress(true)}
              />
            )}
          </View>
        </View>

        {/* Date */}
        <View>
          <Text style={[text.label, { marginBottom: 8 }]}>3 · Pick a date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}>
            {days.map((d) => (
              <Chip key={d.key} label={d.label} small active={date === d.key} onPress={() => setDate(d.key)} />
            ))}
          </ScrollView>
        </View>

        {/* Slot */}
        <View>
          <Text style={[text.label, { marginBottom: 8 }]}>4 · Pick a time slot</Text>
          <Row style={{ gap: 7, flexWrap: 'wrap' }}>
            {SLOTS.map((s) => (
              <Chip key={s} label={s} small active={slot === s} onPress={() => setSlot(s)} />
            ))}
          </Row>
        </View>

        {/* Summary */}
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <Text style={text.body}>Visit fee</Text>
            {isGold ? (
              <Row style={{ gap: 6 }}>
                <Text style={{ textDecorationLine: 'line-through', color: colors.muted, fontSize: 13 }}>
                  {inr(EYE_TEST_FEE)}
                </Text>
                <Text style={{ color: colors.success, fontWeight: '800', fontSize: 14 }}>FREE</Text>
              </Row>
            ) : (
              <Text style={{ fontWeight: '800', color: colors.ink, fontSize: 14 }}>
                {inr(EYE_TEST_FEE)}
              </Text>
            )}
          </Row>
          {!isGold ? (
            <Text style={[text.small, { fontSize: 11, marginTop: 5 }]}>
              Gold members get unlimited free visits — join from the Gold tab.
            </Text>
          ) : null}
          <Button title="Book my visit" disabled={!ready} style={{ marginTop: 12 }} onPress={book} />
        </Card>
      </ScrollView>
    </View>
  );
}
