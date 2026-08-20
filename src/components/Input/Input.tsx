import React, { forwardRef, useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { useAppTheme } from '@theme/ThemeProvider';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftAdornment?: React.ReactNode;
  rightAdornment?: React.ReactNode;
}

export const Input = forwardRef<TextInput, InputProps>(function InputInner(
  { label, error, helperText, leftAdornment, rightAdornment, style, onFocus, onBlur, ...rest },
  ref,
) {
  const { colors, radius, spacing, typography } = useAppTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error ? colors.error : focused ? colors.primary : colors.border;

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={[typography.bodySm, { color: colors.textSecondary, marginBottom: spacing.xxs }]}>
          {label}
        </Text>
      ) : null}
      <View
        style={[
          styles.inputRow,
          {
            borderColor,
            borderRadius: radius.md,
            backgroundColor: colors.surfaceVariant,
            paddingHorizontal: spacing.sm,
          },
        ]}
      >
        {leftAdornment}
        <TextInput
          ref={ref}
          style={[styles.input, typography.body, { color: colors.textPrimary }, style]}
          placeholderTextColor={colors.textDisabled}
          onFocus={e => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />
        {rightAdornment}
      </View>
      {error ? (
        <Text style={[typography.caption, { color: colors.error, marginTop: spacing.xxs }]}>{error}</Text>
      ) : helperText ? (
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
  },
});
