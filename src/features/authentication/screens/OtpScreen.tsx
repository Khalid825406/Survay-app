import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { Button } from '@components/Button';
import { useToast } from '@components/Toast';
import { useSendPhoneOtp, useVerifyPhoneOtp } from '@features/authentication/hooks/useAuth';
import { getApiErrorMessage } from '@utils/apiError';
import { AuthStackParamList } from '@navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Otp'>;

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export function OtpScreen({ route }: Props) {
  const { phone } = route.params;
  const { colors, spacing, typography, radius } = useAppTheme();
  const { show } = useToast();
  const verifyOtp = useVerifyPhoneOtp();
  const sendPhoneOtp = useSendPhoneOtp();
  const [confirmation, setConfirmation] = useState(route.params.confirmation);

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft(s => s - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const code = digits.join('');

  const handleChange = (text: string, index: number) => {
    const sanitized = text.replace(/[^0-9]/g, '');
    if (!sanitized) {
      setDigits(prev => prev.map((d, i) => (i === index ? '' : d)));
      return;
    }
    setDigits(prev => prev.map((d, i) => (i === index ? sanitized.slice(-1) : d)));
    if (index < OTP_LENGTH - 1) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    try {
      await verifyOtp.mutateAsync({ confirmation, code });
      // RootNavigator switches to the Main tabs automatically once
      // auth.status becomes 'authenticated' in the store.
    } catch (error) {
      show({ message: getApiErrorMessage(error, 'Invalid OTP. Please try again.'), type: 'error' });
    }
  };

  const handleResend = async () => {
    try {
      const nextConfirmation = await sendPhoneOtp.mutateAsync(phone);
      setConfirmation(nextConfirmation);
      setSecondsLeft(RESEND_SECONDS);
      setDigits(Array(OTP_LENGTH).fill(''));
      show({ message: 'OTP resent successfully.', type: 'success' });
    } catch (error) {
      show({ message: getApiErrorMessage(error, 'Could not resend OTP.'), type: 'error' });
    }
  };

  return (
    <Screen scroll>
      <View style={{ paddingTop: spacing.xxl }}>
        <Text style={[typography.displaySm, { color: colors.textPrimary }]}>Verify your number</Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
          Enter the {OTP_LENGTH}-digit code sent to +91 {phone}
        </Text>

        <View style={[styles.otpRow, { marginTop: spacing.xxl }]}>
          {digits.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => {
                inputRefs.current[index] = ref;
              }}
              value={digit}
              onChangeText={text => handleChange(text, index)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
              keyboardType="number-pad"
              maxLength={1}
              style={[
                styles.otpBox,
                typography.headline,
                {
                  borderRadius: radius.md,
                  borderColor: digit ? colors.primary : colors.border,
                  color: colors.textPrimary,
                  backgroundColor: colors.surfaceVariant,
                },
              ]}
            />
          ))}
        </View>

        <View style={{ marginTop: spacing.xxl }}>
          <Button
            label="Verify & Continue"
            onPress={handleVerify}
            loading={verifyOtp.isPending}
            disabled={code.length !== OTP_LENGTH}
            fullWidth
            size="lg"
          />
        </View>

        <View style={[styles.resendRow, { marginTop: spacing.lg }]}>
          {secondsLeft > 0 ? (
            <Text style={[typography.bodySm, { color: colors.textSecondary }]}>
              Resend OTP in {secondsLeft}s
            </Text>
          ) : (
            <Text
              style={[typography.bodySm, { color: colors.primary, fontWeight: '600' }]}
              onPress={handleResend}
            >
              Resend OTP
            </Text>
          )}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  otpBox: {
    width: 48,
    height: 56,
    borderWidth: 1.5,
    textAlign: 'center',
  },
  resendRow: {
    alignItems: 'center',
  },
});
