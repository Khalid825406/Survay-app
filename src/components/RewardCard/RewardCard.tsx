import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '@theme/ThemeProvider';

interface RewardCardProps {
  icon: string;
  title: string;
  subtitle: string;
  amountLabel: string;
  amountPositive?: boolean;
  statusLabel?: string;
  statusTone?: 'success' | 'warning' | 'error';
}

export function RewardCard({
  icon,
  title,
  subtitle,
  amountLabel,
  amountPositive = true,
  statusLabel,
  statusTone = 'success',
}: RewardCardProps) {
  const { colors, radius, spacing, typography } = useAppTheme();

  const statusColor = { success: colors.success, warning: colors.warning, error: colors.error }[statusTone];

  return (
    <View style={[styles.row, { paddingVertical: spacing.sm }]}>
      <View
        style={[
          styles.iconWrap,
          { backgroundColor: colors.surfaceVariant, borderRadius: radius.pill },
        ]}
      >
        <Icon name={icon} size={20} color={colors.primary} />
      </View>

      <View style={{ flex: 1, marginLeft: spacing.sm }}>
        <Text style={[typography.body, { color: colors.textPrimary }]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>{subtitle}</Text>
      </View>

      <View style={{ alignItems: 'flex-end' }}>
        <Text
          style={[
            typography.subtitle,
            { color: amountPositive ? colors.success : colors.textPrimary },
          ]}
        >
          {amountLabel}
        </Text>
        {statusLabel ? (
          <Text style={[typography.caption, { color: statusColor, marginTop: 2 }]}>{statusLabel}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
