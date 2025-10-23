import axios, { AxiosRequestConfig } from 'axios';
import { BASE_ROOT, USER_TOKEN } from 'src/util/config';

export const socialLoginApi = async (data: any) => {
  let configs: AxiosRequestConfig = {
    url: `${BASE_ROOT}/oauth/token`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data: {
      username: data.username || data.userName,
      password: data.password || data.passWord,
      grant_type: 'password',
      client_id: process.env.REACT_APP_PRO_CLIENT_ID,
      client_secret: process.env.REACT_APP_PRO_CLIENT_SECRET,
      scope: 'write read follow'
    }
  };

  let response = await axios(configs);
  return response;
};

export const socialTokenVideo = async () => {
  let configs: AxiosRequestConfig = {
    url: `${BASE_ROOT}/api/v1/oauth-pt`,
    headers: {
      Authorization: `Bearer ${USER_TOKEN}`
    },
    method: 'get'
  };
  let response = await axios(configs);
  return response;
};
