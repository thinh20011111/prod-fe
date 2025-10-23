import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Grid,
  Hidden,
  Skeleton,
  Typography,
  Stack,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  getCalendarCourseApi,
  getCourseContentLibrary,
  getListCourseJoined,
  getListInvitation,
  getListInvitationHostCourse
} from 'src/apis/socialCourse.api';
import ButtonCustom from 'src/components/Button/Button';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import DialogPreview from 'src/components/Dialog/DialogPreview';
import Loading from 'src/components/Loading/Loading';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import IconButtonOptions from 'src/components/Button/IconButtonOption';

import { boxShadow, buttonColor } from 'src/constants/styles';

import excelIcon from 'src/assets/images/excel-large.png';
import wordIcon from 'src/assets/images/word-large.png';
import pdfIcon from 'src/assets/images/pdf-large.png';
import powerPointIcon from 'src/assets/images/powerpoint.png';
import fileDefault from 'src/assets/images/files.png';
import { useDispatch, useSelector } from 'react-redux';
import { resetCourse } from 'src/store/action/socialCourseAction';
import DialogVerificationUser from 'src/components/Dialog/DialogVerificationUser';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import ButtonInherit from 'src/components/Button/ButtonInherit';

const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    height: '90vh',
    width: '100%'
  },
  rootCourse: {
    width: '100%',
    height: '100%'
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
  wrapHeader: {
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    padding: '18px',
    marginBottom: '8px',
    ...boxShadow,
    borderRadius: '10px'
  },
  typography: {
    fontWeight: '700 !important',
    fontSize: '20px !important',
    margin: '8px 3px !important'
  },
  wrapContent: {
    width: '100%',
    ...boxShadow,
    borderRadius: '10px'
  },
  wrapButton: {
    display: 'flex',
    maxWidth: '60%'
  },
  divFullWidth: {
    width: '100%'
  },
  wrapTitleContent: {
    display: 'flex',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  wrapItemContainer: {
    width: '100%',
    ...boxShadow,
    borderRadius: '10px',
    backgroundColor: theme.palette.background.primary,
    padding: '8px 0px 8px 8px'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  card: {
    height: '240px'
  },
  wrapCourse: {
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    marginBottom: '8px',
    ...boxShadow,
    borderRadius: '10px'
  },
  headerListCourse: {},
  listStatuses: {
    display: 'flex'
  },
  optionStatuses: {
    display: 'none'
  },
  '@media (max-width: 1360px)': {
    headerListCourse: {
      justifyContent: 'space-between'
    },
    listStatuses: {
      display: 'none'
    },
    optionStatuses: {
      display: 'flex'
    }
  },
  '@media (max-width: 540px)': {
    optionStatuses: {
      display: 'flex',
      padding: '0 !important',
      paddingTop: '25px !important',
      paddingLeft: '46px !important'
    }
  },
  titleCourseHost: {
    fontSize: '22px !important',
    fontWeight: '700 !important',
    padding: '40px 46px 0'
  },
  noCourse: {
    width: '100%',
    display: 'flex',
    padding: '15px 20px 20px 20px',
    alignItems: 'center',
    marginLeft: '0',
    borderBottom: '0',
    borderRadius: '10px',
    flexDirection: 'column',
    justifyContent: 'start'
  }
}));

