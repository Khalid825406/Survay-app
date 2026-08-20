export interface User {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  avatarUrl: string | null;
  createdAt: string;
}

export interface AuthTokensResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface FirebaseLoginRequest {
  idToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokensResponse;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}
