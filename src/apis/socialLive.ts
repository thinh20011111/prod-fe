import { apiGet } from './apis';

export const getListLivesFollow = () => {
  return apiGet('timelines/livestream', null, null);
};

export const getListLiveStream = params => {
  return apiGet('suggestions/livestream', params, null);
};

export const getListTopLives = () => {
  return apiGet('top_livestream', null, null);
};
