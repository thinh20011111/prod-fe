import {
  Autocomplete,
  Avatar,
  Box,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { OutlinedInputProps } from '@mui/material/OutlinedInput';
import { styled } from '@mui/material/styles';
import { TextFieldProps } from '@mui/material/TextField';
import { makeStyles } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import { useDispatch, useSelector } from 'react-redux';
import { searchFriendUser } from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import { boxShadow } from 'src/constants/styles';
import { getPageDetailReq } from 'src/store/action/socialPageAction';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import { useHistory } from 'react-router-dom';
import {
  changeRoleManagePageApi,
  getListAdminPage,
  inviteManagePage,
  updateDeleteInviteManagePage
} from 'src/apis/socialPages.api';
import SnackbarSocial from 'src/components/Snackbar/SnackbarSocial';
import Loading from 'src/components/Loading/Loading';

const RedditTextField = styled((props: TextFieldProps) => (
  <TextField
    InputProps={{ disableUnderline: true } as Partial<OutlinedInputProps>}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiFilledInput-root': {
    border: '1px solid #e2e2e1',
    overflow: 'hidden',
    borderRadius: 4,
    backgroundColor: theme.palette.mode === 'light' ? '#ffffff' : '#c41f1f',
    transition: theme.transitions.create([
      'border-color',
      'background-color'
      // 'box-shadow'
    ]),
    '&:hover': {
      backgroundColor: 'transparent'
    },
    '&.Mui-focused': {
      backgroundColor: 'transparent',
      // boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 2px`,
      borderColor: theme.palette.primary.main
    }
  }
}));

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 20,
    padding: '10px 10px 0px 10px'
  },
  wrapHeader: {
    borderRadius: 10,
    padding: '0px 20px 0px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'start',
    margin: 30,
    width: '100%'
  },
  textHelp: {
    color: '#65676b',
    fontSize: 11,
    fontFamily: 'inherit'
  },
  noOptionsText: {
    fontSize: '15px',
    margin: '5px',
    display: 'flex',
    justifyContent: 'center',
    color: '#8a8d91'
  }
}));

