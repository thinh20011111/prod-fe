import {
  Box,
  CardActionArea,
  CardContent,
  CardMedia,
  Grid,
  Skeleton,
  Tooltip,
  Typography,
  useMediaQuery
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  deleteEventApi,
  getCalendarEventApi,
  getEventCategories,
  joinEventApi,
  respondInvitationEvent,
  respondInvitationHostEvent
} from 'src/apis/socialEvent.api';
import { createUpdatePostApi } from 'src/apis/socialPost.api';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import calendar from 'src/assets/images/calendar.png';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import CUPost from 'src/components/CUPost';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import Loading from 'src/components/Loading/Loading';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import SnackbarAleft from 'src/components/Snackbar/SnackbarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { PATHS } from 'src/constants/paths';
import { buttonColor } from 'src/constants/styles';
import {
  getEventDetailRequest,
  statusEventUpdate,
  updateEventStatus
} from 'src/store/action/socialEventAction';
import EventCreateUpdate from '../EventCreateUpdate';
import EventPreview from '../EventCreateUpdate/EventPreview';
import EventDetail from '../EventDetail';
import EventCalendar from './EventCalendar';
import EventHome from './EventHome';
import imageDefault from 'src/assets/images/pages_profile.png';
import { limitText } from 'src/common/limitText';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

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
      coverWidgets: {
        width: '100%',
        height: '100%'
      },
      feed: {
        width: '66%',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '66%'
        },
        borderRadius: '10px'
      },
      feedPreview: {
        width: '65%',
        padding: '10px',
        [theme.breakpoints.down('xl')]: {
          width: '90%'
        },
        borderRadius: '10px'
      },
      eventList: {
        width: '94%',
        maxWidth: '800px',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '95%'
        },
        borderRadius: '10px'
      },
      eventHome: {
        width: '95%',
        padding: '0px 10px',
        borderRadius: '10px'
      },
      eventDetail: {
        width: '100%'
      },
      pageInvites: {
        width: '45vw',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '60%'
        },
        display: 'flex',
        flexDirection: 'column'
      },
      topVisibility: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        margin: '10px 0'
      },
      rootCard: {
        border: theme.palette.borderColor.color,
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer'
      },
      rootListEvent: {
        border: theme.palette.borderColor.color,
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        margin: '10px',
        position: 'relative',
        minWidth: '380px',
        cursor: 'pointer'
      },
      rootListEventInvite: {
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        margin: '0px 10px',
        position: 'relative',
        minWidth: '380px',
        cursor: 'pointer'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '3',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        fontSize: '16px !important',
        width: '260px'
      },
      hiddenPreview: {
        display: 'none'
      }
    }),
  { index: 1 }
);

