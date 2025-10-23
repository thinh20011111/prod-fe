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
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  deleteCourseApi,
  respondInvitationCourse,
  respondInvitationHostCourse,
  sendApproval
} from 'src/apis/socialCourse.api';
import { formatDateTimeToDate } from 'src/common/string';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import {
  default as DialogConfirmDelete,
  default as DialogConfirmRegister
} from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogRechargeCoin from 'src/components/Dialog/DialogRechargeCoin';
import DialogReportCourse from 'src/components/Dialog/DialogReportGrow';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import { buttonColor } from 'src/constants/styles';
import { getCourseDetailRequest } from 'src/store/action/socialCourseAction';
import SnackbarAleft from 'src/components/Snackbar/SnackbarSocial';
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
        padding: 10
      },
      grid: {
        height: '100%'
      },
      nameGroup: {
        fontWeight: 'bold !important',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        wordBreak: 'break-all'
      },
      mediaPage: {
        maxWidth: '100%',
        width: '100%',
        paddingTop: '38.0488%',
        borderRadius:
          '0px 0px max(0px, min(8px, ((100vw - 4px) - 100%) * 9999)) max(0px, min(8px, ((100vw - 4px) - 100%) * 9999)) / 0px 0px 8px 8px'
      },
      rootContainer: {
        display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
        alignItems: 'center'
      },
      textTime: {
        color: '#f3425f !important',
        fontSize: '16px !important',
        marginTop: '12px !important',
        fontWeight: 'bold !important'
      },
      gridFlex: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      },
      divider: {
        margin: '20px 0px -10px 0px !important'
      },
      wrapHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0px',
        backgroundColor: 'background.primary',
        width: '100%'
      },
      divFlex: {
        display: 'flex'
      },
      divFlexEnd: {
        display: 'flex',
        alignItems: 'end'
      },
      wrapButton: {
        display: 'flex',
        marginTop: '5px'
      },
      avatar: {
        '&.MuiAvatar-root': {
          marginRight: '15px',
          height: '30px',
          width: '30px',
          background: '#fff'
        }
      },
      statusReject: {
        fontSize: '16px !important',
        fontWeight: '600 !important',
        paddingTop: '20px ',
        color: '#FF3000'
      }
    }),
  { index: 1 }
);

