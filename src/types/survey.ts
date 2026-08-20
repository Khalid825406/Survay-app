export type SurveyStatus = 'active' | 'completed' | 'expired';

export type QuestionType =
  | 'text'
  | 'paragraph'
  | 'number'
  | 'email'
  | 'phone'
  | 'dropdown'
  | 'radio'
  | 'checkbox'
  | 'rating'
  | 'image_upload';

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
}

export interface SurveyQuestion {
  id: string;
  type: QuestionType;
  label: string;
  helperText?: string;
  required: boolean;
  options?: QuestionOption[];
  minRating?: number;
  maxRating?: number;
  order: number;
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  category: string;
  rewardCoins: number;
  estimatedMinutes: number;
  totalQuestions: number;
  status: SurveyStatus;
}

export interface SurveyDetail extends Survey {
  questions: SurveyQuestion[];
}

export type SurveyAnswerValue = string | string[] | number | null;

export interface SurveyAnswer {
  questionId: string;
  value: SurveyAnswerValue;
  imageUri?: string;
}

export interface SubmitSurveyRequest {
  surveyId: string;
  answers: SurveyAnswer[];
}

export interface SubmitSurveyResponse {
  rewardCoins: number;
  walletBalance: number;
  coinBalance: number;
}

export interface SurveyListParams {
  status?: SurveyStatus;
  category?: string;
  page?: number;
  pageSize?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}
