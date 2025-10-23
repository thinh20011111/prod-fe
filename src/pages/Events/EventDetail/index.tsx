import React, { useEffect, useState } from 'react';
import { makeStyles, createStyles, useTheme } from '@mui/styles';
import {
  Theme,
  Typography,
  IconButton,
  Box,
  LinearProgress,
  LinearProgressProps,
  Divider
} from '@mui/material';
import { useRouteMatch } from 'react-router-dom';
import ProfileHeader from './ProfileHeader';
import ProfileBody from './ProfileBody';
import { useDispatch, useSelector } from 'react-redux';
import { getColorGradient } from 'src/helpers/common';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogUpdateEvent from './ProfileBody/EventDetailTab/DetailEventIntro/DialogUpdateEvent';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import CUPost from 'src/components/CUPost';
import { searchFriendUser } from 'src/apis/socialUser';
import { createInviteEvent, joinEventApi } from 'src/apis/socialEvent.api';
import { getListGroupApi } from 'src/apis/socialGroup';
import { updateEventStatus } from 'src/store/action/socialEventAction';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { resetRequest } from 'src/store/action/settingAction';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SearchGlobalCenter from 'src/pages/SeachGlobal/SearchGlobalCenter';
import { buttonColor } from 'src/constants/styles';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
function LinearProgressWithLabel(
  props: LinearProgressProps & { value: number } & { total: number } & {
    completed: number;
  }
) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        padding: '0px 5px'
      }}
    >
      <Box sx={{ margin: '8px 0px' }}>
        <Typography variant="caption">
          <b>Đã hoàn tất được {`${props.completed}/${props.total}`}</b>
        </Typography>
      </Box>
      <Box sx={{ width: '100%', mr: 1 }}>
        <LinearProgress
          sx={{
            borderRadius: '15px',
            height: '10px',
            backgroundColor: '#aba2ff',
            '& .MuiLinearProgress-bar': {
              backgroundColor: buttonColor.backgroundColor
            }
          }}
          variant="determinate"
          {...props}
        />
      </Box>
    </Box>
  );
}
const useStyles = makeStyles(
  (themes: Theme) =>
    createStyles({
      root: {
        height: '100%',
        width: '100%',

        display: 'flex',
        flexDirection: 'column',
        marginTop: '-20px',
        alignItems: 'center'
      },
      wrapHeader: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
        position: 'relative'
      },
      wrapSearch: {
        width: '100%',
        minWidth: '566px'
      },
      typography: {
        padding: '8px 12px 6px',
        fontWeight: 'bold'
      }
    }),
  { index: 1 }
);

