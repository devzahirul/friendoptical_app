import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';

import { Header } from '@/components/Header';
import { toast } from '@/components/Toast';
import { Button } from '@/components/ui';
import { useUser } from '@/store';
import { colors, radius, text } from '@/theme';

export default function OtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const router = useRouter();
  const verifyOtp = useUser((s) => s.verifyOtp);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (!/^\d{4}$/.test(otp)) {
      setError('Enter the 4-digit OTP');
      return;
    }
    verifyOtp(String(phone ?? ''));
    toast('Welcome to FriendsOptical! 👋');
    router.replace('/account');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Verify OTP" />
      <ScrollView contentContainerStyle={{ padding: 24, paddingTop: 40, alignItems: 'center' }}>
        <Text style={text.h2}>Enter the code</Text>
        <Text style={[text.body, { marginTop: 6, textAlign: 'center' }]}>
          We sent a 4-digit OTP to{' '}
          <Text style={{ fontWeight: '800', color: colors.ink }}>+91 {String(phone ?? '')}</Text>
        </Text>

        <TextInput
          value={otp}
          onChangeText={(v) => {
            setOtp(v.replace(/\D/g, ''));
            setError('');
          }}
          keyboardType="number-pad"
          maxLength={4}
          autoFocus
          placeholder="••••"
          placeholderTextColor={colors.muted}
          style={{
            marginTop: 26,
            backgroundColor: colors.surface,
            borderWidth: 1.5,
            borderColor: error ? colors.danger : colors.border,
            borderRadius: radius.md,
            width: 168,
            textAlign: 'center',
            fontSize: 28,
            fontWeight: '800',
            letterSpacing: 14,
            paddingVertical: 12,
            color: colors.ink,
          }}
        />
        {error ? (
          <Text style={{ color: colors.danger, fontSize: 12, marginTop: 8 }}>{error}</Text>
        ) : null}

        <Button title="Verify & login" style={{ marginTop: 22, alignSelf: 'stretch' }} onPress={submit} />
        <Text style={[text.small, { marginTop: 18, fontSize: 11.5 }]}>
          Demo build — any 4 digits work
        </Text>
      </ScrollView>
    </View>
  );
}
