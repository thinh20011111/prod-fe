import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Link,
  Stack,
  Typography
} from '@mui/material';
import { PATHS } from 'src/constants/paths';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import { resetRecruit } from 'src/store/action/socialRecruitAction';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import {
  deleteCV,
  getCalendarRecruitApi,
  getListCV,
  getListInvitation,
  getListApplyRecruit
} from 'src/apis/socialRecruit.api';
import ButtonCustom from 'src/components/Button/Button';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';

import CloseIcon from '@mui/icons-material/Close';
import { useDispatch, useSelector } from 'react-redux';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { boxShadow, buttonColor } from 'src/constants/styles';
import DialogRecruitCreateCV from '../DialogRecruitCreateCV';
import { buttonColorHover } from 'src/constants/styles';
import { limitText } from 'src/common/limitText';
import DialogVerificationUser from 'src/components/Dialog/DialogVerificationUser';
const useStyles = makeStyles((theme: any) => ({
  root: {
    padding: '15px 20px 20px 20px',
    borderRadius: 10,
    marginTop: 10,
    width: '100%'
  },
  rootRecruit: {
    width: '100%',
    height: '100%'
  },
  wrapHashtag: {
    display: 'flex',
    alignItems: 'center',
    height: 120,
    minWidth: 500,
    backgroundColor: theme.palette.background.primary,
    boxShadow: '0px 1px 2px rgb(0, 0, 0, 0.1)',
    borderRadius: '10px'
  },
  wrapIcon: {
    width: 120,
    height: 120,
    borderRadius: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapInforHashtag: {
    marginLeft: 15
  },
  rootCard: {
    border: '1px solid rgba(0,0,0,0.1)',
    boxShadow: 'none !important',
    borderRadius: '10px !important',
    margin: '10px'
  },
  rootDiv: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'start',
    margin: '0px 8px',
    width: '100%',
    height: '100%'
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
  },
  feedPreview: {
    width: '100%',
    padding: '0px 10px',
    background: '#fff',
    borderRadius: '10px'
  },
  wrapCard: {
    width: '100%',
    maxWidth: '248.8px',
    height: '380px',
    border: 'none',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '10px',
    '&:hover': {
      backgroundColor: '#eee',
      cursor: 'pointer'
    },
    boxShadow: '2px 2px 10px 1px rgb(0 0 0 / 8%)!important'
  },
  wrapChip: {
    fontWeight: '700 !important',
    padding: '3px 8px',
    borderRadius: '3px',
    fontSize: '11px !important',
    color: '#2db14f',
    backgroundColor: '#e5f7ed'
  },
  wrapText: {
    fontWeight: '700 !important',
    fontSize: '15px !important',
    color: '#666',
    marginTop: '30px !important',
    wordBreak: 'break-all'
  },
  wrapColor: {
    position: 'absolute',
    bottom: '20px',
    left: '15px'
  },
  wrapHeader: {
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    padding: '18px',
    marginBottom: '8px',
    ...boxShadow,
    borderRadius: '10px'
  },
  wrapCVContainer: {
    width: '100%',
    ...boxShadow,
    borderRadius: '10px',
    backgroundColor: theme.palette.background.primary,
    padding: '8px 0px 8px 8px'
  },
  backGroundSkeleton: {
    background: theme.palette.scrollY.color
  }
}));

