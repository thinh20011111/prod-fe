import {
  Alert,
  Avatar,
  Box,
  CardMedia,
  Divider,
  Grid,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import Dexie from 'dexie';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  createRoomChatPage,
  getSubscriptionRoom
} from 'src/apis/socialChat.apis';
import {
  deleteGrowApi,
  postPaymentGrow,
  respondInvitationGrow,
  respondInvitationHostGrow
} from 'src/apis/socialGrow.api';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import ButtonOptions from 'src/components/Button/ButtonOptions';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import {
  default as DialogConfirmClose,
  default as DialogConfirmDelete
} from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvestmentProject from 'src/components/Dialog/DialogInvestmentProject';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogPayment from 'src/components/Dialog/DialogPayment';
import DialogPaymentDetail from 'src/components/Dialog/DialogPaymentDetail';
import DialogReportGrow from 'src/components/Dialog/DialogReportGrow';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import { discountData } from 'src/constants/common';
import { buttonColor, buttonColorHover } from 'src/constants/styles';
import { handleChatNow } from 'src/pages/Chat/functionChat';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';
import {
  getGrowDetailRequest,
  updateMoneyDonate
} from 'src/store/action/socialGrowAction';
import { notiSharePost } from 'src/store/action/socialPostAction';
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        [theme.breakpoints.up('xl')]: {
          width: '88%',
          maxWidth: '1180px'
        },
        [theme.breakpoints.down('xl')]: {
          width: '95%',
          maxWidth: 960
        },
        display: 'block'
      },
      header_profile_detail: {
        [theme.breakpoints.up('xl')]: {
          width: '100%'
        },
        [theme.breakpoints.down('xl')]: {
          width: '95%',
          maxWidth: 960
        },
        backgroundColor: 'transparent',
        padding: 10
      },
      gridItem: {
        height: '100%'
      },
      grid: {
        height: '100%'
      },
      nameGroup: { fontWeight: 'bold !important' },
      divInformation: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '8px 0px'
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
        backgroundColor: 'rgba(0,0,0,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      mediaPage: {
        maxWidth: '100%',
        width: '100%',
        paddingTop: '38.0488%',
        borderRadius:
          '0px 0px max(0px, min(8px, ((100vw - 4px) - 100%) * 9999)) max(0px, min(8px, ((100vw - 4px) - 100%) * 9999)) / 0px 0px 8px 8px'
      }
    }),
  { index: 1 }
);

interface Props {
  keyTab?: any;
  setKeyTab?: React.Dispatch<React.SetStateAction<any>> | any;
  id?: String;
  growInfo?: any;
  setOpenDialogShareToGroup?:
    | React.Dispatch<React.SetStateAction<boolean>>
    | any;
  setOpenDialogShareToFriend?:
    | React.Dispatch<React.SetStateAction<boolean>>
    | any;
  handleJoinGrow?: any;
  setOpenDialogShare?: React.Dispatch<React.SetStateAction<boolean>> | any;
  meInfo?: any;
  setShareTo?: React.Dispatch<React.SetStateAction<string>> | any;
  setOpenSnackbar?: React.Dispatch<React.SetStateAction<boolean>> | any;
  setNoti?: React.Dispatch<React.SetStateAction<any>> | any;
}

