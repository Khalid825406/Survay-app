import { apiClient } from './client';
import { endpoints } from './endpoints';
import { AuthResponse, FirebaseLoginRequest } from '@/types';

export const authApi = {
  loginWithFirebase: (payload: FirebaseLoginRequest): Promise<AuthResponse> =>
    apiClient.post<AuthResponse>(endpoints.auth.firebase, payload).then(res => res.data),

  logout: (): Promise<void> => apiClient.post(endpoints.auth.logout).then(() => undefined),
};