const EventCenter = (props: any) => {
  const history = useHistory();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const theme: any = useTheme();
  const classes = useStyles();
  const matchesCreate = useMediaQuery('(max-width:1000px)');
  const [eventList, setEventList] = useState<any>(null);
  const [eventCategory, setEventCategory] = useState<any>(null);
  const [openCUPostToFeed, setOpenCUPostToFeed] = useState<any>(false);
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    useState<any>(false);
  const [eventSelected, setEventSelected] = useState<any>(null);
  const [shareTo, setShareTo] = useState('');
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [reloadData, setReloadData] = useState<boolean>(false);
  const [listJoinEvent, setListJoinEvent] = useState<any>([]);
  const [listDeleteEvent, setListDeleteEvent] = useState<any>([]);
  const [allDataInfinity, setAllDataInfinity] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const event = useSelector((state: any) => state.eventReducer) || {};
  const [openAl, setOpenAl] = useState({ text: '', boolean: false, code: 0 });
  const [dimensions, setDimensions] = React.useState(window.innerWidth);
  const [loadingDelete, setLoadingDelete] = React.useState(false);
  const [getInvite, setGetInvite] = React.useState({ type: '', id: null });
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const fetchCalendarEvent = async (params: any) => {
    setIsLoading(true);
    let response = await getCalendarEventApi(params);
    if (response.status === 200) {
      setEventList(response.data);
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    const fetchEventCategories = async () => {
      try {
        let response = await getEventCategories();
        if (response.status === 200) {
          setEventCategory(response.data);
        }
      } catch (error) {
        return error;
      }
    };
    fetchEventCategories();
  }, []);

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

  const handleDeleteEvent = async () => {
    try {
      let response = await deleteEventApi(eventSelected?.id);
      setLoadingDelete(true);
      if (response.status === 200) {
        setOpenAl({ text: 'Xóa sự kiện thành công', boolean: true, code: 200 });
        setReloadData(true);
        setListDeleteEvent(listDeleteEvent.concat([eventSelected?.id]));
        setOpenDialogDelete(false);
        setLoadingDelete(false);
        dispatch(statusEventUpdate('update'));
      }
    } catch (error) {
      setOpenAl({
        text: 'Xóa sự kiện không thành công',
        boolean: true,
        code: 500
      });
      setOpenDialogDelete(false);
      setLoadingDelete(false);
    }
  };

  const handleJoinEvent = async (idEvent: any, typeJoin: any) => {
    if (idEvent) {
      let response = await joinEventApi(idEvent, {
        status: typeJoin
      });
      if (response.status === 200) {
        setReloadData(true);
        if (listJoinEvent.map(el => el.id).includes(idEvent)) {
          setListJoinEvent(
            listJoinEvent.map(el =>
              el.id === idEvent ? { id: idEvent, typeJoin: typeJoin } : el
            )
          );
        } else {
          setListJoinEvent(
            listJoinEvent.concat([{ id: idEvent, typeJoin: typeJoin }])
          );
        }
      }
    }
  };

  const handleRespondInvite = async (idEvent: any, typeResponse: any) => {
    try {
      let response = await respondInvitationEvent(idEvent, typeResponse);
      if (response.status === 200) {
        setOpenAl({
          text:
            typeResponse.status === 'rejected'
              ? 'Bỏ qua Sự kiện thành công'
              : 'Đồng ý lời mời tham gia sự kiện',
          boolean: true,
          code: 200
        });
        setReloadData(true);
      }
    } catch (error) {
      setOpenAl({
        text:
          typeResponse === 'rejected '
            ? 'Bỏ qua Sự kiện không thành công'
            : 'Đồng ý lời mời tham gia sự kiện không thành công',
        boolean: true,
        code: 500
      });
    }
  };

  const handleRespondInviteHost = async (idEvent: any, params: any) => {
    let response: any = await respondInvitationHostEvent(idEvent, params);
    if (response.status === 200) {
      setReloadData(true);
      setOpenAl({
        text: response.data.message,
        boolean: true,
        code: 200
      });
      setGetInvite({ type: 'invites', id: idEvent });
      setListJoinEvent(
        listJoinEvent.concat([{ id: idEvent, typeJoin: params?.status }])
      );
    }
  };

  const optionShare = (event: any) => {
    return [
      [
        {
          id: 0,
          key: 'share_now',
          label: 'Chia sẻ ngay',
          icon: 'fal fa-share',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => handleShareEventNow(event.id)
        },
        {
          id: 1,
          key: 'share',
          label: 'Chia sẻ lên bảng tin',
          icon: 'fal fa-edit',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setEventSelected(event);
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
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setShareTo('group');
            setEventSelected(event);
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
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setShareTo('page');
            setEventSelected(event);
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 5,
          key: 'shareToFriend',
          label: 'Chia sẻ lên trang cá nhân của bạn bè',
          icon: 'fal fa-user-friends',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setShareTo('friend');
            setEventSelected(event);
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 6,
          key: 'copyLink',
          label: 'Sao chép liên kết',
          icon: 'fal fa-link',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            let originLocation = window.location.origin;
            navigator.clipboard.writeText(
              `${originLocation}/event/${event.id}/about`
            );
            setOpenSnackbar(true);
            setNoti({
              code: 200,
              message: 'Đã sao chép'
            });
          }
        }
      ]
    ];
  };

  const optionsButtonMoreAction = (eventAction: any, reject = null) => {
    let event: any = reject ? eventAction?.event : eventAction;
    let optionRender: any = [
      [
        {
          id: 'invite',
          label: 'Mời',
          icon: 'fa-light fa-envelope',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setOpenDialogInvite(true);
            setEventSelected(event);
          }
        },
        {
          id: 'share',
          label: 'Chia sẻ',
          icon: 'fal fa-share',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          isFather: true,
          options: [
            [
              {
                id: null,
                title: 'Chia sẻ sự kiện'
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
                  color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                },
                action: () => handleShareEventNow(event.id)
              },
              {
                id: 1,
                key: 'share',
                label: 'Chia sẻ lên bảng tin',
                icon: 'fal fa-edit',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                },
                action: () => {
                  setEventSelected(event);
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
                  color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                },
                action: () => {
                  setShareTo('group');
                  setEventSelected(event);
                  setOpenDialogShareToGroup(true);
                }
              },
              {
                id: 4,
                key: 'shareToPage',
                label: 'Chia sẻ lên trang',
                icon: 'fa-light fa-flag',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                },
                action: () => {
                  setShareTo('page');
                  setEventSelected(event);
                  setOpenDialogShareToGroup(true);
                }
              },
              {
                id: 5,
                key: 'shareToFriend',
                label: 'Chia sẻ lên trang cá nhân của bạn bè',
                icon: 'fal fa-user-friends',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                },
                action: () => {
                  setShareTo('friend');
                  setEventSelected(event);
                  setOpenDialogShareToGroup(true);
                }
              }
            ]
          ]
        },
        {
          id: 'copy_event',
          label: 'Sao chép sự kiện',
          icon: 'fa-light fa-copy',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            let originLocation = window.location.origin;
            navigator.clipboard.writeText(
              `${originLocation}/event/${event.id}`
            );
            setOpenAl({
              text: 'Sao chép sự kiện thành công!',
              boolean: true,
              code: 200
            });
          }
        }
      ]
    ];
    let { key }: any = match.params;

    if (!reject && eventAction?.event_relationship?.host_event) {
      if (eventAction?.visibility === 'private') {
        let filterOption = optionRender.map(el =>
          el.filter(item => item.id !== 'share')
        );
        return filterOption.map(el =>
          el.concat([
            {
              id: 'cancel_event',
              label: 'Hủy sự kiện',
              icon: 'fa-light fa-xmark-large',
              styleIcon: {
                fontSize: '20px',
                color: theme.palette.mode === 'dark' ? '#fff' : '#000'
              },
              action: () => {
                setEventSelected(event);
                setOpenDialogDelete(true);
              }
            }
          ])
        );
      }
      return optionRender.map((el: any) =>
        el.concat([
          {
            id: 'cancel_event',
            label: 'Hủy sự kiện',
            icon: 'fa-light fa-xmark-large',
            styleIcon: {
              fontSize: '20px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#000'
            },
            action: () => {
              setEventSelected(event);
              setOpenDialogDelete(true);
            }
          }
        ])
      );
    } else if (key === 'invites') {
      if (
        eventAction?.event?.visibility === 'private' ||
        eventAction?.event?.visibility === 'friend'
      ) {
        let filterOption = optionRender.map(el =>
          el.filter(item => item.id !== 'share')
        );
        return filterOption.map(el =>
          [
            {
              id: 'reject_event',
              label: 'Bỏ qua sự kiện',
              icon: 'fa-light fa-eye-slash',
              styleIcon: {
                fontSize: '20px',
                color: theme.palette.mode === 'dark' ? '#fff' : '#000'
              },
              action: () => {
                handleRespondInvite(event?.id, { status: 'rejected' });
              }
            }
          ].concat(el)
        );
      }
      return optionRender.map((el: any) =>
        [
          {
            id: 'reject_event',
            label: 'Bỏ qua sự kiện',
            icon: 'fa-light fa-eye-slash',
            styleIcon: {
              fontSize: '20px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#000'
            },
            action: () => {
              handleRespondInvite(event?.id, { status: 'rejected' });
            }
          }
        ].concat(el)
      );
    } else {
      return optionRender;
    }
  };

  const notData = () => {
    return (
      <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
        Không có dữ liệu
      </div>
    );
  };

  React.useEffect(() => {
    function handleResize() {
      setDimensions(window.innerWidth);
    }

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  function countArray() {
    if (dimensions > 1600) {
      return 4;
    } else if (dimensions > 1200 && dimensions < 1600) {
      return 3;
    } else if (dimensions > 900 && dimensions < 1200) {
      return 1;
    } else if (dimensions > 600 && dimensions < 900) {
      return 2;
    } else if (dimensions < 600) {
      return 1;
    }
  }

  const renderLoading = backGroundSkeleton => {
    return (
      <Grid container sx={{ display: 'flex', width: '100%' }}>
        {Array(countArray())
          .fill(0)
          .map((_i, index) => (
            <Grid key={index} item xs={12} sm={12} lg={12} xl={12} md={12}>
              <Box
                sx={{
                  border: '1px solid rgba(0,0,0,0.1)',
                  padding: '10px 5px 30px 5px',
                  borderRadius: '8px',
                  margin: '10px 5px 0 5px'
                }}
              >
                <Box>
                  <Skeleton
                    variant="rectangular"
                    height={140}
                    sx={{ borderRadius: '8px', ...backGroundSkeleton }}
                  />
                </Box>
                <Box sx={{ marginTop: '10px' }}>
                  <Skeleton width="60%" sx={{ ...backGroundSkeleton }} />
                  <Skeleton width="80%" sx={{ ...backGroundSkeleton }} />
                  <Skeleton />
                </Box>
              </Box>
            </Grid>
          ))}
      </Grid>
    );
  };

  const renderLoadingOne = backGroundSkeleton => {
    return (
      <Grid container sx={{ width: '100%', height: 135 }}>
        {Array(1)
          .fill(0)
          .map((_i, index) => (
            <Grid key={index} item xs={12} sm={12} lg={12} xl={12} md={12}>
              <Box
                sx={{
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: '8px',
                  padding: '10px 0 0 10px',
                  display: 'flex',
                  height: 130
                }}
              >
                <Box>
                  <Skeleton
                    variant="rectangular"
                    height={108}
                    width={162}
                    sx={{ borderRadius: '8px', ...backGroundSkeleton }}
                  />
                </Box>
                <Box
                  sx={{
                    margin: '10px 0 0 20px',
                    maxWidth: '550px',
                    width: '550px'
                  }}
                >
                  <Skeleton width="40%" sx={{ ...backGroundSkeleton }} />
                  <Skeleton width="20%" sx={{ ...backGroundSkeleton }} />
                  <Skeleton width="10%" />
                </Box>
              </Box>
            </Grid>
          ))}
      </Grid>
    );
  };
  const renderListEvent = (
    event: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_event: any = listJoinEvent?.find(
      (el: any) => el.id === event.id
    )
      ? listJoinEvent?.find((el: any) => el.id === event.id)?.typeJoin
      : event?.event_relationship?.status;
    let removedEvent: any =
      listDeleteEvent.length && listDeleteEvent.includes(event.id);

    return removedEvent ? null : (
      <Box
        key={event.id}
        className={classes.rootListEvent}
        // sx={{ backgroundColor: 'background.secondary' }}
      >
        <div onClick={() => history.push(`/event/${event.id}/about`)}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <CardMedia
              component="img"
              height="108"
              sx={{
                maxWidth: '162px',
                marginLeft: '12px',
                borderRadius: '8px'
              }}
              image={event?.banner ? event.banner.preview_url : avatarDefault}
            />
            <CardContent
              sx={{
                marginTop: '12px',
                width: '100%',
                paddingRight: '230px'
              }}
            >
              <Typography
                variant="body2"
                fontWeight={500}
                color="text.secondary"
              >
                {!!event?.start_time &&
                  formatDateTimeToStringDateTime(event?.start_time, true)}
              </Typography>
              <Tooltip title={event?.title}>
                <Typography
                  gutterBottom
                  variant="h6"
                  component="div"
                  className={classes.lineClamp}
                >
                  {event?.title}
                </Typography>
              </Tooltip>
              <Typography variant="body2">
                {event?.event_type ? event.event_type : null}
              </Typography>
              <div style={{ display: 'flex' }}>
                <Typography variant="body2">
                  {`${
                    event?.users_interested_count < 0
                      ? 0
                      : event?.users_interested_count
                  } người quan tâm · ${
                    event?.users_going_count < 0 ? 0 : event?.users_going_count
                  } người sẽ tham gia`}
                </Typography>
                <Typography variant="body2"></Typography>
              </div>
            </CardContent>
          </Box>
        </div>
        <div
          style={{
            padding: '3px',
            width: '200px',
            display: 'flex',
            justifyContent: 'end',
            position: 'absolute',
            top: '28px',
            right: '8px'
          }}
        >
          {buttonAction && (
            <IconButtonOptions
              optionCheckDefault={relationship_event}
              name={
                relationship_event === 'going'
                  ? 'Sẽ tham gia'
                  : relationship_event === 'interested'
                  ? 'Quan tâm'
                  : 'Không tham gia'
              }
              startIcon={'fa-solid fa-circle-check'}
              startIconStyle={{
                fontSize: '16px',
                color:
                  relationship_event === ''
                    ? theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#050505'
                    : buttonColor.backgroundColor,
                margin: '0px 5px'
              }}
              styleNameButton={{
                color:
                  relationship_event === ''
                    ? theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#050505'
                    : buttonColor.backgroundColor
              }}
              icon={
                <i
                  style={{
                    fontSize: '16px',
                    color:
                      relationship_event === ''
                        ? theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                        : buttonColor.backgroundColor
                  }}
                  className="fa-solid fa-caret-down"
                ></i>
              }
              openPopup={true}
              style={{
                margin: '0px 16px',
                width: 'auto',
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#263951' : '#e7f3ff'
              }}
              options={[
                [
                  {
                    id: 'going',
                    label: 'Sẽ tham gia',
                    action: () => handleJoinEvent(event?.id, 'going'),
                    checkbox: true
                  },
                  {
                    id: 'interested',
                    label: 'Quan tâm',
                    action: () => handleJoinEvent(event?.id, 'interested'),
                    checkbox: true
                  },
                  {
                    id: '',
                    label: 'Không tham gia',
                    action: () => handleJoinEvent(event?.id, ''),
                    checkbox: true
                  }
                ]
              ]}
              styleListMenu={{ minWidth: '350px' }}
              stylePopup={{ paddingTop: '10px', zIndex: 1000 }}
              disablePortal={false}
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
      </Box>
    );
  };

  const renderCardEvent = (
    event: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_event: any = listJoinEvent?.find(
      (el: any) => el.id === event.id
    )
      ? listJoinEvent?.find((el: any) => el.id === event.id)?.typeJoin
      : event?.event_relationship?.status;
    let removedEvent: any =
      listDeleteEvent.length && listDeleteEvent.includes(event.id);

    return removedEvent ? null : (
      <div style={{ width: '100%', height: '100%' }}>
        <div className={classes.rootCard}>
          <Box sx={{ height: '82%' }}>
            <div
              style={{
                paddingBottom: '8px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
              onClick={() => history.push(`/event/${event.id}/about`)}
            >
              <CardMedia
                component="img"
                height="140"
                image={event?.banner ? event.banner.preview_url : imageDefault}
                sx={{ minHeight: 140, borderRadius: '8px 8px 0 0' }}
              />
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0px 10px 0px 10px',
                  '&:hover': {
                    backgroundColor: 'transparent'
                  },
                  '& .MuiCardContent-root': {
                    height: '100%'
                  },
                  height: '100%',
                  width: '100%'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '0px 0px 0px 8px',
                    width: '100%'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      width: '100%'
                    }}
                  >
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      color="text.secondary"
                    >
                      {!!event?.start_time &&
                        formatDateTimeToStringDateTime(event?.start_time, true)}
                    </Typography>
                    <Tooltip title={event?.title}>
                      <Typography
                        gutterBottom
                        variant="h5"
                        component="div"
                        className={classes.lineClamp}
                        style={{
                          fontSize: 22
                        }}
                      >
                        {limitText(event?.title, 25)}
                      </Typography>
                    </Tooltip>
                  </div>
                  <div style={{ display: 'flex' }}>
                    <Typography variant="body2">
                      {event?.event_type ? event.event_type : null}
                    </Typography>
                    <Typography variant="body2">
                      {event?.users_interested_count < 0
                        ? 0
                        : event?.users_interested_count}{' '}
                      người quan tâm ·
                      {event?.users_going_count < 0
                        ? 0
                        : event?.users_going_count}{' '}
                      người sẽ tham gia
                    </Typography>
                    <Typography variant="body2"></Typography>
                  </div>
                </div>
              </CardContent>
            </div>
          </Box>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              margin: '8px 0px'
            }}
          >
            {buttonAction && (
              <IconButtonOptions
                optionCheckDefault={relationship_event}
                name={
                  relationship_event === 'going'
                    ? 'Sẽ tham gia'
                    : relationship_event === 'interested'
                    ? 'Quan tâm' // Mối quan hệ quan tâm, màu tím
                    : 'Quan tâm' //Không mối quan hệ, màu đen
                }
                startIcon={
                  relationship_event
                    ? 'fa-light fa-circle-check'
                    : 'fa-light fa-star'
                }
                startIconStyle={{
                  fontSize: '16px',
                  color:
                    relationship_event === ''
                      ? theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                      : buttonColor.backgroundColor,
                  margin: '0px 5px'
                }}
                styleNameButton={{
                  color:
                    relationship_event === ''
                      ? theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                      : buttonColor.backgroundColor
                }}
                icon={
                  <i
                    style={{
                      fontSize: '16px',
                      color:
                        relationship_event === ''
                          ? theme.palette.mode === 'dark'
                            ? '#fff'
                            : '#050505'
                          : buttonColor.backgroundColor
                    }}
                    className="fa-solid fa-caret-down"
                  ></i>
                }
                openPopup={true}
                style={{
                  margin: '0px 5px',
                  width: 'auto',
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? relationship_event === ''
                        ? '#4B4B4B'
                        : '#263951'
                      : relationship_event === ''
                      ? '#E4E6EB'
                      : '#E7F3FF',

                  ...buttonAction.style
                }}
                options={[
                  [
                    {
                      id: 'going',
                      label: 'Sẽ tham gia',
                      action: () => handleJoinEvent(event?.id, 'going'),
                      checkbox: true
                    },
                    {
                      id: 'interested',
                      label: 'Quan tâm',
                      action: () => handleJoinEvent(event?.id, 'interested'),
                      checkbox: true
                    },
                    {
                      id: '',
                      label: 'Không tham gia',
                      action: () => handleJoinEvent(event?.id, ''),
                      checkbox: true
                    }
                  ]
                ]}
                styleListMenu={{ minWidth: '350px' }}
                stylePopup={{ paddingTop: '10px', zIndex: 1000 }}
                disablePortal={false}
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

  const renderListEventInvites = (
    event: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_event: any =
      listJoinEvent?.length &&
      listJoinEvent?.find((el: any) => el?.id === event?.event?.id)
        ? listJoinEvent?.find((el: any) => el?.id === event?.event?.id)
            ?.typeJoin
        : event?.event?.event_relationship?.status ?? '';

    return (
      <div className={classes.rootListEventInvite}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <CardMedia
            component="img"
            height="108"
            sx={{
              maxWidth: '162px',
              marginLeft: '8px',
              padding: '5px',
              borderRadius: '12px'
            }}
            image={
              event?.event?.banner
                ? event?.event.banner.preview_url
                : avatarDefault
            }
          />
          <CardContent
            sx={{
              marginTop: '12px',
              width: '100%',
              paddingRight: '230px'
            }}
          >
            <Typography variant="body2" fontWeight={500} color="text.secondary">
              {!!event?.event?.start_time &&
                formatDateTimeToStringDateTime(event?.event?.start_time, true)}
            </Typography>
            <Tooltip title={event?.event?.title}>
              <Typography
                gutterBottom
                variant="h6"
                component="div"
                className={classes.lineClamp}
                onClick={() => history.push(`/event/${event?.event.id}/about`)}
              >
                {event?.event?.title}
              </Typography>
            </Tooltip>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <AvatarSocial
                object={event?.account}
                isPopup
                type="feed"
                avatarObj={event?.account?.avatar_media}
                style={{ width: '25px', height: '25px', margin: '0px 5px' }}
              />
              <NameSocial
                isPopup
                name={event?.account?.display_name}
                object={event?.account}
              />
              <Typography sx={{ marginLeft: '6px' }}>đã mời bạn</Typography>
            </div>
          </CardContent>
        </Box>
        <div
          style={{
            padding: '3px',
            width: '200px',
            display: 'flex',
            justifyContent: 'end',
            position: 'absolute',
            top: '28px',
            right: '8px'
          }}
        >
          {!relationship_event ? (
            <ButtonCustom
              label="Quan tâm"
              icon={
                <i
                  style={{
                    fontSize: '16px',
                    color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                  }}
                  className="fa-light fa-star"
                ></i>
              }
              style={{
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#4E4F50' : '#E4E6EB',
                color: theme.palette.mode === 'dark' ? '#fff' : '#050505',
                padding: '0 10px',
                width: '72%',
                marginRight: '10px',
                whiteSpace: 'nowrap'
              }}
              action={() => {
                dispatch(updateEventStatus('interested'));
                handleJoinEvent(event?.event?.id, 'interested');
              }}
            />
          ) : null}
          {buttonAction && relationship_event && (
            <IconButtonOptions
              optionCheckDefault={relationship_event ?? 'none'}
              name={
                relationship_event === 'going'
                  ? 'Sẽ tham gia'
                  : relationship_event === 'interested'
                  ? 'Quan tâm'
                  : 'Không tham gia'
              }
              startIcon={'fa-light fa-circle-check'}
              startIconStyle={{
                fontSize: '16px',
                color:
                  relationship_event === ''
                    ? '#050505'
                    : buttonColor.backgroundColor,
                margin: '0px 5px'
              }}
              styleNameButton={{
                color:
                  relationship_event === ''
                    ? '#050505'
                    : buttonColor.backgroundColor
              }}
              icon={
                <i
                  style={{
                    fontSize: '16px',
                    color:
                      relationship_event === ''
                        ? '#050505'
                        : buttonColor.backgroundColor
                  }}
                  className="fa-solid fa-caret-down"
                ></i>
              }
              openPopup={true}
              style={{
                margin: '0px 16px',
                width: 'auto',
                backgroundColor:
                  relationship_event === '' ? '#e8e8e8' : '#e7f3ff',
                ...buttonAction.style
              }}
              options={[
                [
                  {
                    id: 'going',
                    label: 'Sẽ tham gia',
                    action: () => {
                      handleJoinEvent(event?.event?.id, 'going');
                      handleRespondInvite(event?.event?.id, {
                        status: 'going'
                      });
                    },
                    checkbox: true
                  },
                  {
                    id: 'interested',
                    label: 'Quan tâm',
                    action: () => {
                      handleJoinEvent(event?.event?.event?.id, 'interested');
                      handleRespondInvite(event?.event?.id, {
                        status: 'interested'
                      });
                    },
                    checkbox: true
                  },
                  {
                    id: '',
                    label: 'Không tham gia',
                    action: () => {
                      handleJoinEvent(event?.event?.id, '');
                      handleRespondInvite(event?.event?.id, {
                        status: 'rejected'
                      });
                    },
                    checkbox: true
                  }
                ]
              ]}
              styleListMenu={{ minWidth: '350px' }}
              stylePopup={{ paddingTop: '10px', zIndex: 1000 }}
              disablePortal={false}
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
      </div>
    );
  };

  const renderListEventInvitesHost = (event: any, buttonAction: any) => {
    let relationship_event: any = listJoinEvent?.find(
      (el: any) => el.id === event?.event?.id
    )
      ? listJoinEvent?.find((el: any) => el.id === event?.event.id)?.typeJoin
      : event?.status;
    return (
      <div className={classes.rootListEventInvite}>
        <CardActionArea
          onClick={() => history.push(`/event/${event?.event.id}/about`)}
        >
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <CardMedia
              component="img"
              height="108"
              sx={{
                maxWidth: '162px',
                marginLeft: '8px',
                padding: '5px',
                borderRadius: '12px'
              }}
              image={
                event?.event?.banner
                  ? event?.event.banner.preview_url
                  : avatarDefault
              }
            />
            <CardContent
              sx={{
                marginTop: '12px',
                width: '100%',
                paddingRight: '230px'
              }}
            >
              <Typography
                variant="body2"
                fontWeight={500}
                color="text.secondary"
              >
                {!!event?.event?.start_time &&
                  formatDateTimeToStringDateTime(
                    event?.event?.start_time,
                    true
                  )}
              </Typography>
              <Tooltip title={event?.event?.title}>
                <Typography
                  gutterBottom
                  variant="h6"
                  component="div"
                  className={classes.lineClamp}
                >
                  {event?.event?.title}
                </Typography>
              </Tooltip>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <AvatarSocial
                  type="feed"
                  avatarObj={event?.event?.account?.avatar_media}
                  style={{
                    width: '25px',
                    height: '25px',
                    margin: '0px 5px',
                    flexShrink: 0,
                    flexGrow: 0
                  }}
                />
                <Typography variant="body2">
                  <b>{event?.account?.display_name}</b> đã mời bạn làm người
                  đồng tổ chức sự kiện
                </Typography>
              </div>
            </CardContent>
          </Box>
        </CardActionArea>
        <div
          style={{
            padding: '3px',
            width: '200px',
            display: 'flex',
            justifyContent: 'end',
            position: 'absolute',
            top: '28px',
            right: '8px'
          }}
        >
          {buttonAction && (
            <IconButtonOptions
              optionCheckDefault={relationship_event}
              name={
                relationship_event === 'rejected'
                  ? 'Từ chối'
                  : relationship_event === 'approved'
                  ? 'Chấp nhận'
                  : 'Đang chờ'
              }
              startIcon={'fa-light fa-circle-check'}
              startIconStyle={{
                fontSize: '16px',
                color:
                  relationship_event === 'pending'
                    ? '#050505'
                    : buttonColor.backgroundColor,
                margin: '0px 5px'
              }}
              styleNameButton={{
                color:
                  relationship_event === 'pending'
                    ? '#050505'
                    : buttonColor.backgroundColor
              }}
              icon={
                <i
                  style={{
                    fontSize: '16px',
                    color:
                      relationship_event === 'pending'
                        ? '#050505'
                        : buttonColor.backgroundColor
                  }}
                  className="fa-solid fa-caret-down"
                ></i>
              }
              openPopup={true}
              style={{
                margin: '0px 16px',
                width: 'auto',
                backgroundColor:
                  relationship_event === 'pending' ? '#e8e8e8' : '#e7f3ff',
                ...buttonAction.style
              }}
              options={[
                [
                  {
                    id: 'approved',
                    label: 'Chấp nhận',
                    action: () => {
                      handleRespondInviteHost(event?.event?.id, {
                        status: 'approved'
                      });
                    },
                    checkbox: true
                  },
                  {
                    id: 'rejected',
                    label: 'Từ chối',
                    action: () => {
                      handleRespondInviteHost(event?.event?.id, {
                        type: 'rejected'
                      });
                    },
                    checkbox: true
                  }
                ]
              ]}
              styleListMenu={{ minWidth: '350px' }}
              stylePopup={{ paddingTop: '10px', zIndex: 1000 }}
              disablePortal={false}
            />
          )}
        </div>
      </div>
    );
  };

  const renderNoEvent = (el: any) => {
    return (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column'
        }}
      >
        <img
          src={calendar}
          style={{ height: '150px', width: '150px' }}
          alt="img"
        />
        <Typography sx={{ color: '#717171', margin: '8px' }}>
          {el.text}
        </Typography>
        <ButtonCustom
          label={el.labelButton}
          solid={true}
          style={{
            color: '#fff',
            backgroundColor: buttonColor.backgroundColor,
            width: '200px'
          }}
          action={el?.action}
        />
      </div>
    );
  };

  const renderEventCenter = () => {
    let { key, id }: any = match.params;
    switch (match.path) {
      case PATHS.EVENT: {
        return (
          <div className={classes.eventHome}>
            <EventHome
              eventList={eventList}
              renderListEvent={renderListEvent}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderCardEvent={renderCardEvent}
              optionShare={optionShare}
              notData={notData}
            />
          </div>
        );
      }
      case PATHS.EVENT_CATEGORY: {
        return (
          <div className={classes.eventHome}>
            <EventHome
              eventList={eventList}
              renderListEvent={renderListEvent}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderCardEvent={renderCardEvent}
              optionShare={optionShare}
              event_id={match?.params?.id}
              type="categories"
              categories={eventCategory}
              notData={notData}
            />
          </div>
        );
      }
      case PATHS.EVENT_CREATE: {
        return (
          <div
            className={
              matchesCreate ? classes.hiddenPreview : classes.feedPreview
            }
          >
            <EventCreateUpdate setOpenAl={setOpenAl} />
          </div>
        );
      }

      case PATHS.EVENT_MINE: {
        return (
          <div className={classes.eventList}>
            <EventCalendar
              listDeleteEvent={listDeleteEvent}
              allDataInfinity={allDataInfinity}
              renderCardEvent={renderCardEvent}
              renderListEvent={renderListEvent}
              renderNoEvent={renderNoEvent}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderListEventInvites={renderListEventInvites}
              renderListEventInvitesHost={renderListEventInvitesHost}
              setAllDataInfinity={setAllDataInfinity}
              renderLoading={renderLoading}
              renderLoadingOne={renderLoadingOne}
              setIsLoading={setIsLoading}
              isLoading={isLoading}
              getInvite={getInvite}
            />
          </div>
        );
      }
      case PATHS.EVENT_DETAIL: {
        if (event?.isLoading) {
          return <Loading />;
        } else {
          if (
            id &&
            key === 'edit' &&
            (event?.info?.event_relationship?.host_event ||
              event?.info?.page_owner?.page_relationship?.role === 'owner' ||
              event?.info?.page_owner?.page_relationship?.role === 'admin' ||
              event?.info?.page_owner?.page_relationship?.role === 'moderator')
          ) {
            return (
              <div className={classes.feedPreview}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'column'
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      padding: '10px 10px',
                      background: '#fff',
                      borderRadius: '10px',
                      height: '100%'
                    }}
                  >
                    <EventPreview />
                  </div>
                </div>
              </div>
            );
          } else {
            return (
              <div className={classes.eventDetail}>
                {event ? (
                  <EventDetail
                    event={event}
                    setOpenAl={setOpenAl}
                    openAl={openAl}
                  />
                ) : (
                  <span>Loading</span>
                )}
              </div>
            );
          }
        }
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
        case PATHS.EVENT: {
          fetchCalendarEvent({
            event_account_status: 'interested',
            time: null,
            limit: 2
          });
          break;
        }
        case PATHS.EVENT_DETAIL: {
          setEventList([]);
          if (id !== 'search') {
            if (
              !(event?.info && Object.keys(event?.info)?.length) ||
              event?.info.id !== id
            )
              dispatch(getEventDetailRequest(id));
          }
          break;
        }
        default:
          setEventList([]);
          break;
      }
    }
  }, [JSON.stringify(match.path), JSON.stringify(match.params), reloadData]);

  useEffect(() => {
    setReloadData(true);
  }, [JSON.stringify(match.params), JSON.stringify(match.path)]);

  return (
    <div className={classes.root}>
      {renderEventCenter()}

      {openDialogShareToGroup && (
        <DialogShareToGroup
          shareTo={shareTo}
          eventShared={eventSelected}
          open={openDialogShareToGroup}
          handleClose={() => setOpenDialogShareToGroup(false)}
          setOpenAl={setOpenAl}
          isSharePost={true}
        />
      )}

      <CUPost
        type="event"
        typePost={'only-post'}
        event={eventSelected}
        openCUPost={openCUPostToFeed}
        setOpenCUPost={setOpenCUPostToFeed}
        handleFinal={() => setOpenCUPostToFeed(false)}
        setOpenAl={setOpenAl}
        shareTo={shareTo}
        eventInfo={event?.info}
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

      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        title="Mời tham gia sự kiện"
        eventId={eventSelected?.id}
      />

      {openAl?.boolean && (
        <SnackbarAleft
          open={openAl?.boolean}
          setOpen={setOpenAl}
          message={openAl?.text}
          code={openAl?.code}
        />
      )}
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </div>
  );
};

export default EventCenter;
