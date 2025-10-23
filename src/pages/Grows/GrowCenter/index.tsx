import React, { useEffect, useState } from 'react';
import avatar_default from 'src/assets/images/avatar_default.jpg';
import { PATHS } from 'src/constants/paths';

import {
  Box,
  CardActionArea,
  CardContent,
  CardMedia,
  Grid,
  LinearProgress,
  Theme,
  Tooltip,
  Typography,
  linearProgressClasses,
  useMediaQuery
} from '@mui/material';
import { createStyles, makeStyles, styled, useTheme } from '@mui/styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  deleteGrowApi,
  getCalendarGrowApi,
  getHighlightedProject,
  interesteGrowApi,
  noInteresteGrowApi,
  projectCategoriesApi,
  respondInvitationGrow,
  respondInvitationHostGrow
} from 'src/apis/socialGrow.api';
import { createUpdatePostApi } from 'src/apis/socialPost.api';
import calendar from 'src/assets/images/calendar.png';
import {
  formatDateTimeToStringDateTime,
  formatNumberVND
} from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import CUPost from 'src/components/CUPost';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import Loading from 'src/components/Loading/Loading';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { buttonColor } from 'src/constants/styles';
import { handleTimeShow } from 'src/helpers/string';
import { getGrowDetailRequest } from 'src/store/action/socialGrowAction';
import GrowCreateUpdate from '../GrowCreateUpdate';
import GrowPreview from '../GrowCreateUpdate/GrowPreview';
import GrowDetail from '../GrowDetail';
import { GrowApprove } from '../GrowsApprove';
import GrowCalendar from './GrowCalendar';
import GrowHome from './GrowHome';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor:
      theme.palette.grey[theme.palette.mode === 'light' ? 200 : 600]
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: theme.palette.mode === 'light' ? '#1a90ff' : '#308fe8'
  }
}));

