import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SurveyAnswerValue } from '@/types';

/**
 * Survey *lists* and *details* are server state and belong to React Query.
 * This slice only tracks the in-progress take-a-survey session, which is
 * local/ephemeral UI state (current question, draft answers, submit status).
 */
interface ActiveSurveySession {
  surveyId: string;
  currentQuestionIndex: number;
  answers: Record<string, SurveyAnswerValue>;
  imageAnswers: Record<string, string>;
}

interface SurveyState {
  session: ActiveSurveySession | null;
  submitStatus: 'idle' | 'submitting' | 'succeeded' | 'failed';
  lastRewardCoins: number | null;
}

const initialState: SurveyState = {
  session: null,
  submitStatus: 'idle',
  lastRewardCoins: null,
};

const surveySlice = createSlice({
  name: 'survey',
  initialState,
  reducers: {
    sessionStarted: (state, action: PayloadAction<{ surveyId: string }>) => {
      state.session = {
        surveyId: action.payload.surveyId,
        currentQuestionIndex: 0,
        answers: {},
        imageAnswers: {},
      };
      state.submitStatus = 'idle';
    },
    sessionRestoredFromDraft: (
      state,
      action: PayloadAction<{
        surveyId: string;
        currentQuestionIndex: number;
        answers: Record<string, SurveyAnswerValue>;
      }>,
    ) => {
      state.session = {
        surveyId: action.payload.surveyId,
        currentQuestionIndex: action.payload.currentQuestionIndex,
        answers: action.payload.answers,
        imageAnswers: {},
      };
    },
    answerChanged: (
      state,
      action: PayloadAction<{ questionId: string; value: SurveyAnswerValue; imageUri?: string }>,
    ) => {
      if (!state.session) return;
      state.session.answers[action.payload.questionId] = action.payload.value;
      if (action.payload.imageUri) {
        state.session.imageAnswers[action.payload.questionId] = action.payload.imageUri;
      }
    },
    stepChanged: (state, action: PayloadAction<number>) => {
      if (!state.session) return;
      state.session.currentQuestionIndex = action.payload;
    },
    submitStarted: state => {
      state.submitStatus = 'submitting';
    },
    submitSucceeded: (state, action: PayloadAction<{ rewardCoins: number }>) => {
      state.submitStatus = 'succeeded';
      state.lastRewardCoins = action.payload.rewardCoins;
      state.session = null;
    },
    submitFailed: state => {
      state.submitStatus = 'failed';
    },
    sessionCleared: () => initialState,
  },
});

export const {
  sessionStarted,
  sessionRestoredFromDraft,
  answerChanged,
  stepChanged,
  submitStarted,
  submitSucceeded,
  submitFailed,
  sessionCleared,
} = surveySlice.actions;
export default surveySlice.reducer;
