import { Box, Grid, IconButton, Tooltip, Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import Dexie from 'dexie';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  addObjectBlock,
  requestBadgeApi,
  updateCredentialsUser,
  getFriendUser,
  getDataCertificationApi
} from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogEditProfile from 'src/components/Dialog/DialogEditProfile/DialogEditProfile';
import DialogReport from 'src/components/Dialog/DialogReport';
import DialogSearch from 'src/components/Dialog/DialogSearch';
import ProfileCardImage from 'src/components/ProfileCardImage/Index';
import { PATHS } from 'src/constants/paths';

import AvatarBanner from 'src/components/Dialog/DialogEditProfile/AvatarBanner';
import DialogLayoutProfile from 'src/components/Dialog/DialogEditProfile/DialogLayoutProfile';
import HeaderFixed from 'src/components/Header/HeaderFixed';
import { getInfoMeReq } from 'src/store/action/userAction';

import { useRouteMatch } from 'react-router-dom';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import { getColorGradient } from 'src/helpers/common';

import {
  approveRequestFriendApi,
  cancelRequestFriendApi,
  deleteRequestFriendApi,
  followUser,
  requestFriendApi,
  unFollowUser,
  unFriendUser
} from 'src/apis/socialUser';

import VerifiedIcon from '@mui/icons-material/Verified';
import { useTheme } from '@mui/material/styles';
import axios from 'axios';
import {
  createDirectMessage,
  getSubscriptionRoom
} from 'src/apis/socialChat.apis';
import { useMatchMedia } from 'src/common/useMatchMedia';
import DialogCUMoment from 'src/components/Dialog/DialogCUMoment';
import DialogConfirmBlockUser from 'src/components/Dialog/DialogConfirmBlockUser';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import DialogVerifiedBadge from 'src/components/Dialog/DialogVerifiedBadge';
import HeaderUploadBanner from 'src/components/Header/HeaderUploadBanner';
import MenuAction from 'src/components/Menu';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import { buttonColor } from 'src/constants/styles';
import { resetRequest } from 'src/store/action/settingAction';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';
import { actionFriend } from 'src/store/action/socialUserAction';
import { getSubscription } from 'src/pages/Chat/functionChat';
import { saveListFriend } from 'src/store/action/saveUser';
const useStyles = makeStyles((theme: any) =>
  createStyles({
    root: {
      width: '100% !important',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative'
    },
    headerProfile: {
      // maxWidth: 1320,
      width: '100%'
    },
    avatar: {
      width: '168px !important',
      height: '168px !important',
      margin: '0px 20px',
      marginTop: -35,
      zIndex: 15,
      border: '5px solid #fff',
      cursor: 'pointer',
      backgroundColor: theme.palette.button.primary.hover
    },
    headerProfileDetail: {
      display: 'flex',
      alignItems: 'flex-end'
    },
    cardContent: {
      width: '70%',
      overflow: 'hidden',
      paddingLeft: '10px'
    },
    textName: {
      fontSize: '32px !important',
      fontWeight: '700 !important'
    },
    textOtherName: {
      fontSize: '32px !important'
    },
    profileMenu: {
      width: '95%',
      maxWidth: 1200,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    wrapAvatar: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      paddingBottom: 20,
      maxWidth: 1200,
      width: '95%',
      marginTop: '20px'
    },
    divAvatar: {
      position: 'relative'
    },
    wrapAvatarEdit: {
      position: 'absolute',
      bottom: '10%',
      left: '70%',
      zIndex: 20,
      backgroundColor: theme.palette.button.primary.hover,
      borderRadius: '50%'
    },
    textFriend: {
      display: 'flex',
      fontSize: '17px !important',
      color: '#65676B',
      fontWeight: '500 !important'
    },
    iconAvatar: {
      height: 40,
      width: 40,
      borderRadius: '50%',
      border: '2px solid #fff',
      marginLeft: -6,
      '&:hover': {
        cursor: 'pointer'
      }
    },
    iconAvatarMore: {
      height: 37,
      width: 37,
      borderRadius: '50%',
      marginLeft: -6,
      '&:hover': {
        cursor: 'pointer'
      },
      position: 'absolute',
      zIndex: 1000,
      top: 1.5,
      left: 1.5,
      backgroundColor: theme.palette.button.primary.hover,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    wrapButton: {
      width: '95%',
      maxWidth: '1200px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 60,
      borderRadius: 10,
      backgroundColor: theme.palette.mode === 'dark' ? '#323436' : '#d4d6dc1c',
      padding: '8px 12px'
    },
    lineClamp: {
      display: '-webkit-box',
      WebkitLineClamp: '1',
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    },
    tooltipVerified: {
      '& .MuiTooltip-tooltip': {
        fontSize: '14px !important'
      }
    },
    colorIconMedia: {
      color:
        theme.palette.mode === 'dark' ? '#fff !important' : '#000 !important'
    }
  })
);

const iconStyle = { fontSize: '20px' };

export default function Index({
  keyTab,
  setKeyTab,
  friendDataFilter,
  setFriendDataFilter,
  aboutUser,
  setAboutUser,
  handleInforUser,
  lifeEvents,
  type,
  setIsLoading,
  isLoading
}) {
  const classes = useStyles();
  const dispatch = useDispatch();
  const match: any = useRouteMatch();
  const userInfo = useSelector((state: any) => state?.userReducer);
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const meInfo = useSelector((state: any) => state.meReducer.info); /// second userInfor
  const buttonSocial = useSelector(
    (state: any) => state.userReducer.listSocial
  );
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );
  const [openAvatarEdit, setOpenAvatarEdit] = useState(false);
  const [keyTabAvatar, setKeyTabAvatar] = useState('');
  const [files, setFiles] = useState<any>([]);
  const isMobile = useMatchMedia('(min-width:500px)', true);
  const isResponsive = useMatchMedia('(max-width:999px)', true);
  const isButtonResolution = useMatchMedia('(min-width:910px)', true);
  const noneMobile = useMatchMedia('(min-width:410px)', true);
  const [openMoment, setOpenMoment] = useState<any>(false);
  const [updateBanner, setUpdateBanner] = useState<any>([]);
  const [openDialogVerified, setOpenDialogVerified] = useState<any>(false);
  const [description, setDescription] = useState<any>('');
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [openDialogConfirmBlockUser, setOpenDialogConfirmBlockUser] =
    useState<boolean>(false);
  const [textImgError, setTextImgError] = React.useState<string>('');
  const ReportInfo = useSelector(
    (state: any) => state.socialReportReducer.listReport
  );
  const [noti, setNoti] = useState<any>({
    code: 200,
    message: ''
  });
  const [isLoadingAction, setIsLoadingAction] = useState<any>(false);
  const [typeActionSelected, setTypeActionSelected] = useState<any>('');
  const [frameAvatar, setFrameAvatar] = React.useState<any>(null);
  const userReducer = useSelector((state: any) => state?.userReducer) ?? {};
  let { id }: any = userReducer?.infor ?? null;

  const responsiveRedux = useSelector((state: any) => state?.scrollReducer);
  const { marginRight, widthHeader, paddingRight } = responsiveRedux || {};

  const handleUpdateProfile = async data => {
    let response = await updateCredentialsUser(data);
    if (response.status === 200) {
      dispatch(getInfoMeReq());
      setUpdateBanner(true);
    }
    setUpdateBanner(false);
  };

  async function getFriendDataFilter(source) {
    let response = await getFriendUser(
      userReducer?.infor?.id,
      { limit: 9 },
      source
    );

    if (id) {
      let filterData = response.data.filter(friend => friend.id !== meInfo.id);

      setFriendDataFilter(filterData);
      dispatch(
        saveListFriend({
          friends: filterData,
          userId: userReducer?.infor?.id,
          userName: userReducer?.infor?.username
        })
      );
    }
  }
  React.useEffect(() => {
    const CancelToken = axios.CancelToken;
    const source = CancelToken.source();
    if (id) {
      getFriendDataFilter(source);
    }
  }, [id]);

  const handleAction = async type => {
    try {
      const CancelToken = axios.CancelToken;
      const source = CancelToken.source();

      let response;
      if (type === 'removeRequest') {
        response = await cancelRequestFriendApi(userInfo.infor.id);
      } else if (type === 'addFriend') {
        response = await requestFriendApi(userInfo.infor.id);
      } else if (type === 'delete') {
        response = await deleteRequestFriendApi(userInfo.infor.id);
      } else if (type === 'approve') {
        response = await approveRequestFriendApi(userInfo.infor.id);
      } else if (type === 'unFollow') {
        response = await unFollowUser(userInfo.infor.id);
      } else if (type === 'unFriend') {
        response = await unFriendUser(userInfo.infor.id);
      } else if (type === 'follow') {
        response = await followUser(userInfo.infor.id);
      }
      if (response.status === 200) {
        handleInforUser(userInfo.infor.id, source);
        dispatch(actionFriend('success'));
        setIsLoading(false);
        setOpenConfirm(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: renderTextAlert(type) ?? 'Đã được gửi.'
        });
        return () => {
          source.cancel('Operation canceled by the user.');
        };
      }
    } catch (err: any) {
      setIsLoadingAction(false);
      setOpenSnackbar(true);
      setNoti({
        code: err.response.status,
        message: 'Có lỗi xảy ra trong quá trình phản hồi.Vui lòng thử lại sau!'
      });
    }
  };

  const renderTextAlert = type => {
    if (type === 'delete') {
      return 'Đã từ chối lời mời kết bạn.';
    } else if (type === 'removeRequest') {
      return 'Đã hủy yêu cầu kết bạn.';
    } else if (type === 'approve') {
      return 'Đã chấp nhận lời mời kết bạn';
    } else if (type === 'addFriend') {
      return 'Đã gửi lời mời kết bạn.';
    } else if (type === 'unFollow') {
      return 'Đã hủy theo dõi.';
    } else if (type === 'unFriend') {
      return 'Đã hủy kết bạn.';
    } else if (type === 'follow') {
      return 'Đã follow.';
    }
  };

  const [openDialogEditProfile, setOpenDialogEditProfile] =
    React.useState(false);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [openConfirm, setOpenConfirm] = React.useState(false);
  const [displayHeader, setDisplayHeader] = React.useState(false);
  const [disableCertification, setDisableCertification] = React.useState(false);
  const [openDialogSearch, setOpenDialogSearch] = React.useState(false);
  const [openDialogReport, setOpenDialogReport] = useState<any>(false);
  const history = useHistory();
  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  const theme = useTheme();

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  let listMenu = [
    {
      key: 'unFollow',
      icon: 'fa-light fa-square-xmark',
      label: userInfo.infor?.relationships?.following
        ? 'Bỏ theo dõi'
        : 'Theo dõi',
      action: () => {
        handleAction(
          userInfo.infor?.relationships?.following ? 'unFollow' : 'follow'
        );
        handleCloseMenu();
      }
    },
    {
      key: 'unFriend',
      icon: 'fa-light fa-user-xmark',
      label: 'Hủy kết bạn',
      action: () => {
        setOpenConfirm(true);
        handleCloseMenu();
      }
    }
  ];
  const listOptions = [
    [
      {
        id: 'search',
        label: 'Tìm kiếm',
        icon: 'fa-light fa-magnifying-glass',
        styleIcon: iconStyle,
        action: () => {
          setOpenDialogSearch(true);
        },
        show: true
      },
      {
        id: 'story-note',
        label: 'Nhật ký hoạt động',
        icon: 'fa-light fa-list',
        styleIcon: iconStyle,
        action: () => {
          history.push('/diary/common');
        },
        show: true
      }
    ],
    [
      {
        id: 'setting',
        label: 'Cài đặt trang cá nhân',
        icon: 'fa-light fa-user-gear',
        styleIcon: iconStyle,
        action: () => {
          history.push('/settings/common');
        },
        show: true
      },
      {
        id: 'verified',
        label: !meInfo?.identity_verification
          ? 'Yêu cầu xác minh danh tính'
          : 'Yêu cầu huy hiệu xác minh',
        icon: 'fa-sharp fa-light fa-badge-check',
        styleIcon: iconStyle,
        action: () => {
          if (!meInfo?.identity_verification) {
            history.push('/settings/money');
          } else {
            setOpenDialogVerified(true);
          }
        },
        show: meInfo?.certified ? false : true,
        disabled: disableCertification
      }
    ]
  ];

  const handlePostUserBlock = async () => {
    let tempParams = {
      account_id: userInfo.infor.id
    };
    let response = await addObjectBlock('blocks', tempParams);
    if (response.status === 200) {
      history.push('/settings/block');
    }
  };

  const listOtherOptions = [
    [
      {
        id: 'follow',
        label: userInfo.infor?.relationships?.following
          ? 'Bỏ theo dõi'
          : 'Theo dõi',
        icon: 'fa-light fa-rectangle-history-circle-plus',
        styleIcon: iconStyle,
        action: () =>
          handleAction(
            userInfo.infor?.relationships?.following ? 'unFollow' : 'follow'
          )
      },
      {
        id: 'search',
        label: 'Tìm kiếm',
        icon: 'fa-light fa-magnifying-glass',
        styleIcon: iconStyle,
        action: () => {
          setOpenDialogSearch(true);
        }
      },
      {
        id: 'help-report',
        label: 'Tìm hỗ trợ hoặc báo cáo',
        icon: 'fa-light fa-square-info',
        styleIcon: iconStyle,
        action: () => {
          setOpenDialogReport(true);
        }
      },
      {
        id: 'block',
        label: 'Chặn',
        icon: 'fa-light fa-ban',
        styleIcon: iconStyle,
        action: () => {
          setOpenDialogConfirmBlockUser(true);
        }
      }
    ]
  ];

  const listButton: any = [
    {
      id: 'post',
      label: 'Bài viết',
      action: () => {
        setKeyTab({ id: 'post' });
        if (type) {
          history.push(`/friends/${type}/${match.params?.userId}`);
        } else {
          history.push(`/user/${match.params?.userId}`);
        }
      },
      minWidthShowTab: useMatchMedia('(min-width:540px)', true)
    },
    {
      id: 'intro',
      label: 'Giới thiệu',
      action: () => {
        setKeyTab({ id: 'intro' });
        if (type) {
          history.push(`/friends/${type}/${match.params?.userId}/intro`);
        } else {
          history.push(`/user/${match.params?.userId}/intro/about_overview`);
        }
      },
      minWidthShowTab: useMatchMedia('(min-width:640px)', true)
    },
    {
      id: 'member',
      label: 'Bạn bè',
      action: () => {
        setKeyTab({ id: 'member' });
        if (type) {
          history.push(`/friends/${type}/${match.params?.userId}/member`);
        } else {
          history.push(`/user/${match.params?.userId}/member`);
        }
      },
      minWidthShowTab: useMatchMedia('(min-width:740px)', true)
    },
    {
      id: 'file_albums',
      label: 'Ảnh',
      action: () => {
        setKeyTab({ id: 'file_albums' });
        if (type) {
          history.push(
            `/friends/${type}/${match.params?.userId}/file_albums/photos`
          );
        } else {
          history.push(`/user/${match.params?.userId}/file_albums/photos`);
        }
      },
      minWidthShowTab: useMatchMedia('(min-width:840px)', true)
    },
    {
      id: 'file_videos',
      label: 'Video',
      action: () => {
        setKeyTab({ id: 'file_videos' });
        if (type) {
          history.push(
            `/friends/${type}/${match.params?.userId}/file_videos/videos`
          );
        } else {
          history.push(`/user/${match.params?.userId}/file_videos/videos`);
        }
      },
      minWidthShowTab: useMatchMedia('(min-width:940px)', true)
    },
    {
      id: 'more',
      label: 'Xem thêm',
      icon: (
        <i className="fa-solid fa-caret-down" style={{ color: '#65676b' }}></i>
      ),
      minWidthShowTab: !useMatchMedia('(min-width:940px)', true)
    }
  ];

  const renderButton = () => {
    if (userInfo.infor?.relationships?.friendship_status === 'ARE_FRIENDS') {
      return (
        <div onClick={handleClick}>
          <ButtonInherit
            label="Bạn bè"
            icon={
              <i
                style={{ fontSize: 15 }}
                className="fa-solid fa-user-check"
              ></i>
            }
            color={buttonColor.backgroundColor}
          />
        </div>
      );
    } else if (
      userInfo.infor?.relationships?.friendship_status === 'OUTGOING_REQUEST'
    ) {
      return (
        <ButtonInherit
          label="Hủy yêu cầu"
          icon={
            <i style={{ fontSize: 15 }} className="fa-solid fa-user-xmark"></i>
          }
          color={buttonColor.backgroundColor}
          action={() => {
            handleAction('removeRequest');
            setIsLoading(true);
            dispatch(actionFriend('reset'));
          }}
          loading={isLoading}
        />
      );
    } else if (
      userInfo.infor?.relationships?.friendship_status === 'CAN_REQUEST'
    ) {
      return (
        <ButtonInherit
          label="Thêm bạn bè"
          icon={
            <i style={{ fontSize: 15 }} className="fa-solid fa-user-plus"></i>
          }
          color={buttonColor.backgroundColor}
          action={() => {
            handleAction('addFriend');
            setIsLoading(true);
            dispatch(actionFriend('reset'));
          }}
          loading={isLoading}
        />
      );
    }
  };

  const fetchDataCertification = async () => {
    const res: any = await getDataCertificationApi();
    if (res.status === 200)
      setDisableCertification(
        res.data.status === 'pending' || res.data.status === 'approved'
      );
  };

  const bgColor = React.useMemo(() => {
    if (meInfo && Object.keys(meInfo).length) {
      let color = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : meInfo.banner?.meta?.original?.average_color,
        theme
      );
      return color;
    }
  }, [meInfo, imageUpload, theme]);

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 600) {
        setDisplayHeader(true);
      } else if (currentScrollY <= 600) {
        setDisplayHeader(false);
      }
    };
    fetchDataCertification();

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (
      imageUpload?.hrefCurrent &&
      imageUpload?.hrefCurrent !== window.location.href
    ) {
      dispatch(resetRequest());
    }
  }, [imageUpload?.hrefCurrent]);
  const rocketId = useSelector((state: any) => state.meReducer.info).id || '';
  const handleChatNow = async () => {
    try {
      const existsPopup = listPopupChat.find(el =>
        el.conversation.rid.includes(userInfo?.infor.id)
      );
      if (!existsPopup) {
        const response = await createDirectMessage(userInfo?.infor?.acct);

        if (response.status === 200) {
          const roomId = JSON.parse(response.data.message).result.rid;

          const res = await getSubscriptionRoom(roomId);
          dispatch(selectedUserBoxChat(res.data.subscription));
        }
      }
    } catch (error) {}
  };

  const requestBadge = async () => {
    try {
      let res = await requestBadgeApi({
        description: description
      });
      if (res.status === 200) {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Đã gửi yêu cầu xác minh. Vui lòng chờ tối đa 7 ngày'
        });
        setOpenDialogVerified(false);
        setDisableCertification(true);
        setIsLoading(false);
      }
    } catch (err: any) {
      setIsLoading(false);
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: err.response.data.error
      });
    }
  };

  return userInfo?.failed === true ? (
    <SocialEmptyLayout
      icon="fa-light fa-link"
      primaryText="Trang này không hiển thị"
      secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
        bạn đang cố mở có chính xác không."
    />
  ) : (
    <Box
      className={classes.root}
      sx={{ backgroundColor: 'background.primary' }}
    >
      {Object.keys(imageUpload).length && imageUpload?.id ? (
        <HeaderUploadBanner />
      ) : null}
      <Box
        className={classes.headerProfile}
        style={{ justifyContent: isButtonResolution ? 'center' : 'start' }}
        id="scroll-top"
        sx={{ backgroundColor: 'background.primary' }}
      >
        <ProfileCardImage
          profile={
            updateBanner && userInfo.infor?.username === meInfo?.username
              ? meInfo
              : match.params?.userId === userInfo.infor?.id ||
                match.params?.userId === userInfo.infor?.username
              ? userInfo.infor
              : match.params?.userId === meInfo?.id ||
                match.params?.userId === meInfo?.username
              ? meInfo
              : {}
          }
          page="user"
          action={handleUpdateProfile}
          bgColor={bgColor}
          loadingCard={imageUpload?.loading ? true : false}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: isButtonResolution ? 'center' : 'start'
          }}
        >
          <div
            className={classes.wrapAvatar}
            style={{
              flexDirection: isButtonResolution ? 'row' : 'column',
              justifyContent: isButtonResolution ? 'space-between' : 'start',
              alignItems: isButtonResolution ? 'end' : 'start',
              paddingLeft: isButtonResolution ? '0px' : '20px',
              paddingBottom: '30px',
              flexWrap: 'wrap'
            }}
          >
            <div
              className={classes.headerProfileDetail}
              style={{
                flexDirection: isMobile ? 'row' : 'column',
                width: isMobile ? undefined : '100%',
                alignItems: isMobile ? 'flex-end' : 'center'
              }}
            >
              <div
                className={classes.divAvatar}
                style={{
                  justifyContent: isMobile ? 'start' : 'center'
                }}
              >
                <AvatarSocial
                  type="avatar-user"
                  avatarObj={
                    userInfo.infor?.avatar_media ?? {
                      ...userInfo.infor?.avatar_media,
                      frame: null,
                      show_url: meInfo?.avatar_static
                    }
                  }
                  style={{
                    width: 168,
                    height: 168,
                    margin: '-35px 20px 0px 0px'
                  }}
                />
                {meInfo?.id === userInfo.infor?.id && (
                  <div className={classes.wrapAvatarEdit}>
                    <IconButton
                      onClick={() => setOpenAvatarEdit(true)}
                      aria-label="camera"
                      className={classes.colorIconMedia}
                    >
                      <i className="fas fa-camera-alt"></i>
                    </IconButton>
                  </div>
                )}
              </div>
              <div
                className={classes.cardContent}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isMobile ? 'start' : 'center'
                }}
              >
                <Typography
                  className={classes.textName}
                  variant="h4"
                  style={{ textAlign: isMobile ? 'start' : 'center' }}
                >
                  {!!userInfo.infor.display_name
                    ? userInfo.infor.display_name
                    : userInfo.infor.username}{' '}
                  {userInfo.infor.certified ? (
                    <Tooltip
                      placement="top-start"
                      title="Emso đã xác nhận tài khoản này đã được xác minh danh tính và có tác động tích cực đến cộng đồng"
                      arrow
                      sx={{
                        '& .MuiTooltip-tooltip': {
                          fontSize: '14px',
                          padding: '10px'
                        }
                      }}
                    >
                      <VerifiedIcon
                        // titleAccess="Tài khoản đã xác minh"
                        fontSize="small"
                        sx={{
                          color: buttonColor.backgroundColor,
                          '&:hover': {
                            color: buttonColor.backgroundColor
                          }
                        }}
                      />
                    </Tooltip>
                  ) : null}
                  {!userInfo.infor.certified &&
                  userInfo.infor.identity_verification ? (
                    <Tooltip
                      placement="top-start"
                      title="Emso đã xác nhận tài khoản này đã được xác minh danh tính"
                      arrow
                    >
                      <VerifiedIcon
                        fontSize="small"
                        viewBox="0 -2 24 24"
                        sx={{
                          color: 'hsla(0, 0%, 50%)',
                          fontSize: '14px',
                          '&:hover': {
                            color: 'hsla(0, 0%, 60%)'
                          }
                        }}
                      />
                    </Tooltip>
                  ) : null}
                  {userInfo.infor.certified ? <br /> : null}
                  {aboutUser?.general_information?.other_name && (
                    <span style={{ fontSize: '28px', fontWeight: 'normal' }}>
                      (
                      {aboutUser.general_information.other_name?.length > 25
                        ? `${aboutUser.general_information.other_name.slice(
                            0,
                            25
                          )}...`
                        : aboutUser.general_information.other_name}
                      )
                    </span>
                  )}
                </Typography>
                <Typography
                  className={classes.textFriend}
                  style={{ textAlign: isMobile ? 'start' : 'center' }}
                >
                  {userInfo.infor?.friends_count} bạn bè
                  {userInfo.infor?.relationships?.mutual_friend_count ? (
                    <Typography
                      className={classes.textFriend}
                      sx={{ marginLeft: '5px' }}
                    >
                      • {userInfo.infor.relationships.mutual_friend_count} bạn
                      chung
                    </Typography>
                  ) : (
                    ''
                  )}
                </Typography>
                <Grid container>
                  {friendDataFilter?.map((el: any, index) => (
                    <React.Fragment key={index}>
                      <AvatarSocial
                        type="feed"
                        avatarObj={el?.avatar_media}
                        style={{
                          width: 32,
                          height: 32,
                          marginLeft: '-3px',
                          display: 'inline-block',
                          cursor: 'pointer'
                        }}
                        isPopup
                        object={el}
                      />
                    </React.Fragment>
                  ))}
                </Grid>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end'
              }}
            >
              {meInfo?.id === userInfo.infor?.id ? (
                <div
                  style={{
                    display: 'flex',
                    margin: isButtonResolution ? 0 : '12px 20px 12px 0px',
                    flexDirection: noneMobile ? 'row' : 'column'
                  }}
                >
                  <IconButtonOptions
                    style={{
                      width: '130px',
                      backgroundColor: buttonColor.backgroundColor,
                      color: '#fff',
                      '&:hover': {
                        backgroundColor: 'rgb(125 114 223)'
                      },
                      padding: 0,
                      margin: noneMobile ? '0px 5px' : '6px 0px'
                    }}
                    name={'Thêm mới'}
                    styleNameButton={{
                      color: '#fff'
                    }}
                    startIcon={'fa-solid fa-circle-plus'}
                    startIconStyle={{ fontSize: 16, margin: '0px 6px 0px 0px' }}
                    openPopup={true}
                    stylePopup={{ marginTop: '10px' }}
                    styleListMenu={{ width: '290px' }}
                    options={[
                      [
                        {
                          id: 'moment',
                          label: 'Khoảnh khắc',
                          action: () => setOpenMoment(true)
                        }
                        // {
                        //   id: 'delete_button',
                        //   label: 'Nhật ký (Story)'
                        // }
                      ]
                    ]}
                  />
                  <ButtonInherit
                    label="Chỉnh sửa trang cá nhân"
                    icon={
                      <i className="fa fa-pen" style={{ fontSize: '16px' }}></i>
                    }
                    action={() => {
                      setOpenDialogEditProfile(true);
                    }}
                    style={{
                      marginRight: 0,
                      padding: '5px 10px'
                    }}
                  />
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {renderButton()}
                  <ButtonInherit
                    label="Nhắn tin"
                    style={{ marginRight: 0 }}
                    icon={<i className="fa-brands fa-facebook-messenger"></i>}
                    action={handleChatNow}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </Box>
      {userInfo.infor?.relationships?.friendship_status ===
      'INCOMING_REQUEST' ? (
        <Box className={classes.wrapButton}>
          <Typography style={{ fontSize: 17, fontWeight: 500 }}>
            {userInfo.infor?.display_name ?? userInfo.infor?.username} đã gửi
            lời mời kết bạn
          </Typography>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <ButtonInherit
              action={() => {
                handleAction('approve');
                setIsLoadingAction(true);
                setTypeActionSelected('approve');
              }}
              color={buttonColor.backgroundColor}
              label="Chấp nhận lời mời"
              loading={
                isLoadingAction && typeActionSelected === 'approve'
                  ? true
                  : false
              }
            />
            <ButtonInherit
              action={() => {
                handleAction('delete');
                setIsLoadingAction(true);
                setTypeActionSelected('delete');
              }}
              style={{ marginRight: 0 }}
              label="Xóa lời mời"
              loading={
                isLoadingAction && typeActionSelected === 'delete'
                  ? true
                  : false
              }
            />
          </div>
        </Box>
      ) : null}
      <div className={classes.profileMenu}>
        <SocialHeaderTab
          keyTab={keyTab}
          setKeyTab={setKeyTab}
          listButton={listButton}
        />

        <div>
          <IconButtonOptions
            icon={
              <i
                style={{ fontSize: '16px', fontWeight: '500' }}
                className="fa-solid fa-ellipsis"
              ></i>
            }
            openPopup={true}
            style={{ margin: '0px 0px 0px 7px' }}
            options={
              userInfo.infor?.id === meInfo?.id
                ? listOptions.map(options =>
                    options?.filter(option => option.show)
                  )
                : listOtherOptions
            }
          />
        </div>
      </div>
      {displayHeader && (
        <HeaderFixed
          type="user"
          style={{
            paddingRight: paddingRight,
            width: isResponsive
              ? '100%'
              : isMobile
              ? match.path === PATHS.FRIEND
                ? 'calc(100% - 360px)'
                : 'calc(100% - 50px)'
              : '100%'
          }}
          styleRoot={{ maxWidth: '1200px' }}
          listOptions={listOptions}
          listOtherOptions={listOtherOptions}
        />
      )}
      {openDialogEditProfile && (
        <DialogEditProfile
          open={openDialogEditProfile}
          setOpen={setOpenDialogEditProfile}
          aboutUser={aboutUser}
          setAboutUser={setAboutUser}
          lifeEvents={lifeEvents}
          buttonSocial={buttonSocial}
        />
      )}
      {openAvatarEdit && (
        <DialogLayoutProfile
          open={openAvatarEdit}
          handleClose={() => {
            setOpenAvatarEdit(false);
            setKeyTabAvatar('');
            setFiles([]);
          }}
          title="Cập nhật ảnh đại diện"
          keyTab={keyTabAvatar}
          files={files}
          type="avatar"
          userInfo={userInfo}
          textImgError={textImgError}
          setTextImgError={setTextImgError}
          frameAvatar={frameAvatar}
          setFrameAvatar={setFrameAvatar}
          children={
            <AvatarBanner
              type="avatar"
              setKeyTabAvatar={setKeyTabAvatar}
              setFrameAvatar={setFrameAvatar}
              frameAvatar={frameAvatar}
              files={files}
              setFiles={setFiles}
              styleBox={{ padding: '0px 10px 10px' }}
              setTextImgError={setTextImgError}
              avatarObj={
                userInfo.infor?.avatar_media ?? {
                  ...userInfo.infor?.avatar_media,
                  frame: null,
                  show_url: meInfo?.avatar_static
                }
              }
            />
          }
        />
      )}
      {openConfirm && (
        <DialogConfirm
          open={openConfirm}
          handleClose={() => setOpenConfirm(false)}
          title={`Hủy kết bạn với ${userInfo.infor.display_name}`}
          text={`Bạn có chắc chắn muốn xóa ${userInfo.infor.display_name} khỏi danh sách bạn bè không?`}
          labelButton="Xác nhận"
          action={() => {
            handleAction('unFriend');
          }}
          setLoading={setIsLoading}
          loading={isLoading}
        />
      )}
      {openMoment && (
        <DialogCUMoment
          open={openMoment}
          setOpen={setOpenMoment}
          handleClose={() => setOpenMoment(false)}
        />
      )}
      {anchorEl && (
        <MenuAction
          anchorEl={anchorEl}
          openPopper={openPopper}
          setOpenPopper={setOpenPopper}
          handleCloseMenu={handleCloseMenu}
          listMenu={listMenu}
        />
      )}
      {openDialogSearch && (
        <DialogSearch
          open={openDialogSearch}
          setOpen={setOpenDialogSearch}
          avatar={
            userInfo?.infor.avatar_media
              ? userInfo?.infor?.avatar_media.show_url
              : meInfo?.avatar_static
          }
          userDisplayName={
            userInfo?.infor?.display_name ?? userInfo?.infor?.username
          }
          user={userInfo?.infor}
          type="user"
        />
      )}
      {openDialogVerified && (
        <DialogVerifiedBadge
          open={setOpenDialogVerified}
          handleClose={() => {
            setOpenDialogVerified(false);
            setIsLoading(false);
          }}
          titleDialog={`Gửi yêu cầu xác minh Trang cá nhân`}
          labelButton="Gửi"
          label="Mô tả yêu cầu"
          placeholder="Mô tả 2 bài báo gần nhất hoặc các thông tin cần thiết"
          description={description}
          setDescription={setDescription}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          action={() => {
            requestBadge();
          }}
        />
      )}
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
      {openDialogReport && (
        <DialogReport
          open={openDialogReport}
          handleClose={() => setOpenDialogReport(false)}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo tài khoản'}
          headerSubText={'Bạn có thể báo cáo tài khoản sau khi chọn vấn đề.'}
          listCategoriesReport={ReportInfo}
          accountReport={userInfo?.infor}
          typeReport={'account'}
          // typeReport={typeReport}
        />
      )}
      {openDialogConfirmBlockUser && (
        <DialogConfirmBlockUser
          open={openDialogConfirmBlockUser}
          setOpen={setOpenDialogConfirmBlockUser}
          inforUserBlock={userInfo}
          handlePostUserBlock={handlePostUserBlock}
        />
      )}
    </Box>
  );
}
