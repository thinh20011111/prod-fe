import axios, { AxiosRequestConfig } from 'axios';
import { videoUrlApi } from 'src/constants/common';
import {
  USER_TOKEN,
  updateTokenVideoUpload,
  getTokenVideoUpload
} from 'src/util/config';
import { BASE_ROOT, BASE_ROOT_MARKET } from 'src/util/config';
import { apiDelete, apiGet } from './apis';
import { socialTokenVideo } from 'src/apis/socialAuth.api';

export const uploadMediaApi = async (
  data: any,
  setState: any,
  id = null,
  typeEndPoint: 'market' | 'course' | 'others',
  position
) => {
  let dataFile = new FormData();
  if (!id) {
    dataFile.append('file', data);
    if (data.description) {
      dataFile.append('description', data.description);
    } else if (data.show_url) {
      dataFile.append('show_url', data.show_url);
    }
    if (position) {
      dataFile.append('position', position);
    }
  } else {
    dataFile.append('description', data.description ? data.description : '');
    dataFile.append('position', position ?? null);
  }
  let configs: AxiosRequestConfig = {
    url: `${
      typeEndPoint === 'market' || typeEndPoint === 'course'
        ? BASE_ROOT_MARKET
        : BASE_ROOT
    }/api/v1/media${id ? '/' + id : ''}`,
    method: id ? 'patch' : 'post',
    headers: {
      'content-Type': 'multipart/form-data',
      Authorization: `Bearer ${USER_TOKEN}`
    },
    data: dataFile,
    onUploadProgress: progressEvent => {
      const progress = (progressEvent.loaded / progressEvent.total) * 100;
      if (setState) {
        setState(progress);
      }
    }
  };
  let response = await axios(configs);
  return response;
};

export const uploadCommentAttachmentApi = async (
  data: any,
  setState: any,
  id = null
) => {
  let dataFile = new FormData();
  if (!id) {
    dataFile.append('file', data);
  }
  let configs: AxiosRequestConfig = {
    url: `${BASE_ROOT}/api/v1/comment_attachments${id ? '/' + id : ''}`,
    method: id ? 'patch' : 'post',
    headers: {
      'content-Type': 'multipart/form-data',
      Authorization: `Bearer ${USER_TOKEN}`
    },
    data: dataFile,
    onUploadProgress: progressEvent => {
      const progress = (progressEvent.loaded / progressEvent.total) * 100;
      if (setState) {
        setState(progress);
      }
    }
  };
  let response = await axios(configs);
  return response;
};

export const uploadVideoApi = async (
  file: any,
  setState,
  typeEndPoint,
  dataEndpoint,
  dataType?: string
) => {
  let response;
  try {
    let dataFile = new FormData();

    dataFile.append('videofile', file);
    dataFile.append('name', file?.name);
    dataFile.append('token', USER_TOKEN);
    if (dataType) {
      dataFile.append('entityType', dataType);
    }

    dataFile.append('channelId', '2');
    dataFile.append('privacy', '1');
    dataFile.append('mimeType', 'video/mp4');
    if (dataEndpoint) {
      dataFile.append('endpoint', dataEndpoint);
    }
    if (file.description) {
      dataFile.append('description', file.description);
    }
    if (file.position) {
      dataFile.append('position', file.position);
    }
    let configs: AxiosRequestConfig = {
      url: `${videoUrlApi}/api/v1/videos/upload`,
      method: 'post',
      headers: {
        'content-Type': 'multipart/form-data',
        Authorization: `Bearer ${getTokenVideoUpload()}`
      },
      data: dataFile,
      onUploadProgress: progressEvent => {
        const progress = (progressEvent.loaded / progressEvent.total) * 100;
        if (setState) {
          setState(progress);
        }
      }
    };

    response = await axios(configs);
  } catch (error: any) {
    //Nếu access token video hết hạn thì trả về lỗi 400 và thực hiện lại api
    // 400 for token error, 401 for token expired
    if (error.response.status === 400 || error.response.status === 401) {
      const res = await socialTokenVideo();
      if (res.status === 200) {
        localStorage.setItem('token_video', res.data.access_token);
        updateTokenVideoUpload(res.data.access_token);
        response = await uploadVideoApi(
          file,
          setState,
          typeEndPoint,
          dataEndpoint,
          dataType
        );
      }
    }
  }

  return response;
};

export const getMediaApi = async id => {
  return apiGet(`media/${id}`, null, null);
};

export const getNotificationApi = async params => {
  return apiGet('notifications', params, null);
};

export const getFrameApi = async params => {
  return apiGet('frames', params, null);
};

export const deleteMediaApi = async id => {
  return apiDelete(`media/${id}`, null, null);
};

export const getBackgroundPostApi = async () => {
  return apiGet('status_background', null, null);
};

export const getListActivitiesOrEmojiApi = async (params: any) => {
  return apiGet('status_activity', params, null);
};

export const getDetailActivitiesOrEmojiApi = async (id: any, params: any) => {
  return apiGet(`status_activity/${id}/list`, params, null);
};