export default function Index(props: Props) {
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const theme: Theme = useTheme();
  const {
    keyTab,
    setKeyTab,
    id,
    growInfo,
    setOpenDialogShareToGroup,
    setOpenDialogShareToFriend,
    handleJoinGrow,
    setOpenDialogShare,
    meInfo,
    setShareTo,
    setOpenSnackbar,
    setNoti
  } = props;

  const isMobile = useMatchMedia('(min-width:639px)', true);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [openDialogReport, setOpenDialogReport] = useState<any>(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState<any>(false);
  const [checkDisable, setCheckDisable] = useState<any>(false);
  const [isOpenGrowProject, setIsOpenGrowProject] = useState<any>(false);
  const [anchorElPayment, setAnchorElPayment] =
    React.useState<HTMLButtonElement | null>(null);
  const [exchangeSelected, setExchangeSelected] = React.useState<any>(
    discountData[0]
  );
  const rocketId = useSelector((state: any) => state.meReducer.info).id || '';
  const [statusGrow, setStatusGrow] = React.useState<any>(null);
  const ReportInfo = useSelector(
    (state: any) => state.socialReportReducer.listReport
  );
  const [openDialogPaymentDetail, setOpenDialogPaymentDetail] =
    useState<any>(false);
  const [openDialogClose, setOpenDialogClose] = useState<any>(false);

  const check_admin_project = () => {
    // Check relation ship with project
    // Project create by user -> this user is admin
    // Project create by page => all admin and moderator of page is admin

    //create by user
    if (growInfo.project_relationship?.host_project) return true;

    //create by page
    if (growInfo?.page_owner) {
      if (growInfo?.page_owner?.page_relationship?.role === 'owner')
        return true;
      if (growInfo?.page_owner?.page_relationship?.role === 'admin')
        return true;
      if (growInfo?.page_owner?.page_relationship?.role === 'moderator')
        return true;
    }

    //else client
    return false;
  };

  const handleOpenPayment = e => {
    setAnchorElPayment(e);
  };
  const handleOpenGrowProject = e => {
    setIsOpenGrowProject(true);
  };

  const handleClose = () => {
    setOpenDialogReport(false);
  };

  const handlePaymentGrow = async (data: any) => {
    let response = await postPaymentGrow(data, growInfo?.id);
    if (response.status === 200) {
      setOpenSnackbar(true);
      setNoti({
        code: 200,
        message:
          response.data.source_transaction === 'donate_project'
            ? 'Ủng hộ dự án thành công!'
            : 'Đầu tư dự án thành công!'
      });
      dispatch(updateMoneyDonate(response.data.amount));
    }
  };

  const listButton: any = [
    {
      id: 'about',
      label: 'Giới thiệu',
      action: () => {
        setKeyTab('about');
        history.push(`/grow/${id}/about`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1100px)', true)
    },
    {
      id: 'discussion',
      label: 'Thảo luận',
      action: () => {
        setKeyTab('discussion');
        history.push(`/grow/${id}/discussion`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1200px)', true)
    },
    {
      id: 'faq',
      label: 'FAQ',
      action: () => {
        setKeyTab('faq');
        history.push(`/grow/${id}/faq`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1200px)', true)
    },
    {
      id: 'file',
      label: 'Ảnh',
      action: () => {
        setKeyTab('file');
        history.push(`/grow/${id}/file/photos`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1300px)', true)
    },
    {
      id: 'video',
      label: 'Video',
      action: () => {
        setKeyTab('video');
        history.push(`/grow/${id}/video`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1400px)', true)
    },
    {
      id: 'backer',
      label: (
        <Box sx={{ position: 'relative' }}>
          Danh sách người ủng hộ
          <Box
            sx={{
              position: 'absolute',
              right: -16,
              top: -15,
              background: '#F44336',
              width: growInfo?.backers_count > 99 ? '22px' : '20px',
              height: growInfo?.backers_count > 99 ? '22px' : '20px',
              borderRadius: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: growInfo?.backers_count > 99 ? '10px' : '11px',
              fontWeight: 600,
              color: '#fff'
            }}
          >
            {growInfo?.backers_count > 99 ? '99' : growInfo?.backers_count}
          </Box>
        </Box>
      ),
      action: () => {
        setKeyTab('backer');
        history.push(`/grow/${id}/backer`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1650px)', true)
    },
    {
      id: 'more',
      label: 'Xem thêm',
      icon: (
        <i className="fa-solid fa-caret-down" style={{ color: '#65676b' }}></i>
      ),
      minWidthShowTab: !useMatchMedia('(min-width:1610px)', true)
    }
  ];

  const listOtherAction = [
    [
      {
        id: 'copy_link',
        label: 'Link liên kết',
        icon: 'fa-solid fa-link',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          let currentLink = window.location.href;
          navigator.clipboard.writeText(currentLink);
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message: 'Sao chép liên kết thành công!'
          });
        }
      },
      {
        id: 'share_feed',
        label: 'Chia sẻ lên Bảng tin',
        icon: 'fa-light fa-pen-to-square',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => setOpenDialogShare(true)
      },
      {
        id: 'share_to_group',
        label: 'Chia sẻ lên nhóm',
        icon: 'fa-light fa-users',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          setShareTo('group');
          setOpenDialogShareToGroup(true);
        }
      },
      {
        id: 'share_to_page',
        label: 'Chia sẻ lên Trang',
        icon: 'fa-light fa-flag',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          setShareTo('page');
          setOpenDialogShareToGroup(true);
        }
      },
      {
        id: 'share_to_friend',
        label: 'Chia sẻ lên trang cá nhân của bạn bè',
        icon: 'fa-light fa-user-group',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          setShareTo('friend');
          setOpenDialogShareToFriend(true);
        }
      },
      !check_admin_project() && {
        id: 'report_grow',
        label: 'Báo cáo',
        icon: 'fa-light fa-flag',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          setOpenDialogReport(true);
        }
      }
    ]
  ];

  const listShareAction = [
    [
      {
        id: 'copy_grow',
        label: 'Sao chép dự án',
        icon: 'fa-light fa-copy',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          let originLocation = window.location.origin;
          navigator.clipboard.writeText(
            `${originLocation}/grow/${growInfo.id}/about`
          );
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message: 'Sao chép dự án thành công!'
          });
        },
        visiable: 'show'
      },

      {
        id: 'cancel_grow',
        label: 'Hủy dự án',
        icon: 'fa-light fa-xmark-large',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => setOpenDialogDelete(true),
        visiable: growInfo.status === 'approved' ? 'hide' : 'show'
      }
    ]
  ];

  let timeNow: any = new Date();
  let timeGrow: any = new Date(growInfo.due_date);

  const listOptions = [
    {
      id: 'donate',
      label: 'Ủng hộ',
      description:
        'Tặng quà để giúp phát triển dự án, lưu ý số coin đã ủng hộ sẽ không được hoàn lại.',
      action: e => {
        handleOpenPayment(e);
        setStatusGrow('donate_project');
      },
      disabled: timeNow - timeGrow > 0 ? true : false
    },
    {
      id: 'invest',
      label: 'Đầu tư',
      description:
        'Đầu tư cho dự án để hưởng những ưu đãi và lợi nhuận đã được cam kết',
      action: e => {
        handleOpenGrowProject(e);
      },
      disabled: timeNow - timeGrow > 0 ? true : false
    },
    {
      id: 'message',
      label: 'Nhắn tin',
      description:
        'Chúng tôi không chịu trách nhiệm khi nhà đầu tư liên hệ trực tiếp và đầu tư không thông qua nền tảng EMSO',
      action: () => {
        growInfo && growInfo.page_owner
          ? handleCreateChatPage()
          : handleChatNow(growInfo?.account, rocketId, dispatch);
      }
    }
  ];
  useEffect(() => {
    if (growInfo.status === 'approved' && timeNow - timeGrow < 0) {
      setCheckDisable(false);
    } else setCheckDisable(true);
  }, [timeGrow, timeNow, growInfo.status]);

  const handleDeleteGrow = async () => {
    try {
      let response = await deleteGrowApi(growInfo?.id);
      if (response.status === 200) {
        setIsLoadingDelete(false);
        setOpenDialogDelete(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Hủy dự án thành công'
        });
        setTimeout(() => {
          history.push('/grows/hosting?time=now');
        }, 500);
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setIsLoadingDelete(false);
      setOpenDialogDelete(false);

      setNoti({
        code: 400,
        message: error.response.data.error
      });
    }
  };

  const handleRespondInviteHost = async (typeResponse: any) => {
    let params = {
      status: typeResponse
    };
    try {
      let response = await respondInvitationHostGrow(growInfo.id, params);
      if (response.status === 200) {
        dispatch(
          notiSharePost({
            code: 200,
            msg:
              typeResponse === 'approved'
                ? 'Bạn đã đồng ý làm đồng tổ chức của dự án này!'
                : 'Từ chối thành công!'
          })
        );
        dispatch(getGrowDetailRequest(growInfo?.id));
      }
    } catch (error: any) {}
  };
  const handleRespondInvite = async (typeResponse: any) => {
    let params = {
      status: typeResponse
    };
    let response = await respondInvitationGrow(growInfo.id, params);
    if (response.status === 200) {
      dispatch(getGrowDetailRequest(growInfo?.id));
    }
  };

  const handleCreateChatPage = async () => {
    try {
      const prid = await growInfo?.page_owner.id;
      let response = await createRoomChatPage({ prid });
      if (response.status === 200) {
        const roomId = response.data.discussion?._id;
        const res = await getSubscriptionRoom(roomId);
        dispatch(selectedUserBoxChat(res.data.subscription));
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Box className={classes.root}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          {growInfo?.banner && (
            <CardMedia
              className={classes.mediaPage}
              image={growInfo?.banner?.url}
            />
          )}
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: growInfo?.banner ? '-38px' : '70px'
            }}
          >
            <Box className={classes.header_profile_detail}>
              <Grid
                className={classes.grid}
                sx={{ display: 'flex', flexDirection: 'column' }}
              >
                <Grid
                  container
                  item
                  xs={12}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: growInfo?.banner ? '100px' : '75px',
                    wordBreak: 'break-word'
                  }}
                >
                  <Typography variant="h4" className={classes.nameGroup}>
                    {growInfo?.title}
                  </Typography>
                </Grid>
                <Typography
                  sx={{
                    color: '#f3425f',
                    fontSize: 16,
                    marginTop: '12px',
                    fontWeight: 'bold'
                  }}
                  variant="h4"
                >
                  Thời gian gọi vốn từ:{' '}
                  {!!growInfo?.start_date &&
                    formatDateTimeToStringDateTime(
                      growInfo?.start_date,
                      true
                    )}{' '}
                  -{' '}
                  {!!growInfo?.due_date &&
                    formatDateTimeToStringDateTime(growInfo?.due_date, true)}
                </Typography>{' '}
                {growInfo?.project_relationship?.invitation_host_project && (
                  <Alert
                    sx={{
                      margin: '6px',
                      display: 'flex',
                      width: '100%',
                      alignItems: 'center'
                    }}
                    severity="info"
                    action={
                      <div style={{ width: '100%', display: 'flex' }}>
                        <ButtonInherit
                          label={'Từ chối'}
                          icon={
                            <i
                              style={{
                                color:
                                  theme.palette.mode === 'dark'
                                    ? '#fff'
                                    : '#000',
                                fontSize: 17
                              }}
                              className="fa-light fa-circle-x"
                            ></i>
                          }
                          style={{
                            width: '138.5px',
                            fontSize: 15
                          }}
                          action={() => handleRespondInviteHost('rejected')}
                        />
                        <ButtonCustom
                          label={'Xác nhận'}
                          icon={
                            <i
                              style={{ color: '#e7f3ff', fontSize: 17 }}
                              className="fa-light fa-circle-check"
                            ></i>
                          }
                          style={{
                            width: '138.5px',
                            fontSize: 15,
                            backgroundColor: buttonColor.backgroundColor,
                            color: '#e7f3ff'
                          }}
                          action={() => handleRespondInviteHost('approved')}
                        />
                      </div>
                    }
                  >
                    <Typography fontSize={15} fontWeight={500}>
                      Bạn được mời làm người đồng tổ chức dự án này.
                    </Typography>
                  </Alert>
                )}
                {growInfo?.project_relationship?.invitation_follow_project && (
                  <Alert
                    sx={{
                      margin: '6px',
                      display: 'flex',
                      width: '100%',
                      alignItems: 'center'
                    }}
                    severity="info"
                    action={
                      <div style={{ width: '100%', display: 'flex' }}>
                        <ButtonInherit
                          label={'Từ chối'}
                          icon={
                            <i
                              style={{
                                color:
                                  theme.palette.mode === 'dark'
                                    ? '#fff'
                                    : '#000',
                                fontSize: 17
                              }}
                              className="fa-light fa-circle-x"
                            ></i>
                          }
                          style={{
                            width: '138.5px',
                            fontSize: 15
                          }}
                          action={() => handleRespondInvite('rejected')}
                        />
                        <ButtonCustom
                          label={'Xác nhận'}
                          icon={
                            <i
                              style={{ color: '#e7f3ff', fontSize: 17 }}
                              className="fa-light fa-circle-check"
                            ></i>
                          }
                          style={{
                            width: '138.5px',
                            fontSize: 15,
                            backgroundColor: buttonColor.backgroundColor,
                            color: '#e7f3ff'
                          }}
                          action={() => handleRespondInvite('approved')}
                        />
                      </div>
                    }
                  >
                    <Typography fontSize={15} fontWeight={500}>
                      Bạn được mời quan tâm dự án này.
                    </Typography>
                  </Alert>
                )}
                <Grid
                  container
                  item
                  xs={12}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                ></Grid>
              </Grid>
              <Divider sx={{ margin: '20px 0px -10px 0px' }} />
            </Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0px',
                backgroundColor: 'background.primary',
                width: '100%'
              }}
            >
              <div
                style={{
                  display: 'flex'
                }}
              >
                <SocialHeaderTab
                  keyTab={keyTab}
                  setKeyTab={setKeyTab}
                  listButton={listButton}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {check_admin_project() ||
                growInfo.status !== 'approved' ? null : (
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    {isMobile && (
                      <ButtonOptions
                        label={'Ủng hộ'}
                        options={listOptions}
                        color={buttonColor.backgroundColor}
                        startIcon={
                          <i
                            style={{ color: '#fff', fontSize: 17 }}
                            className="fa-light fa-circle-dollar-to-slot"
                          ></i>
                        }
                        popupStyle={{ maxWidth: '270px' }}
                        colorText={'#fff'}
                        style={{
                          borderRadius: '8px',
                          '&:hover': {
                            backgroundColor: buttonColorHover.backgroundColor
                          }
                        }}
                      />
                    )}
                    <ButtonCustom
                      label="Quan tâm"
                      icon={
                        <i
                          style={{
                            fontSize: '16px',
                            color: growInfo?.project_relationship
                              ?.follow_project
                              ? buttonColor.backgroundColor
                              : theme.palette.mode === 'dark'
                              ? '#fff'
                              : '#050505'
                          }}
                          className={
                            growInfo?.project_relationship?.follow_project
                              ? 'fa-solid fa-star'
                              : 'fa-light fa-star'
                          }
                        ></i>
                      }
                      style={{
                        backgroundColor:
                          theme.palette.mode === 'dark'
                            ? growInfo?.project_relationship?.follow_project
                              ? '#263951'
                              : '#4B4B4B'
                            : growInfo?.project_relationship?.follow_project
                            ? '#E7F3FF'
                            : '#E4E6EB',
                        color: growInfo?.project_relationship?.follow_project
                          ? buttonColor.backgroundColor
                          : theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505',
                        width: '131.5px',
                        margin: '6px 14px',
                        fontSize: '17px',
                        whiteSpace: 'nowrap'
                      }}
                      action={() => {
                        handleJoinGrow(
                          growInfo?.project_relationship?.follow_project
                            ? 'no_interested'
                            : 'interested'
                        );
                      }}
                    />
                  </div>
                )}

                <Tooltip
                  title={
                    growInfo.status === 'approved'
                      ? ''
                      : 'Chức năng này sẽ mở khi dự án được phê duyệt'
                  }
                >
                  <Box>
                    <ButtonInherit
                      label={'Mời'}
                      disabled={checkDisable}
                      icon={
                        <i
                          style={{
                            color:
                              theme.palette.mode === 'dark' ? '#fff' : '#000',
                            fontSize: 17
                          }}
                          className="fa-light fa-envelope"
                        ></i>
                      }
                      style={{
                        width: '100.5px'
                      }}
                      action={() => {
                        setOpenDialogInvite(true);
                      }}
                    />
                  </Box>
                </Tooltip>
                {check_admin_project() && (
                  <>
                    {growInfo?.status === 'rejected' && (
                      <ButtonInherit
                        label={'Chỉnh sửa'}
                        icon={
                          <i
                            style={{
                              color:
                                theme.palette.mode === 'dark' ? '#fff' : '#000',
                              fontSize: 17
                            }}
                            className="fa-light fa-pen"
                          ></i>
                        }
                        style={{
                          width: '131.5px'
                        }}
                        action={() =>
                          history.push(`/grow/${growInfo?.id}/edit`)
                        }
                      />
                    )}

                    <IconButtonOptions
                      icon={
                        <i
                          style={{ fontSize: 14 }}
                          className="fa fa-ellipsis-h"
                          aria-hidden="true"
                        ></i>
                      }
                      // name="Dự án"
                      options={listShareAction.map(item =>
                        item.filter(el => el.visiable !== 'hide')
                      )}
                      openPopup={true}
                      styleListMenu={{ maxWidth: '328px' }}
                      horizontalAnchor="right"
                      horizontalTransform="right"
                    />
                  </>
                )}
                <Tooltip
                  title={
                    growInfo.status === 'approved'
                      ? ''
                      : 'Chức năng này sẽ mở khi dự án được phê duyệt'
                  }
                >
                  <Box>
                    <IconButtonOptions
                      icon={
                        <i
                          style={{ fontSize: 16 }}
                          className="fa-solid fa-share"
                          aria-hidden="true"
                        ></i>
                      }
                      options={listOtherAction}
                      openPopup={true}
                      styleListMenu={{ maxWidth: '328px' }}
                      horizontalAnchor="right"
                      horizontalTransform="right"
                      disabled={checkDisable}
                    />
                  </Box>
                </Tooltip>
              </div>
            </Box>
          </div>
        </Box>
      </Box>
      {openDialogInvite && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          title="Mời quan tâm dự án"
          growId={id}
        />
      )}
      {openDialogDelete && (
        <DialogConfirmDelete
          title="Xóa dự án"
          text="Bạn có chắc chắn muốn xóa dự án này không?"
          open={openDialogDelete}
          handleClose={() => setOpenDialogDelete(false)}
          action={() => {
            handleDeleteGrow();
            setIsLoadingDelete(true);
          }}
          labelButton="Xóa"
          loading={isLoadingDelete}
        />
      )}
      {isOpenGrowProject && (
        <DialogInvestmentProject
          open={isOpenGrowProject}
          setOpen={setIsOpenGrowProject}
          id={id}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
        />
      )}
      {anchorElPayment && (
        <DialogPayment
          anchorEl={anchorElPayment}
          handleClosePayment={() => {
            setAnchorElPayment(null);
          }}
          subsystem="dự án"
          discountData={discountData}
          exchangeSelected={exchangeSelected}
          setExchangeSelected={setExchangeSelected}
          data={growInfo}
          checkDonate="donateGrow"
          statusPayment={statusGrow}
          setOpenDialogPaymentDetail={setOpenDialogPaymentDetail}
          action={data => handlePaymentGrow(data)}
        />
      )}
      {openDialogPaymentDetail && (
        <DialogPaymentDetail
          open={openDialogPaymentDetail}
          handleClose={() => setOpenDialogClose(true)}
          exchangeSelected={exchangeSelected}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          setOpenDialogPaymentDetail={setOpenDialogPaymentDetail}
        />
      )}
      <DialogConfirmClose
        title="Thoát khỏi phần thanh toán?"
        text="Nếu thoát, bạn sẽ mất hết những gì đã thực hiện"
        open={openDialogClose}
        handleClose={() => setOpenDialogClose(false)}
        action={() => setOpenDialogPaymentDetail(false)}
        labelButton="Thoát"
      />
      {openDialogReport && (
        <DialogReportGrow
          open={openDialogReport}
          handleClose={handleClose}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo dự án'}
          headerSubText={'Bạn có thể báo cáo dự án sau khi chọn vấn đề.'}
          listCategoriesReport={ReportInfo}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          growReport={growInfo}
          type={'Project'}
          nameInfo={'dự án'}
        />
      )}
    </>
  );
}
