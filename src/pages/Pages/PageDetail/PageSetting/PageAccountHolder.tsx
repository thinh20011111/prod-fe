import {
  Avatar,
  Box,
  Divider,
  ListItemAvatar,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React, { useEffect, useState } from 'react';

import { useDispatch } from 'react-redux';
import { boxShadow } from 'src/constants/styles';
import { getPageDetailReq } from 'src/store/action/socialPageAction';

import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import {
  getListAdminPage,
  updateAccountHolderApi
} from 'src/apis/socialPages.api';
import Button from 'src/components/Button/Button';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import RenderVerifiedUser from 'src/components/VerifiedUser/RenderVerifiedUser';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import RenderIdentityVerification from 'src/components/VerifiedUser/RenderIdentityVerification';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },

  wrapHeader: {
    borderRadius: 10,
    padding: '0px 20px 0px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'start',
    margin: 30,
    width: '100%'
  }
}));

const PageAccountHolder = (props: any) => {
  const classes = useStyles();
  const { id, pageInfo } = props;
  const dispatch = useDispatch();
  const [listAdmin, setListAdmin] = useState<any>([]);

  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [accountHolder, setAccountHolder] = React.useState<any>({});

  const handleChangeAccount = event => {
    setAccountHolder(event.target.value);
  };

  const handleSaveAccountHolder = async () => {
    try {
      const res = await updateAccountHolderApi(id, {
        account_holder_id: accountHolder.id
      });

      if (res.status === 200) {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Cập nhật chủ tài khoản thành công'
        });
        dispatch(getPageDetailReq(id));
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error.response.data.error
      });
    }
  };

  const fetchListAdminPage = async () => {
    let response = await getListAdminPage(id);
    if (response.status === 200 && response.data?.length) {
      let newData: any = response.data?.map((el: any) => ({
        id: el.target_account?.id,
        display_name: el.target_account.display_name,
        avatar: el.target_account.avatar_media,
        created_at: el.created_at,
        role: el.role,
        status: el.status,
        certified: el.target_account.certified,
        identity_verification: el.target_account.identity_verification
      }));
      setListAdmin(newData);
    }
  };

  useEffect(() => {
    if (id) {
      fetchListAdminPage();
    }
  }, [id]);
  return (
    <Box className={classes.root}>
      <Box
        className={classes.wrapHeader}
        sx={{ ...boxShadow, backgroundColor: 'background.primary' }}
      >
        <div
          style={{
            width: '100%',
            margin: '10px 0px 20px 0px'
          }}
        >
          <Typography
            variant="h6"
            fontSize={20}
            sx={{
              margin: '0 8px',
              width: '100%',
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <b>Chủ Tài khoản Trang</b>
          </Typography>
          <Divider />
        </div>
        <div style={{ marginTop: '0px', marginBottom: '20px', width: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Typography
              variant="body1"
              fontWeight={700}
              sx={{ margin: '10px 0px' }}
            >
              Chủ tài khoản của Trang
            </Typography>

            {pageInfo.account_holder?.certified ? (
              <Box
                sx={{
                  p: 1,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <Avatar
                  src={
                    pageInfo.account_holder?.avatar_media
                      ? pageInfo.account_holder?.avatar_media?.show_url ??
                        pageInfo.account_holder?.avatar_media?.preview_url
                      : avatarDefault
                  }
                  sx={{ width: 50, height: 50 }}
                />
                <Typography sx={{ fontWeight: '600', m: '0 4px 0px 8px' }}>
                  {pageInfo.account_holder.display_name}
                </Typography>
                <RenderVerifiedUser />
              </Box>
            ) : (
              <Box
                sx={{
                  p: 1,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <Avatar
                  src={
                    pageInfo.account_holder?.avatar_media
                      ? pageInfo.account_holder?.avatar_media?.show_url ??
                        pageInfo.account_holder?.avatar_media?.preview_url
                      : avatarDefault
                  }
                  sx={{ width: 50, height: 50 }}
                />
                <Typography sx={{ fontWeight: '600', m: '0 4px 0px 8px' }}>
                  {pageInfo?.account_holder?.display_name}
                </Typography>
                <RenderIdentityVerification />
              </Box>
            )}
            <Typography variant="caption" m="8px 8px 10px">
              Mỗi Trang sẽ được cấu hình một tài khoản, chỉ có Quản trị viên của
              Trang mới được chọn làm chủ tài khoản và tài khoản đó phải được
              Emso xác minh danh tính.
            </Typography>

            <Typography
              variant="body1"
              fontWeight={700}
              sx={{ margin: '10px 0px' }}
            >
              Cập nhật chủ tài khoản của Trang
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <FormControl
                sx={{
                  m: 1,
                  width: 500,
                  '& .MuiSelect-select': {
                    height: '48px !important'
                  }
                }}
              >
                <InputLabel id="demo-simple-select-label">
                  Cập nhật chủ tài khoản
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={accountHolder}
                  onChange={handleChangeAccount}
                  label="Cập nhật chủ tài khoản"
                  size="small"
                >
                  {listAdmin.map(admin => (
                    <MenuItem sx={{ height: 60 }} value={admin}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <ListItemAvatar sx={{ margin: '0 10px' }}>
                          <Avatar
                            sx={{
                              height: 50,
                              width: 50
                            }}
                            src={
                              admin?.avatar
                                ? admin.avatar?.show_url ??
                                  admin.avatar?.preview_url
                                : avatarDefault
                            }
                            alt="avatar"
                          />
                        </ListItemAvatar>
                        <Typography sx={{ fontWeight: '600', mr: 1 }}>
                          {admin.display_name}
                        </Typography>
                        {admin.certified && admin.identity_verification ? (
                          <RenderVerifiedUser />
                        ) : admin.identity_verification ? (
                          <RenderIdentityVerification />
                        ) : null}
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Button
                style={{ width: '100px', height: '46px', marginLeft: 'auto' }}
                label="Cập nhật"
                action={handleSaveAccountHolder}
              />
            </Box>
          </div>
        </div>
      </Box>
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </Box>
  );
};

export default PageAccountHolder;
