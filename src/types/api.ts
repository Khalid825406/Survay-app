export interface ApiErrorBody {
  message: string;
  code?: string;
  errors?: Record<string, string[]>;
}

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
}
