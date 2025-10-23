import { Typography } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import { updateGroupApi } from 'src/apis/socialGroup';
import { updatePageApi } from 'src/apis/socialPages.api';
import { updateCredentialsUser } from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { PATHS } from 'src/constants/paths';
import { buttonColor } from 'src/constants/styles';
import { resetRequest, uploadFileBanner } from 'src/store/action/settingAction';
import { getGroupDetailReq } from 'src/store/action/socialGroupAction';
import { getPageDetailReq } from 'src/store/action/socialPageAction';
import { getInfoMeReq } from 'src/store/action/userAction';

const HeaderUploadBanner = () => {
  const { path } = useRouteMatch();
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const groupSelected = useSelector(
    (state: any) => state.groupReducer.groupSelected
  );
  const pageId = useSelector((state: any) => state.pageReducer.info.id);

  const handleUpdateUserCredential = async () => {
    let response;
    let data = {
      id: imageUpload.id,
      show_url: imageUpload?.link ?? '',
      status: ''
    };
    if (groupSelected?.id || imageUpload.page === 'group') {
      response = await updateGroupApi(groupSelected?.id, {
        cover_image: data
      });
    } else if (pageId || imageUpload.page === 'page') {
      response = await updatePageApi(pageId, {
        banner: data
      });
    } else {
      response = await updateCredentialsUser({
        header: data
      });
    }
    if (response.status === 200) {
      dispatch(resetRequest());
      dispatch(uploadFileBanner(false));
      if (groupSelected?.id || imageUpload.page === 'group') {
        dispatch(getGroupDetailReq(groupSelected.id, 'banner_group'));
      } else if (pageId || imageUpload.page === 'page') {
        dispatch(getPageDetailReq(pageId));
      } else {
        dispatch(getInfoMeReq());
      }
    }
  };
  const actionSubmit = () => {
    handleUpdateUserCredential();
  };

  const dispatch = useDispatch();

  return (
    <div
      style={{
        height: 60,
        width: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        backgroundColor: 'rgba(0,0,0,0.2)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0px 60px'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <i
          style={{ color: '#fff', fontWeight: 500 }}
          className="fa-solid fa-earth-americas"
        ></i>{' '}
        &nbsp;
        <Typography style={{ color: '#fff', fontSize: 17, fontWeight: 500 }}>
          Ảnh bìa sẽ hiển thị công khai
        </Typography>
      </div>

      {path !== PATHS.GROUP_CREATE && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <ButtonInherit
            label="Hủy"
            action={() => {
              dispatch(resetRequest());
            }}
          />
          <ButtonInherit
            label={!imageUpload.isLoading ? 'Cập nhật' : ''}
            style={{
              backgroundColor: buttonColor.backgroundColor,
              color: '#fff',
              '&:hover': {
                backgroundColor: '#176bd3'
              }
            }}
            action={() => {
              actionSubmit();
              dispatch(uploadFileBanner(true));
            }}
            loading={imageUpload.isLoading}
          />
        </div>
      )}
    </div>
  );
};

export default HeaderUploadBanner;
