import React from 'react';
import { Text, View } from 'react-native';

import { Card, Divider, Row } from '@/components/ui';
import { colors, radius } from '@/theme';
import { inr } from '@/utils/format';
import { Totals } from '@/utils/pricing';

function SummaryRow({
  label,
  value,
  tone,
  bold,
}: {
  label: string;
  value: string;
  tone?: 'success' | 'muted';
  bold?: boolean;
}) {
  const color = tone === 'success' ? colors.success : tone === 'muted' ? colors.body : colors.ink;
  return (
    <Row style={{ justifyContent: 'space-between', paddingVertical: 5 }}>
      <Text style={{ fontSize: bold ? 15.5 : 13.5, fontWeight: bold ? '800' : '500', color: bold ? colors.ink : colors.body }}>
        {label}
      </Text>
      <Text style={{ fontSize: bold ? 15.5 : 13.5, fontWeight: bold ? '800' : '700', color }}>
        {value}
      </Text>
    </Row>
  );
}

export function PriceSummary({ totals }: { totals: Totals }) {
  return (
    <Card>
      <Text style={{ fontSize: 14.5, fontWeight: '800', color: colors.ink, marginBottom: 6 }}>
        Price details
      </Text>
      <SummaryRow label="Subtotal" value={inr(totals.subtotal)} tone="muted" />
      {totals.goldBogo > 0 ? (
        <SummaryRow label="Gold · Buy 1 Get 1" value={'− ' + inr(totals.goldBogo)} tone="success" />
      ) : null}
      {totals.couponOff > 0 ? (
        <SummaryRow label="Coupon discount" value={'− ' + inr(totals.couponOff)} tone="success" />
      ) : null}
      <SummaryRow
        label="Delivery"
        value={totals.delivery === 0 ? 'FREE' : inr(totals.delivery)}
        tone={totals.delivery === 0 ? 'success' : 'muted'}
      />
      {totals.codFee > 0 ? <SummaryRow label="COD fee" value={inr(totals.codFee)} tone="muted" /> : null}
      <Divider style={{ marginVertical: 7 }} />
      <SummaryRow label="Total" value={inr(totals.total)} bold />
      {totals.youSave > 0 ? (
        <View
          style={{
            backgroundColor: colors.successSoft,
            borderRadius: radius.sm,
            paddingVertical: 8,
            paddingHorizontal: 12,
            marginTop: 9,
          }}
        >
          <Text style={{ color: colors.success, fontWeight: '700', fontSize: 12.5 }}>
            You're saving {inr(totals.youSave)} on this order 🎉
          </Text>
        </View>
      ) : null}
      {totals.delivery > 0 && totals.freeDeliveryGap > 0 ? (
        <Text style={{ color: colors.warn, fontSize: 11.5, marginTop: 8, fontWeight: '600' }}>
          Add {inr(totals.freeDeliveryGap)} more for FREE delivery
        </Text>
      ) : null}
    </Card>
  );
}
