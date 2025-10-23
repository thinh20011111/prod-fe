import React, { useEffect, useState } from 'react';
import { PATHS } from 'src/constants/paths';

import {
  Box,
  CardContent,
  CardMedia,
  Grid,
  Skeleton,
  Tooltip,
  Typography,
  useMediaQuery
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { useHistory, useRouteMatch } from 'react-router-dom';
// import RecruitCreateUpdate from '../RecruitCreateUpdate';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { createUpdatePostApi } from 'src/apis/socialPost.api';
import {
  deleteRecruitApi,
  getCalendarRecruitApi,
  interesteRecruitApi,
  noInteresteRecruitApi,
  respondInvitationHostRecruit,
  respondInvitationRecruit
} from 'src/apis/socialRecruit.api';
import calendar from 'src/assets/images/calendar.png';
import recruitCoverDefault from 'src/assets/images/group_cover.png';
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
import { convertMoney, handleTimeShow } from 'src/helpers/string';
import { getRecruitDetailRequest } from 'src/store/action/socialRecruitAction';
import RecruitCreateUpdate from '../RecruitCreateUpdate';
import RecruitPreview from '../RecruitCreateUpdate/RecruitPreview';
import RecruitDetail from '../RecruitDetail';
import DialogRecruitCreateCV from './DialogRecruitCreateCV';
import RecruitCalendar from './RecruitCalendar';
import RecruitDetailHost from './RecruitDetailHost';
import RecruitHome from './RecruitHome';
import { buttonColor, buttonColorHover } from 'src/constants/styles';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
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
        width: '95%',
        padding: '0px 10px',
        maxWidth: 1000,
        borderRadius: '10px'
      },
      feedPreview: {
        width: '90%',
        padding: '10px',
        maxWidth: 1000,
        borderRadius: '10px'
      },
      recruitList: {
        width: '94%',
        maxWidth: '800px',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '95%'
        },
        borderRadius: '10px'
      },
      recruitHome: {
        width: '95%',
        padding: '0px 10px',
        borderRadius: '10px'
      },
      recruitDetail: {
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
      rootListRecruit: {
        margin: '10px',
        border: theme.palette.borderColor.color,
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        position: 'relative',
        minWidth: '380px',
        cursor: 'pointer'
      },
      rootListRecruitInvite: {
        border: theme.palette.borderColor.color,
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        margin: '0px 10px',
        position: 'relative',
        minWidth: '380px',
        cursor: 'pointer'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        wordBreak: 'break-all'
      },
      hiddenPreview: {
        display: 'none'
      }
    }),
  { index: 1 }
);