const RecruitCalendar = (props: any) => {
  const classes = useStyles();
  const {
    renderListRecruit,
    renderNoRecruit,
    optionsButtonMoreAction,
    renderListRecruitInvites,
    renderListRecruitInvitesHost,
    renderListApplyRecruit,
    setAllDataInfinity,
    renderLoading,
    renderLoadingOne,
    getInvite,
    isLoading,
    setIsLoading,
    listDeleteRecruit,
    setOpenAl
  } = props;
  const history = useHistory();
  const match: any = useRouteMatch();
  const theme: any = useTheme();
  const [filterTime, setFilterTime] = React.useState<any>('now');
  const [filterInvite, setFilterInvite] = React.useState<any>('invite');
  const [openDialogCreateCV, setOpenDialogCreateCV] =
    React.useState<any>(false);
  const [isUpdate, setIsUpdate] = React.useState<any>(false);
  const [cvSelected, setCVSelected] = React.useState<any>({});
  const [listCVSaved, setListCVSaved] = React.useState<any>([]);
  const [createRecruitCV, setCreateRecruitCV] = React.useState(false);
  const [openDeleteCv, setOpenDeleteCv] = React.useState(false);
  const [loadingDelete, setLoadingDelete] = React.useState(false);
  const [cvId, setCvId] = React.useState();
  const [confirmIdentity_verifications, setConfirmIdentity_verifications] =
    React.useState<any>(false);
  const [openDialogVerificationUser, setOpenDialogVerificationUser] =
    React.useState<any>(false);
  const [openSnackbar, setOpenSnackBar] = React.useState<any>(false);
  const [noti, setNoti] = React.useState({
    code: 200,
    message: ''
  });
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const openCv = useSelector((state: any) => state.recruitReducer.openCv);
  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();
  const dispatch = useDispatch();
  let filterRecruitMe: any = query.get('q');

  const handleClose = () => {
    setOpenDialogCreateCV(null);
  };

  React.useEffect(() => {
    if (openCv === true) {
      setOpenDialogCreateCV(1);
    }
  }, [openCv]);

  const handleOpenDeleteCv = cvId => {
    setCvId(cvId);
    setOpenDeleteCv(true);
  };

  const handleDeleteCV = async idCV => {
    try {
      setLoadingDelete(true);
      setIsLoading && setIsLoading(true);
      let response = await deleteCV(meInfo?.id, idCV);
      if (response.status === 200) {
        setOpenAl &&
          setOpenAl({ text: 'Xóa cv thành công', boolean: true, code: 200 });
        setIsLoading && setIsLoading(false);
        setListCVSaved(prev => prev?.filter((el: any) => el.id !== idCV));
        setOpenDeleteCv(false);
        setLoadingDelete(false);
      }
    } catch (error) {
      setOpenAl &&
        setOpenAl({
          text: 'Xóa cv không thành công',
          boolean: true,
          code: 500
        });
      setOpenDeleteCv(false);
      setLoadingDelete(false);
    }
  };

  const { key } = match.params;
  React.useEffect(() => {
    if (key === 'cvemso' && meInfo?.id) {
      fetchListCV();
    }
  }, [key, meInfo]);

  const fetchListCV = async () => {
    let res = await getListCV(meInfo?.id);
    if (res.status === 200) {
      setListCVSaved(res.data);
    }
  };

  const renderListCV = (cvemso: any) => {
    return (
      <Card
        className={classes.wrapCard}
        onClick={() => {
          setIsUpdate(true);
          setOpenDialogCreateCV(3);
          setCVSelected(cvemso);
        }}
      >
        <CardMedia
          component="img"
          height="215"
          width="100%"
          image={cvemso?.template}
          alt="account-cv"
        />
        <IconButton
          aria-label="close"
          onClick={event => {
            event.stopPropagation();
            handleOpenDeleteCv(cvemso?.id);
          }}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
        <CardContent
          sx={{
            flex: 1
          }}
        >
          <Stack direction="row" spacing={1}>
            <Typography align="center" className={classes.wrapChip}>
              Màu sắc
            </Typography>
            <Typography align="center" className={classes.wrapChip}>
              Sáng tạo
            </Typography>
          </Stack>
          <Typography className={classes.wrapText}>
            {limitText(cvemso?.title, 40)}
          </Typography>
          <Stack direction="row" spacing={1} className={classes.wrapColor}>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 50,
                backgroundColor: '#0a84ff'
              }}
            ></div>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 50,
                backgroundColor: '#00b14f'
              }}
            ></div>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 50,
                backgroundColor: '#ff9f0a'
              }}
            ></div>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 50,
                backgroundColor: '#ff453a'
              }}
            ></div>
          </Stack>
        </CardContent>
      </Card>
    );
  };
  const renderMyRecruit = () => {
    let { key } = match.params;
    switch (key) {
      case 'going':
        return (
          <div className={classes.rootDiv}>
            <Typography
              sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
            >
              Sẽ tham gia
            </Typography>
            <div style={{ width: '100%', ...boxShadow, borderRadius: '10px' }}>
              <SocialInfinityScroll
                renderItem={(recruit: any) =>
                  renderListRecruit(recruit, false, {
                    options: optionsButtonMoreAction(recruit),
                    styleListMenu: { width: '328px' }
                  })
                }
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarRecruitApi}
                params={{
                  recruit_account_status: 'going'
                }}
                span={12}
                noData={renderNoRecruit({
                  labelButton: 'Khám phá tuyển dụng mới',
                  text: 'Tuyển dụng bạn sẽ tham gia sẽ hiển thị ở đây'
                })}
                loader={
                  renderLoadingOne &&
                  renderLoadingOne(classes.backGroundSkeleton)
                }
                listDelete={listDeleteRecruit}
              />
            </div>
          </div>
        );

      case 'interested':
        return (
          <div className={classes.rootDiv}>
            <Typography
              sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
            >
              Quan tâm
            </Typography>
            <div style={{ width: '100%', ...boxShadow, borderRadius: '10px' }}>
              <SocialInfinityScroll
                renderItem={(recruit: any) =>
                  renderListRecruit(recruit, true, {
                    options: optionsButtonMoreAction(recruit),
                    styleListMenu: { width: '328px' }
                  })
                }
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarRecruitApi}
                params={{
                  following: true
                }}
                span={12}
                noData={renderNoRecruit({
                  labelButton: 'Khám phá tuyển dụng mới',
                  text: 'Tuyển dụng bạn đánh dấu là quan tâm sẽ hiển thị ở đây',
                  action: () => {
                    history.push('/recruits/home');
                  }
                })}
                loader={
                  renderLoadingOne &&
                  renderLoadingOne(classes.backGroundSkeleton)
                }
                listDelete={listDeleteRecruit}
              />
            </div>
          </div>
        );
      case 'calendar':
        return (
          <div className={classes.rootDiv}>
            <div className={classes.wrapHeader}>
              <Typography
                sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
              >
                Tuyển dụng của bạn
              </Typography>
              <div
                style={{ display: 'flex', maxWidth: '60%', flexWrap: 'wrap' }}
              >
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '130px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterRecruitMe !== 'going'
                          ? '#4B4B4B'
                          : '#263951'
                        : filterRecruitMe !== 'going'
                        ? '#E4E6EB'
                        : '#E7F3FF',
                    color:
                      filterRecruitMe !== 'going'
                        ? theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                        : buttonColor.backgroundColor
                  }}
                  label="Sẽ tham gia"
                  action={() => {
                    history.push(`?q=going`);
                  }}
                ></ButtonCustom>
                <ButtonInherit
                  style={{
                    margin: '3px 5px',
                    maxWidth: '190px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterRecruitMe !== 'interested'
                          ? '#4B4B4B'
                          : '#263951'
                        : filterRecruitMe !== 'interested'
                        ? '#E4E6EB'
                        : '#E7F3FF',
                    color:
                      filterRecruitMe !== 'interested'
                        ? theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                        : buttonColor.backgroundColor
                  }}
                  label="Quan tâm"
                  action={() => {
                    history.push(`?q=interested`);
                  }}
                ></ButtonInherit>
              </div>
            </div>
            <div
              style={{
                width: '100%',
                ...boxShadow,
                borderRadius: '10px'
              }}
            >
              <SocialInfinityScroll
                setAllDataInfinity={setAllDataInfinity}
                reLoadData={filterRecruitMe}
                renderItem={(recruit: any) =>
                  renderListRecruit(recruit, filterRecruitMe !== 'going', {
                    options: optionsButtonMoreAction(recruit),
                    styleListMenu: { width: '328px' }
                  })
                }
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarRecruitApi}
                params={{
                  following: true
                }}
                span={12}
                noData={renderNoRecruit({
                  labelButton: 'Khám phá tuyển dụng mới',
                  text:
                    filterRecruitMe === 'going'
                      ? 'Tuyển dụng bạn sẽ tham gia sẽ hiển thị ở đây'
                      : 'Tuyển dụng bạn đánh dấu là quan tâm sẽ hiển thị ở đây'
                })}
                loader={
                  renderLoadingOne &&
                  renderLoadingOne(classes.backGroundSkeleton)
                }
                theEnd={{
                  title: `Tuyển dụng bạn ${
                    filterRecruitMe === 'going' ? 'sẽ tham gia' : 'quan tâm'
                  } đã hết`
                }}
                listDelete={listDeleteRecruit}
              />
            </div>
          </div>
        );
      case 'hosting':
        return (
          <div className={classes.rootDiv}>
            <div style={{ width: '100%' }}>
              <div className={classes.wrapHeader}>
                <Typography
                  sx={{ fontWeight: 700, fontSize: 20, margin: '0px 3px 8px' }}
                >
                  Tin tuyển dụng của bạn
                </Typography>
                <div style={{ display: 'flex', maxWidth: '375px' }}>
                  <ButtonCustom
                    style={{
                      margin: '0px 5px',
                      backgroundColor:
                        theme.palette.mode === 'dark'
                          ? filterTime !== 'now'
                            ? '#4B4B4B'
                            : '#263951'
                          : filterTime !== 'now'
                          ? '#E4E6EB'
                          : '#E7F3FF',
                      color:
                        filterTime !== 'now'
                          ? theme.palette.mode === 'dark'
                            ? '#fff'
                            : '#050505'
                          : buttonColor.backgroundColor
                    }}
                    label="Đang diễn ra"
                    action={() => setFilterTime('now')}
                  ></ButtonCustom>
                  <ButtonCustom
                    style={{
                      margin: '0px 5px',
                      backgroundColor:
                        theme.palette.mode === 'dark'
                          ? filterTime !== 'past'
                            ? '#4B4B4B'
                            : '#263951'
                          : filterTime !== 'past'
                          ? '#E4E6EB'
                          : '#E7F3FF',
                      color:
                        filterTime !== 'past'
                          ? theme.palette.mode === 'dark'
                            ? '#fff'
                            : '#050505'
                          : buttonColor.backgroundColor
                    }}
                    label="Trước đây"
                    action={() => setFilterTime('past')}
                  ></ButtonCustom>
                </div>
              </div>
              <div
                style={{ width: '100%', ...boxShadow, borderRadius: '10px' }}
              >
                <SocialInfinityScroll
                  setAllDataInfinity={setAllDataInfinity}
                  reLoadData={filterTime}
                  renderItem={(recruit: any) =>
                    renderListRecruit(recruit, false, {
                      options: optionsButtonMoreAction(recruit),
                      styleListMenu: { width: '328px' }
                    })
                  }
                  typeLoadMore="maxId"
                  limit={10}
                  apiGetData={getCalendarRecruitApi}
                  params={{
                    only_current_user: true,
                    time: filterTime
                  }}
                  span={12}
                  noData={renderNoRecruit({
                    labelButton: 'Tạo tuyển dụng mới',
                    text: `Tuyển dụng bạn đang tổ chức sẽ hiển thị ở đây.
                  Bắt đầu bằng cách tạo tuyển dụng mới.`,
                    action: () => {
                      if (meInfo.identity_verification) {
                        dispatch(resetRecruit());
                        history.push('/recruits/create/offline');
                      } else {
                        setConfirmIdentity_verifications(true);
                      }
                    }
                  })}
                  loader={
                    renderLoadingOne &&
                    renderLoadingOne(classes.backGroundSkeleton)
                  }
                  listDelete={listDeleteRecruit}
                />
              </div>
              {openSnackbar && (
                <SnackbarNotification
                  style={{ marginLeft: '50px' }}
                  open={openSnackbar}
                  setOpen={setOpenSnackBar}
                  code={noti?.code}
                  message={noti?.message}
                />
              )}
              {openDialogVerificationUser && (
                <DialogVerificationUser
                  open={openDialogVerificationUser}
                  setOpen={setOpenDialogVerificationUser}
                  type="VerificationUserGrow"
                  setOpenSnackbar={setOpenSnackBar}
                  setNoti={setNoti}
                  itemSelected={''}
                />
              )}
              {confirmIdentity_verifications && (
                <Box>
                  <Dialog
                    open={confirmIdentity_verifications}
                    onClose={() => {
                      setConfirmIdentity_verifications(false);
                    }}
                    aria-labelledby="alert-dialog-title"
                    aria-describedby="alert-dialog-description"
                  >
                    <DialogContent sx={{ padding: '20px 0px 0px 0px' }}>
                      <DialogTitle id="alert-dialog-title">
                        Bạn cần xác minh danh tính để tạo tin tuyển dụng mới.
                      </DialogTitle>
                    </DialogContent>
                    <DialogActions>
                      <ButtonInherit
                        label="Huỷ"
                        action={() => {
                          setConfirmIdentity_verifications(false);
                        }}
                      ></ButtonInherit>
                      <ButtonInherit
                        label="Xác minh danh tính"
                        variant="contained"
                        action={() => {
                          setConfirmIdentity_verifications(false);
                          setOpenDialogVerificationUser(true);
                        }}
                      ></ButtonInherit>
                    </DialogActions>
                  </Dialog>
                </Box>
              )}
            </div>
          </div>
        );
      case 'invites':
        return (
          <div className={classes.rootDiv}>
            <div className={classes.wrapHeader}>
              <Typography
                sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
              >
                Lời mời quan tâm tuyển dụng
              </Typography>
              <div
                style={{ display: 'flex', maxWidth: '60%', flexWrap: 'wrap' }}
              >
                {/* <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '130px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterInvite !== 'invite'
                          ? '#263951'
                          : '#4B4B4B'
                        : filterInvite !== 'invite'
                        ? '#E7F3FF'
                        : '#E4E6EB',
                    color:
                      filterInvite !== 'invite'
                        ? buttonColor.backgroundColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                  }}
                  label="Mời tham gia "
                  action={() => setFilterInvite('invite')}
                ></ButtonCustom> */}
              </div>
            </div>
            <div style={{ width: '100%', ...boxShadow, borderRadius: '10px' }}>
              <SocialInfinityScroll
                setAllDataInfinity={setAllDataInfinity}
                getInvite={getInvite}
                reLoadData={filterInvite}
                renderItem={(recruit: any) =>
                  filterInvite === 'invite'
                    ? renderListRecruitInvites(recruit, true, {
                        options: optionsButtonMoreAction(recruit, true),
                        styleListMenu: { width: '328px' }
                      })
                    : renderListRecruitInvitesHost(recruit, true)
                }
                field="recruit"
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getListInvitation}
                params={
                  filterInvite === 'invite'
                    ? { sort_by: 'newest' }
                    : { status: 'pending' }
                }
                span={12}
                noData={renderNoRecruit({
                  labelButton: 'Khám phá tuyển dụng mới',
                  text: 'Tuyển dụng mà bạn được mời sẽ hiển thị ở đây.',
                  action: () => {
                    history.push('/recruits/home');
                  }
                })}
                loader={
                  renderLoadingOne &&
                  renderLoadingOne(classes.backGroundSkeleton)
                }
                listDelete={listDeleteRecruit}
              />
            </div>
          </div>
        );
      case 'past':
        return (
          <div className={classes.rootRecruit}>
            <div className={classes.wrapHashtag}>
              <div className={classes.wrapIcon}>
                <AvatarSocial
                  type="feed"
                  avatarObj={meInfo?.avatar_media ?? meInfo?.avatar_static}
                  style={{ width: 100, height: 100 }}
                />
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  minWidth: 380,
                  justifyContent: 'space-between'
                }}
              >
                <div className={classes.wrapInforHashtag}>
                  <Link href={`/user/${meInfo.id}`} underline="none" style={{}}>
                    <Typography
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        color: buttonColor.backgroundColor
                      }}
                    >
                      {meInfo?.display_name}
                    </Typography>
                  </Link>
                  {/* <Typography style={{ fontSize: 17, color: '#65676b' }}>
                    20 bạn chung
                  </Typography> */}
                </div>
              </div>
            </div>
            <div
              className={classes.wrapHeader}
              style={{
                marginTop: '10px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  width: '100%',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight={700}
                  sx={{ margin: '12px 20px' }}
                >
                  Tin đã ứng tuyển
                </Typography>
              </div>

              <SocialInfinityScroll
                setAllDataInfinity={setAllDataInfinity}
                renderItem={(recruit: any) =>
                  renderListApplyRecruit(recruit, true, {
                    options: optionsButtonMoreAction(recruit, true),
                    styleListMenu: { width: '328px' }
                  })
                }
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getListApplyRecruit}
                params={{
                  only_current_user: true
                }}
                // sm={12}
                // lg={12}
                // xl={3}
                // md={12}
                noData={renderNoRecruit({
                  labelButton: 'Khám phá tuyển dụng mới',
                  text: 'Tin đã ứng tuyển của bạn được hiển thị ở đây.',
                  action: () => {
                    history.push('/recruits/home');
                  }
                })}
                loader={
                  renderLoadingOne &&
                  renderLoadingOne(classes.backGroundSkeleton)
                }
                listDelete={listDeleteRecruit}
              />
            </div>
          </div>
        );
      case 'cvemso':
        return (
          <div className={classes.rootDiv}>
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between'
              }}
            >
              <Typography
                sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
              >
                CV đã lưu của bạn
              </Typography>
              <Box
                style={{
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <ButtonInherit
                  label="Tạo CV"
                  icon={
                    <i
                      style={{ color: '#fff', fontSize: 17 }}
                      className="fa-light fa-paper-plane"
                    ></i>
                  }
                  color={buttonColor.backgroundColor}
                  style={{
                    width: 'auto',
                    color: '#fff',
                    backgroundColor: buttonColor.backgroundColor,
                    '&:hover': {
                      backgroundColor: buttonColorHover.backgroundColor
                    }
                  }}
                  action={() => {
                    setOpenDialogCreateCV(1);
                  }}
                />
                {/* <ButtonInherit
                  label="Tải CV lên"
                  icon={<i className="fa-regular fa-upload"></i>}
                  style={{
                    width: 'auto',
                    color: '#fff',
                    backgroundColor: buttonColor.backgroundColor
                  }}
                  action={() => {
                    setOpenDialogCreateCV(6);
                  }}
                /> */}
              </Box>
            </div>

            <div className={classes.wrapCVContainer}>
              <Grid container xs={12} spacing={1}>
                {listCVSaved?.length
                  ? listCVSaved?.map((item: any, index: any) => (
                      <Grid item xs={4} key={index}>
                        {renderListCV(item)}
                      </Grid>
                    ))
                  : isLoading
                  ? renderLoading && renderLoading(classes.backGroundSkeleton)
                  : renderNoRecruit({
                      labelButton: 'Tạo CV',
                      text: 'Hiện bạn chưa có CV nào',
                      action: () => {
                        setOpenDialogCreateCV(1);
                      }
                    })}
              </Grid>
            </div>
          </div>
        );
      default:
        return (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
    bạn đang cố mở có chính xác không."
          />
        );
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        height: '90vh',
        marginLeft: '28px',
        width: '100%'
      }}
    >
      {renderMyRecruit()}
      {openDialogCreateCV && (
        <DialogRecruitCreateCV
          open={openDialogCreateCV}
          handleClose={handleClose}
          setOpen={setOpenDialogCreateCV}
          isUpdate={isUpdate}
          setIsUpdate={setIsUpdate}
          cvSelected={cvSelected}
          createRecruitCV={createRecruitCV}
          setCreateRecruitCV={setCreateRecruitCV}
          setListCVSaved={setListCVSaved}
          setOpenAl={setOpenAl}
        />
      )}
      <DialogConfirmDelete
        title="Xóa CV"
        text="Bạn có chắc muốn xóa cv này?"
        open={openDeleteCv}
        handleClose={() => setOpenDeleteCv(false)}
        action={() => handleDeleteCV(cvId)}
        labelButton="Tôi đồng ý"
        loading={loadingDelete}
        setLoading={setLoadingDelete}
      />
    </div>
  );
};

export default RecruitCalendar;
