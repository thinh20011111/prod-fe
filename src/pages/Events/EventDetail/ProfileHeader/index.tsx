import React, { useState } from 'react';
import { makeStyles, createStyles, useTheme } from '@mui/styles';
import {
  Typography,
  Theme,
  Box,
  Grid,
  Divider,
  Alert,
  Avatar
} from '@mui/material';
import ProfileCardImage from 'src/components/ProfileCardImage/Index';
import { useDispatch, useSelector } from 'react-redux';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import { useMatchMedia } from 'src/common/useMatchMedia';
import { formatDateTimeDetailCampaign } from 'src/common/string';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import { useHistory } from 'react-router-dom';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogReportEvent from 'src/components/Dialog/DialogReportGrow';

import {
  deleteEventApi,
  respondInvitationHostEvent,
  respondInvitationEvent
} from 'src/apis/socialEvent.api';
import { getEventDetailRequest } from 'src/store/action/socialEventAction';
import ButtonCustom from 'src/components/Button/Button';
import { buttonColor } from 'src/constants/styles';
import { notiSharePost } from 'src/store/action/socialPostAction';
import { createUpdatePostApi } from 'src/apis/socialPost.api';
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        display: 'block',
        width: '100%'
      },
      header_profile_detail: {
        width: '100%',
        padding: '10px'
      },
      gridItem: {
        height: '100%'
      },
      grid: {
        height: '100%',
        maxWidth: '1200px'
      },
      nameGroup: {
        fontWeight: 'bold !important',
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
        wordBreak: 'break-all',
        overflow: 'hidden'
      },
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
      }
    }),
  { index: 1 }
);

