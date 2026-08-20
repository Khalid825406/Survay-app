import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '@theme/ThemeProvider';
import { Card } from '@components/Card';
import { Survey } from '@/types';

interface SurveyCardProps {
  survey: Survey;
  onPress: (survey: Survey) => void;
  variant?: 'default' | 'compact';
}

export function SurveyCard({ survey, onPress, variant = 'default' }: SurveyCardProps) {
  const { colors, radius, spacing, typography } = useAppTheme();
  const isCompleted = survey.status === 'completed';

  return (
    <Pressable onPress={() => onPress(survey)} style={variant === 'compact' ? styles.compactWrap : undefined}>
      <Card variant="elevated" padded={false} style={variant === 'compact' ? styles.compactCard : undefined}>
        {survey.imageUrl ? (
          <FastImage
            source={{ uri: survey.imageUrl }}
            style={[
              variant === 'compact' ? styles.compactImage : styles.image,
              { borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg },
            ]}
            resizeMode={FastImage.resizeMode.cover}
          />
        ) : null}

        <View style={{ padding: spacing.md }}>
          <View style={styles.row}>
            <Text
              style={[
                typography.overline,
                { color: colors.primary, backgroundColor: colors.primaryContainer, borderRadius: radius.pill },
                styles.categoryPill,
              ]}
            >
              {survey.category}
            </Text>
            {isCompleted ? (
              <Icon name="check-circle" size={18} color={colors.success} />
            ) : null}
          </View>

          <Text
            style={[typography.subtitle, { color: colors.textPrimary, marginTop: spacing.xs }]}
            numberOfLines={2}
          >
            {survey.title}
          </Text>

          {variant === 'default' ? (
            <Text
              style={[typography.bodySm, { color: colors.textSecondary, marginTop: spacing.xxs }]}
              numberOfLines={2}
            >
              {survey.description}
            </Text>
          ) : null}

          <View style={[styles.metaRow, { marginTop: spacing.sm }]}>
            <View style={styles.metaItem}>
              <Icon name="clock-outline" size={14} color={colors.textSecondary} />
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {survey.estimatedMinutes} min
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Icon name="circle-multiple-outline" size={14} color={colors.textSecondary} />
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {survey.totalQuestions} questions
              </Text>
            </View>
            <View style={[styles.metaItem, styles.rewardPill]}>
              <Icon name="hexagon-multiple" size={14} color={colors.secondary} />
              <Text style={[typography.caption, { color: colors.secondary, fontWeight: '700' }]}>
                {survey.rewardCoins}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 140,
  },
  compactWrap: {
    width: 220,
  },
  compactCard: {
    width: 220,
  },
  compactImage: {
    width: '100%',
    height: 100,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    overflow: 'hidden',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rewardPill: {
    marginLeft: 'auto',
  },
});
