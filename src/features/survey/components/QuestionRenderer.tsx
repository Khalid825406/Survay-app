import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '@theme/ThemeProvider';
import { Card } from '@components/Card';
import { SurveyAnswerValue, SurveyQuestion } from '@/types';

interface QuestionRendererProps {
  question: SurveyQuestion;
  value: SurveyAnswerValue;
  imageUri?: string;
  onChange: (value: SurveyAnswerValue, imageUri?: string) => void;
}

const keyboardTypeByQuestionType: Partial<Record<SurveyQuestion['type'], 'default' | 'numeric' | 'email-address' | 'phone-pad'>> = {
  number: 'numeric',
  email: 'email-address',
  phone: 'phone-pad',
};

export function QuestionRenderer({ question, value, imageUri, onChange }: QuestionRendererProps) {
  const { colors, radius, spacing, typography } = useAppTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const label = (
    <Text style={[typography.title, { color: colors.textPrimary, marginBottom: spacing.xxs }]}>
      {question.label}
      {question.required ? <Text style={{ color: colors.error }}> *</Text> : null}
    </Text>
  );

  const helper = question.helperText ? (
    <Text style={[typography.bodySm, { color: colors.textSecondary, marginBottom: spacing.md }]}>
      {question.helperText}
    </Text>
  ) : (
    <View style={{ marginBottom: spacing.md }} />
  );

  switch (question.type) {
    case 'text':
    case 'email':
    case 'phone':
    case 'number':
      return (
        <View>
          {label}
          {helper}
          <TextInput
            value={typeof value === 'string' ? value : ''}
            onChangeText={text => onChange(text)}
            keyboardType={keyboardTypeByQuestionType[question.type] ?? 'default'}
            placeholder="Type your answer"
            placeholderTextColor={colors.textDisabled}
            style={[
              styles.textInput,
              typography.body,
              {
                color: colors.textPrimary,
                backgroundColor: colors.surfaceVariant,
                borderRadius: radius.md,
                borderColor: colors.border,
              },
            ]}
          />
        </View>
      );

    case 'paragraph':
      return (
        <View>
          {label}
          {helper}
          <TextInput
            value={typeof value === 'string' ? value : ''}
            onChangeText={text => onChange(text)}
            multiline
            numberOfLines={5}
            placeholder="Type your answer"
            placeholderTextColor={colors.textDisabled}
            style={[
              styles.textArea,
              typography.body,
              {
                color: colors.textPrimary,
                backgroundColor: colors.surfaceVariant,
                borderRadius: radius.md,
                borderColor: colors.border,
              },
            ]}
          />
        </View>
      );

    case 'dropdown': {
      const selected = question.options?.find(opt => opt.value === value);
      return (
        <View>
          {label}
          {helper}
          <Pressable
            onPress={() => setDropdownOpen(true)}
            style={[
              styles.dropdownField,
              {
                borderRadius: radius.md,
                borderColor: colors.border,
                backgroundColor: colors.surfaceVariant,
              },
            ]}
          >
            <Text style={[typography.body, { color: selected ? colors.textPrimary : colors.textDisabled }]}>
              {selected?.label ?? 'Select an option'}
            </Text>
            <Icon name="chevron-down" size={20} color={colors.textSecondary} />
          </Pressable>

          <Modal visible={dropdownOpen} transparent animationType="fade" onRequestClose={() => setDropdownOpen(false)}>
            <Pressable style={styles.modalOverlay} onPress={() => setDropdownOpen(false)}>
              <View style={[styles.modalSheet, { backgroundColor: colors.surface, borderRadius: radius.lg }]}>
                {question.options?.map(option => (
                  <Pressable
                    key={option.id}
                    onPress={() => {
                      onChange(option.value);
                      setDropdownOpen(false);
                    }}
                    style={[styles.modalRow, { borderBottomColor: colors.divider }]}
                  >
                    <Text style={[typography.body, { color: colors.textPrimary }]}>{option.label}</Text>
                    {option.value === value ? <Icon name="check" size={18} color={colors.primary} /> : null}
                  </Pressable>
                ))}
              </View>
            </Pressable>
          </Modal>
        </View>
      );
    }

    case 'radio':
      return (
        <View>
          {label}
          {helper}
          {question.options?.map(option => {
            const isSelected = option.value === value;
            return (
              <Pressable
                key={option.id}
                onPress={() => onChange(option.value)}
                style={[
                  styles.optionRow,
                  {
                    borderColor: isSelected ? colors.primary : colors.border,
                    backgroundColor: isSelected ? colors.primaryContainer : colors.surface,
                    borderRadius: radius.md,
                  },
                ]}
              >
                <Icon
                  name={isSelected ? 'radiobox-marked' : 'radiobox-blank'}
                  size={20}
                  color={isSelected ? colors.primary : colors.textSecondary}
                />
                <Text style={[typography.body, { color: colors.textPrimary, marginLeft: spacing.sm }]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      );

    case 'checkbox': {
      const selectedValues = Array.isArray(value) ? value : [];
      return (
        <View>
          {label}
          {helper}
          {question.options?.map(option => {
            const isSelected = selectedValues.includes(option.value);
            return (
              <Pressable
                key={option.id}
                onPress={() => {
                  const next = isSelected
                    ? selectedValues.filter(v => v !== option.value)
                    : [...selectedValues, option.value];
                  onChange(next);
                }}
                style={[
                  styles.optionRow,
                  {
                    borderColor: isSelected ? colors.primary : colors.border,
                    backgroundColor: isSelected ? colors.primaryContainer : colors.surface,
                    borderRadius: radius.md,
                  },
                ]}
              >
                <Icon
                  name={isSelected ? 'checkbox-marked' : 'checkbox-blank-outline'}
                  size={20}
                  color={isSelected ? colors.primary : colors.textSecondary}
                />
                <Text style={[typography.body, { color: colors.textPrimary, marginLeft: spacing.sm }]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      );
    }

    case 'rating': {
      const max = question.maxRating ?? 5;
      const current = typeof value === 'number' ? value : 0;
      return (
        <View>
          {label}
          {helper}
          <View style={styles.starsRow}>
            {Array.from({ length: max }, (_, i) => i + 1).map(star => (
              <Pressable key={star} onPress={() => onChange(star)} hitSlop={8}>
                <Icon
                  name={star <= current ? 'star' : 'star-outline'}
                  size={36}
                  color={star <= current ? colors.secondary : colors.textDisabled}
                  style={{ marginRight: spacing.xs }}
                />
              </Pressable>
            ))}
          </View>
        </View>
      );
    }

    case 'image_upload':
      return (
        <View>
          {label}
          {helper}
          <Pressable
            onPress={() =>
              onChange(
                'mock-upload',
                'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400',
              )
            }
          >
            <Card variant="outlined" style={styles.uploadCard}>
              {imageUri ? (
                <>
                  <Icon name="check-circle" size={28} color={colors.success} />
                  <Text style={[typography.bodySm, { color: colors.textPrimary, marginTop: spacing.xxs }]}>
                    Photo attached
                  </Text>
                </>
              ) : (
                <>
                  <Icon name="camera-plus-outline" size={28} color={colors.textSecondary} />
                  <Text style={[typography.bodySm, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
                    Tap to attach a photo
                  </Text>
                </>
              )}
            </Card>
          </Pressable>
        </View>
      );

    default:
      return null;
  }
}

const styles = StyleSheet.create({
  textInput: {
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  textArea: {
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  dropdownField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalSheet: {
    paddingVertical: 8,
    marginHorizontal: 16,
    marginBottom: 24,
  },
  modalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    padding: 14,
    marginBottom: 10,
  },
  starsRow: {
    flexDirection: 'row',
  },
  uploadCard: {
    alignItems: 'center',
    paddingVertical: 24,
  },
});
