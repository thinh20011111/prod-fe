import React, { useEffect, useState } from 'react';
import { PATHS } from 'src/constants/paths';
import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  deleteCourseApi,
  getCalendarCourseApi,
  getCourseCategories,
  getListInvitation,
  interesteCourseApi,
  noInteresteCourseApi,
  respondInvitationCourse,
  respondInvitationHostCourse
} from 'src/apis/socialCourse.api';
import { createUpdatePostApi } from 'src/apis/socialPost.api';
import calendar from 'src/assets/images/calendar.png';
import courseCoverDefault from 'src/assets/images/group_cover.png';
import {
  formatDateTimeToStringDateTime,
  formatNumberVND
} from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import CUPost from 'src/components/CUPost';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { handleTimeShow } from 'src/helpers/string';
import { getCourseDetailRequest } from 'src/store/action/socialCourseAction';
import CourseCreateUpdate from '../CourseCreateUpdate';
import ChapterCreateUpdate from '../CourseCreateUpdate/ChapterCreateUpdate';
import CourseDetail from '../CourseDetail';
import CourseCalendar from './CourseCalendar';
import CourseDetailHost from './CourseDetailHost';
import CourseHome from './CourseHome';
import Loading from 'src/components/Loading/Loading';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor } from 'src/constants/styles';
import { ResponseApi } from 'src/@types/api';
const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        display: 'flex',
        marginTop: 20,
        marginBottom: 20,
        width: '100%',
        justifyContent: 'center'
      },
      feedPreview: {
        width: '90%',
        padding: '10px',
        maxWidth: 1000,
        borderRadius: '10px'
      },
      courseList: {
        width: '94%',
        maxWidth: '800px',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '95%'
        },
        borderRadius: '10px'
      },
      courseHome: {
        width: '95%',
        padding: '0px 10px',
        borderRadius: '10px'
      },
      courseDetail: {
        width: '100%'
      },
      rootCard: {
        border: '1px solid rgba(0,0,0,0.1)',
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer'
      },
      rootListCourse: {
        border: '1px solid rgba(0,0,0,0.1)',
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        margin: '10px',
        position: 'relative',
        minWidth: '620px',
        cursor: 'pointer'
      },
      rootListCourseInvite: {
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        margin: '0px 10px',
        position: 'relative',
        minWidth: '620px',
        cursor: 'pointer'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        wordBreak: 'break-all'
      },
      wrapCard: {
        display: 'flex',
        alignItems: 'center'
      },
      wrapCardMedia: {
        maxWidth: '162px',
        marginLeft: '12px',
        borderRadius: '8px'
      },
      wrapCardContent: {
        marginTop: '12px',
        width: '100%',
        paddingRight: '220px!important'
      },
      divFlex: {
        display: 'flex'
      },
      divFlexCol: {
        display: 'flex',
        flexDirection: 'column'
      },
      wrapButton: {
        padding: '3px',
        width: '400px',
        display: 'flex',
        justifyContent: 'end',
        position: 'absolute',
        top: '28px',
        right: '8px'
      },
      wrapItem: {
        width: '100%',
        height: '100%'
      },
      divBox: {
        height: '82%'
      },
      divWrap: {
        paddingBottom: '8px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      },
      wrapBanner: {
        minHeight: 140,
        borderRadius: '8px 8px 0 0'
      },
      cardContent: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0px 10px 0px 10px',
        '&:hover': {
          backgroundColor: 'background.hover'
        },
        '& .MuiCardContent-root': {
          height: '100%'
        },
        height: '100%',
        width: '100%'
      },
      wrapContent: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '0px 0px 0px 8px',
        width: '100%'
      },
      secondaryText: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%'
      },
      wrapButtonInterested: {
        display: 'flex',
        justifyContent: 'center',
        margin: '8px 0px'
      },
      divFlexCenter: {
        display: 'flex',
        alignItems: 'center'
      },
      avatar: {
        '& .MuiAvatar-img': {
          width: '25px',
          height: '25px'
        }
      },
      cardMediaInvite: {
        width: '162px !important',
        marginLeft: '8px',
        padding: '5px',
        borderRadius: '12px'
      },
      bannerCourse: {
        maxWidth: '162px',
        height: '110px',
        borderRadius: '10px !important'
      },
      cardContentInvite: {
        marginTop: '12px',
        width: '100%',
        paddingRight: '230px'
      },
      wrapNoContent: {
        height: '100%',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column'
      },
      imgNoContent: {
        height: '150px',
        width: '150px'
      },
      textNoContent: {
        color: '#717171 !important',
        margin: '8px !important'
      },
      rootPreview: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        height: '100%'
      },
      wrapPreview: {
        width: '100%',
        padding: '10px 10px',
        backgroundColor: theme.palette.background.primary,
        borderRadius: '10px',
        height: '100%'
      },
      tableHost: {
        width: '100%',
        height: '100%',
        marginTop: '10px',
        padding: '0px 40px 60px '
      },
      tableCourse: {
        minWidth: '650px !important'
      },
      typographyHost: {
        fontWeight: '700 !important',
        fontSize: '20px !important',
        paddingLeft: '14px !important'
      },
      tableCell: {
        padding: '10px !important'
      },
      coursePlay: {
        display: 'flex',
        alignItems: 'center'
      },

      infoAccount: {
        display: 'flex',
        alignItems: 'center',
        marginTop: '10px !important'
      },
      titleAllCell: {
        fontSize: '14px !important'
      },
      titleCell: {
        fontSize: '14px !important',
        fontWeight: '700 !important'
      },

      chip: {
        width: 'fit-content'
      },
      buttonActions: {
        display: 'flex',
        alignItems: 'center'
      },
      rowCourse: {
        '&:last-child td, &:last-child th': { border: '0 !important' }
      },
      cursorCourse: {
        cursor: 'pointer'
      },
      hiddenPreview: {
        display: 'none'
      }
    }),
  { index: 1 }
);

