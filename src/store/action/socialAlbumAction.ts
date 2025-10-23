import * as types from 'src/constants/store/albumSocial';export const getListAlbum = (listAlbum: any) => ({
  type: types.GET_LIST_ALBUM,
  payload: { listAlbum }
});

export const createAlbumSocial = (album: any) => ({
  type: types.CREATE_ALBUM,
  payload: { album }
});

export const deleteAlbumSocial = (idAlbum: any) => ({
  type: types.DELETE_ALBUM,
  payload: { idAlbum }
});

export const resetAlbum = () => ({
  type: types.RESET_ALBUM
});