export default function Index(props) {
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();

  const {
    keyTab,
    setKeyTab,
    id,
    courseInfo,
    setOpenDialogShareToGroup,
    setOpenDialogShareToFriend,
    handleJoinCourse,
    setOpenDialogShare,
    meInfo,
    setShareTo,
    setOpenSnackbar,
    setNoti,
    noti,
    handlePaymentCourse,
    openDialogConfirmRegister,
    setOpenDialogConfirmRegister,
    loadingRegisterCourse
  } = props;

  const ReportInfo = useSelector(
    (state: any) => state.socialReportReducer.listReport
  );
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [openDialogRecharge, setOpenDialogRecharge] = useState<any>(false);
  const [openDialogReport, setOpenDialogReport] = useState<any>(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState<any>(false);
  const theme: Theme = useTheme();

  const listButton: any = [
    {
      id: 'about',
      label: 'Giới thiệu',
      action: () => {
        setKeyTab('about');
        history.push(`/course/${id}/about`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1000px)', true)
    },
    {
      id: 'discussion',
      label: 'Thảo luận',
      action: () => {
        setKeyTab('discussion');
        history.push(`/course/${id}/discussion`);
      },
      minWidthShowTab:
        useMatchMedia('(min-width:1100px)', true) &&
        courseInfo?.allow_discussion
    },
    {
      id: 'lessons',
      label: 'Bài học',
      action: () => {
        setKeyTab('lessons');
        history.push(`/course/${id}/lessons`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1200px)', true)
    },
    {
      id: 'faq',
      label: 'FAQ',
      action: () => {
        setKeyTab('faq');
        history.push(`/course/${id}/faq`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1300px)', true)
    },
    {
      id: 'rating',
      label: 'Đánh giá',
      action: () => {
        setKeyTab('rating');
        history.push(`/course/${id}/rating`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1300px)', true)
    },
    {
      id: 'paid',
      label: 'Danh sách đã mua',
      action: () => {
        setKeyTab('paid');
        history.push(`/course/${id}/paid`);
      },
      minWidthShowTab: useMatchMedia('(min-width:1497px)', true)
    },

    {
      id: 'more',
      label: 'Xem thêm',
      icon: (
        <i className="fa-solid fa-caret-down" style={{ color: '#65676b' }}></i>
      ),
      minWidthShowTab: !useMatchMedia('(min-width:1497px)', true)
    }
  ];

  const check_admin_course = () => {
    // Check relation ship with course
    // Course create by user -> this user is admin
    // Course create by page => all admin and moderator of page is admin

    //create by user
    if (courseInfo.course_relationships?.host_course) return true;

    //create by page
    if (courseInfo?.page_owner) {
      if (courseInfo?.page_owner?.page_relationship?.role === 'owner')
        return true;
      if (courseInfo?.page_owner?.page_relationship?.role === 'admin')
        return true;
      if (courseInfo?.page_owner?.page_relationship?.role === 'moderator')
        return true;
    }

    //else client
    return false;
  };

  const listOtherAction = [
    [
      {
        id: 'copy_link',
        label: 'Link liên kết',
        icon: 'fa-solid fa-link',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        action: () => {
          let currentLink = window.location.href;
          navigator.clipboard.writeText(currentLink);
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message: 'Đã sao chép liên kết'
          });
        }
      },
      {
        id: 'share_feed',
        label: 'Chia sẻ lên Bảng tin',
        icon: 'fa-light fa-pen-to-square',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        action: () => setOpenDialogShare(true)
      },

      {
        id: 'share_to_group',
        label: 'Chia sẻ lên nhóm',
        icon: 'fa-light fa-users',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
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
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        action: () => {
          setOpenDialogShareToGroup(true);
          setShareTo('page');
        }
      },
      {
        id: 'share_to_friend',
        label: 'Chia sẻ lên trang cá nhân của bạn bè',
        icon: 'fa-light fa-user-group',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        action: () => {
          setShareTo('friend');
          setOpenDialogShareToFriend(true);
        }
      },
      !check_admin_course() && {
        id: 'report_recruit',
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
        id: 'copy_course',
        label: 'Sao chép khóa học',
        icon: 'fa-light fa-copy',
        styleIcon: {
          fontSize: '17px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        action: () => {
          handleCopyURL();
        }
      },
      {
        id: 'cancel_course',
        label: 'Hủy khóa học',
        icon: 'fa-light fa-xmark-large',
        styleIcon: {
          fontSize: '17px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        action: () => setOpenDialogDelete(true)
      }
    ]
  ];

  const handleDeleteCourse = async () => {
    try {
      let response = await deleteCourseApi(courseInfo?.id);
      if (response.status === 200) {
        setIsLoadingDelete(false);
        setOpenDialogDelete(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Xóa khóa học thành công'
        });
        setTimeout(() => {
          history.push('/courses/calendar?q=going');
        }, 500);
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setIsLoadingDelete(false);
      setNoti({
        code: 400,
        message: error.response.data.error
      });
      setOpenDialogDelete(false);
    }
  };
  const handleCopyURL = () => {
    const fullURL = window.location.href;

    const textArea = document.createElement('textarea');
    textArea.value = fullURL;
    textArea.style.position = 'fixed'; // Đảm bảo thẻ textarea nằm ngoài màn hình
    document.body.appendChild(textArea);

    textArea.select();
    try {
      document.execCommand('copy');
      setOpenSnackbar(true);
      setNoti({
        code: 200,
        message: 'Sao chép khóa học thành công'
      });
    } catch (err) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Sao chép khóa học thất bại!'
      });
    }
    document.body.removeChild(textArea);
  };
  const handleOpenPayment = () => {
    setOpenDialogRecharge(true);
  };

  const handleSendApproval = async (courseId: any) => {
    try {
      let response = await sendApproval(courseId);
      if (response.status === 200) {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Đã gửi phê duyệt khoá học'
        });
        setTimeout(() => {
          dispatch(getCourseDetailRequest(courseId));
        }, 1500);
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: error.response.status,
        message: error.response?.data.error
      });
    }
  };
  const handleRespondInviteHost = async (data: any) => {
    let params = {
      status: data
    };
    let response = await respondInvitationHostCourse(courseInfo.id, params);
    if (response.status === 200) {
      dispatch(getCourseDetailRequest(courseInfo?.id));
    }
  };
  const handleRespondInviteInterested = async (status: string) => {
    const params = {
      status
    };
    const response = await respondInvitationCourse(courseInfo.id, params);
    if (response.status === 200) {
      dispatch(getCourseDetailRequest(courseInfo?.id));
    }
  };
  return (
    <>
      <Box className={classes.root}>
        <Box className={classes.rootContainer}>
          {courseInfo?.banner && (
            <CardMedia
              className={classes.mediaPage}
              image={courseInfo?.banner?.url}
              style={{
                paddingTop: '38.0488%'
              }}
            />
          )}
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: courseInfo?.banner ? '0px' : '70px'
            }}
          >
            <Box className={classes.header_profile_detail}>
              <Grid
                className={classes.grid}
                sx={{ display: 'flex', flexDirection: 'column' }}
              >
                {courseInfo?.due_date ? (
                  <Typography className={classes.textTime} variant="h4">
                    Hạn nộp hồ sơ: {formatDateTimeToDate(courseInfo?.due_date)}
                  </Typography>
                ) : null}
                <Grid container item xs={12} className={classes.gridFlex}>
                  <Typography variant="h4" className={classes.nameGroup}>
                    {courseInfo?.title}
                  </Typography>
                </Grid>
                {courseInfo?.course_relationships?.invitation_host_course && (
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
                      Bạn được mời làm giáo viên khoá học này.
                    </Typography>
                  </Alert>
                )}
                {courseInfo?.course_relationships?.invitation_course && (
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
                          action={() =>
                            handleRespondInviteInterested('rejected')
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
                            handleRespondInviteInterested('approved')
                          }
                        />
                      </div>
                    }
                  >
                    <Typography fontSize={15} fontWeight={500}>
                      Bạn đã được mời quan tâm khoá học này.
                    </Typography>
                  </Alert>
                )}
                <Grid
                  container
                  item
                  xs={12}
                  className={classes.gridFlex}
                ></Grid>
              </Grid>
              <Divider className={classes.divider} />
            </Box>
            <Box className={classes.wrapHeader}>
              <div className={classes.divFlex}>
                <SocialHeaderTab
                  keyTab={keyTab}
                  setKeyTab={setKeyTab}
                  listButton={listButton}
                />
              </div>
              <div className={classes.divFlexEnd}>
                {check_admin_course() ? (
                  courseInfo?.page_owner?.page_relationship?.role !==
                    'moderator' &&
                  (courseInfo?.status === 'draft' ||
                    courseInfo?.status === 'rejected') ? (
                    <>
                      <ButtonInherit
                        label={
                          courseInfo?.status === 'draft' ||
                          courseInfo?.status === 'rejected'
                            ? 'Gửi phê duyệt'
                            : 'Quảng cáo'
                        }
                        icon={
                          <i
                            style={{ color: '#fff', fontSize: 17 }}
                            className="fa-light fa-bullhorn"
                          ></i>
                        }
                        action={() => handleSendApproval(courseInfo?.id)}
                        style={{
                          width: '150px',
                          color: '#fff',
                          backgroundColor: buttonColor.backgroundColor
                        }}
                      />
                    </>
                  ) : null
                ) : courseInfo?.free &&
                  courseInfo.status !== 'pending' &&
                  !courseInfo?.course_relationships?.invitation_host_course ? (
                  <ButtonInherit
                    label={
                      !courseInfo?.course_relationships?.participant_course
                        ? 'Đăng ký học'
                        : 'Đã tham gia'
                    }
                    icon={
                      !courseInfo?.course_relationships?.participant_course ? (
                        <i
                          style={{ color: '#fff', fontSize: 17 }}
                          className="fa-light fa-book-open"
                        ></i>
                      ) : (
                        <i
                          style={{ color: '#fff', fontSize: 17 }}
                          className="fa-light fa-check"
                        ></i>
                      )
                    }
                    action={() => {
                      if (
                        !courseInfo?.course_relationships?.participant_course
                      ) {
                        setOpenDialogConfirmRegister(true);
                      }
                    }}
                    style={{
                      width: '140px',
                      color: '#fff',
                      backgroundColor: buttonColor.backgroundColor,
                      whiteSpace: 'nowrap'
                    }}
                  />
                ) : courseInfo.status === 'approved' &&
                  !courseInfo?.course_relationships?.invitation_host_course ? (
                  <ButtonInherit
                    label={
                      !courseInfo?.course_relationships?.participant_course
                        ? 'Mua khóa học'
                        : 'Đã tham gia'
                    }
                    icon={
                      !courseInfo?.course_relationships?.participant_course ? (
                        <i
                          style={{ color: '#fff', fontSize: 17 }}
                          className="fa-light fa-cart-shopping"
                        ></i>
                      ) : (
                        <i
                          style={{ color: '#fff', fontSize: 17 }}
                          className="fa-light fa-check"
                        ></i>
                      )
                    }
                    style={{
                      width: '160px',
                      color: '#fff',
                      backgroundColor: buttonColor.backgroundColor,
                      whiteSpace: 'nowrap'
                    }}
                    action={() => {
                      if (
                        !courseInfo?.course_relationships?.participant_course
                      ) {
                        handleOpenPayment();
                      }
                    }}
                  />
                ) : null}
                {courseInfo.status !== 'pending' &&
                courseInfo?.page_owner?.page_relationship?.role !==
                'moderator' &&
                !courseInfo?.course_relationships?.invitation_host_course ? (
                  <ButtonCustom
                    label="Quan tâm"
                    icon={
                      <i
                        style={{
                          fontSize: '16px',
                          color: courseInfo?.course_relationships?.follow_course
                            ? buttonColor.backgroundColor
                            : theme.palette.mode === 'dark'
                            ? '#fff'
                            : '#050505'
                        }}
                        className={
                          courseInfo?.course_relationships?.follow_course
                            ? 'fa-solid fa-star'
                            : 'fa-light fa-star'
                        }
                      ></i>
                    }
                    style={{
                      backgroundColor:
                        theme.palette.mode === 'dark'
                          ? courseInfo?.course_relationships?.follow_course
                            ? '#263951'
                            : '#4B4B4B'
                          : courseInfo?.course_relationships?.follow_course
                          ? '#E7F3FF'
                          : '#E4E6EB',
                      color: courseInfo?.course_relationships?.follow_course
                        ? buttonColor.backgroundColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505',
                      width: '115px',
                      marginRight: '8px',
                      padding: '8px 14px',
                      maxWidth: '250px',
                      whiteSpace: 'nowrap'
                    }}
                    action={() => {
                      handleJoinCourse(
                        courseInfo?.course_relationships?.follow_course
                          ? 'no_interested'
                          : 'interested'
                      );
                    }}
                  />
                ) : null}

                <Tooltip
                  title={
                    courseInfo.status === 'approved'
                      ? ''
                      : 'Chức năng này sẽ mở khi khoá học được phê duyệt'
                  }
                >
                  <Box>
                    {courseInfo.status === 'approved' && (
                      <ButtonInherit
                        label={'Mời'}
                        icon={
                          <i
                            style={{
                              fontSize: 17,
                              color:
                                theme.palette.mode === 'dark' ? '#fff' : '#000'
                            }}
                            className="fa-light fa-envelope"
                          ></i>
                        }
                        style={{
                          width: '100.5px'
                        }}
                        disabled={
                          courseInfo.status === 'approved' ? false : true
                        }
                        action={() => {
                          setOpenDialogInvite(() => true);
                        }}
                      />
                    )}
                  </Box>
                </Tooltip>
                {check_admin_course() && (
                  <>
                    {courseInfo?.page_owner?.page_relationship?.role !==
                    'moderator' &&
                      (courseInfo?.status === 'rejected' ||
                        courseInfo?.status === 'draft') && (
                        <ButtonInherit
                          label={'Chỉnh sửa'}
                          icon={
                            <i
                              style={{
                                fontSize: 17,
                                color:
                                  theme.palette.mode === 'dark'
                                    ? '#fff'
                                    : '#000'
                              }}
                              className="fa-light fa-pen"
                            ></i>
                          }
                          style={{
                            width: '120.5px'
                          }}
                          action={() =>
                            history.push(`/course/${courseInfo?.id}/edit`)
                          }
                        />
                      )}
                    {courseInfo?.page_owner?.page_relationship?.role !==
                    'moderator' && (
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
                    )}
                  </>
                )}
                {courseInfo?.page_owner?.page_relationship?.role !==
                    'moderator' && (
                  <Tooltip
                    title={
                      courseInfo.status === 'approved'
                        ? ''
                        : 'Chức năng này sẽ mở khi khoá học được phê duyệt'
                    }
                  >
                    <Box>
                      <IconButtonOptions
                        disabled={
                          courseInfo.status === 'approved' ? false : true
                        }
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
                      />
                    </Box>
                  </Tooltip>
                )}
              </div>
            </Box>
          </div>
        </Box>
      </Box>
      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        title="Mời quan tâm khóa học"
        courseId={id}
      />
      <DialogConfirmDelete
        title="Xóa khóa học"
        text="Bạn có chắc chắn muốn xóa khóa học này không?"
        open={openDialogDelete}
        handleClose={() => setOpenDialogDelete(false)}
        action={() => {
          handleDeleteCourse();
          setIsLoadingDelete(true);
        }}
        labelButton="Xóa"
        loading={isLoadingDelete}
      />

      <DialogConfirmRegister
        loading={loadingRegisterCourse}
        title="Xác nhận đăng ký khoá học?"
        text={`Bạn có muốn đăng ký khóa học ${courseInfo?.title} không?`}
        open={openDialogConfirmRegister}
        handleClose={() => setOpenDialogConfirmRegister(false)}
        action={() => handlePaymentCourse()}
        labelButton="Đăng ký"
      />
      {openDialogRecharge && Object.keys(courseInfo).length && (
        <DialogRechargeCoin
          open={openDialogRecharge}
          setOpen={setOpenDialogRecharge}
          handleClose={() => setOpenDialogRecharge(false)}
          meInfo={meInfo}
          typePayment="course"
          infoPayment={courseInfo}
          styleInfoPayment={{
            alignItems: 'flex-end !important'
          }}
          paymentId="course_id"
          dataPayment={{
            course_id: courseInfo.id
          }}
        />
      )}
      {openDialogReport && (
        <DialogReportCourse
          open={openDialogReport}
          handleClose={() => setOpenDialogReport(false)}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo khoá học'}
          headerSubText={'Bạn có thể báo cáo khoá học sau khi chọn vấn đề.'}
          listCategoriesReport={ReportInfo}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          courseReport={courseInfo}
          type={'Course'}
          nameInfo={'khoá học'}
        />
      )}
      {noti?.boolean && (
        <SnackbarAleft
          open={noti?.boolean}
          message={noti?.text}
          setOpen={setNoti}
          code={noti?.code}
        />
      )}
    </>
  );
}