export default function Index(props) {
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const {
    setOpenAl,
    keyTab,
    setKeyTab,
    id,
    eventInfo,
    setOpenDialogShareToGroup,
    setOpenDialogShareToFriend,
    handleJoinEvent,
    setOpenDialogShare,
    setShareTo,
    bgColor,
    setOpenSnackbar,
    setNoti
  } = props;

  const ReportInfo = useSelector(
    (state: any) => state.socialReportReducer.listReport
  );
  const isMobile = useMatchMedia('(min-width:639px)', true);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [openDialogReport, setOpenDialogReport] = useState<any>(false);
  const [loadingDelete, setLoadingDelete] = React.useState(false);

  const handleClose = () => {
    setOpenDialogReport(false);
  };
  const theme: any = useTheme();

  const handleShareEventNow = async (id: any) => {
    try {
      let dataShareEvent = {
        visibility: 'public',
        extra_body: {},
        life_event: null,
        poll: null,
        mention_ids: null,
        reblog_of_id: null,
        post_type: null,
        status: '',
        shared_event_id: id
      };
      const response = await createUpdatePostApi(dataShareEvent, null);
      if (response.status === 200) {
        setOpenAl({ text: 'Chia sẻ thành công', boolean: true, code: 200 });
      }
    } catch (error: any) {
      setOpenAl({
        text: error.response?.data?.error,
        boolean: true,
        code: 500
      });
    }
  };

  const check_admin_event = () => {
    // Check relation ship with event
    // Event create by user -> this user is admin
    // Event create by page => all admin and moderator of page is admin

    //create by user
    if (eventInfo.event_relationship?.host_event) return true;

    //create by page
    if (eventInfo?.page_owner) {
      if (eventInfo?.page_owner?.page_relationship?.role === 'owner')
        return true;
      if (eventInfo?.page_owner?.page_relationship?.role === 'admin')
        return true;
      if (eventInfo?.page_owner?.page_relationship?.role === 'moderator')
        return true;
    }

    //else client
    return false;
  };

  const listButton: any = [
    {
      id: 'about',
      label: 'Giới thiệu',
      action: () => {
        setKeyTab('about');
        history.push(`/event/${id}/about`);
      },
      minWidthShowTab: useMatchMedia(
        // rolePreviewEdit ? '(min-width:1100px)' : '(min-width:700px)',
        '(min-width:1100px)',
        true
      )
    },

    {
      id: 'discussion',
      label: 'Thảo luận',
      action: () => {
        setKeyTab('discussion');
        history.push(`/event/${id}/discussion`);
      },
      minWidthShowTab: useMatchMedia(
        // rolePreviewEdit ? '(min-width:1400px)' : '(min-width:1000px)',
        '(min-width:1200px)',
        true
      )
    },
    {
      id: 'file',
      label: 'Ảnh',
      action: () => {
        setKeyTab('file');
        history.push(`/event/${id}/file/photos`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1300px)', true)
    },
    {
      id: 'video',
      label: 'Video',
      action: () => {
        setKeyTab('video');
        history.push(`/event/${id}/video`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1400px)', true)
    },
    // {
    //   id: 'course',
    //   label: 'Khóa học',
    //   action: () => {
    //     setKeyTab('course');
    //     history.push(`/event/${id}/course`);
    //   },
    //   minWidthShowTab: useMatchMedia('(min-width:1400px)', true)
    // },
    {
      id: 'more',
      label: 'Xem thêm',
      icon: (
        <i className="fa-solid fa-caret-down" style={{ color: '#65676b' }}></i>
      ),
      minWidthShowTab: !useMatchMedia(
        // rolePreviewEdit ? '(min-width:1300px)' : '(min-width:900px)',
        '(min-width:1400px)',
        true
      )
    }
  ];
  const listOtherAction = [
    [
      eventInfo?.visibility !== 'friend' && {
        id: 'copy_event',
        label: 'Sao chép liên kết sự kiện',
        icon: 'fal fa-link',
        styleIcon: { fontSize: '20px' },
        action: () => {
          let currentLink = window.location.href;
          navigator.clipboard.writeText(currentLink);
          setNoti({
            message: 'Sao chép sự kiện thành công!',
            code: 200
          });
          setOpenSnackbar(true);
        }
      },
      eventInfo?.visibility === 'public' && {
        id: 0,
        key: 'share_now',
        label: 'Chia sẻ ngay',
        icon: 'fal fa-share',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => handleShareEventNow(eventInfo.id)
      },
      eventInfo?.visibility === 'public' && {
        id: 'share_feed',
        label: 'Chia sẻ lên Bảng tin',
        icon: 'fa-light fa-pen-to-square',
        styleIcon: { fontSize: '20px' },
        action: () => setOpenDialogShare(true)
      },
      eventInfo?.visibility === 'public' && {
        id: 'share_to_group',
        label: 'Chia sẻ lên nhóm',
        icon: 'fa-light fa-users',
        styleIcon: { fontSize: '20px' },
        action: () => {
          setShareTo('group');
          setOpenDialogShareToGroup(true);
        }
      },
      eventInfo?.visibility === 'public' && {
        id: 'share_to_page',
        label: 'Chia sẻ lên Trang',
        icon: 'fa-light fa-flag',
        styleIcon: { fontSize: '20px' },
        action: () => {
          setShareTo('page');
          setOpenDialogShareToGroup(true);
        }
      },
      eventInfo?.visibility === 'public' && {
        id: 'share_to_friend',
        label: 'Chia sẻ lên trang cá nhân của bạn bè',
        icon: 'fa-light fa-user-group',
        styleIcon: { fontSize: '20px' },
        action: () => {
          setShareTo('friend');
          setOpenDialogShareToFriend(true);
        }
      }
    ]
  ];
  let timeNow: any = new Date();
  let timeStartEvent: any = new Date(eventInfo?.start_time);
  let timeEndEvent: any = eventInfo?.end_time
    ? new Date(eventInfo?.end_time)
    : null;
  const listShareAction = [
    [
      !check_admin_event() && {
        id: 'report',
        label: 'Báo cáo',
        icon: 'fa-light fa-flag',
        styleIcon: { fontSize: '20px' },
        action: () => {
          setOpenDialogReport(true);
        }
      },
      check_admin_event() && {
        id: 'cancel_event',
        label: 'Hủy sự kiện',
        icon: 'fa-light fa-xmark-large',
        styleIcon: { fontSize: '20px' },
        action: () => setOpenDialogDelete(true)
      }
    ]
  ];

  const handleDeleteEvent = async () => {
    try {
      let response = await deleteEventApi(eventInfo?.id);
      setLoadingDelete(true);
      if (response.status === 200) {
        history.push('/events/calendar?q=going');
        setOpenAl &&
          setOpenAl({
            text: 'Xóa sự kiện thành công',
            boolean: true,
            code: 200
          });
        setOpenDialogDelete(false);
        setLoadingDelete(false);
      }
    } catch (error) {
      setOpenAl &&
        setOpenAl({
          text: 'Xóa sự kiện không thành công',
          boolean: true,
          code: 500
        });
      setOpenDialogDelete(false);
      setLoadingDelete(false);
    }
  };

  const handleRespondInviteHost = async (params: any) => {
    try {
      let response = await respondInvitationHostEvent(eventInfo.id, params);
      if (response.status === 200) {
        dispatch(getEventDetailRequest(eventInfo?.id));
        setOpenAl &&
          setOpenAl({
            text: response.data.message,
            boolean: true,
            code: 200
          });
      }
    } catch (error: any) {}
  };
  const confirmEvent = async (params: any) => {
    try {
      let status = {
        status: params
      };
      let response = await respondInvitationEvent(eventInfo.id, status);
      if (response.status === 200) {
        dispatch(getEventDetailRequest(eventInfo?.id));
        dispatch(notiSharePost({ code: 200, msg: response.data.message }));
      }
    } catch (error) {
      dispatch(
        notiSharePost({
          code: 400,
          msg: 'Đã có lỗi xảy ra. Vui lòng thử lại sau!'
        })
      );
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
          <ProfileCardImage
            profile={eventInfo ? eventInfo : []}
            page={'event'}
            bgColor={bgColor}
          />
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: '0px',
              maxWidth: '1180px'
            }}
          >
            <Box className={classes.header_profile_detail}>
              <Grid
                className={classes.grid}
                sx={{ display: 'flex', flexDirection: 'column' }}
              >
                <div
                  style={{
                    width: '86px',
                    height: '86px',
                    borderRadius: '8px',
                    backgroundColor: '#fff',
                    border: '1px solid rgba(0,0,0,0.10)',
                    boxShadow: '0px 0px 8px rgba(176, 174, 174, 0.35)',
                    marginTop: '-37px',
                    zIndex: 30
                  }}
                >
                  <div
                    style={{
                      height: '20px',
                      backgroundColor: '#f3425f',
                      borderTopRightRadius: '8px 8px',
                      borderTopLeftRadius: '8px 8px'
                    }}
                  ></div>
                  <Typography
                    alignItems="center"
                    sx={{
                      fontWeight: '700',
                      fontSize: 39,
                      width: '86px',
                      display: 'flex',
                      justifyContent: 'center'
                    }}
                  >
                    {eventInfo?.start_time?.slice(8, 10)}
                  </Typography>
                </div>
                <Typography
                  sx={{
                    color: '#f3425f',
                    fontSize: 16,
                    marginTop: '12px',
                    fontWeight: 'bold'
                  }}
                  variant="h4"
                >
                  {!!eventInfo?.start_time &&
                    formatDateTimeDetailCampaign(eventInfo?.start_time)}
                  {!!eventInfo?.end_time &&
                    ' - ' + formatDateTimeDetailCampaign(eventInfo?.end_time)}
                </Typography>
                <Grid container item xs={12}>
                  <Typography variant="h4" className={classes.nameGroup}>
                    {eventInfo?.title}
                  </Typography>
                </Grid>
                {eventInfo?.event_relationship?.invitation_host_event && (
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
                            marginRight: '10px',
                            width: '138.5px',
                            fontSize: 15
                          }}
                          action={() =>
                            handleRespondInviteHost({ type: 'rejected' })
                          }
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
                          action={() =>
                            handleRespondInviteHost({ status: 'approved' })
                          }
                        />
                      </div>
                    }
                  >
                    <Typography fontSize={15} fontWeight={500}>
                      Bạn được mời làm người đồng tổ chức sự kiện này.
                    </Typography>
                  </Alert>
                )}

                {eventInfo?.event_relationship?.invitation_event &&
                  !eventInfo?.event_relationship?.status && (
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
                            label={'Quan tâm'}
                            icon={
                              <i
                                style={{
                                  color:
                                    theme.palette.mode === 'dark'
                                      ? '#fff'
                                      : '#000',
                                  fontSize: 17
                                }}
                                className="fa-light fa-star"
                              ></i>
                            }
                            style={{
                              marginRight: '10px',
                              width: '138.5px',
                              fontSize: 15
                            }}
                            action={() => {
                              // handleJoinEvent('interested');
                              confirmEvent('interested');
                            }}
                          />
                          <ButtonCustom
                            label={'Sẽ tham gia'}
                            icon={
                              <i
                                style={{ fontSize: 17 }}
                                className="fa-light fa-circle-check"
                              ></i>
                            }
                            style={{
                              width: '138.5px',
                              fontSize: 15,
                              color:
                                theme.palette.mode === 'dark' ? '#fff' : '#000'
                            }}
                            action={() => {
                              // handleJoinEvent('going');
                              confirmEvent('going');
                            }}
                          />
                        </div>
                      }
                    >
                      <Typography fontSize={15} fontWeight={500}>
                        Bạn được mời quan tâm sự kiện này.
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
              <div style={{ display: 'flex', alignItems: 'end' }}>
                {check_admin_event() ? null : !eventInfo?.event_relationship
                    ?.status &&
                  !eventInfo?.event_relationship?.invitation_event ? (
                  <div style={{ display: 'flex', marginTop: '5px' }}>
                    {isMobile && (
                      <ButtonInherit
                        label={'Sẽ tham gia'}
                        icon={
                          <i
                            style={{
                              color:
                                theme.palette.mode === 'dark' ? '#fff' : '#000',
                              fontSize: 17
                            }}
                            className="fa-light fa-circle-check"
                          ></i>
                        }
                        style={{
                          width: '138.5px',
                          fontSize: 15
                        }}
                        action={() => {
                          handleJoinEvent('going');
                        }}
                      />
                    )}

                    <ButtonInherit
                      label="Quan tâm"
                      icon={
                        <i
                          style={{
                            color:
                              theme.palette.mode === 'dark' ? '#fff' : '#000',
                            fontSize: 17
                          }}
                          className="fa-light fa-star"
                        ></i>
                      }
                      style={{
                        width: '131.5px',
                        fontSize: 15
                      }}
                      action={() => {
                        handleJoinEvent('interested');
                      }}
                    />
                  </div>
                ) : (
                  !!eventInfo?.event_relationship?.status && (
                    <IconButtonOptions
                      name={
                        eventInfo?.event_relationship?.status === 'going'
                          ? 'Sẽ tham gia'
                          : eventInfo?.event_relationship?.status ===
                            'interested'
                          ? 'Quan tâm'
                          : null
                      }
                      startIcon={'fa-solid fa-circle-check'}
                      startIconStyle={{
                        fontSize: '16px',
                        color: buttonColor.backgroundColor,
                        margin: '0px 5px'
                      }}
                      styleNameButton={{ color: buttonColor.backgroundColor }}
                      icon={
                        <i
                          style={{
                            fontSize: '16px',
                            color: buttonColor.backgroundColor
                          }}
                          className="fa-solid fa-caret-down"
                        ></i>
                      }
                      openPopup={true}
                      style={{
                        margin: '0px 16px',
                        width: 'auto',
                        backgroundColor: '#e7f3ff'
                      }}
                      options={[
                        [
                          {
                            id: 'going',
                            label: 'Sẽ tham gia',
                            action: () => {
                              handleJoinEvent('going');
                            },
                            checkbox: true
                          },
                          {
                            id: 'interested',
                            label: 'Quan tâm',
                            action: () => {
                              handleJoinEvent('interested');
                            },
                            checkbox: true
                          },
                          {
                            id: 'no-going',
                            label: 'Không tham gia',
                            action: () => {
                              handleJoinEvent('');
                            },
                            checkbox: true
                          }
                        ]
                      ]}
                      optionCheckDefault={eventInfo?.event_relationship?.status}
                      styleListMenu={{ minWidth: '350px' }}
                    />
                  )
                )}
                <ButtonInherit
                  label={'Mời'}
                  disabled={
                    timeEndEvent === null
                      ? false
                      : timeEndEvent && timeNow > timeEndEvent
                      ? true
                      : timeNow > timeStartEvent
                      ? true
                      : false
                  }
                  icon={
                    <i
                      style={{
                        color: theme.palette.mode === 'dark' ? '#fff' : '#000',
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
                {check_admin_event() && (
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
                    action={() => history.push(`/event/${eventInfo?.id}/edit`)}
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
                  options={listShareAction}
                  openPopup={true}
                  styleListMenu={{ maxWidth: '328px' }}
                  horizontalAnchor="right"
                  horizontalTransform="right"
                />

                {eventInfo?.visibility !== 'friend' && (
                  <IconButtonOptions
                    disabled={
                      timeEndEvent && timeNow > timeEndEvent
                        ? true
                        : timeNow > timeStartEvent
                        ? true
                        : false
                    }
                    icon={
                      <i
                        style={{ fontSize: 16 }}
                        className="fa-solid fa-share "
                        aria-hidden="true"
                      ></i>
                    }
                    options={listOtherAction}
                    openPopup={true}
                    styleListMenu={{ maxWidth: '328px' }}
                    horizontalAnchor="right"
                    horizontalTransform="right"
                  />
                )}
              </div>
            </Box>
          </Box>
        </Box>
      </Box>
      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        title="Mời tham gia sự kiện"
        eventId={id}
      />
      <DialogConfirmDelete
        title="Xóa sự kiện"
        text="Bạn có chắc chắn muốn xóa sự kiện này không?"
        open={openDialogDelete}
        handleClose={() => setOpenDialogDelete(false)}
        action={handleDeleteEvent}
        labelButton="Xóa"
        loading={loadingDelete}
        setLoading={setLoadingDelete}
      />
      {openDialogReport && (
        <DialogReportEvent
          open={openDialogReport}
          handleClose={handleClose}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo sự kiện'}
          headerSubText={'Bạn có thể báo cáo sự kiện sau khi chọn vấn đề.'}
          listCategoriesReport={ReportInfo}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          eventReport={eventInfo}
          type={'Event'}
          nameInfo={'sự kiện'}
        />
      )}
    </>
  );
}