const useStyles = makeStyles(
  (theme: Theme) =>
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
      growList: {
        width: '100% !important',
        maxWidth: '1200px',
        padding: '0px 40px',
        [theme.breakpoints.down('xl')]: {
          width: '95%'
        },
        borderRadius: '10px'
      },
      growHome: {
        width: '95%',
        maxWidth: '1200px',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '95%'
        },
        borderRadius: '10px',
        marginLeft: '50px'
      },
      growDetail: {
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
      rootListGrowInvite: {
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
      listGrowHome: {
        minHeight: '140px',
        borderTopLeftRadius: '10px',
        borderTopRightRadius: '10px'
      },
      hiddenPreview: {
        display: 'none'
      },
      infoAccount: {
        display: 'flex',
        alignItems: 'center',
        marginTop: '10px !important'
      }
    }),
  { index: 1 }
);
const GrowCenter = () => {
  const history = useHistory();
  const match = useRouteMatch<any>();
  const dispatch = useDispatch();
  const classes = useStyles();
  const matchesCreate = useMediaQuery('(max-width:1000px)');
  const [growList, setGrowList] = useState<any>(null);
  const [openCUPostToFeed, setOpenCUPostToFeed] = useState<any>(false);
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    useState<any>(false);
  const [growSelected, setGrowSelected] = useState<any>(null);
  const [shareTo, setShareTo] = useState('');
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [reloadData, setReloadData] = useState<boolean>(false);
  const [listJoinGrow, setListJoinGrow] = useState<any>([]);
  const [listDeleteGrow, setListDeleteGrow] = useState<any>([]);
  const [categories, setCategories] = React.useState<any>([]);
  const [topProject, setTopProject] = React.useState<any>([]);
  const grow = useSelector((state: any) => state.growReducer) || {};
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [isLoadingDelete, setIsLoadingDelete] = useState<any>(false);
  const [isLoadingCalendar, setIsLoadingCalendar] = React.useState<any>(false);
  const [getInvite, setGetInvite] = React.useState({ type: '', id: null });
  const [idDisabled, setIdDisabled] = React.useState<string>('');
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [relationship_grow, setRelationship_grow] = useState<string>('pending');
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [idGrowResponse, setIdGrowResponse] = useState<string>('');
  const theme: Theme = useTheme();
  const fetchCalendarGrow = async (params: any) => {
    let response = await getCalendarGrowApi(params);
    if (response.status === 200) {
      setGrowList(response.data);
    }
  };
  const fetchTopProject = async () => {
    let response = await getHighlightedProject({ limit: 10 });
    if (response.status === 200) {
      setTopProject(response.data);
    }
  };

  React.useEffect(() => {
    fetchTopProject();
  }, []);
  const fetchCategories = async () => {
    let response = await projectCategoriesApi();
    if (response.status === 200) {
      setCategories(response.data);
    }
  };
  React.useEffect(() => {
    fetchCategories();
  }, []);

  React.useEffect(() => {
    setRelationship_grow(relationship_grow);
  }, [relationship_grow]);

  const handleShareGrowNow = async (id: any) => {
    try {
      let dataShareGrow = {
        visibility: 'public',
        extra_body: {},
        life_grow: null,
        poll: null,
        mention_ids: null,
        reblog_of_id: null,
        post_type: null,
        status: '',
        shared_project_id: id
      };
      const response = await createUpdatePostApi(dataShareGrow, null);
      if (response.status === 200) {
        // alert

        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Chia sẻ dự án thành công'
        });
      }
    } catch (error) {
      setOpenSnackbar(true);
      setNoti({
        code: 200,
        message: 'Chia sẻ dự án thất bại!'
      });
    }
  };

  const handleDeleteGrow = async () => {
    setIsLoadingDelete(true);
    try {
      let response = await deleteGrowApi(growSelected?.id);

      if (response.status === 200) {
        setReloadData(true);
        fetchCalendarGrow({
          limit: 3,
          only_current_user: true
        });
        setIsLoadingDelete(false);
        setOpenDialogDelete(false);
        setListDeleteGrow(listDeleteGrow.concat([growSelected?.id]));
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Xoá dự án thành công'
        });
      }
    } catch (error: any) {
      setOpenDialogDelete(false);
      setOpenSnackbar(true);
      setIsLoadingDelete(false);
      setNoti({
        code: 400,
        message: error.response.data.error
      });
    }
  };

  const handleJoinGrow = async (idGrow: any, typeJoin: any) => {
    let response;
    if (typeJoin === 'interested' && idGrow) {
      response = await interesteGrowApi(idGrow);
    } else if (typeJoin === 'no_interested' && idGrow) {
      response = await noInteresteGrowApi(idGrow);
    }
    if (response.status === 200) {
      setReloadData(true);
      setListJoinGrow(
        [{ id: idGrow, typeJoin: typeJoin }].concat(listJoinGrow)
      );
    }
  };

  const handleRespondInvite = async (idGrow: any, typeResponse: any) => {
    let params = {
      status: typeResponse
    };
    try {
      let response = await respondInvitationGrow(idGrow, params);
      if (response.status === 200 && typeResponse === 'rejected') {
        setGetInvite({ type: 'invites', id: idGrow });
        setReloadData(true);
        setOpenSnackbar(true);
        setNoti({
          message: 'Bỏ qua dự án thành công',
          code: 200
        });
      } else if (response.status === 200 && typeResponse === 'approved') {
        setGetInvite({ type: 'invites', id: idGrow });
        setReloadData(true);
        setOpenSnackbar(true);
        setListJoinGrow(
          [{ id: idGrow, typeJoin: 'interested' }].concat(listJoinGrow)
        );
        setNoti({
          message: 'Đã quan tâm dự án',
          code: 200
        });
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        message: error.response?.data?.error,
        code: 500
      });
    }
  };

  const handleRespondInviteHost = async (idGrow: any, typeResponse: any) => {
    try {
      let response = await respondInvitationHostGrow(idGrow, typeResponse);
      if (response.status === 200) {
        setReloadData(true);
        // setRelationship_grow('pending'); //set lại trạng thái pending sau khi remove
        setIdGrowResponse(idGrow);
        setListJoinGrow(
          listJoinGrow.concat([{ id: idGrow, typeJoin: typeResponse?.status }])
        );
        setOpenSnackbar(true);
        setNoti({
          message:
            typeResponse?.status === 'rejected'
              ? 'Từ chối thành công!'
              : 'Đã đồng ý làm đồng tổ chức dự án',
          code: 200
        });
      }
    } catch (error) {
      setOpenSnackbar(true);
      setNoti({
        message: 'Có lỗi xảy ra vui lòng thử lại',
        code: 500
      });
    }
  };
  const optionShare = (grow: any) => {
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
          action: () => handleShareGrowNow(grow.id)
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
            setGrowSelected(grow);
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
            setGrowSelected(grow);
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 4,
          key: 'shareToPage',
          label: 'Chia sẻ lên Trang',
          icon: 'fa-light fa-flag',
          styleIcon: {
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setOpenDialogShareToGroup(true);
            setGrowSelected(grow);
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
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setShareTo('friend');
            setGrowSelected(grow);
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
              `${originLocation}/grow/${grow.id}/about`
            );
          }
        }
      ]
    ];
  };
  const optionRenders = (grow: any) => {
    const currentTime = new Date();
    const dueDate = new Date(grow?.due_date);
    return [
      [
        // {
        //   id: 'invite',
        //   label: 'Mời',
        //   icon: 'fa-light fa-envelope',
        //   styleIcon: {
        //     fontSize: '20px',
        //     color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        //   },
        //   action: () => {
        //     setOpenDialogInvite(true);
        //     setGrowSelected(grow);
        //   },
        //   visiable:
        //     currentTime > dueDate && grow?.status !== 'pending'
        //       ? 'visible'
        //       : 'hidden'
        // },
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
                title: 'Chia sẻ dự án'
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
                action: () => handleShareGrowNow(grow.id)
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
                  setGrowSelected(grow);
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
                  setGrowSelected(grow);
                  setOpenDialogShareToGroup(true);
                }
              },
              {
                id: 4,
                key: 'shareToPage',
                label: 'Chia sẻ lên Trang',
                icon: 'fa-light fa-flag',
                styleIcon: {
                  color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                },
                action: () => {
                  setOpenDialogShareToGroup(true);
                  setGrowSelected(grow);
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
                  color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                },
                action: () => {
                  setShareTo('friend');
                  setGrowSelected(grow);
                  setOpenDialogShareToGroup(true);
                }
              }
            ]
          ],
          visiable:
            grow?.status === 'pending' || grow?.status === 'rejected'
              ? 'hidden'
              : 'visible'
        }
      ]
    ];
  };

  const optionsButtonMoreAction = (growAction: any, reject = null) => {
    let grow: any = reject ? growAction?.project : growAction;

    let optionRender: any = optionRenders(grow);
    let filterRender = optionRender.map(item =>
      item.filter((el: any) => el.visiable !== 'hidden')
    );
    let { key }: any = match.params;

    let key_home = match.path;

    if (
      !reject &&
      growAction?.project_relationship?.host_project &&
      key_home !== '/grows/home'
    ) {
      if (growAction.status !== 'approved') {
        return filterRender.map((el: any) =>
          [
            {
              id: 'cancel_grow',
              label: 'Hủy dự án',
              icon: 'fa-light fa-xmark-large',
              styleIcon: {
                fontSize: '20px',
                color: theme.palette.mode === 'dark' ? '#fff' : '#000'
              },
              action: () => {
                setOpenDialogDelete(true);
                setGrowSelected(growAction);
              }
            }
          ].concat(el)
        );
      } else {
        return filterRender;
      }
    } else if (key === 'invites') {
      return filterRender.map((el: any) =>
        [
          {
            id: 'reject_grow',
            label: 'Bỏ qua dự án',
            icon: 'fa-light fa-eye-slash',
            styleIcon: {
              fontSize: '20px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#000'
            },
            action: () => {
              handleRespondInvite(grow?.id, 'rejected');
            }
          }
        ].concat(el)
      );
    } else if (key === 'hosting') {
      if (growAction.status !== 'approved') {
        return filterRender.map((el: any) =>
          [
            {
              id: 'cancel_grow',
              label: 'Hủy dự án',
              icon: 'fa-light fa-xmark-large',
              styleIcon: {
                fontSize: '20px',
                color: theme.palette.mode === 'dark' ? '#fff' : '#000'
              },
              action: () => {
                setOpenDialogDelete(true);
                setGrowSelected(growAction);
              }
            }
          ].concat(el)
        );
      } else {
        return filterRender;
      }
    } else if (
      key_home === '/grows/home' &&
      !reject &&
      growAction?.project_relationship?.host_project
    ) {
      return filterRender.map((el: any) =>
        el.concat([
          {
            id: 'copyLink',
            label: 'Sao chép dự án',
            icon: 'fa-light fa-copy',
            styleIcon: {
              fontSize: '20px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#000'
            },
            action: () => {
              let originLocation = window.location.origin;
              navigator.clipboard.writeText(
                `${originLocation}/grow/${grow.id}/about`
              );
              setOpenSnackbar(true);
              setNoti({
                code: 200,
                message: 'Sao chép dự án thành công!'
              });
            }
          },
          {
            id: 'cancel_grow',
            label: 'Hủy dự án',
            icon: 'fa-light fa-xmark-large',
            styleIcon: {
              fontSize: '20px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#000'
            },
            action: () => {
              setGrowSelected(grow);
              setOpenDialogDelete(true);
            }
          }
        ])
      );
    } else {
      return filterRender;
    }
  };

  const renderListGrow = (
    grow: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_grow: any = listJoinGrow?.find(
      (el: any) => el.id === grow.id
    )
      ? listJoinGrow?.filter((el: any) => el.id === grow.id)?.[0]?.typeJoin ===
        'interested'
        ? 'interested'
        : 'no-interested'
      : grow?.project_relationship?.follow_project
      ? 'interested'
      : 'no-interested';
    let removedGrow: any =
      listDeleteGrow.length && listDeleteGrow.includes(grow.id);

    return removedGrow ? null : (
      <Box key={grow.id}>
        <Grid container spacing={2}>
          <Grid item xs={7} lg={9}>
            <div onClick={() => history.push(`/grow/${grow.id}/about`)}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  width: '100%',
                  cursor: 'pointer'
                }}
              >
                <CardMedia
                  component="img"
                  height="108px"
                  sx={{
                    maxWidth: '162px',
                    marginLeft: '12px',
                    borderRadius: '8px'
                  }}
                  image={grow?.banner ? grow.banner.preview_url : ''}
                />
                <CardContent
                  sx={{
                    marginTop: '12px',
                    width: '100%',
                    overflow: 'hidden'
                  }}
                >
                  <Tooltip title={grow?.title}>
                    <Typography
                      noWrap
                      variant="h6"
                      component="div"
                      // className={classes.lineClamp}
                    >
                      {grow?.title}
                    </Typography>
                  </Tooltip>
                  <Typography
                    variant="body2"
                    gutterBottom
                    fontWeight={500}
                    color="text.secondary"
                  >
                    {!!grow?.start_date && handleTimeShow(grow?.start_date)}
                  </Typography>
                  <Typography variant="body2">
                    {`Cam kết mục tiêu ${formatNumberVND(grow?.target_value)}`}
                  </Typography>
                  <div style={{ display: 'flex' }}>
                    <Typography variant="body2">
                      {`${grow?.followers_count} người quan tâm · ${grow?.backers_count} người ủng hộ`}
                    </Typography>
                    <Typography variant="body2"></Typography>
                  </div>
                </CardContent>
              </Box>
            </div>
          </Grid>
          <Grid item xs={5} lg={3}>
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
                          relationship_grow === 'interested'
                            ? buttonColor.backgroundColor
                            : theme.palette.mode === 'dark'
                            ? '#fff'
                            : '#050505'
                      }}
                      className={
                        relationship_grow === 'interested'
                          ? 'fa-solid fa-star'
                          : 'fa-light fa-star'
                      }
                    ></i>
                  }
                  style={{
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? relationship_grow === 'interested'
                          ? '#263951'
                          : '#4B4B4B'
                        : relationship_grow === 'interested'
                        ? '#E7F3FF'
                        : '#E4E6EB',
                    color:
                      relationship_grow === 'interested'
                        ? buttonColor.backgroundColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505',
                    width: '350px',
                    whiteSpace: 'nowrap'
                  }}
                  action={() => {
                    handleJoinGrow(
                      grow?.id,
                      relationship_grow === 'interested'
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

  //list for path hosting
  const renderListGrowHosting = (grow: any, buttonMoreAction: any) => {
    let timeGrow: any = new Date(grow?.due_date);
    let isPastDueDate = timeGrow && timeGrow < new Date();
    let removedGrow: any =
      listDeleteGrow.length && listDeleteGrow.includes(grow.id);

    return removedGrow ? null : (
      <Box key={grow.id}>
        <Grid
          container
          padding={'0px 18px'}
          flexWrap={'nowrap'}
          minWidth={'602px'}
        >
          <Grid
            container
            item
            sm={6}
            borderTop={'1px solid #ccc'}
            sx={{
              display: 'flex',
              flexWrap: 'nowrap',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <Grid item sm={4}>
              <CardMedia
                onClick={() => history.push(`/grow/${grow.id}/about`)}
                component="img"
                height="110px"
                sx={{
                  borderRadius: '8px'
                }}
                image={grow?.banner ? grow.banner.preview_url : ''}
              />
            </Grid>
            <Grid item sm={8}>
              <CardContent
                sx={{
                  marginTop: '12px',
                  minWidth: '106px',
                  overflow: 'hidden'
                }}
              >
                <Typography
                  onClick={() => history.push(`/grow/${grow.id}/about`)}
                  noWrap
                  sx={{
                    fontSize: '16px ',
                    fontWeight: '500 '
                  }}
                >
                  {grow?.title}
                </Typography>
                <Typography noWrap>{grow?.description_project}</Typography>
                <Grid className={classes.infoAccount}>
                  <AvatarSocial
                    type="feed"
                    avatarObj={
                      grow?.page_owner === null
                        ? meInfo?.avatar_media
                        : grow?.page_owner?.avatar_media
                    }
                    isPopup="true"
                    object={
                      grow?.page_owner === null ? meInfo : grow?.page_owner
                    }
                    style={{
                      width: '32px',
                      height: '32px'
                    }}
                  ></AvatarSocial>
                  <NameSocial
                    name={
                      grow?.page_owner === null
                        ? meInfo?.display_name
                        : grow?.page_owner?.title
                    }
                    isPopup
                    object={
                      grow?.page_owner === null ? meInfo : grow?.page_owner
                    }
                    style={{ marginLeft: '10px' }}
                  />
                </Grid>
              </CardContent>
            </Grid>
          </Grid>
          <Grid
            item
            sm={1.5}
            borderTop={'1px solid #ccc'}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '10px'
            }}
          >
            <Typography
              align="center"
              sx={{
                fontSize: '14px !important',
                fontWeight: '700 !important',
                color:
                  grow?.status === 'pending'
                    ? '#ebb514'
                    : grow?.status === 'approved'
                    ? '#7ED321'
                    : grow?.status === 'rejected'
                    ? '#FF3000'
                    : '#6e6d69'
              }}
            >
              {grow?.status === 'pending'
                ? 'Đang chờ'
                : grow?.status === 'approved'
                ? 'Đã được duyệt'
                : grow?.status === 'rejected'
                ? 'Từ chối'
                : 'Bản nháp'}
            </Typography>
          </Grid>
          <Grid
            item
            sm={1.5}
            borderTop={'1px solid #ccc'}
            sx={{
              padding: '10px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Typography sx={{ fontSize: '14px' }}>
              Ngày:{' '}
              {new Date(grow?.start_date).getDate() +
                '-' +
                (new Date(grow?.start_date).getMonth() + 1) +
                '-' +
                new Date(grow?.start_date).getFullYear()}
            </Typography>
            <Typography sx={{ paddingTop: '10px', fontSize: '14px' }}>
              {meInfo?.display_name}
            </Typography>
          </Grid>
          <Grid
            item
            sm={1.5}
            borderTop={'1px solid #ccc'}
            sx={{
              padding: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Typography sx={{ fontSize: '14px' }}>
              {grow?.target_value !== 0
                ? grow?.target_value.toLocaleString('it-IT', {
                    style: 'currency',
                    currency: 'VND'
                  })
                : '0 VND'}
            </Typography>
          </Grid>
          <Grid
            item
            sm={1.5}
            borderTop={'1px solid #ccc'}
            sx={{
              padding: '3px',
              display: 'flex',
              justifyContent: 'end',
              alignItems: 'center'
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
                disabled={
                  (grow?.status === 'approved' || grow?.status === 'locked') &&
                  isPastDueDate
                    ? true
                    : false
                }
              />
            )}
          </Grid>
        </Grid>
      </Box>
    );
  };

  const renderCardGrow = (
    grow: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_grow: any = listJoinGrow?.find(
      (el: any) => el.id === grow.id
    )
      ? listJoinGrow?.filter((el: any) => el.id === grow.id)?.[0]?.typeJoin ===
        'interested'
        ? 'interested'
        : 'no-interested'
      : grow?.project_relationship?.follow_project
      ? 'interested'
      : 'no-interested';
    let removedGrow: any =
      listDeleteGrow.length && listDeleteGrow.includes(grow.id);
    return removedGrow ? null : (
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
              onClick={() => {
                dispatch(getGrowDetailRequest(grow.id));
                history.push(`/grow/${grow.id}/about`);
              }}
            >
              <CardMedia
                component="img"
                height="140"
                image={
                  grow?.banner ? grow.banner.preview_url : meInfo?.avatar_static
                }
                className={classes.listGrowHome}
              />
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0px 10px 0px 0px',
                  paddingBottom: '0px !important',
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
                    padding: '10px 0px 0px 8px',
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
                      {!!grow?.start_time &&
                        formatDateTimeToStringDateTime(grow?.start_time, true)}
                    </Typography>
                    <Tooltip title={grow?.title}>
                      <Typography
                        gutterBottom
                        variant="h5"
                        component="div"
                        sx={{
                          fontSize: 22,
                          width: '100%',
                          wordBreak: 'break-word',
                          display: '-webkit-box',
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}
                      >
                        {grow?.title}
                      </Typography>
                    </Tooltip>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography
                      variant="body2"
                      gutterBottom
                      sx={{
                        width: '100%',
                        wordBreak: 'break-all',
                        display: '-webkit-box',
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}
                    >
                      {`Cam kết mục tiêu ${formatNumberVND(
                        grow?.target_value
                      )}`}
                    </Typography>
                    <BorderLinearProgress
                      variant="determinate"
                      value={
                        grow?.real_value < grow?.target_value
                          ? (grow?.real_value / grow?.target_value) * 100
                          : 100
                      }
                      sx={{ height: '6px', width: '100%', margin: '5px 0' }}
                    />
                    <Typography variant="body2">
                      {grow?.followers_count} người quan tâm ·{' '}
                      {grow?.backers_count} người ủng hộ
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
              <ButtonCustom
                label="Quan tâm"
                icon={
                  <i
                    style={{
                      fontSize: '16px',
                      color:
                        relationship_grow === 'interested'
                          ? buttonColor.backgroundColor
                          : theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                    }}
                    className={
                      relationship_grow === 'interested'
                        ? 'fa-solid fa-star'
                        : 'fa-light fa-star'
                    }
                  ></i>
                }
                style={{
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? relationship_grow === 'interested'
                        ? '#263951'
                        : '#4B4B4B'
                      : relationship_grow === 'interested'
                      ? '#E7F3FF'
                      : '#E4E6EB',
                  color:
                    relationship_grow === 'interested'
                      ? buttonColor.backgroundColor
                      : theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#050505',
                  width: '72%',
                  marginRight: '10px',
                  whiteSpace: 'nowrap'
                }}
                action={() => {
                  handleJoinGrow(
                    grow?.id,
                    relationship_grow === 'interested'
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
  const renderListGrowInvites = (
    grow: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_grow: any =
      listJoinGrow?.filter((el: any) => el?.id === grow?.project?.id)[0]
        ?.typeJoin === 'interested'
        ? 'interested'
        : 'no-interested';
    return (
      <Box>
        <Grid container spacing={2}>
          <Grid item xs={7} lg={9}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <CardMedia
                component="img"
                height="108px"
                sx={{
                  maxWidth: '162px',
                  marginLeft: '8px',
                  padding: '5px',
                  borderRadius: '12px'
                }}
                image={
                  grow?.project?.banner
                    ? grow?.project.banner.preview_url
                    : avatar_default
                }
              />
              <CardContent
                sx={{
                  marginTop: '12px',
                  width: '100%',
                  overflow: 'hidden'
                }}
              >
                <Typography
                  variant="body2"
                  fontWeight={500}
                  color="text.secondary"
                >
                  {!!grow?.project?.start_time &&
                    formatDateTimeToStringDateTime(
                      grow?.project?.start_time,
                      true
                    )}
                </Typography>
                <Tooltip title={grow?.project?.title}>
                  <Typography
                    noWrap
                    gutterBottom
                    variant="h6"
                    component="div"
                    // className={classes.lineClamp}
                    sx={{ cursor: 'pointer' }}
                    onClick={() =>
                      history.push(`/grow/${grow?.project.id}/about`)
                    }
                  >
                    {grow?.project?.title}
                  </Typography>
                </Tooltip>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <AvatarSocial
                    type="feed"
                    avatarObj={
                      grow?.account?.avatar_media
                        ? grow?.account?.avatar_media
                        : avatar_default
                    }
                    style={{
                      margin: '0px 5px',
                      width: '25px',
                      height: '25px'
                    }}
                    object={grow?.account}
                    isPopup
                  />
                  <NameSocial
                    isPopup
                    name={grow?.account?.display_name}
                    object={grow?.account}
                  />
                  <Typography sx={{ marginLeft: '6px' }}>đã mời bạn</Typography>
                </Box>
              </CardContent>
            </Box>
          </Grid>
          <Grid item xs={5} lg={3}>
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
                <ButtonCustom
                  label="Quan tâm"
                  disabled={grow?.project?.id === idDisabled}
                  icon={
                    <i
                      style={{
                        fontSize: '16px',
                        color:
                          relationship_grow === 'interested'
                            ? buttonColor.backgroundColor
                            : theme.palette.mode === 'dark'
                            ? '#fff'
                            : '#050505'
                      }}
                      className={
                        relationship_grow === 'interested'
                          ? 'fa-solid fa-star'
                          : 'fa-light fa-star'
                      }
                    ></i>
                  }
                  style={{
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? relationship_grow === 'interested'
                          ? '#263951'
                          : '#4B4B4B'
                        : relationship_grow === 'interested'
                        ? '#E7F3FF'
                        : '#E4E6EB',
                    color:
                      relationship_grow === 'interested'
                        ? buttonColor.backgroundColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505',
                    width: '72%',
                    marginRight: '10px',
                    whiteSpace: 'nowrap'
                  }}
                  action={() => {
                    setIdDisabled(grow?.project?.id);
                    handleRespondInvite(grow?.project?.id, 'approved');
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

  const renderListGrowInvitesHost = (grow: any, buttonAction: any) => {
    return (
      <div className={classes.rootListGrowInvite}>
        <CardActionArea
          onClick={() => history.push(`/grow/${grow?.project?.id}/about`)}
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
                grow?.project?.banner ? grow?.project?.banner?.preview_url : ''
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
                {!!grow?.project?.start_time &&
                  formatDateTimeToStringDateTime(
                    grow?.project?.start_time,
                    true
                  )}
              </Typography>
              <Tooltip title={grow?.project?.title}>
                <Typography
                  noWrap
                  gutterBottom
                  variant="h6"
                  component="div"
                  // className={classes.lineClamp}
                >
                  {grow?.project?.title}
                </Typography>
              </Tooltip>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <AvatarSocial
                  type="feed"
                  avatarObj={
                    grow?.account?.avatar_media
                      ? grow?.account?.avatar_media
                      : avatar_default
                  }
                  style={{
                    width: '25px',
                    height: '25px',
                    margin: '0px 5px',
                    flexShrink: 0
                  }}
                />
                <Typography variant="body2">
                  <b>{grow?.account?.display_name}</b> đã mời bạn làm người đồng
                  tổ chức dự án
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
              optionCheckDefault={relationship_grow}
              name={
                relationship_grow === 'rejected' &&
                idGrowResponse === grow?.project?.id
                  ? 'Từ chối'
                  : relationship_grow === 'approved' &&
                    idGrowResponse === grow?.project?.id
                  ? 'Chấp nhận'
                  : 'Đang chờ'
              }
              relationship_grow={relationship_grow}
              startIcon={'fa-light fa-circle-check'}
              startIconStyle={{
                fontSize: '16px',
                color:
                  relationship_grow === 'pending'
                    ? '#050505'
                    : buttonColor.backgroundColor,
                margin: '0px 5px'
              }}
              styleNameButton={{
                color:
                  relationship_grow === 'pending'
                    ? '#050505'
                    : buttonColor.backgroundColor
              }}
              icon={
                <i
                  style={{
                    fontSize: '16px',
                    color:
                      relationship_grow === 'pending'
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
                  relationship_grow === 'pending' ? '#e8e8e8' : '#e7f3ff',
                ...buttonAction.style
              }}
              options={[
                [
                  // {
                  //   id: 'pending',
                  //   label: 'Đang chờ',
                  //   action: () => {},
                  //   checkbox: true
                  // },
                  {
                    id: 'approved',
                    label: 'Chấp nhận',
                    action: () => {
                      setRelationship_grow('approved');
                      handleRespondInviteHost(grow?.project?.id, {
                        status: 'approved'
                      });
                    },
                    checkbox: true
                  },
                  {
                    id: 'rejected',
                    label: 'Từ chối',
                    action: () => {
                      setRelationship_grow('rejected');
                      handleRespondInviteHost(grow?.project?.id, {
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
        </div>
      </div>
    );
  };

  const renderNoGrow = (el: any) => {
    return (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          marginBottom: '20px'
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

  const renderGrowCenter = () => {
    let { key, id }: any = match.params;
    switch (match.path) {
      case PATHS.GROW: {
        return (
          <div className={classes.growHome}>
            <GrowHome
              growList={topProject}
              renderListGrow={renderListGrow}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderCardGrow={renderCardGrow}
              optionShare={optionShare}
              noti={noti}
              setNoti={setNoti}
              openSnackbar={openSnackbar}
              setOpenSnackbar={setOpenSnackbar}
            />
          </div>
        );
      }
      case PATHS.GROW_NOTI_IDENTITY: {
        return (
          <div>
            <GrowApprove />
          </div>
        );
      }
      case PATHS.GROW_CREATE: {
        return (
          <div
            className={
              matchesCreate ? classes.hiddenPreview : classes.feedPreview
            }
          >
            <GrowCreateUpdate categories={categories} />
          </div>
        );
      }

      case PATHS.GROW_MINE: {
        return (
          <div className={classes.growList}>
            <GrowCalendar
              listDeleteGrow={listDeleteGrow}
              renderCardGrow={renderCardGrow}
              renderListGrow={renderListGrow}
              renderNoGrow={renderNoGrow}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderListGrowInvites={renderListGrowInvites}
              renderListGrowHosting={renderListGrowHosting}
              getInvite={getInvite}
              renderListGrowInvitesHost={renderListGrowInvitesHost}
              noti={noti}
              openSnackbar={openSnackbar}
              setIsLoading={setIsLoadingCalendar}
              isLoading={isLoadingCalendar}
              setOpenSnackbar={setOpenSnackbar}
              idGrowResponse={idGrowResponse}
            />
          </div>
        );
      }
      case PATHS.GROW_DETAIL: {
        if (grow?.isLoading) {
          return (
            <Box sx={{ display: 'flex', height: '95vh', alignItems: 'center' }}>
              <Loading />
            </Box>
          );
        } else {
          if (
            id &&
            key === 'edit' &&
            id !== 'search' &&
            (grow?.info?.project_relationship?.host_project ||
              grow?.info?.page_owner?.page_relationship?.role === 'owner' ||
              grow?.info?.page_owner?.page_relationship?.role === 'admin' ||
              grow?.info?.page_owner?.page_relationship?.role === 'moderator')
          ) {
            return (
              <div className={classes.feedPreview}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'column',
                    height: '100%'
                  }}
                >
                  <Box
                    sx={{
                      width: '100%',
                      padding: '10px 10px',
                      backgroundColor: 'background.primary',
                      borderRadius: '10px',
                      height: '100%'
                    }}
                  >
                    <GrowPreview />
                  </Box>
                </div>
              </div>
            );
          } else {
            return (
              <div className={classes.growDetail}>
                <GrowDetail grow={grow} />
              </div>
            );
          }
        }
      }
      case PATHS.GROW_CATEGORY: {
        return (
          <div className={classes.growHome}>
            <GrowHome
              growList={growList}
              renderListGrow={renderListGrow}
              optionsButtonMoreAction={optionsButtonMoreAction}
              renderCardGrow={renderCardGrow}
              optionShare={optionShare}
              type="categories"
              setNoti={setNoti}
              categories={categories}
              category_id={match.params.id}
              renderNoGrow={renderNoGrow}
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
        case PATHS.GROW_DETAIL: {
          setGrowList([]);
          if (grow?.info?.id !== id && id !== 'search') {
            dispatch(getGrowDetailRequest(id));
          }
          break;
        }
        default:
          setGrowList([]);
          break;
      }
    }
  }, [JSON.stringify(match.path), JSON.stringify(match.params), reloadData]);

  useEffect(() => {
    setReloadData(true);
  }, [JSON.stringify(match.params), JSON.stringify(match.path)]);

  return (
    <div className={classes.root}>
      {renderGrowCenter()}
      {openDialogShareToGroup && (
        <DialogShareToGroup
          shareTo={shareTo}
          projectShared={growSelected}
          open={openDialogShareToGroup}
          handleClose={() => setOpenDialogShareToGroup(false)}
          isSharePost={true}
        />
      )}
      <CUPost
        type="project"
        typePost={'only-post'}
        project={growSelected}
        openCUPost={openCUPostToFeed}
        setOpenCUPost={setOpenCUPostToFeed}
        handleFinal={() => setOpenCUPostToFeed(false)}
      />
      <DialogConfirmDelete
        title="Xóa dự án"
        text="Bạn có chắc chắn muốn xóa dự án này không?"
        open={openDialogDelete}
        handleClose={() => setOpenDialogDelete(false)}
        action={handleDeleteGrow}
        labelButton="Xóa"
        loading={isLoadingDelete}
      />

      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        title="Mời quan tâm dự án"
        growId={growSelected?.id}
      />
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti.code}
        message={noti.message}
      />
    </div>
  );
};

export default GrowCenter;
