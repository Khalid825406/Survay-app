import React from 'react';
import { Text, View } from 'react-native';
import { useForm } from 'react-hook-form';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { FormTextInput } from '@components/Input';
import { EmptyState } from '@components/EmptyState';
import { ErrorState } from '@components/ErrorState';
import { Skeleton } from '@components/Skeleton';
import { useToast } from '@components/Toast';
import { useAppSelector } from '@redux/hooks';
import { useCreateWithdrawal, useWithdrawals } from '@features/withdraw/hooks/useWithdrawals';
import { getApiErrorMessage } from '@utils/apiError';
import { formatRelativeTime } from '@utils/formatDate';
import { WithdrawalStatus } from '@/types';

interface WithdrawFormValues {
  upiId: string;
  amount: string;
}

const UPI_REGEX = /^[\w.-]{2,256}@[a-zA-Z]{2,64}$/;
const MIN_WITHDRAWAL = 50;

const statusTone: Record<WithdrawalStatus, 'success' | 'warning' | 'error'> = {
  approved: 'success',
  pending: 'warning',
  rejected: 'error',
};

const statusIcon: Record<WithdrawalStatus, string> = {
  approved: 'check-circle-outline',
  pending: 'clock-outline',
  rejected: 'close-circle-outline',
};

export function WithdrawScreen() {
  const { colors, radius, spacing, typography } = useAppTheme();
  const { show } = useToast();
  const walletBalance = useAppSelector(state => state.wallet.walletBalance);
  const { data, isLoading, isError, refetch } = useWithdrawals();
  const createWithdrawal = useCreateWithdrawal();

  const { control, handleSubmit, reset } = useForm<WithdrawFormValues>({
    defaultValues: { upiId: '', amount: '' },
  });

  const onSubmit = handleSubmit(async ({ upiId, amount }) => {
    const numericAmount = Number(amount);
    if (numericAmount > walletBalance) {
      show({ message: 'Amount exceeds your wallet balance.', type: 'error' });
      return;
    }
    try {
      await createWithdrawal.mutateAsync({ upiId, amount: numericAmount });
      show({ message: 'Withdrawal request submitted.', type: 'success' });
      reset();
    } catch (error) {
      show({ message: getApiErrorMessage(error, 'Could not submit withdrawal.'), type: 'error' });
    }
  });

  return (
    <Screen scroll>
      <View style={{ paddingTop: spacing.lg }}>
        <Text style={[typography.headline, { color: colors.textPrimary }]}>Withdraw</Text>
        <Text style={[typography.bodySm, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
          Available balance: ₹{walletBalance.toFixed(2)}
        </Text>

        <Card variant="elevated" style={{ marginTop: spacing.lg }}>
          <FormTextInput
            control={control}
            name="upiId"
            label="UPI ID"
            placeholder="yourname@upi"
            autoCapitalize="none"
            rules={{
              required: 'UPI ID is required',
              pattern: { value: UPI_REGEX, message: 'Enter a valid UPI ID' },
            }}
          />

          <View style={{ marginTop: spacing.md }}>
            <FormTextInput
              control={control}
              name="amount"
              label="Amount (₹)"
              placeholder={`Minimum ₹${MIN_WITHDRAWAL}`}
              keyboardType="numeric"
              rules={{
                required: 'Amount is required',
                validate: value => {
                  const num = Number(value);
                  if (Number.isNaN(num) || num <= 0) return 'Enter a valid amount';
                  if (num < MIN_WITHDRAWAL) return `Minimum withdrawal is ₹${MIN_WITHDRAWAL}`;
                  return true;
                },
              }}
            />
          </View>

          <View style={{ marginTop: spacing.lg }}>
            <Button
              label="Submit Request"
              onPress={onSubmit}
              loading={createWithdrawal.isPending}
              fullWidth
            />
          </View>
        </Card>

        <Text style={[typography.subtitle, { color: colors.textPrimary, marginTop: spacing.xl, marginBottom: spacing.sm }]}>
          Withdrawal History
        </Text>

        {isLoading ? (
          <View style={{ gap: spacing.sm }}>
            <Skeleton height={56} />
            <Skeleton height={56} />
            <Skeleton height={56} />
          </View>
        ) : isError ? (
          <ErrorState onRetry={refetch} message="Could not load withdrawals." />
        ) : (data?.items.length ?? 0) === 0 ? (
          <EmptyState icon="bank-transfer" title="No withdrawals yet" />
        ) : (
          <Card variant="outlined" padded>
            {data?.items.map((item, i) => (
              <View key={item.id}>
                <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm }}>
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: radius.pill,
                      backgroundColor: colors.surfaceVariant,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name={statusIcon[item.status]} size={20} color={colors[statusTone[item.status]]} />
                  </View>
                  <View style={{ flex: 1, marginLeft: spacing.sm }}>
                    <Text style={[typography.body, { color: colors.textPrimary }]}>{item.upiId}</Text>
                    <Text style={[typography.caption, { color: colors.textSecondary }]}>
                      {formatRelativeTime(item.requestedAt)}
                      {item.rejectionReason ? ` · ${item.rejectionReason}` : ''}
                    </Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                      ₹{item.amount.toFixed(0)}
                    </Text>
                    <Text
                      style={[
                        typography.caption,
                        { color: colors[statusTone[item.status]], textTransform: 'capitalize' },
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                </View>
                {i < (data?.items.length ?? 0) - 1 ? (
                  <View style={{ height: 1, backgroundColor: colors.divider }} />
                ) : null}
              </View>
            ))}
          </Card>
        )}
      </View>
    </Screen>
  );
}
