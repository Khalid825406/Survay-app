import { apiClient } from './client';
import { endpoints } from './endpoints';
import {
  PaginatedResponse,
  SubmitSurveyRequest,
  SubmitSurveyResponse,
  Survey,
  SurveyDetail,
  SurveyListParams,
} from '@/types';

export const surveyApi = {
  list: (params: SurveyListParams = {}): Promise<PaginatedResponse<Survey>> =>
    apiClient.get<PaginatedResponse<Survey>>(endpoints.survey.list, { params }).then(res => res.data),

  detail: (surveyId: string): Promise<SurveyDetail> =>
    apiClient.get<SurveyDetail>(endpoints.survey.detail(surveyId)).then(res => res.data),

  submit: (payload: SubmitSurveyRequest): Promise<SubmitSurveyResponse> => {
    const imageAnswers = payload.answers.filter(a => a.imageUri);

    if (imageAnswers.length === 0) {
      return apiClient
        .post<SubmitSurveyResponse>(endpoints.survey.submit(payload.surveyId), payload)
        .then(res => res.data);
    }

    // Any image_upload answers require multipart/form-data instead of JSON.
    const form = new FormData();
    form.append(
      'answers',
      JSON.stringify(payload.answers.map(({ imageUri: _imageUri, ...rest }) => rest)),
    );
    imageAnswers.forEach(answer => {
      form.append(`image_${answer.questionId}`, {
        uri: answer.imageUri,
        name: `${answer.questionId}.jpg`,
        type: 'image/jpeg',
      } as unknown as Blob);
    });

    return apiClient
      .post<SubmitSurveyResponse>(endpoints.survey.submit(payload.surveyId), form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then(res => res.data);
  },
};