const CourseCalendar = props => {
  const classes = useStyles();
  const theme: any = useTheme();
  const {
    renderListCourse,
    renderListCourseHost,
    renderCardCourse,
    renderNoCourse,
    optionsButtonMoreAction,
    renderListCourseInvites,
    renderListCourseInvitesHost,
    setAllDataInfinity,
    courseList,
    isLoading,
    optionShare,
    getInvite,
    statusCourse,
    setStatusCourse
  } = props;
  const history = useHistory();
  const match: any = useRouteMatch();
  const [filterInvite, setFilterInvite] = React.useState<any>('invite');
  const [openPreview, setOpenPreview] = React.useState(false);
  const [fileSelected, setFileSelected] = React.useState(null);
  const [dimensions, setDimensions] = React.useState<any>(0);
  const dispatch = useDispatch();
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [confirmIdentity_verifications, setConfirmIdentity_verifications] =
    React.useState<any>(false);
  const [openDialogVerificationUser, setOpenDialogVerificationUser] =
    React.useState<any>(false);
  const [openSnackbar, setOpenSnackBar] = React.useState<any>(false);
  const [noti, setNoti] = React.useState({
    code: 200,
    message: ''
  });
  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();

  let filterCourseMe: any = query.get('q');

  const listOptionStatus = [
    {
      id: 1,
      label: 'Tất cả',
      type: null,
      //action cho component icon button component
      action: () => {
        setStatusCourse(null);
      }
    },
    {
      id: 2,
      label: 'Bản nháp',
      type: 'draft',
      //action cho component icon button component
      action: () => {
        setStatusCourse('draft');
      }
    },
    {
      id: 3,
      label: 'Chờ duyệt',
      type: 'pending',
      //action cho component icon button component
      action: () => {
        setStatusCourse('pending');
      }
    },
    {
      id: 4,
      label: 'Vi phạm',
      type: 'locked',
      //action cho component icon button component
      action: () => {
        setStatusCourse('locked');
      }
    },
    {
      id: 5,
      label: 'Đã phê duyệt',
      type: 'approved',
      //action cho component icon button component
      action: () => {
        setStatusCourse('approved');
      }
    },
    {
      id: 6,
      label: 'Từ chối',
      type: 'rejected',
      action: () => {
        setStatusCourse('rejected ');
      }
    }
  ];

  const renderContentLibrary = (file: any) => {
    const type = file?.url?.slice(-5);
    const nameFile = file?.original_file_name;

    const linkImage = () => {
      if (type.includes('doc')) {
        return wordIcon;
      } else if (type.includes('pdf')) {
        return pdfIcon;
      } else if (type.includes('xls')) {
        return excelIcon;
      } else if (type.includes('ppt')) {
        return powerPointIcon;
      } else {
        return file?.preview_url ?? fileDefault;
      }
    };

    return (
      <Card className={classes.card}>
        <CardActionArea
          onClick={() => {
            setOpenPreview(true);
            setFileSelected(file);
          }}
        >
          <CardMedia
            component="img"
            height="200px"
            width="100%"
            image={type ? linkImage() : null}
            alt="content-library"
          />
          <CardContent>
            <Typography className={classes.lineClamp}>{nameFile}</Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    );
  };
  const loadingComponent = () => {
    return (
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}
      >
        <Box sx={{ display: 'flex', width: '90%' }}>
          <Skeleton
            variant="rectangular"
            width={150}
            height={118}
            sx={{ borderRadius: '6px' }}
          />
          <Box
            sx={{
              marginLeft: 2,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <Skeleton width="60%" />
            <Skeleton width="40%" />
            <Skeleton width="20%" />
            <Skeleton width="15%" />
          </Box>
        </Box>
        <Box sx={{ width: '10%' }}>
          {' '}
          <Hidden smDown>
            <Skeleton width="50px" height="60px" />
          </Hidden>
        </Box>
      </Box>
    );
  };

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 1200 && window.innerWidth < 1536) {
        setDimensions(3);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setDimensions(2);
      } else if (window.innerWidth > 600 && window.innerWidth < 900) {
        setDimensions(2);
      } else if (window.innerWidth < 600) {
        setDimensions(1);
      } else {
        setDimensions(4);
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  const renderLoadingLibrary = () => {
    return (
      <Grid container spacing={2}>
        {Array.from(Array(dimensions).keys()).map((e: any, index) => (
          <Grid
            key={index + 'courseCalendar'}
            item
            xs={12}
            sm={6}
            md={6}
            lg={4}
            xl={3}
          >
            <Skeleton variant="rectangular" height={210} />
          </Grid>
        ))}
      </Grid>
    );
  };
  const loadingCategories = () => {
    return (
      <Box
        sx={{
          width: '100%',
          padding: '0px 15px ',
          backgroundColor: 'background.primary'
        }}
      >
        <Grid container spacing={1}>
          {Array.from(Array(dimensions).keys()).map((e: any, index) => (
            <Grid
              key={index + 'courseCalendar'}
              item
              sm={6}
              lg={4}
              xl={3}
              md={6}
            >
              <Box
                sx={{
                  border: '1px solid rgba(0,0,0,0.1)',
                  padding: '10px 5px 30px 5px',
                  borderRadius: '8px'
                }}
              >
                <Box>
                  <Skeleton
                    variant="rectangular"
                    height={140}
                    sx={{ borderRadius: '8px' }}
                  />
                </Box>
                <Box sx={{ marginTop: '10px' }}>
                  <Skeleton width="60%" />
                  <Skeleton width="80%" />
                  <Skeleton />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  };
  const renderMyCourse = () => {
    let { key } = match.params;
    switch (key) {
      case 'interested':
        return (
          <div className={classes.rootDiv}>
            <Typography className={classes.typography}>Quan tâm</Typography>
            <div className={classes.wrapContent}>
              <SocialInfinityScroll
                renderItem={(course: any) =>
                  renderListCourse(course, true, {
                    options: optionsButtonMoreAction(course),
                    styleListMenu: { width: '328px' }
                  })
                }
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarCourseApi}
                params={{
                  following: true,
                  exclude_current_user: true
                }}
                span={12}
                noData={renderNoCourse({
                  labelButton: 'Khám phá khóa học mới',
                  text: 'Khóa học bạn đánh dấu là quan tâm sẽ hiển thị ở đây'
                })}
                loader={loadingComponent()}
              />
            </div>
          </div>
        );
      case 'calendar':
        return (
          <div className={classes.rootDiv}>
            <div className={classes.wrapHeader}>
              <Typography className={classes.typography}>
                Khóa học của bạn
              </Typography>
              <div className={classes.wrapButton}>
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '130px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterCourseMe === 'going'
                          ? '#263951'
                          : '#4B4B4B'
                        : filterCourseMe === 'going'
                        ? '#E7F3FF'
                        : '#E4E6EB',
                    color:
                      filterCourseMe === 'going'
                        ? buttonColor.backgroundColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                  }}
                  label="Sẽ tham gia"
                  action={() => {
                    history.push(`?q=going`);
                  }}
                ></ButtonCustom>
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '190px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterCourseMe === 'interested'
                          ? '#263951'
                          : '#4B4B4B'
                        : filterCourseMe === 'interested'
                        ? '#E7F3FF'
                        : '#E4E6EB',
                    color:
                      filterCourseMe === 'interested'
                        ? buttonColor.backgroundColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                  }}
                  label="Quan tâm"
                  action={() => {
                    history.push(`?q=interested`);
                  }}
                ></ButtonCustom>
              </div>
            </div>
            <div className={classes.wrapContent}>
              <SocialInfinityScroll
                setAllDataInfinity={setAllDataInfinity}
                reLoadData={filterCourseMe}
                renderItem={(course: any) =>
                  renderListCourse(course, filterCourseMe !== 'going', {
                    options: optionsButtonMoreAction(course),
                    styleListMenu: { width: '328px' }
                  })
                }
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarCourseApi}
                params={{
                  following: true
                }}
                span={12}
                noData={renderNoCourse({
                  labelButton: 'Khám phá khóa học mới',
                  text:
                    filterCourseMe === 'going'
                      ? 'Khóa học bạn sẽ tham gia sẽ hiển thị ở đây'
                      : 'Khóa học bạn đánh dấu là quan tâm sẽ hiển thị ở đây'
                })}
                loader={loadingComponent()}
                theEnd={{
                  title: `Khóa học bạn ${
                    filterCourseMe === 'going' ? 'sẽ tham gia' : 'quan tâm'
                  } đã hết`
                }}
              />
            </div>
          </div>
        );
      case 'hosting':
        return (
          <div className={classes.rootCourse}>
            <div
              className={classes.wrapCourse}
              style={{
                marginTop: '10px'
              }}
            >
              <Grid
                container
                display="flex"
                className={classes.headerListCourse}
              >
                <Grid item>
                  <Typography className={classes.titleCourseHost}>
                    Danh sách khóa học
                  </Typography>
                </Grid>
                <Grid
                  item
                  padding="40px 46px 0 0"
                  className={classes.listStatuses}
                >
                  <Stack direction="row" spacing={1} mb={1}>
                    {listOptionStatus.map(filter => (
                      <ButtonCustom
                        style={{
                          margin: '0px 5px',
                          width: 'fit-content',
                          padding: '0px 16px',
                          borderRadius: '50px',
                          color:
                            statusCourse === filter.type
                              ? buttonColor.backgroundColor
                              : theme.palette.text
                        }}
                        label={filter.label}
                        action={() => setStatusCourse(filter.type)}
                        disabled={isLoading}
                      />
                    ))}
                  </Stack>
                </Grid>
                <Grid
                  item
                  padding="40px 46px 0 0"
                  className={classes.optionStatuses}
                >
                  <Box sx={{ display: 'flex' }}>
                    <IconButtonOptions
                      name={
                        listOptionStatus?.find(
                          item => item.type === statusCourse
                        )?.label
                      }
                      icon={
                        <i
                          style={{ fontSize: '16px', color: 'text.primary' }}
                          className="fa-solid fa-caret-down"
                        ></i>
                      }
                      optionCheckDefault={statusCourse}
                      openPopup={true}
                      style={{
                        minWidth: '145px',
                        width: '100%',
                        padding: '0',
                        paddingLeft: '8px',
                        margin: '0px',
                        height: '37px',
                        backgroundColor: 'transparent',
                        border: '1px solid #ccc',
                        justifyContent: 'flex-start'
                      }}
                      stylePopup={{
                        width: 'inherit'
                      }}
                      options={[listOptionStatus]}
                    />
                  </Box>
                </Grid>
              </Grid>
              {isLoading ? (
                <Loading style={{ marginTop: '10px', height: '10vh' }} />
              ) : courseList?.length ? (
                <div>{renderListCourseHost()}</div>
              ) : (
                <div className={classes.noCourse}>
                  {renderNoCourse({
                    labelButton: 'Tạo khóa học mới',
                    text: 'Danh sách khóa học sẽ hiển thị ở đây.',
                    action: () => {
                      if (meInfo.identity_verification) {
                        dispatch(resetCourse());
                        history.push('/courses/create/offline');
                      } else {
                        setConfirmIdentity_verifications(true);
                      }
                    }
                  })}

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
                            Bạn cần xác minh danh tính để tạo tin tuyển dụng
                            mới.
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
              )}
            </div>
          </div>
        );
      case 'invites':
        return (
          <div className={classes.rootDiv}>
            <div className={classes.wrapHeader}>
              <Typography className={classes.typography}>
                Lời mời khóa học
              </Typography>
              <Box style={{ display: 'flex' }}>
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '130px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterInvite !== 'invite'
                          ? '#4B4B4B'
                          : '#263951'
                        : filterInvite !== 'invite'
                        ? '#E4E6EB'
                        : '#E7F3FF',
                    color:
                      filterInvite !== 'invite'
                        ? theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                        : buttonColor.backgroundColor
                  }}
                  label="Mời quan tâm"
                  action={() => setFilterInvite('invite')}
                ></ButtonCustom>
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '130px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterInvite !== 'invite_host'
                          ? '#4B4B4B'
                          : '#263951'
                        : filterInvite !== 'invite_host'
                        ? '#E4E6EB'
                        : '#E7F3FF',
                    color:
                      filterInvite !== 'invite_host'
                        ? theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                        : buttonColor.backgroundColor
                  }}
                  label="Mời giáo viên"
                  action={() => setFilterInvite('invite_host')}
                ></ButtonCustom>
              </Box>
            </div>
            <div className={classes.wrapContent}>
              <SocialInfinityScroll
                setAllDataInfinity={setAllDataInfinity}
                reLoadData={filterInvite}
                renderItem={(course: any) =>
                  filterInvite === 'invite'
                    ? renderListCourseInvites(course, true, {
                        options: optionsButtonMoreAction(course, true),
                        styleListMenu: { width: '328px' }
                      })
                    : renderListCourseInvitesHost(course, true)
                }
                field="course"
                typeLoadMore="maxId"
                limit={10}
                apiGetData={
                  filterInvite === 'invite'
                    ? getListInvitation
                    : getListInvitationHostCourse
                }
                params={
                  ['invite', 'invite_host'].includes(filterInvite)
                    ? null
                    : { status: 'pending' }
                }
                getInvite={getInvite}
                span={12}
                noData={renderNoCourse({
                  labelButton: 'Khám phá khóa học mới',
                  text: 'Khóa học mà bạn được mời sẽ hiển thị ở đây.',
                  action: () => history.push('home')
                })}
                loader={loadingComponent()}
              />
            </div>
          </div>
        );
      case 'past':
        return (
          <div className={classes.rootCourse}>
            <div
              className={classes.wrapHeader}
              style={{
                marginTop: '10px'
              }}
            >
              <div className={classes.wrapTitleContent}>
                <Typography className={classes.typography}>
                  Danh sách khóa học đã học
                </Typography>
              </div>
              <SocialInfinityScroll
                setAllDataInfinity={setAllDataInfinity}
                renderItem={(course: any) =>
                  renderCardCourse(
                    course,
                    { style: { width: '68%', margin: '0px 8px' } },
                    {
                      options: optionShare(course),
                      styleListMenu: { width: '328px' }
                    }
                  )
                }
                typeLoadMore="offset"
                limit={10}
                apiGetData={getListCourseJoined}
                sm={6}
                lg={4}
                xl={3}
                md={6}
                noData={renderNoCourse({
                  labelButton: 'Khám phá khóa học mới',
                  text: 'Khóa học bạn đã tham gia sẽ hiển thị ở đây'
                })}
                loader={loadingCategories()}
              />
            </div>
          </div>
        );
      case 'library':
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
                Thư viện nội dung của bạn
              </Typography>
            </div>

            <div className={classes.wrapItemContainer}>
              <SocialInfinityScroll
                renderItem={(course: any) => {
                  return renderContentLibrary(course);
                }}
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCourseContentLibrary}
                xs={12}
                sm={6}
                md={6}
                lg={4}
                xl={3}
                noData={renderNoCourse({
                  labelButton: 'Tạo khóa học',
                  text: 'Hiện bạn chưa có bài học nào',
                  action: () => {
                    history.push('create/offline');
                  }
                })}
                loader={renderLoadingLibrary()}
              />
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
    <div className={classes.root}>
      {renderMyCourse()}
      {openPreview && (
        <DialogPreview
          open={openPreview}
          setOpen={setOpenPreview}
          file={fileSelected}
        />
      )}
    </div>
  );
};

export default CourseCalendar;
