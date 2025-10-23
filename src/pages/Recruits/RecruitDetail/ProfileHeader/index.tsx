import {
  Alert,
  Box,
  CardMedia,
  Divider,
  Grid,
  Theme,
  Typography,
  useMediaQuery
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  deleteRecruitApi,
  respondInvitationRecruit
} from 'src/apis/socialRecruit.api';
import avatar_default from 'src/assets/images/avatar_default.jpg';
import { formatDateTimeToDate } from 'src/common/string';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogReportRecruit from 'src/components/Dialog/DialogReportGrow';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import { buttonColor, buttonColorHover } from 'src/constants/styles';
import {
  openCv,
  update_relationships
} from 'src/store/action/socialRecruitAction';
import DialogRecruitCreateCV from '../../RecruitCenter/DialogRecruitCreateCV';
import SnackbarAlert from 'src/components/Snackbar/SnackbarSocial';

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
      gridItem: {
        height: '100%'
      },
      grid: {
        height: '100%'
      },
      nameGroup: {
        fontWeight: 'bold !important',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        width: 800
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

export default function Index(props) {
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const theme: any = useTheme();
  const {
    keyTab,
    setKeyTab,
    id,
    recruitInfo,
    setOpenDialogShareToGroup,
    setOpenDialogShareToFriend,
    handleJoinRecruit,
    setOpenDialogShare,
    setShareTo,
    setCVSelect,
    cvSelect,
    setOpenSnackbar,
    listData,
    setOpenAl,
    openAl,
    setNoti
  } = props;
  const rolePreviewEdit = useSelector(
    (state: any) =>
      state.recruitReducer?.info?.recruit_relationships?.host_recruit
  );
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [openDialogCreateCV, setOpenDialogCreateCV] = React.useState<any>(null);
  const [createRecruitCV, setCreateRecruitCV] = React.useState(false);
  const [loadingDelete, setLoadingDelete] = React.useState(false);
  const [openDialogReport, setOpenDialogReport] = useState<any>(false);
  const matches = useMediaQuery('(min-width:650px)');
  const fontSizeCss = matches ? 14 : 10;
  const ReportInfo = useSelector(
    (state: any) => state.socialReportReducer.listReport
  );

  const check_admin_recruit = () => {
    // Check relation ship with recruit
    // Recruit create by user -> this user is admin
    // Recruit create by page => all admin and moderator of page is admin

    //create by user
    if (recruitInfo.recruit_relationships?.host_recruit) return true;

    //create by page
    if (recruitInfo?.page_owner) {
      if (recruitInfo?.page_owner?.page_relationship?.role === 'owner')
        return true;
      if (recruitInfo?.page_owner?.page_relationship?.role === 'admin')
        return true;
      if (recruitInfo?.page_owner?.page_relationship?.role === 'moderator')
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
        history.push(`/recruit/${id}/about`);
      },
      minWidthShowTab: useMatchMedia(
        // rolePreviewEdit ? '(min-width:1100px)' : '(min-width:700px)',
        rolePreviewEdit === true ? '(min-width:1100px)' : '(max-width:2100px)',
        true
      )
    },

    {
      id: 'listUser',
      label: `Hồ sơ ứng tuyển (${
        listData && listData?.length > 99
          ? +99
          : listData?.length
          ? listData?.length
          : 0
      })`,
      action: () => {
        setKeyTab('listUser');
        history.push(`/recruit/${id}/listUser`);
      },
      minWidthShowTab:
        useMatchMedia(
          // rolePreviewEdit ? '(min-width:1200px)' : '(min-width:800px)',
          '(min-width:1300px)',
          true
        ) && check_admin_recruit()
    },
    {
      id: 'more',
      label: 'Xem thêm',
      icon: (
        <i className="fa-solid fa-caret-down" style={{ color: '#65676b' }}></i>
      ),
      minWidthShowTab:
        !useMatchMedia(
          // rolePreviewEdit ? '(min-width:1300px)' : '(min-width:900px)',
          '(min-width:1300px)',
          true
        ) && rolePreviewEdit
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
        //example
        id: 'share_to_page',
        label: 'Chia sẻ lên Trang',
        icon: 'fa-light fa-flag',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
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
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          setShareTo('friend');
          setOpenDialogShareToFriend(true);
        }
      },
      !check_admin_recruit() && {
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
        id: 'copy_recruit',
        label: 'Sao chép tuyển dụng',
        icon: 'fa-light fa-copy',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          let currentLink = window.location.href;
          navigator.clipboard.writeText(currentLink);
          setOpenAl({
            text: 'Đã sao chép liên kết',
            boolean: true,
            code: 200
          });
        }
      },
      {
        id: 'cancel_recruit',
        label: 'Hủy tuyển dụng',
        icon: 'fa-light fa-xmark-large',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => setOpenDialogDelete(true)
      }
    ]
  ];

  const handleCreateCv = () => {
    history.push('/recruits/cvemso');
    dispatch(openCv(true));
  };

  const handleClose = () => {
    setOpenDialogCreateCV(null);
  };

  const handleDeleteRecruit = async () => {
    try {
      let response = await deleteRecruitApi(recruitInfo?.id);
      if (response.status === 200) {
        setOpenAl &&
          setOpenAl({
            text: 'Xóa tuyển dụng thành công',
            boolean: true,
            code: 200
          });
        setOpenDialogDelete(false);
        setLoadingDelete(false);
        setTimeout(() => {
          history.push('/recruits/calendar?q=going');
        }, 500);
      }
    } catch (error) {
      setOpenAl &&
        setOpenAl({
          text: 'Xóa tuyển dụng không thành công',
          boolean: true,
          code: 500
        });
      setOpenDialogDelete(false);
      setLoadingDelete(false);
    }
  };

  const handleRespondInvite: (
    recruit_id: string,
    params: { status: 'rejected' | 'approved' }
  ) => void = async (recruit_id, params) => {
    try {
      let response = await respondInvitationRecruit(recruit_id, params);
      if (response.status === 200 && params.status === 'rejected') {
        setOpenAl({
          text: 'Bỏ qua tuyển dụng thành công',
          boolean: true,
          code: 200
        });
      }
      if (response.status === 200 && params.status === 'approved') {
        setOpenAl({
          text: 'Quan tâm tin tuyển dụng thành công',
          boolean: true,
          code: 200
        });
      }
      dispatch(
        update_relationships({
          ...recruitInfo?.recruit_relationships,
          invitation_follow_recruit: false
        })
      );
    } catch (error: any) {
      setOpenAl({
        text: error.response?.data?.error,
        boolean: true,
        code: 500
      });
    }
  };

  const showButton: () => JSX.Element = () => {
    return (
      <>
        <ButtonInherit
          label={'Từ chối'}
          icon={
            <i
              style={{
                color: theme.palette.mode === 'dark' ? '#fff' : '#000',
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
          action={() => {
            handleRespondInvite(recruitInfo.id, { status: 'rejected' });
          }}
        />
        <ButtonInherit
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
            handleRespondInvite(recruitInfo.id, { status: 'approved' })
          }
        />
      </>
    );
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
          <CardMedia
            className={classes.mediaPage}
            image={
              recruitInfo?.banner ? recruitInfo?.banner?.url : avatar_default
            }
            style={{
              paddingTop: '38.0488%'
            }}
          />

          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: recruitInfo?.banner ? '0px' : '70px'
            }}
          >
            <Box className={classes.header_profile_detail}>
              <Grid
                className={classes.grid}
                sx={{ display: 'flex', flexDirection: 'column' }}
              >
                <Typography
                  sx={{
                    color: '#f3425f',
                    fontSize: 16,
                    marginTop: '12px',
                    fontWeight: 'bold'
                  }}
                  variant="h4"
                >
                  Hạn nộp hồ sơ:{' '}
                  {recruitInfo?.due_date
                    ? formatDateTimeToDate(recruitInfo?.due_date)
                    : null}
                </Typography>
                <Grid
                  container
                  item
                  xs={12}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <Typography variant="h4" className={classes.nameGroup}>
                    {recruitInfo?.title}
                  </Typography>
                </Grid>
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
              {recruitInfo?.recruit_relationships
                ?.invitation_follow_recruit && (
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
                      {showButton()}
                    </div>
                  }
                >
                  <Typography fontSize={15} fontWeight={500}>
                    Bạn được mời quan tâm tin tuyển dụng này.
                  </Typography>
                </Alert>
              )}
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
                {recruitInfo?.recruit_relationships?.apply_recruit === '' ? (
                  check_admin_recruit() ? (
                    // <ButtonInherit
                    //   label="Quảng cáo"
                    //   icon={
                    //     matches ? (
                    //       <i
                    //         style={{
                    //           color: '#fff',
                    //           fontSize: fontSizeCss,
                    //           marginTop: '2px'
                    //         }}
                    //         className="fa-light fa-bullhorn"
                    //       ></i>
                    //     ) : null
                    //   }
                    //   style={{
                    //     width: 'auto',
                    //     color: '#fff',
                    //     backgroundColor: buttonColor.backgroundColor,
                    //     fontSize: matches ? 14 : 8
                    //   }}
                    // />
                    ''
                  ) : recruitInfo?.due_date &&
                    new Date().getTime() <
                      new Date(recruitInfo?.due_date).getTime() ? (
                    <IconButtonOptions
                      style={{
                        width: 'auto',
                        backgroundColor: buttonColor.backgroundColor,
                        color: '#fff',
                        '&:hover': {
                          backgroundColor: buttonColorHover.backgroundColor
                        },
                        height: '32px',
                        padding: 1,
                        margin: '0px 8px'
                      }}
                      name={'Nộp CV'}
                      styleNameButton={{
                        color: '#fff',
                        fontSize: fontSizeCss
                      }}
                      startIcon={'fa-light fa-paper-plane'}
                      startIconStyle={{
                        fontSize: fontSizeCss,
                        margin: '0px 6px 0px 0px'
                      }}
                      openPopup={true}
                      stylePopup={{ marginTop: '10px' }}
                      styleListMenu={{ width: '140px' }}
                      options={[
                        [
                          {
                            id: 'createCV',
                            label: 'Tạo CV',
                            icon: 'fa-solid fa-file-plus',
                            styleIcon: { fontSize: '20px' },
                            action: () => handleCreateCv()
                          },
                          {
                            id: 'applyCV',
                            label: 'Nộp CV ',
                            icon: 'fa-solid fa-paper-plane',
                            styleIcon: { fontSize: '20px' },
                            action: () => setOpenDialogCreateCV(4)
                          }
                        ]
                      ]}
                    />
                  ) : null
                ) : (
                  <IconButtonOptions
                    style={{
                      width: 'auto',
                      backgroundColor: '#e0e0e0',
                      color: '#b5b5b5',
                      '&:hover': {
                        backgroundColor: '#e0e0e0'
                      },
                      padding: 1,
                      margin: '0px 8px',
                      cursor: 'default',
                      border: '1px solid #b5b5b5'
                    }}
                    name={'Đã nộp CV'}
                    styleNameButton={{
                      color: '#b5b5b5',
                      fontSize: 17
                    }}
                    startIcon={'fa-light fa-paper-plane'}
                    startIconStyle={{
                      fontSize: 16,
                      margin: '0px 6px 0px 0px'
                    }}
                    stylePopup={{ marginTop: '10px' }}
                    styleListMenu={{ width: '140px' }}
                    disabled={'disabled'}
                  />
                )}

                {!check_admin_recruit() ? (
                  !recruitInfo?.recruit_relationships?.follow_recruit ? (
                    <div style={{ display: 'flex' }}>
                      <ButtonInherit
                        label="Quan tâm"
                        icon={
                          <i
                            style={{
                              fontSize: fontSizeCss,
                              color:
                                theme.palette.mode === 'dark' ? '#fff' : '#000'
                            }}
                            className="fa-light fa-star"
                          ></i>
                        }
                        style={{
                          width: '131.5px',
                          fontSize: fontSizeCss
                        }}
                        action={() => handleJoinRecruit('interested')}
                      />
                    </div>
                  ) : (
                    <div style={{ display: 'flex' }}>
                      <ButtonInherit
                        label="Quan tâm"
                        icon={
                          <i
                            style={{
                              fontSize: fontSizeCss,
                              color: buttonColor.backgroundColor
                            }}
                            className="fa-solid fa-star"
                          ></i>
                        }
                        style={{
                          width: '131.5px',
                          fontSize: fontSizeCss,
                          color: buttonColor.backgroundColor,
                          whiteSpace: 'nowrap'
                        }}
                        action={() => handleJoinRecruit('no_interested')}
                      />
                    </div>
                  )
                ) : null}
                <ButtonInherit
                  label={'Mời'}
                  disabled={
                    new Date(recruitInfo.due_date) < new Date() ? true : false
                  }
                  icon={
                    matches ? (
                      <i
                        style={{
                          fontSize: fontSizeCss,
                          marginTop: '2px'
                          // color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                        }}
                        className="fa-light fa-envelope"
                      ></i>
                    ) : null
                  }
                  style={{
                    width: matches ? '100.5px' : '50px',
                    fontSize: fontSizeCss
                  }}
                  action={() => {
                    setOpenDialogInvite(true);
                  }}
                />
                {check_admin_recruit() && (
                  <>
                    <ButtonInherit
                      label={'Chỉnh sửa'}
                      icon={
                        matches ? (
                          <i
                            style={{
                              marginTop: '2px',
                              fontSize: fontSizeCss,
                              color:
                                theme.palette.mode === 'dark' ? '#fff' : '#000'
                            }}
                            className="fa-light fa-pen"
                          ></i>
                        ) : null
                      }
                      style={{
                        width: matches ? '131.5px' : '80px',
                        fontSize: fontSizeCss
                      }}
                      action={() =>
                        history.push(`/recruit/${recruitInfo?.id}/edit`)
                      }
                    />
                    <IconButtonOptions
                      icon={
                        <i
                          style={{ fontSize: fontSizeCss }}
                          className="fa fa-ellipsis-h"
                          aria-hidden="true"
                        ></i>
                      }
                      options={listShareAction}
                      openPopup={true}
                      styleListMenu={{ maxWidth: '328px' }}
                      horizontalAnchor="right"
                      horizontalTransform="right"
                      style={{ height: '32px' }}
                    />
                  </>
                )}
                <IconButtonOptions
                  disabled={
                    new Date(recruitInfo.due_date) < new Date() ? true : false
                  }
                  icon={
                    <i
                      style={{ fontSize: fontSizeCss }}
                      className="fa-solid fa-share"
                      aria-hidden="true"
                    ></i>
                  }
                  options={listOtherAction}
                  openPopup={true}
                  styleListMenu={{ maxWidth: '328px' }}
                  horizontalAnchor="right"
                  horizontalTransform="right"
                  style={{ height: '32px' }}
                />
              </div>
            </Box>
          </div>
        </Box>
      </Box>
      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        title="Mời quan tâm tuyển dụng"
        recruitId={id}
      />
      <DialogConfirmDelete
        title="Xóa tuyển dụng"
        text="Bạn có chắc chắn muốn xóa tuyển dụng này không?"
        open={openDialogDelete}
        handleClose={() => setOpenDialogDelete(false)}
        action={handleDeleteRecruit}
        labelButton="Xóa"
        loading={loadingDelete}
        setLoading={setLoadingDelete}
      />

      {openDialogCreateCV && (
        <DialogRecruitCreateCV
          open={openDialogCreateCV}
          handleClose={handleClose}
          setOpen={setOpenDialogCreateCV}
          setCreateRecruitCV={setCreateRecruitCV}
          createRecruitCV={createRecruitCV}
          setCVSelect={setCVSelect}
          cvSelect={cvSelect}
          setOpenAl={setOpenAl}
        />
      )}
      {openDialogReport && (
        <DialogReportRecruit
          open={openDialogReport}
          handleClose={() => setOpenDialogReport(false)}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo tuyển dụng'}
          headerSubText={'Bạn có thể báo cáo tuyển dụng sau khi chọn vấn đề.'}
          listCategoriesReport={ReportInfo}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          recruitReport={recruitInfo}
          type={'Recruit'}
          nameInfo={'tuyển dụng'}
        />
      )}
      {openAl?.boolean && (
        <SnackbarAlert
          open={openAl?.boolean}
          message={openAl?.text}
          setOpen={setOpenAl}
          code={openAl?.code}
        />
      )}
    </>
  );
}