const RecruitCenter = (props: any) => {
  const history = useHistory();
  const match = useRouteMatch<any>();
  const dispatch = useDispatch();
  const classes = useStyles();
  const theme: any = useTheme();
  const [recruitList, setRecruitList] = useState<any>(null);
  const matchesCreate = useMediaQuery('(max-width:1000px)');
  const [openCUPostToFeed, setOpenCUPostToFeed] = useState<any>(false);
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    useState<any>(false);
  const [recruitSelected, setRecruitSelected] = useState<any>(null);
  const [shareTo, setShareTo] = useState('');
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [reloadData, setReloadData] = useState<boolean>(false);
  const [listJoinRecruit, setListJoinRecruit] = useState<any>([]);
  const [listDeleteRecruit, setListDeleteRecruit] = useState<any>([]);
  const [openAl, setOpenAl] = React.useState({
    text: '',
    boolean: false,
    code: 0
  });
  const [isLoading, setIsLoading] = React.useState(false);
  const recruit = useSelector((state: any) => state.recruitReducer) || {};
  const [getInvite, setGetInvite] = React.useState({ type: '', id: null });
  const [dimensions, setDimensions] = React.useState(window.innerWidth);
  const [loadingDelete, setLoadingDelete] = React.useState(false);
  const categories =
    useSelector((state: any) => state?.recruitReducer?.category) || [];
  const [idDisabled, setIdDisabled] = React.useState<string>('');
  let query = useQuery();
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const fetchCalendarRecruit = async (params: any) => {
    setIsLoading(true);
    let response = await getCalendarRecruitApi(params);
    if (response.status === 200) {
      Promise.resolve(setRecruitList(response.data));
      Promise.resolve(setIsLoading(false));
    }
  };

  const handleShareRecruitNow = async (id: any) => {
    try {
      let dataShareRecruit = {
        visibility: 'public',
        extra_body: {},
        life_recruit: null,
        poll: null,
        mention_ids: null,
        reblog_of_id: null,
        post_type: null,
        status: '',
        shared_recruit_id: id
      };
      const response = await createUpdatePostApi(dataShareRecruit, null);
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

  const handleDeleteRecruit = async () => {
    try {
      let response = await deleteRecruitApi(recruitSelected?.id);
      setLoadingDelete(true);
      if (response.status === 200) {
        setOpenAl({
          text: 'Xóa tuyển dụng thành công',
          boolean: true,
          code: 200
        });
        setReloadData(true);
        fetchCalendarRecruit({
          limit: 3,
          only_current_user: true
        });
        setListDeleteRecruit(listDeleteRecruit.concat([recruitSelected?.id]));
        setOpenDialogDelete(false);
        setLoadingDelete(false);
      }
    } catch (error) {
      setOpenAl({
        text: 'Xóa tuyển dụng không thành công',
        boolean: true,
        code: 500
      });
      setOpenDialogDelete(false);
      setLoadingDelete(false);
    }
  };

  const handleJoinRecruit = async (idRecruit: any, typeJoin: any) => {
    let response;
    if (typeJoin === 'interested' && idRecruit) {
      response = await interesteRecruitApi(idRecruit);
    } else if (typeJoin === 'no_interested' && idRecruit) {
      response = await noInteresteRecruitApi(idRecruit);
    }
    if (response.status === 200) {
      setReloadData(true);
      setListJoinRecruit(
        [{ id: idRecruit, typeJoin: typeJoin }].concat(listJoinRecruit)
      );
    }
  };

  const handleRespondInvite = async (idRecruit: any, typeResponse: any) => {
    try {
      let response = await respondInvitationRecruit(idRecruit, typeResponse);
      if (response.status === 200 && typeResponse.status === 'rejected') {
        setGetInvite({ type: 'invites', id: idRecruit });
        setOpenAl({
          text: 'Bỏ qua tuyển dụng thành công',
          boolean: true,
          code: 200
        });
        setReloadData(true);
      }
      if (response.status === 200 && typeResponse.status === 'approved') {
        setGetInvite({ type: 'invites', id: idRecruit });
        setOpenAl({
          text: 'Quan tâm tin tuyển dụng thành công',
          boolean: true,
          code: 200
        });
        setReloadData(true);
      }
    } catch (error) {
      setOpenAl({
        text: error.response?.data?.error,
        boolean: true,
        code: 500
      });
    }
  };

  const optionShare = (recruit: any) => {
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
          action: () => handleShareRecruitNow(recruit.id)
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
            setRecruitSelected(recruit);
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
            setRecruitSelected(recruit);
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 4,
          key: 'shareToPage',
          label: 'Chia sẻ lên Trang',
          icon: 'fa-light fa-flag',
          styleIcon: { fontSize: '20px' },
          action: () => {
            setRecruitSelected(recruit);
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
            setRecruitSelected(recruit);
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
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            navigator.clipboard.writeText(
              `${window.location.origin}/recruit/${recruit.id}/about`
            );
            setOpenAl({
              text: 'Sao chép liên kết thành công!',
              boolean: true,
              code: 200
            });
          }
        }
      ]
    ];
  };

  const optionsButtonMoreAction = (recruitAction: any, reject = null) => {
    let recruit: any = reject ? recruitAction?.recruit : recruitAction;
    const checkTimePast = new Date(recruit?.due_date) < new Date();

    let optionRender: any = [
      [
        !checkTimePast && {
          id: 'invite',
          label: 'Mời',
          icon: 'fa-light fa-envelope',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setOpenDialogInvite(true);
            setRecruitSelected(recruit);
          }
        },
        !checkTimePast && {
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
                title: 'Chia sẻ tuyển dụng'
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
                action: () => handleShareRecruitNow(recruit.id)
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
                  setRecruitSelected(recruit);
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
                  setRecruitSelected(recruit);
                  setOpenDialogShareToGroup(true);
                }
              },
              {
                id: 4,
                key: 'shareToPage',
                label: 'Chia sẻ lên Trang',
                icon: 'fa-light fa-flag',
                styleIcon: { fontSize: '20px' },
                action: () => {
                  setRecruitSelected(recruit);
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
                  setRecruitSelected(recruit);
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
                  color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                },
                action: () => {
                  navigator.clipboard.writeText(
                    `${window.location.origin}/recruit/${recruit.id}/about`
                  );
                  setOpenAl({
                    text: 'Đã sao chép liên kết',
                    boolean: true,
                    code: 200
                  });
                }
              }
            ]
          ]
        },
        {
          id: 'copy_recruit',
          label: 'Sao chép tuyển dụng',
          icon: 'fa-light fa-copy',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            let originLocation = window.location.origin;
            navigator.clipboard.writeText(
              `${originLocation}/recruit/${recruit.id}/about`
            );
            setOpenAl({
              text: 'Đã sao chép liên kết',
              boolean: true,
              code: 200
            });
          }
        }
      ]
    ];
    let { key }: any = match.params;
    if (!reject && recruitAction?.recruit_relationships?.host_recruit) {
      return optionRender.map((el: any) =>
        el.concat([
          {
            id: 'cancel_recruit',
            label: 'Hủy tuyển dụng',
            icon: 'fa-light fa-xmark-large',
            styleIcon: {
              fontSize: '20px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
            },
            action: () => {
              setRecruitSelected(recruit);
              setOpenDialogDelete(true);
            }
          }
        ])
      );
    } else if (key === 'invites') {
      return optionRender.map((el: any) =>
        [
          {
            id: 'reject_recruit',
            label: 'Bỏ qua tuyển dụng',
            icon: 'fa-light fa-eye-slash',
            styleIcon: {
              fontSize: '20px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
            },
            action: () => {
              handleRespondInvite(recruit?.id, { status: 'rejected' });
            }
          }
        ].concat(el)
      );
    } else {
      return optionRender;
    }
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
                  padding: '10px 5px 10px 5px',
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
                  height: 130,
                  marginTop: '10px',
                  marginLeft: '12px'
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

  const renderListRecruit = (
    recruit: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_recruit: any = listJoinRecruit?.find(
      (el: any) => el.id === recruit.id
    )
      ? listJoinRecruit?.filter((el: any) => el.id === recruit.id)?.[0]
          ?.typeJoin === 'interested'
        ? 'interested'
        : 'no-interested'
      : recruit?.recruit_relationships?.follow_recruit
      ? 'interested'
      : 'no-interested';
    let removedRecruit: any =
      listDeleteRecruit.length && listDeleteRecruit.includes(recruit.id);
    return removedRecruit ? null : (
      <div className={classes.rootListRecruit} key={recruit.id}>
        <div onClick={() => history.push(`/recruit/${recruit.id}/about`)}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <CardMedia
              component="img"
              height="108"
              sx={{
                maxWidth: '162px',
                marginLeft: '12px',
                borderRadius: '8px'
              }}
              image={
                recruit?.banner
                  ? recruit.banner.preview_url
                  : recruitCoverDefault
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
                {!!recruit?.start_date && handleTimeShow(recruit?.start_date)}
              </Typography>
              <Tooltip title={recruit?.title}>
                <Typography
                  gutterBottom
                  variant="h6"
                  component="div"
                  className={classes.lineClamp}
                >
                  {recruit?.title}
                </Typography>
              </Tooltip>
              <Typography variant="body2">
                {recruit?.page_owner?.title ?? recruit?.account?.display_name}
              </Typography>
              <div style={{ display: 'flex' }}>
                <Typography variant="body2">
                  {`${convertMoney(recruit?.salary_min)} - ${convertMoney(
                    recruit?.salary_max
                  )}`}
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
            <ButtonCustom
              label="Quan tâm"
              icon={
                <i
                  style={{
                    fontSize: '16px',
                    color:
                      relationship_recruit === 'interested'
                        ? buttonColor.backgroundColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                  }}
                  className={
                    relationship_recruit === 'interested'
                      ? 'fa-solid fa-star'
                      : 'fa-light fa-star'
                  }
                ></i>
              }
              style={{
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? relationship_recruit === 'interested'
                      ? '#263951'
                      : '#4B4B4B'
                    : relationship_recruit === 'interested'
                    ? '#E7F3FF'
                    : '#E4E6EB',
                color:
                  relationship_recruit === 'interested'
                    ? buttonColor.backgroundColor
                    : theme.palette.mode === 'dark'
                    ? '#fff'
                    : '#050505',
                width: '350px',
                whiteSpace: 'nowrap'
              }}
              action={() => {
                handleJoinRecruit(
                  recruit?.id,
                  relationship_recruit === 'interested'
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
      </div>
    );
  };

  const renderCardRecruit = (
    recruit: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_recruit: any = listJoinRecruit?.find(
      (el: any) => el.id === recruit.id
    )
      ? listJoinRecruit?.filter((el: any) => el.id === recruit.id)?.[0]
          ?.typeJoin === 'interested'
        ? 'interested'
        : 'no-interested'
      : recruit?.recruit_relationships?.follow_recruit
      ? 'interested'
      : 'no-interested';
    let removedRecruit: any =
      listDeleteRecruit.length && listDeleteRecruit.includes(recruit.id);
    return removedRecruit ? null : (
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
              onClick={() => history.push(`/recruit/${recruit.id}/about`)}
            >
              <CardMedia
                component="img"
                height="140"
                image={
                  recruit?.banner
                    ? recruit.banner.preview_url
                    : recruitCoverDefault
                }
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
                    backgroundColor: 'background.hover'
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
                      {!!recruit?.start_time &&
                        formatDateTimeToStringDateTime(
                          recruit?.start_time,
                          true
                        )}
                    </Typography>
                    <Tooltip title={recruit?.title}>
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
                        {recruit?.title}
                      </Typography>
                    </Tooltip>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="body2" gutterBottom>
                      {recruit?.page_owner?.title ??
                        recruit?.account?.display_name}
                    </Typography>
                    <Typography variant="body2">
                      {`${convertMoney(recruit?.salary_min)} - ${convertMoney(
                        recruit?.salary_max
                      )}`}
                    </Typography>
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
              <ButtonCustom
                label="Quan tâm"
                icon={
                  <i
                    style={{
                      fontSize: '16px',
                      color:
                        relationship_recruit === 'interested'
                          ? buttonColor.backgroundColor
                          : theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                    }}
                    className={
                      relationship_recruit === 'interested'
                        ? 'fa-solid fa-star'
                        : 'fa-light fa-star'
                    }
                  ></i>
                }
                style={{
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? relationship_recruit === 'interested'
                        ? '#263951'
                        : '#4B4B4B'
                      : relationship_recruit === 'interested'
                      ? '#E7F3FF'
                      : '#E4E6EB',
                  color:
                    relationship_recruit === 'interested'
                      ? buttonColor.backgroundColor
                      : theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#050505',
                  width: '72%',
                  marginRight: '10px',
                  whiteSpace: 'nowrap'
                }}
                action={() => {
                  handleJoinRecruit(
                    recruit?.id,
                    relationship_recruit === 'interested'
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

  const renderListRecruitInvites = (
    recruit: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    return (
      <div className={classes.rootListRecruitInvite}>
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
              recruit?.recruit?.banner
                ? recruit?.recruit.banner.preview_url
                : recruitCoverDefault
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
              {!!recruit?.recruit?.start_time &&
                formatDateTimeToStringDateTime(
                  recruit?.recruit?.start_time,
                  true
                )}
            </Typography>
            <Tooltip title={recruit?.recruit?.title}>
              <Typography
                gutterBottom
                variant="h6"
                component="div"
                className={classes.lineClamp}
                onClick={() =>
                  history.push(`/recruit/${recruit?.recruit.id}/about`)
                }
              >
                {recruit?.recruit?.title}
              </Typography>
            </Tooltip>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <AvatarSocial
                object={recruit?.account}
                isPopup
                type="feed"
                avatarObj={recruit?.account?.avatar_media}
                style={{ width: '25px', height: '25px', margin: '0px 5px' }}
              />
              <NameSocial
                isPopup
                name={recruit?.account?.display_name}
                object={recruit?.account}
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
          {buttonAction && (
            <ButtonCustom
              label="Quan tâm"
              disabled={recruit?.recruit?.id === idDisabled}
              icon={
                <i
                  style={{
                    fontSize: '16px',
                    color: '#050505'
                  }}
                  className="fa-light fa-star"
                ></i>
              }
              style={{
                backgroundColor: '#e4e6eb',
                color: '#050505',
                width: '72%',
                marginRight: '10px',
                whiteSpace: 'nowrap'
              }}
              action={() => {
                setIdDisabled(recruit?.recruit?.id);
                handleRespondInvite(recruit?.recruit?.id, {
                  status: 'approved'
                });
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
      </div>
    );
  };
  const renderListApplyRecruit = (
    recruit: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    return (
      <div className={classes.rootListRecruitInvite}>
        <div
          onClick={() => history.push(`/recruit/${recruit?.recruit.id}/about`)}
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
                recruit?.recruit?.banner
                  ? recruit?.recruit.banner.preview_url
                  : recruitCoverDefault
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
                {!!recruit?.recruit?.start_time &&
                  formatDateTimeToStringDateTime(
                    recruit?.recruit?.start_time,
                    true
                  )}
              </Typography>
              <Tooltip title={recruit?.recruit?.title}>
                <Typography
                  gutterBottom
                  variant="h6"
                  component="div"
                  className={classes.lineClamp}
                >
                  {recruit?.recruit?.title}
                </Typography>
              </Tooltip>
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
  const renderNoRecruit = (el: any) => {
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
        <Typography
          sx={{ color: '#717171', margin: '8px', textAlign: 'center' }}
        >
          {el.text}
        </Typography>
        <ButtonCustom
          label={el.labelButton}
          style={{
            color: '#fff',
            backgroundColor: buttonColor.backgroundColor,
            width: '215px',
            '&:hover': {
              backgroundColor: buttonColorHover.backgroundColor
            }
          }}
          action={() => {
            el.action();
          }}
        />
      </div>
    );
  };

  const renderRecruitCenter = () => {
    let { key, id }: any = match.params;

    switch (match.path) {
      case PATHS.RECRUIT: {
        return (
          <div className={classes.recruitHome}>
            <RecruitHome
              recruitList={recruitList}
              renderListRecruit={renderListRecruit}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderCardRecruit={renderCardRecruit}
              optionShare={optionShare}
            />
          </div>
        );
      }
      case PATHS.RECRUIT_CREATE: {
        return (
          <div
            className={
              matchesCreate ? classes.hiddenPreview : classes.feedPreview
            }
          >
            <RecruitCreateUpdate categories={categories} />
          </div>
        );
      }

      case PATHS.RECRUIT_CREATECV: {
        return (
          <div className={classes.feedPreview}>
            <DialogRecruitCreateCV />
          </div>
        );
      }

      case PATHS.RECRUIT_MINE: {
        return (
          <div
            className={classes.recruitList}
            style={{
              display: 'flex',
              maxWidth: key === 'past' ? '1200px' : '800px'
            }}
          >
            <RecruitCalendar
              listDeleteRecruit={listDeleteRecruit}
              renderCardRecruit={renderCardRecruit}
              renderListRecruit={renderListRecruit}
              renderNoRecruit={renderNoRecruit}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderListRecruitInvites={renderListRecruitInvites}
              renderListApplyRecruit={renderListApplyRecruit}
              renderLoading={renderLoading}
              renderLoadingOne={renderLoadingOne}
              optionShare={optionShare}
              getInvite={getInvite}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
              setOpenAl={setOpenAl}
            />
          </div>
        );
      }
      case PATHS.RECRUIT_DETAIL: {
        if (recruit?.isLoading) {
          return <Loading />;
        } else {
          if (
            id &&
            key === 'edit' &&
            id !== 'search' &&
            (recruit?.info?.recruit_relationships?.host_recruit ||
              recruit?.info?.page_owner?.page_relationship?.role === 'owner' ||
              recruit?.info?.page_owner?.page_relationship?.role === 'admin' ||
              recruit?.info?.page_owner?.page_relationship?.role ===
                'moderator')
          ) {
            return (
              <div
                className={
                  matchesCreate ? classes.hiddenPreview : classes.feedPreview
                }
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'column',
                    height: '100%'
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
                    <RecruitPreview />
                  </div>
                </div>
              </div>
            );
          } else if (id === 'host') {
            return (
              <div className={classes.recruitDetail}>
                <RecruitDetailHost
                  recruitList={recruitList}
                  renderCardRecruit={renderCardRecruit}
                  optionShare={optionShare}
                />
              </div>
            );
          } else {
            return (
              <div className={classes.recruitDetail}>
                <RecruitDetail recruit={recruit} />
                {/* <RecruitDetail
                recruit={{
                  error: false,
                  info: recruitList[1],
                  infoPreview: null,
                  rolePreviewEdit: { role: '' },
                  tempInteract: []
                }}
              /> */}
              </div>
            );
          }
        }
      }
      case PATHS.RECRUIT_CATEGORY: {
        return (
          <div className={classes.recruitHome}>
            <RecruitHome
              recruitList={recruitList}
              renderListRecruit={renderListRecruit}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderCardRecruit={renderCardRecruit}
              optionShare={optionShare}
              type="categories"
              category_id={match.params.id}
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
        case PATHS.RECRUIT: {
          fetchCalendarRecruit({
            limit: 3,
            only_current_user: true
          });
          break;
        }
        case PATHS.RECRUIT_DETAIL: {
          setRecruitList([]);
          if (id !== 'host' && id !== 'search') {
            if (
              !(recruit?.info && Object.keys(recruit?.info)?.length) ||
              recruit?.info.id !== id
            ) {
              dispatch(getRecruitDetailRequest(id));
            }
          } else {
            let userId = query.get('userId');
            let pageId = query.get('pageId');
            fetchCalendarRecruit(
              userId
                ? {
                    account_id: userId
                  }
                : { page_owner_id: pageId }
            );
          }
          break;
        }
        default:
          setRecruitList([]);
          break;
      }
    }
  }, [JSON.stringify(match.path), JSON.stringify(match.params), reloadData]);

  useEffect(() => {
    setReloadData(true);
  }, [JSON.stringify(match.params), JSON.stringify(match.path)]);

  return (
    <div className={classes.root}>
      {renderRecruitCenter()}
      {openDialogShareToGroup && (
        <DialogShareToGroup
          shareTo={shareTo}
          recruitShared={recruitSelected}
          open={openDialogShareToGroup}
          handleClose={() => setOpenDialogShareToGroup(false)}
          openAl={openAl}
          setOpenAl={setOpenAl}
          isSharePost={true}
        />
      )}
      <CUPost
        type="recruit"
        typePost={'only-post'}
        recruit={recruitSelected}
        openCUPost={openCUPostToFeed}
        setOpenCUPost={setOpenCUPostToFeed}
        handleFinal={() => setOpenCUPostToFeed(false)}
        openAl={openAl}
        setOpenAl={setOpenAl}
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

      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        title="Mời quan tâm tuyển dụng"
        recruitId={recruitSelected?.id}
      />
      <>
        {openAl?.boolean && (
          <SnackbarAleft
            open={openAl?.boolean}
            message={openAl?.text}
            setOpen={setOpenAl}
            code={openAl?.code}
          />
        )}
      </>
    </div>
  );
};

export default RecruitCenter;
