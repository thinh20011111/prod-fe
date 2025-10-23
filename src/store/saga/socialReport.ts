import { call, put, takeEvery } from 'redux-saga/effects';
import * as actions from 'src/store/action/socialReportAction';
import * as types from 'src/constants/store/report';
import { getListCategoriesReport } from 'src/apis/socialUser';
import { getShopReportListReasons } from 'src/apis/socialMarketplace.api';
const typesSetting: any = types;

function* handleCallAPI(callAPI, actionSuccess) {
  try {
    let response = yield call(callAPI);
    if (response.status === 200) {
      yield put(actionSuccess(response.data));
    }
  } catch (error) {
    console.log('API call failed:', error);
  }
}

export const getListReportSagas = function* () {
  try {
    yield handleCallAPI(getListCategoriesReport, actions.getListReport);
    yield handleCallAPI(getShopReportListReasons, actions.getListReportShop);
  } catch (error: any) {}
};

export function* watchSocialReportAsync() {
  yield takeEvery(typesSetting.GET_LIST_REPORT_REQ, getListReportSagas);
}
