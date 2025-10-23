import * as types from 'src/constants/store/headerFixed';

export const responsiveHeader = type => ({
  type: types.RESPONSIVE_HEADER,
  payload: type
});
