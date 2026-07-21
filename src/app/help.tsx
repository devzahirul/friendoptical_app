import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Header } from '@/components/Header';
import { toast } from '@/components/Toast';
import { Card, Divider, IconName, ListItem, Row } from '@/components/ui';
import { FAQS } from '@/data/misc';
import { colors, text } from '@/theme';

const CONTACT: { icon: IconName; label: string; sub: string }[] = [
  { icon: 'call-outline', label: 'Call us', sub: '1800-111-000 · 9 AM–9 PM, all days' },
  { icon: 'logo-whatsapp', label: 'WhatsApp', sub: 'Chat with support — replies in minutes' },
  { icon: 'mail-outline', label: 'Email', sub: 'care@friendsoptical.in' },
];

const POLICIES: { icon: IconName; title: string; sub: string }[] = [
  { icon: 'refresh-outline', title: '14-day returns', sub: 'Free doorstep pickup, refund in 3–5 days' },
  { icon: 'shield-checkmark-outline', title: '1-year warranty', sub: 'Manufacturing defects covered on all frames' },
  { icon: 'cash-outline', title: 'COD up to ₹5,000', sub: '₹49 convenience fee, shown upfront' },
];

export default function HelpScreen() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Help & FAQ" subtitle="We're here 9 AM–9 PM" />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 30 }}>
        <Card pad={4}>
          {CONTACT.map((c, i) => (
            <View key={c.label}>
              <ListItem
                icon={c.icon}
                label={c.label}
                sub={c.sub}
                onPress={() => toast('Support is simulated in this preview build')}
              />
              {i < CONTACT.length - 1 ? <Divider style={{ marginLeft: 62 }} /> : null}
            </View>
          ))}
        </Card>

        <Text style={[text.h3, { marginTop: 6 }]}>Frequently asked</Text>
        <Card pad={4}>
          {FAQS.map((f, i) => {
            const expanded = open === i;
            return (
              <View key={f.q}>
                <Pressable
                  onPress={() => setOpen(expanded ? null : i)}
                  style={{ flexDirection: 'row', alignItems: 'center', padding: 13, gap: 10 }}
                >
                  <Text style={{ flex: 1, fontSize: 13.5, fontWeight: '700', color: colors.ink }}>
                    {f.q}
                  </Text>
                  <Ionicons
                    name={expanded ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color={colors.muted}
                  />
                </Pressable>
                {expanded ? (
                  <Text style={[text.body, { fontSize: 12.5, paddingHorizontal: 13, paddingBottom: 13 }]}>
                    {f.a}
                  </Text>
                ) : null}
                {i < FAQS.length - 1 ? <Divider /> : null}
              </View>
            );
          })}
        </Card>

        <Text style={[text.h3, { marginTop: 6 }]}>Our promises</Text>
        <View style={{ gap: 8 }}>
          {POLICIES.map((p) => (
            <Card key={p.title} pad={13}>
              <Row style={{ gap: 11 }}>
                <Ionicons name={p.icon} size={20} color={colors.primaryDark} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13.5, fontWeight: '700', color: colors.ink }}>{p.title}</Text>
                  <Text style={[text.small, { fontSize: 11.5 }]}>{p.sub}</Text>
                </View>
              </Row>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