export default function EventDetail(props) {
  const { refScroll, event, setOpenAl, openAl } = props;
  const classes = useStyles();
  const [keyTab, setKeyTab] = React.useState({ id: 'about' });
  const dispatch = useDispatch();
  const [paramsPath, setParamsPath] = React.useState<any>(null);
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: '#fff'
  });
  const theme: any = useTheme();
  const match: any = useRouteMatch();
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [listUserSuggest, setListUserSuggest] = useState<any>([]);
  const [idsInvited, setIdsInvited] = useState<any>([]);
  const [listGroup, setListGroup] = React.useState<any>([]);
  const [groupSelected, setGroupSelected] = React.useState<any>({});
  const [openDialogShare, setOpenDialogShare] = React.useState<boolean>(false);
  const [openDialogUpdate, setOpenDialogUpdate] = useState(false);
  const [fieldUpdate, setFieldUpdate] = useState<any>(null);
  const [openCUPost, setOpenCUPost] = useState<any>(false);
  const [hiddenAddInfo, setHiddenAddInfo] = useState<any>(false);
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    useState<any>(false);
  const [openDialogShareToFriend, setOpenDialogShareToFriend] =
    React.useState<any>(false);
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [shareTo, setShareTo] = useState<any>('');
  React.useEffect(() => {
    fetchGroup({ tab: 'join' });
  }, []);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };
  const fetchGroup = async params => {
    let response = await getListGroupApi(params);
    if (response.status === 200) {
      let tempData: any = response.data.data.map((el: any) => ({
        id: el.id,
        avatar_icon: el?.banner ? el?.banner?.url : avatarDefault,
        title: el?.title,
        expandInfo: `${el.is_private ? 'Nhóm bí mật' : 'Nhóm công khai'} • ${
          el?.member_count
        } thành viên`,
        button: {
          label: 'Chia sẻ',
          style: { width: '80px' },
          inherit: true,
          action: () => {
            setOpenDialogShare(true);
            setGroupSelected(el);
          }
        },
        styleAvatar: { height: 40, width: 40 },
        styleImgAvatar: { height: 39, width: 39 },
        styleParentListButton: { width: '200px' },
        styleButton: { padding: 0 }
      }));
      setListGroup(
        tempData.map((el: any) => ({
          ...el,
          button: {
            ...el.button,
            action: () => {
              setOpenDialogShare(true);
              setGroupSelected(
                response.data?.data?.find((item: any) => item.id === el.id)
              );
            }
          }
        }))
      );
    }
  };
  useEffect(() => {
    if (event?.info && Object.keys(event?.info)?.length) {
      let colorObj = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : event?.info.banner?.meta?.original?.average_color,
        theme
      );
      setBgColor(colorObj);
    }
  }, [
    JSON.stringify(event?.info),
    JSON.stringify(imageUpload),
    JSON.stringify(theme)
  ]);
  let timeNow: any = new Date();
  let timeGrow: any = new Date(event?.info?.end_time);
  useEffect(() => {
    if (
      imageUpload?.hrefCurrent &&
      imageUpload?.hrefCurrent !== window.location.href
    ) {
      dispatch(resetRequest());
    }
  }, [imageUpload?.hrefCurrent]);

  const handleJoinEvent = async (typeJoin: any) => {
    if (
      typeJoin !== event?.info?.event_relationship?.status &&
      event?.info?.id
    ) {
      let response = await joinEventApi(event?.info.id, {
        status: typeJoin
      });
      if (response.status === 200) {
        // dispatch(getEventDetailRequest(event?.info?.id));
        dispatch(updateEventStatus(typeJoin));
      }
    }
  };
  const renderContentEventDetail = () => {
    if (
      (paramsPath?.id && !paramsPath?.key) ||
      (paramsPath?.id && paramsPath?.key)
    ) {
      if (
        !paramsPath.key ||
        ['discussion', 'about', 'file', 'video'].includes(paramsPath.key)
      ) {
        if (paramsPath.id !== 'search') {
          return (
            <Box className={classes.root}>
              <Box
                className={classes.wrapHeader}
                sx={{ backgroundColor: 'background.primary' }}
              >
                {event?.info && (
                  <ProfileHeader
                    keyTab={keyTab}
                    setKeyTab={setKeyTab}
                    id={paramsPath.id}
                    eventInfo={event?.info}
                    setOpenDialogShareToGroup={setOpenDialogShareToGroup}
                    setOpenDialogShareToFriend={setOpenDialogShareToFriend}
                    handleJoinEvent={handleJoinEvent}
                    setOpenDialogShare={setOpenDialogShare}
                    meInfo={meInfo}
                    bgColor={bgColor}
                    setShareTo={setShareTo}
                    openSnackbar={openSnackbar}
                    setOpenSnackbar={setOpenSnackbar}
                    setNoti={setNoti}
                    setOpenAl={setOpenAl}
                  />
                )}
              </Box>
              {event?.info && (
                <ProfileBody
                  keyTab={keyTab}
                  refScroll={refScroll}
                  idPostDetail={paramsPath.id}
                  eventInfo={event}
                  renderDetailEvent={renderDetailEvent}
                  renderAddInfoEvent={
                    !event?.info?.event_relationship?.host_event ||
                    (event?.info?.end_time &&
                      timeNow - event?.info?.end_time > 0) ||
                    optionUpdate.filter((el: any) => el?.disabled)?.length ==
                      optionUpdate?.length ||
                    hiddenAddInfo
                      ? undefined
                      : renderAddInfoEvent
                  }
                  setOpenDialogShareToGroup={setOpenDialogShareToGroup}
                  listUserSuggest={listUserSuggest}
                  listGroup={listGroup}
                  setShareTo={setShareTo}
                />
              )}
            </Box>
          );
        } else {
          return (
            <Box className={classes.root}>
              <div className={classes.wrapSearch}>
                <SearchGlobalCenter />
              </div>
            </Box>
          );
        }
      } else {
        return (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
          bạn đang cố mở có chính xác không."
          />
        );
      }
    }
  };

  React.useEffect(() => {
    let { id, key } = match.params;
    setKeyTab({ id: key });
    setParamsPath({
      id,
      key
    });
  }, [match.params]);
  const optionUpdate = [
    {
      id: 'description',
      field_type: 'button',
      startIcon: 'fa-light fa-pen',
      title: 'Thêm phần mô tả',
      description: 'Giới thiệu về sự kiện cho các thành viên',
      icon: event?.info?.description ? (
        <i
          className="fa-solid fa-circle-check"
          style={{ color: buttonColor.backgroundColor }}
        ></i>
      ) : (
        <i
          className="fa-solid fa-angle-right"
          style={{
            marginRight: '4px'
          }}
        ></i>
      ),
      action: (value: any) => {
        setOpenDialogUpdate(true);
        setFieldUpdate('description');
      },
      disabled: event?.info?.description ? true : false,
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    },
    {
      id: 'banner',
      field_type: 'button',
      startIcon: 'fa-light fa-image',
      title: 'Thêm ảnh bìa',
      description: 'Chọn ảnh riêng hoặc có sẵn',
      icon: event?.info?.banner ? (
        <i
          className="fa-solid fa-circle-check"
          style={{ color: buttonColor.backgroundColor }}
        ></i>
      ) : (
        <i
          className="fa-solid fa-angle-right"
          style={{
            marginRight: '4px'
          }}
        ></i>
      ),
      action: (value: any) => {
        setOpenDialogUpdate(true);
        setFieldUpdate('banner');
      },
      disabled: event?.info?.banner ? true : false,
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    },
    {
      id: 'location',
      field_type: 'button',
      startIcon: 'fa-light fa-location-dot',
      title: 'Thêm vị trí',
      description: 'Thông báo về nơi tổ chức sự kiện',
      icon: event?.info?.location ? (
        <i
          className="fa-solid fa-circle-check"
          style={{ color: buttonColor.backgroundColor }}
        ></i>
      ) : (
        <i
          className="fa-solid fa-angle-right"
          style={{
            marginRight: '4px'
          }}
        ></i>
      ),
      action: (value: any) => {
        setOpenDialogUpdate(true);
        setFieldUpdate(['location', 'remove_location']);
      },
      disabled: event?.info?.location ? true : false,

      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    },
    {
      id: 'start_discussion',
      field_type: 'button',
      startIcon: 'fa-light fa-pen-to-square',
      title: 'Bắt đầu cuộc thảo luận',
      description: 'Bắt đầu cuộc trò chuyện để tạo sự phấn khích',
      icon: event?.info?.statuses_count ? (
        <i
          className="fa-solid fa-circle-check"
          style={{ color: buttonColor.backgroundColor }}
        ></i>
      ) : (
        <i
          className="fa-solid fa-angle-right"
          style={{
            marginRight: '4px'
          }}
        ></i>
      ),
      action: (value: any) => {
        setOpenCUPost(true);
      },
      disabled: event?.info?.statuses_count ? true : false,
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    },
    {
      id: 'share_group',
      field_type: 'button',
      startIcon: 'fa-light fa-users',
      title: 'Chia sẻ trong nhóm',
      description: 'Đăng sự kiện lên nhóm liên quan để tăng mức độ nhận biết',
      icon: event?.info.shared_event_to_group_count ? (
        <i
          className="fa-solid fa-circle-check"
          style={{ color: buttonColor.backgroundColor }}
        ></i>
      ) : (
        <i
          className="fa-solid fa-angle-right"
          style={{
            marginRight: '4px'
          }}
        ></i>
      ),
      action: (value: any) => {
        setOpenDialogShareToGroup(true);
        setShareTo('group');
      },
      disabled: event?.info.shared_event_to_group_count,
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    }
  ];

  const renderAddInfoEvent = () => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          borderRadius: '10px',
          padding: '12px',
          margin: '20px 6px 6px 0px',
          width: '100%'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography className={classes.typography} variant="h6">
            <b>Thêm vài chi tiết cuối cùng</b>
          </Typography>
          <IconButton
            aria-label="upload picture"
            component="label"
            sx={{
              color: '#323232',
              width: '38px',
              height: '38px',
              padding: '12px'
            }}
            onClick={() => setHiddenAddInfo(true)}
          >
            <i className="fa-solid fa-xmark-large" style={{ fontSize: 21 }}></i>
          </IconButton>
        </div>
        <Typography
          className={classes.typography}
          variant="body1"
          fontSize={17}
          sx={{ marginTop: '-12px', color: '#65676b' }}
        >
          Khi bạn hoàn tất danh sách này, sự kiện có thể thu hút nhiều khách mời
          hơn.
        </Typography>
        <LinearProgressWithLabel
          value={
            (optionUpdate.filter((el: any) => el?.disabled)?.length /
              optionUpdate?.length) *
            100
          }
          completed={optionUpdate.filter((el: any) => el?.disabled)?.length}
          total={optionUpdate?.length}
        />
        <Divider sx={{ margin: '16px 5px 0px' }} />
        {optionUpdate.map((el: any) => (
          <IconButtonOptions
            startIcon={el.startIcon}
            name={el.title}
            style={{
              width: '100%',
              justifyContent: 'space-between',
              height: '100%',
              margin: '2px 0px',
              backgroundColor: 'background.primary'
            }}
            disabled={el.disabled}
            icon={el.icon}
            startIconStyle={{
              fontSize: 18,
              margin: '0px 10px 0px 0px',
              padding: '8px',
              display: 'flex',
              justifyContent: 'center',
              height: '36px',
              width: '36px',
              borderRadius: '50%',
              border: '1px solid #e2e2e2',

              color: theme.palette.mode === 'dark' ? '#e2e2e2' : '#717171'
            }}
            description={el.description}
            action={() => el.action()}
          />
        ))}
      </Box>
    );
  };

  const renderDetailEvent = () => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          borderRadius: '10px',
          padding: '12px',
          marginTop: '20px',
          width: '100%'
        }}
      >
        <Typography className={classes.typography} variant="h6">
          <b>Chi tiết</b>
        </Typography>
        <div style={{ width: '100%', padding: '12px' }}>
          {[
            {
              type: 'private',
              label: `${
                event?.info?.users_going_count +
                event?.info?.users_interested_count
              } người đã phản hồi`
            }
          ].map(el => (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '12px'
              }}
            >
              <i
                className="fa-solid fa-user-group"
                aria-hidden="true"
                style={{ color: '#717171', marginRight: '8px' }}
              ></i>
              <Typography sx={{ fontSize: 15 }}>{el.label}</Typography>
            </div>
          ))}
          {event?.info?.visibility && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '12px'
              }}
            >
              <i
                className={
                  event?.info.visibility === 'public'
                    ? 'fa-solid fa-earth-asia'
                    : event?.info.visibility === 'private'
                    ? 'fa-solid fa-lock'
                    : 'fa-solid fa-user-group'
                }
                aria-hidden="true"
                style={{ color: '#717171', marginRight: '8px' }}
              ></i>
              <Typography sx={{ fontSize: 15 }}>
                {event?.info.visibility === 'public'
                  ? 'Công khai - Tất cả mọi người trong hoặc ngoài EMSO'
                  : event?.info.visibility === 'private'
                  ? 'Bí mật - Chỉ những người được mời'
                  : 'Bạn bè -  Chỉ bạn bè của bạn'}
              </Typography>
            </div>
          )}
          {event?.info?.description ? (
            <div
              style={{
                alignItems: 'center',
                marginBottom: '12px',
                wordBreak: 'break-word',
                overflow: 'hidden'
              }}
            >
              <div
                dangerouslySetInnerHTML={{
                  __html: isExpanded
                    ? event?.info.description
                    : `${event?.info.description.slice(0, 100)}${
                        event?.info.description.length > 100 ? '...' : ''
                      }`
                }}
              ></div>
            </div>
          ) : null}
          {event?.info?.description?.length > 100 && (
            <Typography
              sx={{
                color: buttonColor.backgroundColor,
                cursor: 'pointer',
                '&:hover': {
                  textDecoration: 'none'
                },
                textAlign: 'right'
              }}
              onClick={toggleExpanded}
            >
              {isExpanded ? 'Thu gọn' : 'Xem thêm'}
            </Typography>
          )}
        </div>
      </Box>
    );
  };

  const handleCloseDialogUpdate = () => {
    setOpenDialogUpdate(false);
  };

  const handleSearchUser = async (keyword: any, limit: any) => {
    try {
      let response: any = await searchFriendUser(
        meInfo?.id,
        keyword === ''
          ? {
              limit: limit,
              excluded_invitation_event: event?.info.id
            }
          : { keyword: keyword, excluded_page: event?.info.id, limit: limit }
      );
      if (response.status === 200) {
        let newDataSearch: any = response.data?.data?.map((el: any) => ({
          id: el.id,
          title: el.display_name,
          avatar_icon: el?.avatar_media
            ? el.avatar_media.show_url ??
              el.avatar_media.url ??
              el.avatar_media.preview_remote_url ??
              el.avatar_media.preview_url ??
              el.avatar_media.remote_url
            : el.avatar_static,
          button: {
            label: 'Mời',
            style: { width: '50px' },
            inherit: true,
            action: () => {
              handleInviteUser(el.id);
            },
            loading: idsInvited.includes(el.id) ? true : false
          },
          styleAvatar: { height: 40, width: 40 },
          styleImgAvatar: { height: 39, width: 39 },
          styleButton: { padding: 0 }
        }));
        setListUserSuggest(newDataSearch);
      }
    } catch (error) {}
  };

  const handleInviteUser = async (idUser: any) => {
    let tempListInvited: any = idsInvited.concat([idUser]);
    let response: any = await createInviteEvent(event?.info.id, [idUser]);
    if (response.status === 200) {
      setIdsInvited(tempListInvited);
    }
  };

  React.useEffect(() => {
    if (event?.info?.id) {
      handleSearchUser('', 3);
    }
  }, [JSON.stringify(event?.info?.id), JSON.stringify(idsInvited)]);

  return (
    <React.Fragment>
      {renderContentEventDetail()}
      <DialogUpdateEvent
        title="Bổ sung thông tin Sự kiện"
        open={openDialogUpdate}
        handleClose={handleCloseDialogUpdate}
        buttonUpdate={true}
        infoUpdate={fieldUpdate}
        eventInfo={event?.info}
      />
      <CUPost
        type={'event?.info'}
        typePost={'only-post'}
        openCUPost={openCUPost}
        setOpenCUPost={setOpenCUPost}
        eventInfo={event?.info}
        setOpenAl={setOpenAl}
      />
      {(openDialogShareToFriend || openDialogShareToGroup) && (
        <DialogShareToGroup
          shareTo={shareTo}
          setOpenAl={setOpenAl}
          openAl={openAl}
          eventShared={event?.info}
          open={
            shareTo === 'group' || shareTo === 'page'
              ? openDialogShareToGroup
              : openDialogShareToFriend
          }
          handleClose={() => {
            setOpenDialogShareToFriend(false);
            setOpenDialogShareToGroup(false);
          }}
          isSharePost={true}
        />
      )}
      <CUPost
        type="header-post"
        group={null}
        groupShared={groupSelected}
        event={event?.info}
        openCUPost={openDialogShare}
        setOpenCUPost={setOpenDialogShare}
        handleFinal={() => setOpenDialogShare(false)}
        setOpenAl={setOpenAl}
        share={true}
      />
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
      {openAl?.boolean && (
        <SnackbarNotification
          open={openAl?.boolean}
          setOpen={setOpenAl}
          code={openAl?.code}
          message={openAl?.text}
        />
      )}
    </React.Fragment>
  );
}
