import { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@services/queryClient';
import { notificationApi } from '@services/api';
import { useAppDispatch } from '@redux/hooks';
import { unreadCountSet } from '@redux/slices/notificationSlice';

export function useNotifications() {
  const dispatch = useAppDispatch();
  const query = useQuery({
    queryKey: queryKeys.notifications(),
    queryFn: () => notificationApi.list(),
  });

  useEffect(() => {
    if (query.data) {
      dispatch(unreadCountSet(query.data.items.filter(n => !n.read).length));
    }
  }, [query.data, dispatch]);

  return query;
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notificationApi.markRead(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.notifications() }),
  });
}
