import React from 'react';
import { Text, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { Button } from '@components/Button';
import { FormTextInput } from '@components/Input';
import { useToast } from '@components/Toast';
import { useAppDispatch, useAppSelector } from '@redux/hooks';
import { profileUpdated } from '@redux/slices/userSlice';
import { profileApi } from '@services/api';
import { getApiErrorMessage } from '@utils/apiError';

interface EditProfileFormValues {
  name: string;
  email: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EditProfileScreen() {
  const { colors, spacing, typography } = useAppTheme();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { show } = useToast();
  const profile = useAppSelector(state => state.user.profile);

  const { control, handleSubmit, formState } = useForm<EditProfileFormValues>({
    defaultValues: { name: profile?.name ?? '', email: profile?.email ?? '' },
  });

  const onSubmit = handleSubmit(async values => {
    try {
      const updated = await profileApi.updateProfile(values);
      dispatch(profileUpdated(updated));
      show({ message: 'Profile updated.', type: 'success' });
      navigation.goBack();
    } catch (error) {
      show({ message: getApiErrorMessage(error, 'Could not update profile.'), type: 'error' });
    }
  });

  return (
    <Screen scroll>
      <View style={{ paddingTop: spacing.lg }}>
        <Text style={[typography.headline, { color: colors.textPrimary }]}>Edit Profile</Text>
        <Text style={[typography.bodySm, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
          Update your name and email address
        </Text>

        <View style={{ marginTop: spacing.xl }}>
          <FormTextInput
            control={control}
            name="name"
            label="Full Name"
            placeholder="Your name"
            rules={{ required: 'Name is required' }}
          />
        </View>

        <View style={{ marginTop: spacing.md }}>
          <FormTextInput
            control={control}
            name="email"
            label="Email Address"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            rules={{
              required: 'Email is required',
              pattern: { value: EMAIL_REGEX, message: 'Enter a valid email address' },
            }}
          />
        </View>

        <View style={{ marginTop: spacing.xl }}>
          <Button label="Save Changes" onPress={onSubmit} loading={formState.isSubmitting} fullWidth size="lg" />
        </View>
      </View>
    </Screen>
  );
}
