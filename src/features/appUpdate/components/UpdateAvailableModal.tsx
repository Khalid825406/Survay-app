import React from 'react';
import { Linking, Modal, StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@theme/ThemeProvider';
import { Button } from '@components/Button';
import { AppVersionInfo } from '@/types';

interface Props {
  visible: boolean;
  info: AppVersionInfo | undefined;
  onDismiss: () => void;
}

export function UpdateAvailableModal({ visible, info, onDismiss }: Props) {
  const { colors, spacing, radius, typography } = useAppTheme();

  if (!info) return null;

  const onUpdatePress = () => {
    Linking.openURL(info.apkUrl).catch(() => undefined);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => {
        if (!info.mandatory) onDismiss();
      }}
    >
      <View style={[styles.overlay, { backgroundColor: colors.overlay, padding: spacing.xl }]}>
        <View style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg }]}>
          <Text style={[typography.headline, { color: colors.textPrimary }]}>Update Available</Text>
          <Text style={[typography.bodySm, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
            Version {info.versionName} is ready to install.
          </Text>
          {info.releaseNotes ? (
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.md }]}>
              {info.releaseNotes}
            </Text>
          ) : null}

          <View style={{ marginTop: spacing.xl }}>
            <Button label="Update Now" onPress={onUpdatePress} fullWidth size="lg" />
          </View>

          {!info.mandatory ? (
            <View style={{ marginTop: spacing.sm }}>
              <Button label="Later" onPress={onDismiss} variant="ghost" fullWidth size="sm" />
            </View>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 400,
  },
});