const CourseCenter = (props: any) => {
  const history = useHistory();
  const match = useRouteMatch<any>();
  const matchesCreate = useMediaQuery('(max-width:1000px)');
  const dispatch = useDispatch();
  const classes = useStyles();
  const theme: any = useTheme();
  const [courseList, setCourseList] = useState<any>(null);
  const [openCUPostToFeed, setOpenCUPostToFeed] = useState<any>(false);
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    useState<any>(false);
  const [courseSelected, setCourseSelected] = useState<any>(null);
  const [shareTo, setShareTo] = useState('');
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [typeOpenDialog, setTypeOpenDialog] = useState<any>('');
  const [reloadData, setReloadData] = useState<boolean>(false);
  const [listJoinCourse, setListJoinCourse] = useState<any>([]);
  const [listDeleteCourse, setListDeleteCourse] = useState<any>([]);
  const [listSkipCourse, setListSkipCourse] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusCourse, setStatusCourse] = React.useState<string>(null);
  const [isLoadingDeleteCourse, setIsLoadingDeleteCourse] = useState(false);
  const [categories, setCategories] = React.useState<any>([]);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [getInvite, setGetInvite] = React.useState({ type: '', id: null });
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [idDisabled, setIdDisabled] = React.useState<string>('');
  const course = useSelector((state: any) => state.courseReducer) || {};
  let query = useQuery();
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const fetchCalendarCourse = async (params: any, timeDelay: number = 0) => {
    try {
      setIsLoading(true);
      let response = await getCalendarCourseApi(params);
      if (response.status === 200) {
        setCourseList(response.data);
        setTypeOpenDialog('');
      }
    } catch (e) {
    } finally {
      if (timeDelay) setTimeout(() => setIsLoading(false), timeDelay);
      else setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    let response = await getCourseCategories();
    if (response.status === 200) {
      setCategories(response.data);
    }
  };

  const fetchInvitionCourse = async () => {
    let response: ResponseApi = await getListInvitation({
      limit: 10
    });
    if (response.status === 200) {
      setIsLoading(false);
      setCourseList(response.data.data);
      setTypeOpenDialog('');
    }
  };


  React.useEffect(() => {
    fetchCategories();
  }, []);

  React.useEffect(() => {
    fetchCalendarCourse(
      {
        only_current_user: true,
        status: statusCourse
      },
      500
    );
  }, [statusCourse]);

  const handleShareCourseNow = async (id: any) => {
    try {
      let dataShareCourse = {
        visibility: 'public',
        extra_body: {},
        life_course: null,
        poll: null,
        mention_ids: null,
        reblog_of_id: null,
        post_type: null,
        status: '',
        shared_course_id: id
      };
      const response = await createUpdatePostApi(dataShareCourse, null);
      if (response.status === 200) {
        // alert
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Chia sẻ khóa học thành công.'
        });
      }
    } catch (error) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Chia sẻ khóa học thất bại.Vui lòng thử lại sau!'
      });
    }
  };

  const handleDeleteCourse = async () => {
    setIsLoadingDeleteCourse(true);
    try {
      const checkCallApi = () => {
        if (typeOpenDialog === 'cancel_course') {
          return deleteCourseApi(courseSelected?.id);
        } else if (typeOpenDialog === 'delete_interest_course') {
          return noInteresteCourseApi(courseSelected?.id);
        } else {
          return respondInvitationCourse(courseSelected?.id, {
            status: 'rejected'
          });
        }
      };
      let response = await checkCallApi();
      if (response.status === 200) {
        setIsLoadingDeleteCourse(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message:
            typeOpenDialog === 'cancel_course'
              ? 'Xóa khóa học thành công'
              : 'Bỏ chọn khóa học thành công'
        });
        setOpenDialogDelete(false);
        setReloadData(true);
        if (typeOpenDialog === 'cancel_course') {
          fetchCalendarCourse({
            only_current_user: true,
            status: statusCourse
          });
          setListDeleteCourse(listDeleteCourse.concat([courseSelected?.id]));
        } else if (typeOpenDialog === 'delete_interest_course') {
          setListDeleteCourse(listDeleteCourse.concat([courseSelected?.id]));
        } else {
          fetchInvitionCourse();
          setListSkipCourse(listSkipCourse.concat([courseSelected?.id]));
        }
      }
    } catch (error: any) {
      setIsLoadingDeleteCourse(false);
      setOpenDialogDelete(false);
      setNoti({
        code: 400,
        message: error.response.data.error
      });
      setOpenSnackbar(true);
    }
  };
  const handleJoinCourse = async (idCourse: any, typeJoin: any) => {
    let response;
    let { key } = match.params;
    if (key === 'invites') {
      if (typeJoin === 'interested' && idCourse) {
        response = await respondInvitationCourse(idCourse, {
          status: 'approved'
        });
        setGetInvite({ type: 'invites', id: idCourse });
      } else if (typeJoin === 'no_interested' && idCourse) {
        response = await respondInvitationCourse(idCourse, {
          status: 'rejected'
        });
      }
    } else {
      if (typeJoin === 'interested' && idCourse) {
        response = await interesteCourseApi(idCourse);
      } else if (typeJoin === 'no_interested' && idCourse) {
        response = await noInteresteCourseApi(idCourse);
      }
    }

    if (response.status === 200) {
      setReloadData(true);
      setListJoinCourse(
        [{ id: idCourse, typeJoin: typeJoin }].concat(listJoinCourse)
      );
    }
  };

  const handleRespondInviteHost = async (idCourse, params) => {
    let response = await respondInvitationHostCourse(idCourse, params);
    if (response.status === 200) {
      setGetInvite({ type: 'invites', id: idCourse });
    }
  };
  const handleCopyURL = (item, text, textError) => {
    let originLocation = window.location.origin;
    const fullURL = `${originLocation}/course/${item.id}`;

    navigator.clipboard
      .writeText(fullURL)
      .then(() => {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: text
        });
      })
      .catch(error => {
        setOpenSnackbar(true);
        setNoti({
          code: 400,
          message: textError
        });
      });
  };

  const optionShare = (course: any) => {
    return [
      [
        {
          id: 0,
          key: 'share_now',
          label: 'Chia sẻ ngay',
          icon: 'fal fa-share',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => handleShareCourseNow(course.id)
        },
        {
          id: 1,
          key: 'share',
          label: 'Chia sẻ lên bảng tin',
          icon: 'fal fa-edit',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setCourseSelected(course);
            setOpenCUPostToFeed(true);
          }
        },
        {
          id: 3,
          key: 'shareToGroup',
          label: 'Chia sẻ lên nhóm',
          icon: 'fal fa-users',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setShareTo('group');
            setCourseSelected(course);
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 4,
          key: 'shareToPage',
          label: 'Chia sẻ lên Trang',
          icon: 'fa-light fa-flag',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setOpenDialogShareToGroup(true);
            setShareTo('page');
            setCourseSelected(course);
          }
        },
        {
          id: 5,
          key: 'shareToFriend',
          label: 'Chia sẻ lên trang cá nhân của bạn bè',
          icon: 'fal fa-user-friends',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setShareTo('friend');
            setCourseSelected(course);
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 5,
          key: 'copyLink',
          label: 'Sao chép liên kết',
          icon: 'fal fa-link',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            handleCopyURL(
              course,
              'Sao chép liên kết thành công.',
              'Sao chép liên kết thất bại!'
            );
          }
        }
      ]
    ];
  };

  const optionsButtonMoreAction = (courseAction: any, reject = null) => {
    let course: any = reject ? courseAction?.course : courseAction;
    let optionRender: any = [
      [
        {
          id: 'invite',
          label: 'Mời',
          icon: 'fa-light fa-envelope',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setOpenDialogInvite(true);
            setCourseSelected(course);
          },
          visiable: course?.status === 'approved' ? 'visible' : 'hidden'
        },
        {
          id: 'share',
          label: 'Chia sẻ',
          icon: 'fal fa-share',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          isFather: true,
          options: [
            [
              {
                id: null,
                title: 'Chia sẻ khóa học'
              }
            ],
            [
              {
                id: 0,
                key: 'share_now',
                label: 'Chia sẻ ngay',
                icon: 'fal fa-share',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                },
                action: () => handleShareCourseNow(course.id)
              },
              {
                id: 1,
                key: 'share',
                label: 'Chia sẻ lên bảng tin',
                icon: 'fal fa-edit',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                },
                action: () => {
                  setCourseSelected(course);
                  setOpenCUPostToFeed(true);
                }
              },
              {
                id: 3,
                key: 'shareToGroup',
                label: 'Chia sẻ lên nhóm',
                icon: 'fal fa-users',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                },
                action: () => {
                  setShareTo('group');
                  setCourseSelected(course);
                  setOpenDialogShareToGroup(true);
                }
              },
              {
                id: 4,
                key: 'shareToPage',
                label: 'Chia sẻ lên Trang',
                icon: 'fa-light fa-flag',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                },
                action: () => {
                  setCourseSelected(course);
                  setOpenDialogShareToGroup(true);
                  setShareTo('page');
                }
              },
              {
                id: 5,
                key: 'shareToFriend',
                label: 'Chia sẻ lên trang cá nhân của bạn bè',
                icon: 'fal fa-user-friends',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                },
                action: () => {
                  setShareTo('friend');
                  setCourseSelected(course);
                  setOpenDialogShareToGroup(true);
                }
              }
            ]
          ],
          visiable: course?.status === 'approved' ? 'visible' : 'hidden'
        },
        {
          id: 'copy_course',
          label: 'Sao chép khóa học',
          icon: 'fa-light fa-copy',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            handleCopyURL(
              course,
              'Sao chép khóa học thành công.',
              'Sao chép khóa học thất bại'
            );
          }
        }
      ]
    ];
    let filterRender = optionRender.map(item =>
      item.filter((el: any) => el?.visiable !== 'hidden')
    );
    let { key }: any = match.params;

    if (key === 'invites') {
      return filterRender.map((el: any) =>
        [
          {
            id: 'reject_course',
            label: 'Bỏ qua khóa học',
            icon: 'fa-light fa-eye-slash',
            styleIcon: {
              fontSize: '20px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
            },
            action: () => {
              setCourseSelected(course);
              setOpenDialogDelete(true);
              setTypeOpenDialog('reject_course');
            }
          }
        ].concat(el)
      );
    } else {
      return filterRender;
    }
  };

  const renderListCourse = (
    course: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_course: any = listJoinCourse?.find(
      (el: any) => el.id === course.id
    )
      ? listJoinCourse?.filter((el: any) => el.id === course.id)?.[0]
          ?.typeJoin === 'interested'
        ? 'interested'
        : 'no-interested'
      : course?.course_relationships?.follow_course
      ? 'interested'
      : 'no-interested';
    let removedCourse: any =
      listDeleteCourse.length && listDeleteCourse.includes(course.id);

    return removedCourse ? null : (
      <Box key={course.id}>
        <Grid container spacing={2}>
          <Grid item xs={7} sm={7} md={7} lg={8} xl={8}>
            <div onClick={() => history.push(`/course/${course.id}/about`)}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  width: '100%',
                  cursor: 'pointer'
                }}
              >
                <CardMedia
                  sx={{
                    maxWidth: '162px',
                    marginLeft: '12px',
                    borderRadius: '8px'
                  }}
                  component="img"
                  height="108"
                  image={
                    course?.banner
                      ? course.banner.preview_url
                      : courseCoverDefault
                  }
                />
                <CardContent sx={{ width: '100%' }}>
                  <Typography
                    variant="body2"
                    fontWeight={500}
                    color="text.secondary"
                  >
                    {!!course?.start_date && handleTimeShow(course?.start_date)}
                  </Typography>
                  <Tooltip title={course?.title}>
                    <Typography
                      gutterBottom
                      variant="h6"
                      component="div"
                      className={classes.lineClamp}
                    >
                      {course?.title}
                    </Typography>
                  </Tooltip>
                  <Typography gutterBottom variant="body2">
                    {course?.page?.title ??
                      course?.page_owner?.title ??
                      course?.account?.display_name}{' '}
                    · {course?.followers_count} người quan tâm
                  </Typography>
                  <Chip
                    size="small"
                    sx={{
                      backgroundColor: buttonColor.backgroundColor,
                      color: '#ffffff'
                    }}
                    label={
                      parseInt(course?.price) === 0
                        ? 'Miễn phí'
                        : `${formatNumberVND(course?.price)}`
                    }
                  />
                </CardContent>
              </Box>
            </div>
          </Grid>
          <Grid item xs={5} sm={5} md={5} lg={4} xl={4}>
            <div
              style={{
                padding: '3px',
                width: '100%',
                display: 'flex',
                justifyContent: 'end',
                alignItems: 'center',
                height: '100%'
              }}
            >
              {buttonAction && (
                <ButtonCustom
                  label="Quan tâm"
                  icon={
                    <i
                      style={{
                        fontSize: '16px',
                        color:
                          relationship_course === 'interested'
                            ? buttonColor.backgroundColor
                            : theme.palette.mode === 'dark'
                            ? '#fff'
                            : '#050505'
                      }}
                      className={
                        relationship_course === 'interested'
                          ? 'fa-solid fa-star'
                          : 'fa-light fa-star'
                      }
                    ></i>
                  }
                  style={{
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? relationship_course === 'interested'
                          ? '#263951'
                          : '#4B4B4B'
                        : relationship_course === 'interested'
                        ? '#E7F3FF'
                        : '#E4E6EB',
                    color:
                      relationship_course === 'interested'
                        ? buttonColor.backgroundColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505',
                    padding: '0 10px',
                    maxWidth: '250px',
                    whiteSpace: 'nowrap'
                  }}
                  action={() => {
                    handleJoinCourse(
                      course?.id,
                      relationship_course === 'interested'
                        ? 'no_interested'
                        : 'interested'
                    );
                  }}
                />
              )}
              {buttonMoreAction && (
                <IconButtonOptions
                  icon={
                    <i
                      className="fa-solid fa-ellipsis"
                      style={{ fontSize: 18 }}
                    ></i>
                  }
                  style={{
                    width: '50px'
                  }}
                  action={buttonMoreAction.action}
                  options={buttonMoreAction.options}
                  openPopup={true}
                  styleListMenu={buttonMoreAction.styleListMenu}
                  stylePopup={{ paddingTop: '10px', zIndex: 1000 }}
                  disablePortal={false}
                />
              )}
            </div>
          </Grid>
        </Grid>
      </Box>
    );
  };
  const checkShowIconDelete: any = ['approved'];
  const renderListCourseHost = () => {
    return (
      <TableContainer component={Paper} className={classes.tableHost}>
        <Table className={classes.tableCourse} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell className={classes.tableCell} width="450px">
                Danh sách khóa học
              </TableCell>
              <TableCell className={classes.tableCell} align="left">
                Trạng thái
              </TableCell>
              <TableCell className={classes.tableCell} align="left">
                Ngày thêm
              </TableCell>
              <TableCell className={classes.tableCell} align="left">
                Số Video
              </TableCell>
              <TableCell className={classes.tableCell} align="center">
                Giá tiền
              </TableCell>
              <TableCell
                className={classes.tableCell}
                align="right"
                width="50px"
              ></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {courseList?.map((item: any, index) => (
              <>
                <TableRow
                  className={classes.rowCourse}
                  key={item?.id}
                  style={{ borderTop: '1px solid #ccc' }}
                >
                  <TableCell
                    className={classes.tableCell}
                    component="th"
                    scope="row"
                  >
                    <Grid className={classes.coursePlay} container spacing={2}>
                      <Grid
                        item
                        xs={5}
                        onClick={() => history.push(`/course/${item.id}/about`)}
                        className={classes.cursorCourse}
                      >
                        <CardMedia
                          className={classes.bannerCourse}
                          component="img"
                          image={
                            item?.banner
                              ? item.banner.preview_url || item.banner.url
                              : courseCoverDefault
                          }
                        />
                      </Grid>
                      <Grid item xs={7}>
                        <Grid>
                          <Grid
                            onClick={() =>
                              history.push(`/course/${item.id}/about`)
                            }
                            className={classes.cursorCourse}
                          >
                            <Typography
                              className={classes.lineClamp}
                              style={{
                                fontSize: '16px ',
                                fontWeight: '500 '
                              }}
                            >
                              {item?.title}
                            </Typography>
                          </Grid>
                          <Typography
                            component="span"
                            className={classes.lineClamp}
                          >
                            {item?.description_course}
                          </Typography>
                        </Grid>
                        <Grid className={classes.infoAccount}>
                          <AvatarSocial
                            type="feed"
                            avatarObj={
                              item?.page_owner?.id
                                ? item?.page_owner?.avatar_url
                                : item?.account?.avatar_url ??
                                  item?.account?.avatar_static
                            }
                            isPopup="true"
                            object={
                              item?.page_owner?.id
                                ? item?.page_owner
                                : item?.account
                            }
                            style={{
                              width: '32px',
                              height: '32px'
                            }}
                          ></AvatarSocial>
                          <NameSocial
                            name={
                              item?.page_owner === null
                                ? item?.account?.display_name
                                : item?.page_owner?.title
                            }
                            isPopup
                            object={
                              item?.page_owner === null
                                ? item?.account
                                : item?.page_owner
                            }
                            style={{ marginLeft: '10px' }}
                          />
                        </Grid>
                      </Grid>
                    </Grid>
                  </TableCell>
                  <TableCell className={classes.tableCell} align="left">
                    <Typography
                      className={classes.titleCell}
                      style={{
                        color:
                          item?.status === 'pending'
                            ? '#FCDC00'
                            : item?.status === 'approved'
                            ? '#7ED321'
                            : item?.status === 'rejected' ||
                              item?.status === 'locked'
                            ? '#FF3000'
                            : '#ccc'
                      }}
                    >
                      {item?.status === 'pending'
                        ? 'Đang chờ'
                        : item?.status === 'approved'
                        ? 'Đã được duyệt'
                        : item?.status === 'rejected'
                        ? 'Từ chối'
                        : item?.status === 'locked'
                        ? 'Vi phạm'
                        : 'Bản nháp'}
                    </Typography>
                  </TableCell>
                  <TableCell className={classes.tableCell} align="left">
                    <Typography className={classes.titleAllCell}>
                      Ngày:{' '}
                      {new Date(item?.created_at).getDate() +
                        '-' +
                        (new Date(item?.created_at).getMonth() + 1) +
                        '-' +
                        new Date(item?.created_at).getFullYear()}
                    </Typography>
                    <Typography
                      className={classes.titleAllCell}
                      style={{ paddingTop: '10px' }}
                    >
                      {item?.account?.display_name}
                    </Typography>
                  </TableCell>
                  <TableCell className={classes.tableCell} align="center">
                    {item?.video_counts}
                  </TableCell>
                  <TableCell className={classes.tableCell} align="center">
                    {item?.price !== 0
                      ? item?.price.toLocaleString('it-IT', {
                          style: 'currency',
                          currency: 'VND'
                        })
                      : 'Miễn phí'}
                  </TableCell>
                  {!checkShowIconDelete.includes(item?.status) &&
                  item?.course_relationships?.host_course === true ? (
                    <TableCell className={classes.tableCell} align="left">
                      <ButtonInherit
                        label={<CloseIcon color="warning" />}
                        style={{ backgroundColor: 'transparent' }}
                        action={() => {
                          setTypeOpenDialog('cancel_course');
                          setOpenDialogDelete(true);
                          setCourseSelected(item);
                        }}
                      />
                    </TableCell>
                  ) : null}
                </TableRow>
                <Divider
                  sx={{ marginTop: '1px', borderBottomWidth: 'inherit' }}
                />
              </>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
  };

  const renderCardCourse = (
    course: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_course: any = listJoinCourse?.find(
      (el: any) => el.id === course.id
    )
      ? listJoinCourse?.filter((el: any) => el.id === course.id)?.[0]
          ?.typeJoin === 'interested'
        ? 'interested'
        : 'no-interested'
      : course?.course_relationships?.follow_course
      ? 'interested'
      : 'no-interested';

    let removedCourse: any =
      listDeleteCourse.length && listDeleteCourse.includes(course.id);
    return removedCourse ? null : (
      <div className={classes.wrapItem}>
        <div className={classes.rootCard}>
          <Box className={classes.divBox}>
            <div
              className={classes.divWrap}
              onClick={() => history.push(`/course/${course.id}/about`)}
            >
              <CardMedia
                component="img"
                height="140"
                image={
                  course?.banner
                    ? course.banner.preview_url
                    : courseCoverDefault
                }
                className={classes.wrapBanner}
              />
              <CardContent className={classes.cardContent}>
                <div className={classes.wrapContent}>
                  <div className={classes.secondaryText}>
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      color="text.secondary"
                    >
                      {!!course?.start_time &&
                        formatDateTimeToStringDateTime(
                          course?.start_time,
                          true
                        )}
                    </Typography>
                    <Tooltip title={course?.title}>
                      <Typography
                        gutterBottom
                        variant="h5"
                        component="div"
                        className={classes.lineClamp}
                        style={{
                          fontSize: 22,
                          width: '100%'
                        }}
                      >
                        {course?.title}
                      </Typography>
                    </Tooltip>
                  </div>
                  <div className={classes.divFlexCol}>
                    <Typography variant="body2" gutterBottom>
                      {course?.page?.title ??
                        course?.page_owner?.title ??
                        course?.account?.display_name}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      {`${course?.followers_count} người quan tâm`}
                    </Typography>
                  </div>
                  <Chip
                    size="small"
                    label={
                      parseInt(course?.price) === 0
                        ? 'Miễn phí'
                        : `${formatNumberVND(course?.price)}`
                    }
                    sx={{
                      backgroundColor: buttonColor.backgroundColor,
                      color: '#ffffff'
                    }}
                    className={classes.chip}
                  />
                </div>
              </CardContent>
            </div>
          </Box>
          <div className={classes.wrapButtonInterested}>
            {buttonAction && (
              <ButtonCustom
                label="Quan tâm"
                icon={
                  <i
                    style={{
                      fontSize: '16px',
                      color:
                        relationship_course === 'interested'
                          ? buttonColor.backgroundColor
                          : theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                    }}
                    className={
                      relationship_course === 'interested'
                        ? 'fa-solid fa-star'
                        : 'fa-light fa-star'
                    }
                  ></i>
                }
                style={{
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? relationship_course === 'interested'
                        ? '#263951'
                        : '#4B4B4B'
                      : relationship_course === 'interested'
                      ? '#E7F3FF'
                      : '#E4E6EB',
                  color:
                    relationship_course === 'interested'
                      ? buttonColor.backgroundColor
                      : theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#050505',
                  padding: '0 10px',
                  width: '72%',
                  marginRight: '10px',
                  whiteSpace: 'nowrap'
                }}
                action={() => {
                  handleJoinCourse(
                    course?.id,
                    relationship_course === 'interested'
                      ? 'no_interested'
                      : 'interested'
                  );
                }}
              />
            )}
            <IconButtonOptions
              icon={
                <i className="fa-solid fa-share" style={{ fontSize: 18 }}></i>
              }
              style={{
                width: '15%',
                maxWidth: '80px',
                minWidth: '50px',
                margin: 0
              }}
              action={buttonMoreAction.action}
              options={buttonMoreAction.options}
              openPopup={true}
              styleListMenu={buttonMoreAction.styleListMenu}
              stylePopup={{ paddingTop: '10px', zIndex: 1000 }}
              disablePortal={false}
            />
          </div>
        </div>
      </div>
    );
  };

  const renderListCourseInvites = (
    course: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_course: any =
      listJoinCourse?.length &&
      listJoinCourse?.find((el: any) => el.id === course?.course?.id)
        ? listJoinCourse?.filter((el: any) => el.id === course?.course?.id)?.[0]
            ?.typeJoin === 'interested'
          ? 'interested'
          : 'no-interested'
        : course?.course?.course_relationships?.follow_course
        ? 'interested'
        : 'no-interested';

    let skipCourse: any =
      listSkipCourse.length && listSkipCourse.includes(course?.course?.id);

    return skipCourse ? null : (
      <Box>
        <Grid container spacing={2} justifyContent={'space-between'}>
          <Grid item xs={6} sm={7}>
            <div>
              <Box
                sx={{
                  display: 'flex',
                  width: '100%'
                }}
              >
                <Box>
                  <CardMedia
                    className={classes.cardMediaInvite}
                    component="img"
                    height="108"
                    image={
                      course?.course?.banner
                        ? course?.course.banner.preview_url
                        : courseCoverDefault
                    }
                  />
                </Box>
                <Box sx={{ width: '100%' }}>
                  <CardContent
                    sx={{
                      marginTop: '12px',
                      width: '100%'
                    }}
                  >
                    <Tooltip title={course?.course?.title}>
                      <Typography
                        gutterBottom
                        variant="h6"
                        component="div"
                        className={classes.lineClamp}
                        sx={{ width: '100%', cursor: 'pointer' }}
                        onClick={() =>
                          history.push(`/course/${course?.course.id}/about`)
                        }
                      >
                        {course?.course?.title}
                      </Typography>
                    </Tooltip>
                    <div className={classes.divFlexCenter}>
                      <AvatarSocial
                        object={course?.account}
                        isPopup
                        type="feed"
                        avatarObj={course?.account?.avatar_url}
                        style={{
                          width: '25px',
                          height: '25px',
                          margin: '0px 5px'
                        }}
                      />
                      <NameSocial
                        isPopup
                        name={course?.account?.display_name}
                        object={course?.account}
                      />
                      <Typography sx={{ marginLeft: 0.5 }}>
                        đã mời bạn
                      </Typography>
                    </div>
                  </CardContent>
                </Box>
              </Box>
            </div>
          </Grid>
          <Grid item xs={6} sm={5}>
            <div
              style={{
                padding: '3px',
                display: 'flex',
                justifyContent: 'end',
                width: '100%',
                height: '100%',
                alignItems: 'center'
              }}
            >
              {buttonAction && (
                <div
                  style={{
                    display: 'flex',
                    width: '100%',
                    height: '100%',
                    alignItems: 'center',
                    justifyContent: 'end'
                  }}
                >
                  <ButtonCustom
                    label="Quan tâm"
                    disabled={idDisabled === course?.course?.id}
                    icon={
                      <i
                        style={{
                          fontSize: '16px',
                          color:
                            relationship_course === 'interested'
                              ? buttonColor.backgroundColor
                              : theme.palette.mode === 'dark'
                              ? '#fff'
                              : '#050505'
                        }}
                        className={
                          relationship_course === 'interested'
                            ? 'fa-solid fa-star'
                            : 'fa-light fa-star'
                        }
                      ></i>
                    }
                    style={{
                      backgroundColor:
                        theme.palette.mode === 'dark'
                          ? relationship_course === 'interested'
                            ? '#263951'
                            : '#4B4B4B'
                          : relationship_course === 'interested'
                          ? '#E7F3FF'
                          : '#E4E6EB',
                      color:
                        relationship_course === 'interested'
                          ? buttonColor.backgroundColor
                          : theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505',
                      width: '150px',
                      padding: '0 10px',
                      marginRight: '10px',
                      whiteSpace: 'nowrap'
                    }}
                    action={() => {
                      setIdDisabled(course?.course?.id);
                      handleJoinCourse(course?.course?.id, 'interested');
                    }}
                  />
                </div>
              )}

              {buttonMoreAction && (
                <IconButtonOptions
                  icon={
                    <i
                      className="fa-solid fa-ellipsis"
                      style={{ fontSize: 18 }}
                    ></i>
                  }
                  style={{
                    width: '50px'
                  }}
                  action={buttonMoreAction.action}
                  options={buttonMoreAction.options}
                  openPopup={true}
                  styleListMenu={buttonMoreAction.styleListMenu}
                  stylePopup={{ paddingTop: '10px', zIndex: 1000 }}
                  disablePortal={false}
                />
              )}
            </div>
          </Grid>
        </Grid>
      </Box>
    );
  };

  const renderListCourseInvitesHost = (course, buttonAction) => {
    return (
      <Box>
        <Grid container spacing={2} justifyContent={'space-between'}>
          <Grid item xs={6} sm={7}>
            <div>
              <Box
                sx={{
                  display: 'flex',
                  width: '100%'
                }}
              >
                <Box>
                  <CardMedia
                    className={classes.cardMediaInvite}
                    component="img"
                    height="108"
                    image={
                      course?.course?.banner
                        ? course?.course.banner.preview_url
                        : courseCoverDefault
                    }
                  />
                </Box>
                <Box sx={{ width: '100%' }}>
                  <CardContent
                    sx={{
                      marginTop: '12px',
                      width: '100%'
                    }}
                  >
                    <Tooltip title={course?.course?.title}>
                      <Typography
                        gutterBottom
                        variant="h6"
                        component="div"
                        className={classes.lineClamp}
                        sx={{ width: '100%', cursor: 'pointer' }}
                        onClick={() =>
                          history.push(`/course/${course?.course.id}/about`)
                        }
                      >
                        {course?.course?.title}
                      </Typography>
                    </Tooltip>
                    <div className={classes.divFlexCenter}>
                      <div className={classes.avatar}>
                        <AvatarSocial
                          type="feed"
                          avatarObj={course?.account?.avatar_url}
                          style={{
                            marginRight: '5px'
                          }}
                        />
                      </div>
                      <NameSocial
                        isPopup
                        name={course?.account?.display_name}
                        object={course?.account}
                      />
                      <Typography variant="body2" sx={{ marginLeft: 0.5 }}>
                        đã mời bạn
                      </Typography>
                    </div>
                  </CardContent>
                </Box>
              </Box>
            </div>
          </Grid>
          <Grid item xs={6} sm={5}>
            <div
              style={{
                padding: '3px',
                display: 'flex',
                justifyContent: 'end',
                width: '100%',
                height: '100%',
                alignItems: 'center'
              }}
            >
              {buttonAction && (
                <div
                  style={{
                    display: 'flex',
                    width: '100%',
                    height: '100%',
                    alignItems: 'center',
                    justifyContent: 'end'
                  }}
                >
                  <ButtonCustom
                    label="Từ chối"
                    disabled={idDisabled === course?.course?.id}
                    style={{
                      width: '150px',
                      padding: '0 10px',
                      marginRight: '10px',
                      whiteSpace: 'nowrap'
                    }}
                    action={() => {
                      setIdDisabled(course?.course?.id);
                      handleRespondInviteHost(course?.course?.id, {
                        status: 'rejected'
                      });
                    }}
                  />
                  <ButtonCustom
                    label="Đồng ý"
                    disabled={idDisabled === course?.course?.id}
                    style={{
                      width: '150px',
                      padding: '0 10px',
                      marginRight: '10px',
                      whiteSpace: 'nowrap'
                    }}
                    action={() => {
                      setIdDisabled(course?.course?.id);
                      handleRespondInviteHost(course?.course?.id, {
                        status: 'approved'
                      });
                    }}
                  />
                </div>
              )}
            </div>
          </Grid>
        </Grid>
      </Box>
    );
  };

  const renderNoCourse = (el: any) => {
    return (
      <div className={classes.wrapNoContent}>
        <img className={classes.imgNoContent} src={calendar} alt="img" />
        <Typography className={classes.textNoContent}>{el.text}</Typography>
        <ButtonCustom
          label={el.labelButton}
          style={{
            color: '#fff',
            backgroundColor: buttonColor.backgroundColor,
            width: '200px'
          }}
          action={() => el.action()}
        />
      </div>
    );
  };

  const renderCourseCenter = () => {
    let { key, id }: any = match.params;

    switch (match.path) {
      case PATHS.COURSE: {
        return (
          <div className={classes.courseHome}>
            <CourseHome
              courseList={courseList}
              renderListCourse={renderListCourse}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderCardCourse={renderCardCourse}
              optionShare={optionShare}
            />
          </div>
        );
      }
      case PATHS.COURSE_CREATE: {
        return (
          <div
            className={
              matchesCreate ? classes.hiddenPreview : classes.feedPreview
            }
          >
            <CourseCreateUpdate
              categories={categories}
              setOpenSnackbar={setOpenSnackbar}
              setNoti={setNoti}
            />
          </div>
        );
      }

      case PATHS.COURSE_MINE: {
        return (
          <div
            className={classes.courseList}
            style={{
              maxWidth:
                key === 'past' ||
                key === 'library' ||
                key === 'invites' ||
                key === 'hosting'
                  ? '1200px'
                  : '800px'
            }}
          >
            <CourseCalendar
              courseList={courseList}
              renderCardCourse={renderCardCourse}
              optionShare={optionShare}
              renderListCourse={renderListCourse}
              renderListCourseHost={renderListCourseHost}
              renderNoCourse={renderNoCourse}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderListCourseInvites={renderListCourseInvites}
              renderListCourseInvitesHost={renderListCourseInvitesHost}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
              getInvite={getInvite}
              statusCourse={statusCourse}
              setStatusCourse={setStatusCourse}
            />
          </div>
        );
      }
      case PATHS.COURSE_DETAIL: {
        if (course?.isLoading) {
          return (
            <Box sx={{ display: 'flex', height: '95vh', alignItems: 'center' }}>
              <Loading />
            </Box>
          );
        } else if (
          id &&
          key === 'edit' &&
          id !== 'search' &&
          (course?.info?.course_relationships?.host_course ||
            course?.info?.page_owner?.page_relationship?.role === 'owner' ||
            course?.info?.page_owner?.page_relationship?.role === 'admin' ||
            course?.info?.page_owner?.page_relationship?.role === 'moderator')
        ) {
          return (
            <div className={classes.feedPreview}>
              <div className={classes.rootPreview}>
                <div className={classes.wrapPreview}>
                  <ChapterCreateUpdate
                    setOpenSnackbar={setOpenSnackbar}
                    setNoti={setNoti}
                  />
                </div>
              </div>
            </div>
          );
        } else if (id === 'host') {
          return (
            <div className={classes.courseDetail}>
              <CourseDetailHost
                courseList={courseList}
                renderCardCourse={renderCardCourse}
                optionShare={optionShare}
              />
            </div>
          );
        } else {
          return (
            <div className={classes.courseDetail}>
              <CourseDetail course={course} />
              {/* <CourseDetail
                course={{
                  error: false,
                  info: courseList[1],
                  infoPreview: null,
                  rolePreviewEdit: { role: '' },
                  tempInteract: []
                }}
              /> */}
            </div>
          );
        }
      }
      case PATHS.COURSE_CATEGORY: {
        return (
          <div className={classes.courseHome}>
            <CourseHome
              courseList={courseList}
              renderListCourse={renderListCourse}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderCardCourse={renderCardCourse}
              optionShare={optionShare}
              type="categories"
              renderNoCourse={renderNoCourse}
              category_id={match.params.id}
              categories={categories}
            />
          </div>
        );
      }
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

  React.useEffect(() => {
    let { id, key }: any = match.params;
    if (reloadData === true) {
      switch (match.path) {
        case PATHS.COURSE: {
          fetchCalendarCourse({
            limit: 3,
            only_current_user: true
          });
          break;
        }
        case PATHS.COURSE_DETAIL: {
          setCourseList([]);
          if (id !== 'host' && id !== 'search') {
            if (
              !(course?.info && Object.keys(course?.info)?.length) ||
              course?.info.id !== id
            ) {
              dispatch(getCourseDetailRequest(id));
            }
          } else {
            let userId = query.get('userId');
            let pageId = query.get('pageId');
            fetchCalendarCourse(
              userId
                ? {
                    account_id: userId
                  }
                : { page_owner_id: pageId }
            );
          }
          break;
        }
        case PATHS.COURSE_MINE: {
          if (key === 'hosting') {
            fetchCalendarCourse(
              {
                only_current_user: true,
                status: statusCourse
              },
              500
            );
          }
          break;
        }
        default:
          setCourseList([]);
          break;
      }
    }
  }, [JSON.stringify(match.path), JSON.stringify(match.params), reloadData]);

  useEffect(() => {
    setReloadData(true);
  }, [JSON.stringify(match.params), JSON.stringify(match.path)]);

  return (
    <div className={classes.root}>
      {renderCourseCenter()}
      {openDialogShareToGroup && (
        <DialogShareToGroup
          shareTo={shareTo}
          courseShared={courseSelected}
          open={openDialogShareToGroup}
          handleClose={() => setOpenDialogShareToGroup(false)}
          isSharePost={true}
        />
      )}
      <CUPost
        type="course"
        typePost={'only-post'}
        course={courseSelected}
        openCUPost={openCUPostToFeed}
        setOpenCUPost={setOpenCUPostToFeed}
        handleFinal={() => setOpenCUPostToFeed(false)}
      />
      <DialogConfirmDelete
        title={
          typeOpenDialog === 'cancel_course'
            ? 'Xóa khóa học'
            : 'Bỏ chọn khóa học'
        }
        text={
          typeOpenDialog === 'cancel_course'
            ? 'Bạn có chắc chắn muốn xóa khóa học này không?'
            : '"Bạn có chắc chắn muốn bỏ khóa học này không?"'
        }
        open={openDialogDelete}
        handleClose={() => setOpenDialogDelete(false)}
        action={handleDeleteCourse}
        labelButton="Xóa"
        loading={isLoadingDeleteCourse}
        setLoading={setIsLoadingDeleteCourse}
      />
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        title="Mời quan tâm khóa học"
        courseId={courseSelected?.id}
      />
    </div>
  );
};

export default CourseCenter;
