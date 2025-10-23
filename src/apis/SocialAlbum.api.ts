import { apiDelete, apiGet, apiPatch, apiPost } from './apis';

export const getAlbumUser = async (userId, params) => {
  return apiGet(`accounts/${userId}/albums`, params, null);
};

export const getAlbumGroup = async (groupId, params) => {
  return apiGet(`groups/${groupId}/albums`, params, null);
};

export const getAlbumPage = async (pageId, params) => {
  return apiGet(`pages/${pageId}/albums`, params, null);
};

export const createAlbum = async (data, id) => {
  if (id) return apiPatch(`albums/${id}`, null, data);

  return apiPost('albums', null, data);
};

export const deleteAlbum = async id => {
  return apiDelete(`albums/${id}`, null, null);
};

export const getMediaAlbum = async (id, params) => {
  return apiGet(`albums/${id}/media_attachments`, params, null);
};


export const getAlbumDetail = async (id) => {
  return apiGet(`albums/${id}`, null, null);
};
