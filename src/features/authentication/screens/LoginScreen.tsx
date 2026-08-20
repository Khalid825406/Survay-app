import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useForm } from 'react-hook-form';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { Button } from '@components/Button';
import { FormTextInput } from '@components/Input';
import { useToast } from '@components/Toast';
import { useGoogleLogin, useSendPhoneOtp } from '@features/authentication/hooks/useAuth';
import { getApiErrorMessage } from '@utils/apiError';
import { AuthStackParamList } from '@navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

interface LoginFormValues {
  phone: string;
}

const PHONE_REGEX = /^[6-9]\d{9}$/;

export function LoginScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useAppTheme();
  const { show } = useToast();
  const sendPhoneOtp = useSendPhoneOtp();
  const googleLogin = useGoogleLogin();

  const { control, handleSubmit } = useForm<LoginFormValues>({
    defaultValues: { phone: '' },
  });

  const onSubmit = handleSubmit(async ({ phone }) => {
    try {
      const confirmation = await sendPhoneOtp.mutateAsync(phone);
      navigation.navigate('Otp', { phone, confirmation });
    } catch (error) {
      show({ message: getApiErrorMessage(error, 'Could not send OTP.'), type: 'error' });
    }
  });

  const onGooglePress = async () => {
    try {
      await googleLogin.mutateAsync();
    } catch (error) {
      show({ message: getApiErrorMessage(error, 'Google sign-in failed.'), type: 'error' });
    }
  };

  return (
    <Screen scroll>
      <View style={{ paddingTop: spacing.xxl }}>
        <Text style={[typography.displaySm, { color: colors.textPrimary }]}>Welcome back</Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
          Enter your mobile number to continue
        </Text>

        <View style={{ marginTop: spacing.xxl }}>
          <FormTextInput
            control={control}
            name="phone"
            label="Mobile Number"
            placeholder="10-digit mobile number"
            keyboardType="number-pad"
            maxLength={10}
            leftAdornment={
              <Icon
                name="cellphone"
                size={20}
                color={colors.textSecondary}
                style={{ marginRight: spacing.xs }}
              />
            }
            rules={{
              required: 'Mobile number is required',
              pattern: { value: PHONE_REGEX, message: 'Enter a valid 10-digit mobile number' },
            }}
          />
        </View>

        <View style={{ marginTop: spacing.xl }}>
          <Button
            label="Send OTP"
            onPress={onSubmit}
            loading={sendPhoneOtp.isPending}
            fullWidth
            size="lg"
          />
        </View>

        <View style={[styles.dividerRow, { marginVertical: spacing.xl }]}>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
          <Text style={[typography.bodySm, { color: colors.textSecondary, marginHorizontal: spacing.sm }]}>
            OR
          </Text>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
        </View>

        <Button
          label="Continue with Google"
          onPress={onGooglePress}
          variant="outline"
          fullWidth
          size="lg"
          loading={googleLogin.isPending}
          leftIcon={<Icon name="google" size={18} color={colors.primary} />}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
});
