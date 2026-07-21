import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Header } from '@/components/Header';
import { Button, InputField, Row } from '@/components/ui';
import { colors, text } from '@/theme';

export default function LoginScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (!/^\d{10}$/.test(phone)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    router.push(`/otp?phone=${phone}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Login" />
      <ScrollView contentContainerStyle={{ padding: 24, paddingTop: 40 }}>
        <Row style={{ gap: 8, justifyContent: 'center' }}>
          <Ionicons name="glasses-outline" size={34} color={colors.primary} />
          <Text style={{ fontSize: 26, fontWeight: '800', color: colors.ink, letterSpacing: -0.5 }}>
            Friends<Text style={{ color: colors.primary }}>Optical</Text>
          </Text>
        </Row>
        <Text style={[text.body, { textAlign: 'center', marginTop: 8 }]}>
          Login with your mobile number to sync orders, prescriptions and Gold benefits.
        </Text>

        <View style={{ marginTop: 32 }}>
          <InputField
            label="Mobile number"
            value={phone}
            onChangeText={(v) => {
              setPhone(v.replace(/\D/g, ''));
              setError('');
            }}
            error={error}
            keyboardType="number-pad"
            maxLength={10}
            placeholder="10-digit mobile number"
            autoFocus
          />
          <Button title="Continue" style={{ marginTop: 16 }} onPress={submit} />
        </View>

        <Text style={[text.small, { textAlign: 'center', marginTop: 22, fontSize: 11 }]}>
          By continuing you agree to our Terms & Privacy Policy. OTP login is simulated in this
          preview build.
        </Text>
      </ScrollView>
    </View>
  );
}
