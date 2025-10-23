import { apiGet, apiPost, apiPut, fetchVideoApi } from './apis';

export const createLiveStreamPeerTube = async (params: any) => {
  return fetchVideoApi(`videos/live`, 'POST', null, params);
};

export const updateLiveStreamPeerTube = async (id, params: any) => {
  return fetchVideoApi(`videos/live/${id}`, 'PUT', null, params);
};

export const updateVideoPeerTube = async (id, data: any) => {
  return fetchVideoApi(`videos/${id}`, 'PUT', null, data);
};

export const getLinkRTMP = async (id: any) => {
  return fetchVideoApi(`videos/live/${id}`, 'GET', null, null);
};
export const getInformationLiveStream = async (id: any) => {
  return fetchVideoApi(`videos/${id}`, 'GET', null, null);
};