const PageAdminRoles = (props: any) => {
  const classes = useStyles();
  const { id, pageInfo } = props;
  const dispatch = useDispatch();
  const history = useHistory();
  const [idOptionRole, setIdOptionRole] = useState<any>('admin');
  const [idOptionRoleDialog, setIdOptionRoleDialog] = useState<any>('admin');
  const [newRole, setNewRole] = useState<any>(null);
  const [friendOptions, setFriendOptions] = useState<any>([]);
  const [listAdmin, setListAdmin] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chooseUser, setChooseUser] = useState<any>(null);
  const [openDialogAccept, setOpenDialog] = useState<any>(false);
  const [loading, setLoading] = useState<any>(false);
  const [loadingUpdate, setLoadingUpdate] = useState<boolean>(false);
  const [openDialogEditManageRole, setOpenDialogEditManageRole] =
    useState<any>(null);
  const [userSelected, setUserSelected] = useState<any>(null);
  const meInfo = useSelector((state: any) => state?.meReducer.info);

  const [openSnackbar, setOpenSnackbar] = useState<boolean>(false);
  const [noti, setNoti] = useState<any>({
    code: 200,
    message: ''
  });
  const optionRoles = [
    {
      id: 'admin',
      label: 'Quản trị viên',
      action: () => setIdOptionRole('admin'),
      checkbox: true,
      helpText:
        'Có thể quản lý tất cả khía cạnh của Trang. Họ có thể đăng và gửi tin nhắn với tư cách Trang, trả lời và xóa bình luận trên Trang, tạo quảng cáo, xem những ai tạo bài viết hoặc bình luận, xem thông tin chi tiết và chỉ định vai trò trên Trang.'
    },
    {
      id: 'moderator',
      label: 'Người kiểm duyệt',
      action: () => setIdOptionRole('moderator'),
      checkbox: true,
      helpText:
        'Có thể gửi tin nhắn với tư cách Trang, trả lời và xóa bình luận trên Trang, tạo quảng cáo, xem những ai tạo bài viết hoặc bình luận và xem thông tin chi tiết.'
    }
  ];
  const optionRolesEdit = [
    {
      id: 'owner',
      label: 'Quản trị viên - Chủ sở hữu',
      action: () => setIdOptionRole('owner'),
      checkbox: true,
      helpText:
        'Có thể quản lý tất cả khía cạnh của Trang. Họ có thể đăng và gửi tin nhắn với tư cách Trang, trả lời và xóa bình luận trên Trang, tạo quảng cáo, xem những ai tạo bài viết hoặc bình luận, xem thông tin chi tiết và chỉ định vai trò trên Trang.'
    },
    {
      id: 'admin',
      label: 'Quản trị viên',
      action: () => setIdOptionRole('admin'),
      checkbox: true,
      helpText:
        'Có thể quản lý tất cả khía cạnh của Trang. Họ có thể đăng và gửi tin nhắn với tư cách Trang, trả lời và xóa bình luận trên Trang, tạo quảng cáo, xem những ai tạo bài viết hoặc bình luận, xem thông tin chi tiết'
    },
    {
      id: 'moderator',
      label: 'Người kiểm duyệt',
      action: () => setIdOptionRole('moderator'),
      checkbox: true,
      helpText:
        'Có thể gửi tin nhắn với tư cách Trang, trả lời và xóa bình luận trên Trang, tạo quảng cáo, xem những ai tạo bài viết hoặc bình luận và xem thông tin chi tiết.'
    }
  ];

  const optionRolesEditHeader = [
    {
      id: 'admin',
      label: 'Quản trị viên',
      action: () => setIdOptionRoleDialog('admin'),
      checkbox: true,
      helpText:
        'Có thể quản lý tất cả khía cạnh của Trang. Họ có thể đăng và gửi tin nhắn với tư cách Trang, trả lời và xóa bình luận trên Trang, tạo quảng cáo, xem những ai tạo bài viết hoặc bình luận, xem thông tin chi tiết'
    },
    {
      id: 'moderator',
      label: 'Người kiểm duyệt',
      action: () => setIdOptionRoleDialog('moderator'),
      checkbox: true,
      helpText:
        'Có thể gửi tin nhắn với tư cách Trang, trả lời và xóa bình luận trên Trang, tạo quảng cáo, xem những ai tạo bài viết hoặc bình luận và xem thông tin chi tiết.'
    }
  ];
  const fetchFriendUser = _.debounce(async keyword => {
    let response = await searchFriendUser(meInfo?.id, {
      keyword: keyword === '' ? ' ' : keyword,
      excluded_invitation_page: id
    });
    if (response.status === 200) {
      setFriendOptions(response.data?.data);
    }
  }, 500);

  const fetchListAdminPage = async () => {
    let response = await getListAdminPage(id);
    if (response.status === 200) {
      if (response.data.length) {
        let newData: any = response.data?.map((el: any) => ({
          id: el.target_account?.id,
          display_name: el.target_account.display_name,
          avatar: el.target_account?.avatar_media,
          created_at: el.created_at,
          role: el.role,
          status: el.status
        }));
        setListAdmin(newData);
      }
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      setIsLoading(true);
      fetchListAdminPage();
    }
  }, [id]);

  const handleInviteManagePage = async () => {
    try {
      let response = await inviteManagePage(id, {
        target_account_id: newRole?.id,
        role:
          pageInfo?.page_purpose === 'page_content'
            ? idOptionRoleDialog
            : idOptionRole
      });
      if (response.status === 200) {
        const data = response.data;
        setOpenDialog(false);
        setLoading(false);
        setFriendOptions([]);
        setNewRole(null);
        setListAdmin(prev => [...prev, { ...data, ...data.target_account }]);
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error?.response?.data?.error
      });
      console.log(error);
    }
  };

  const handleDeclineInvite = async () => {
    try {
      let response = await updateDeleteInviteManagePage(
        id,
        chooseUser,
        'delete'
      );
      if (response.status === 200) {
        setListAdmin(prev => prev.filter(item => item.id !== chooseUser));
        handleClose();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteRoleManage = async () => {
    try {
      if (
        userSelected?.id === meInfo?.id &&
        openDialogEditManageRole === 'remove'
      ) {
        setOpenSnackbar(true);
        setNoti({
          code: 400,
          message: 'Bạn không thể tự gỡ quyền của chính mình'
        });
        return;
      } else if (
        userSelected.role === 'admin' &&
        pageInfo?.page_relationship?.role === 'admin' &&
        openDialogEditManageRole === 'remove'
      ) {
        setOpenSnackbar(true);
        setNoti({
          code: 400,
          message: 'Bạn không thể gỡ quyền quản trị viên'
        });
        return;
      }

      const method = openDialogEditManageRole === 'remove' ? 'DELETE' : 'PATCH';
      const params =
        openDialogEditManageRole === 'remove'
          ? null
          : {
              role: idOptionRole
            };

      let response = await changeRoleManagePageApi(
        id,
        userSelected?.id,
        method,
        params
      );

      if (response.status === 200) {
        if (openDialogEditManageRole === 'remove') {
          setListAdmin(prev =>
            prev.filter(item => item.id !== userSelected?.id)
          );
        } else {
          setListAdmin(prev => {
            return prev.map(item =>
              item.id === userSelected.id
                ? {
                    ...item,
                    role: idOptionRole
                  }
                : item
            );
          });
        }
        dispatch(getPageDetailReq(id));
        await fetchListAdminPage();
        if (userSelected?.id === meInfo?.id) {
          history.push(
            `/page/${pageInfo?.username ? pageInfo.username : pageInfo.id}`
          );
        }
      }
      handleClose();
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error?.response?.data?.error
      });
    }
  };

  const handleClose = () => {
    setOpenDialog(false);
    setOpenDialogEditManageRole(null);
    setUserSelected(null);
    setLoading(false);
    setIsLoading(false);
  };

  const renderButtonOptionRole = () => {
    return (
      <IconButtonOptions
        name={optionRoles.find((el: any) => el.id === idOptionRole)?.label}
        icon={
          <i
            style={{ fontSize: '16px' }}
            className="fa-solid fa-caret-down"
          ></i>
        }
        openPopup={true}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '155px'
        }}
        options={[optionRoles]}
        styleNameButton={{
          fontSize: '14px',
          color: 'text.primary'
        }}
        styleText={{ alignItems: 'center' }}
        optionCheckDefault={1}
      />
    );
  };

  const renderOptionRoleEditPageContent = () => {
    return (
      <IconButtonOptions
        name={optionRolesEdit.find((el: any) => el.id === idOptionRole)?.label}
        icon={
          <i
            style={{ fontSize: '16px' }}
            className="fa-solid fa-caret-down"
          ></i>
        }
        openPopup={true}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '245px'
        }}
        styleListMenu={{ width: '245px' }}
        options={[optionRolesEdit]}
        styleNameButton={{
          fontSize: '14px',
          color: 'text.primary'
        }}
        styleText={{ alignItems: 'center' }}
      />
    );
  };

  const renderOptionRoleEditPageContentHeader = () => {
    return (
      <IconButtonOptions
        name={
          optionRolesEditHeader.find((el: any) => el.id === idOptionRoleDialog)
            ?.label
        }
        icon={
          <i
            style={{ fontSize: '16px' }}
            className="fa-solid fa-caret-down"
          ></i>
        }
        openPopup={true}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '245px'
        }}
        styleListMenu={{ width: '245px' }}
        options={[optionRolesEditHeader]}
        styleNameButton={{
          fontSize: '14px',
          color: 'text.primary'
        }}
        styleText={{ alignItems: 'center' }}
      />
    );
  };

  const renderItemRole = el => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <ListItem
          secondaryAction={
            <div style={{ display: 'flex' }}>
              {el.status === 'pending' ? null : (
                <ButtonInherit
                  disabled={el?.id === meInfo?.id || el?.role === 'owner'}
                  action={() => {
                    setOpenDialogEditManageRole('remove');
                    setUserSelected(el);
                  }}
                  label={'Gỡ'}
                  style={{ fontSize: 14 }}
                />
              )}
              <ButtonInherit
                disabled={el?.id === meInfo?.id || el?.role === 'owner'}
                label={
                  el.status === 'pending' ? 'Hủy lời mời' : 'Chỉnh sửa vai trò'
                }
                style={{ fontSize: 14 }}
                action={() => {
                  if (el.status === 'pending') {
                    setOpenDialog('declineInvited');
                    setChooseUser(el.id);
                  } else {
                    setOpenDialogEditManageRole(el.id);
                    setUserSelected(el);
                  }
                }}
              />
            </div>
          }
        >
          <ListItemAvatar sx={{ margin: '0 4px' }}>
            <Avatar
              sx={{ width: 50, height: 50 }}
              src={
                el?.avatar?.show_url ??
                el?.avatar?.preview_url ??
                el?.avatar_media?.show_url ??
                el?.avatar_media?.preview_url ??
                avatarDefault
              }
              alt="icons"
            />
          </ListItemAvatar>
          <ListItemText
            primary={
              <a style={{ fontWeight: '600' }}>
                {el.display_name ?? el?.account_holder?.display_name}
              </a>
            }
            secondary={
              <div style={{ display: 'flex', alignItems: 'end' }}>
                <Typography variant="caption">
                  {el.role === 'owner'
                    ? 'Quản trị viên - Chủ sở hữu'
                    : el.role === 'admin' ||
                      el?.page_relationship?.role === 'admin'
                    ? 'Quản trị viên'
                    : 'Kiểm duyệt viên'}
                </Typography>
                {el.status === 'pending' && (
                  <Typography
                    variant="caption"
                    sx={{ color: 'red', marginLeft: '10px' }}
                  >
                    Đang chờ
                  </Typography>
                )}
              </div>
            }
          />
        </ListItem>
      </div>
    );
  };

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
              margin: '20px 0px 10px',
              width: '100%',
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <b>Vai trò trên Trang</b>
          </Typography>
          <Divider />
        </div>
        <div style={{ marginTop: '0px', marginBottom: '20px', width: '100%' }}>
          <Typography variant="body1" fontWeight={700} fontSize={18}>
            Chỉ định một vai trò mới trên Trang
          </Typography>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              margin: '10px 0px',
              width: '100%',
              padding: '0px 22px'
            }}
          >
            <Autocomplete
              noOptionsText={
                newRole ? null : (
                  <Typography className={classes.noOptionsText}>
                    Hãy nhập để tìm kiếm
                  </Typography>
                )
              }
              options={friendOptions}
              getOptionLabel={(optionId: any) =>
                friendOptions.find((option: any) => option?.id === optionId.id)
                  ?.display_name
              }
              renderOption={(props, option) => {
                return (
                  <Box component="li" {...props}>
                    <Avatar
                      src={
                        option?.avatar_media
                          ? option?.avatar_media?.show_url ??
                            option?.avatar_media.preview_url
                          : avatarDefault
                      }
                      alt=""
                    />
                    <Typography
                      sx={{ marginLeft: 1, fontSize: 15, fontWeight: 500 }}
                    >
                      {option.display_name}
                    </Typography>
                  </Box>
                );
              }}
              value={newRole}
              fullWidth
              size={'small'}
              forcePopupIcon={false}
              renderInput={params => (
                <RedditTextField
                  {...params}
                  style={{
                    minWidth: 220,
                    fontWeight: '700'
                  }}
                  InputProps={{
                    ...params.InputProps,
                    disableUnderline: true
                  }}
                  placeholder={'Nhập để tìm kiếm bạn bè'}
                  onChange={event => {
                    if (event.target.value) {
                      fetchFriendUser(event.target.value);
                    } else {
                      setFriendOptions([]);
                    }
                  }}
                />
              )}
              onChange={(_, value) => {
                setNewRole(value);
              }}
            />
            {pageInfo?.page_purpose === 'page_content'
              ? renderOptionRoleEditPageContentHeader()
              : renderButtonOptionRole()}
            <ButtonInherit
              label={'Thêm'}
              style={{ fontSize: 14, width: '66px' }}
              fullWidth={true}
              action={() => setOpenDialog('acceptInvite')}
              disabled={newRole ? false : true}
            />
          </div>
          <div style={{ margin: '0px 20px 12px 20px' }}>
            <Typography variant="caption">
              {pageInfo?.page_purpose === 'page_content'
                ? optionRolesEditHeader.find(
                    (el: any) => el.id === idOptionRoleDialog
                  )?.helpText
                : optionRoles.find((el: any) => el.id === idOptionRole)
                    ?.helpText}
            </Typography>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Typography
              variant="body1"
              fontWeight={700}
              sx={{ margin: '10px 0px' }}
            >
              Quản trị viên và người kiểm duyệt
            </Typography>
            <List sx={{ width: '100%', bgcolor: 'background.primary' }}>
              {isLoading ? (
                <Loading />
              ) : listAdmin.length ? (
                listAdmin.map((el: any) => renderItemRole(el))
              ) : (
                renderItemRole(pageInfo)
              )}
            </List>
          </div>
        </div>
      </Box>

      {openDialogAccept && (
        <DialogConfirm
          open={openDialogAccept}
          handleClose={handleClose}
          title={
            openDialogAccept === 'acceptInvite'
              ? 'Xác nhận lời mời'
              : 'Hủy yêu cầu'
          }
          text={
            openDialogAccept === 'acceptInvite'
              ? 'Bạn có chắc chắn muốn mời người này làm quản lý Trang'
              : 'Bạn có chắc chắn muốn hủy người này làm quản lý Trang'
          }
          action={() => {
            setLoading(true);
            if (openDialogAccept === 'acceptInvite') {
              handleInviteManagePage();
            } else {
              handleDeclineInvite();
            }
          }}
          labelButton="Xác nhận"
          loading={loading}
        />
      )}

      {openDialogEditManageRole && (
        <DialogConfirm
          open={openDialogEditManageRole}
          handleClose={handleClose}
          title={
            openDialogEditManageRole === 'remove'
              ? 'Gỡ vai trò trên Trang'
              : 'Chỉnh sửa vai trò trên Trang'
          }
          text={
            openDialogEditManageRole === 'remove'
              ? `Bạn có chắc chắn muốn gỡ vai trò ${
                  userSelected?.role && userSelected?.role === 'admin'
                    ? 'Quản trị viên'
                    : 'Người kiểm duyệt'
                } của ${userSelected?.display_name} trên Trang này?`
              : `Chỉnh sửa vai trò của ${userSelected?.display_name} trên Trang`
          }
          labelButton={openDialogEditManageRole === 'remove' ? 'Gỡ' : 'Lưu'}
          action={() => {
            handleDeleteRoleManage();
            setLoadingUpdate(true);
          }}
          styleDialogContent={{
            height: openDialogEditManageRole === 'remove' ? '' : '200px'
          }}
          contentDialog={
            openDialogEditManageRole === 'remove' ? null : (
              <div style={{ display: 'flex', padding: '5px 0px' }}>
                {pageInfo?.page_purpose === 'page_content'
                  ? renderOptionRoleEditPageContent()
                  : renderButtonOptionRole()}
                <Typography variant="caption">
                  {pageInfo?.page_purpose === 'page_content'
                    ? optionRolesEdit.find((el: any) => el.id === idOptionRole)
                        ?.helpText
                    : optionRoles.find((el: any) => el.id === idOptionRole)
                        ?.helpText}
                </Typography>
              </div>
            )
          }
        />
      )}

      {openSnackbar && (
        <SnackbarSocial
          setOpen={setOpenSnackbar}
          message={noti.message}
          code={noti.code}
          open={openSnackbar}
        />
      )}
    </Box>
  );
};

export default PageAdminRoles;
