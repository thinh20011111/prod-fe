import { Box, IconButton, Slider, Typography } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import TextCollapse from 'src/components/TextCollapse/Index';
import { makeStyles } from '@mui/styles';
import { Theme } from '@material-ui/core';
import { useInView } from 'react-hook-inview';
import ReactPlayer from 'react-player';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import VolumeDownIcon from '@mui/icons-material/VolumeDown';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import { watchSaveTimeRun } from 'src/store/action/socialWatchAction';
import { useDispatch, useSelector } from 'react-redux';
import { shortenLargeNumber } from 'src/common/number';
import { EnumEmojiReactType } from 'src/constants/enum/emojiReact';
import _, { cloneDeep } from 'lodash';
import {
  reactionPostApi,
  deletePostApi,
  unReactionPostApi,
  createUpdatePostApi,
  crudBookmarkApi,
  postWatchHistoriesApi
} from 'src/apis/socialPost.api';
import {
  deleteOldPostSuccess,
  notiSharePost,
  reactionPost,
  updateReblogsCount,
  unbookmarkPostSuccess,
  updatePostSuccessAction
} from 'src/store/action/socialPostAction';
import CUPost from 'src/components/CUPost';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import DialogShareToMessenger from 'src/components/Dialog/DialogShare/DialogShareToMessenger';
import DialogVisibility from 'src/components/Dialog/DialogPostVisibility';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogCreateCollectionSaved from 'src/components/Dialog/DialogCreateCollectionSaved';
import DialogReport from 'src/components/Dialog/DialogReport';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { followUser, unFollowUser } from 'src/apis/socialUser';
import { likeFollowPage } from 'src/apis/socialPages.api';
import MenuAction from 'src/components/Menu';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';

interface MomentItemProps {
  moment: any; // Xác định kiểu dữ liệu của moment
  muted?: boolean;
  setMuted?: Function;
  index?: Number;
  selectMoment?: Function;
  typeShare?: string;
  updatePostInview?: Function;
  openMediaPost?: Boolean;
}

const MomentItem: React.FC<MomentItemProps> = React.memo(
  ({
    moment,
    muted,
    setMuted,
    index,
    selectMoment,
    typeShare,
    updatePostInview,
    openMediaPost
  }) => {
    const useStyles = makeStyles((theme: Theme) => ({
      root: {
        width: '100%',
        display: 'flex',
        padding: typeShare ? '0 0' : '20px 12px'
      },
      wrapAvatar: {
        width: '56px'
      },
      wrapMedia: {
        width: !typeShare ? 'calc(100% - 166px)' : '100%'
      },
      wrapInformation: {
        marginLeft: typeShare ? 0 : 15
      },
      wrapBody: {
        fontSize: '15px !important',
        wordBreak: 'break-word',
        '& a.hashtag': {
          textDecoration: 'none',
          color: theme.palette.text.primary,
          fontWeight: '500 !important'
        }
      },
      wrapContent: {
        display: 'inline-flex',
        alignItems: 'flex-end',
        position: 'relative'
      },
      wrapReaction: {
        width: 48,
        height: 48,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        '&:hover': {
          cursor: 'pointer'
        },
        '&> i': {
          fontSize: 22,
          color: 'undefined'
        }
      },
      wrapReactionLove: {
        width: 48,
        height: 48,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        '&:hover': {
          cursor: 'pointer'
        },
        '&> i': {
          fontSize: 22,
          color: 'rgb(254, 44, 85) !important'
        }
      },
      wrapListReaction: {
        display: 'flex',
        flexDirection: 'column',
        marginLeft: 30
      },

      wrapReactionInfor: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10
      },
      wrapButtonMore: {
        '&:hover': {
          cursor: 'pointer'
        }
      },
      boxHeaderMoment: {
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: '8px'
      },
      headerMomentLeft: {
        width: '100%'
      },
      textFollow: {
        fontSize: '16px',
        color: 'rgb(113, 101, 224)',
        paddingLeft: '20px',
        fontWeight: '500',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        '&:hover': {
          textDecoration: 'underline'
        }
      }
    }));
    const classes = useStyles();
    const dispatch = useDispatch();
    const [ref, isVisible] = useInView({
      threshold: 0.6
    });
    const watchSave = useSelector(
      (state: any) => state.watchReducer.watchSaveTimeRun
    );
    const rolePage: RolePreviewEdit = useSelector(
      (state: any) => state.pageReducer.rolePreviewEdit
    );
    const meInfo = useSelector((state: any) => state.meReducer.info);
    const listReport = useSelector(
      (state: any) => state.socialReportReducer.listReport
    );
    const [previousVideoState, setPreviousVideoState] = React.useState(true);

    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [openPopper, setOpenPopper] = React.useState(false);
    const [openCUPost, setOpenCUPost] = React.useState(false);
    const [sharePostNow, setSharePostNow] = React.useState(false);
    const [openDialogShareToGroup, setOpenDialogShareToGroup] =
      React.useState(false);
    const [openDialogShareToMessenger, setOpenDialogShareToMessenger] =
      React.useState(false);
    const [openDialogVisibility, setOpenDialogVisibility] =
      React.useState(false);
    const [openDialogDelete, setOpenDialogDelete] = React.useState(false);
    const [openDialogCreateCollection, setOpenDialogCreateCollection] =
      React.useState<any>(null);
    const [openDialogReport, setOpenDialogReport] = React.useState(false);
    const [shareTo, setShareTo] = React.useState('');

    const [showControl, setShowControl] = React.useState<any>(false);
    const [playing, setPlaying] = React.useState<any>(true);
    const [centerView, setCenterView] = React.useState<any>(false); // Dùng để check xem video có cắt đường kẻ ngang giữa màn hình không
    // const [loading, setLoading] = React.useState<any>(true);
    const [played, setPlayed] = React.useState<any>(0);
    const [view3s, setView3s] = React.useState<boolean>(false);
    const [view60s, setView60s] = React.useState<boolean>(false);
    const [isFollowMoment, setIsFollowMoment] = React.useState(false);
    const [isReload, setIsReload] = React.useState(false);
    const [openSnackbar, setOpenSnackbar] = React.useState(false);
    const [noti, setNoti] = React.useState<any>({
      code: 200,
      message: ''
    });
    const getBody = () => {
      let content = moment?.content ? moment.content : '';
      return content;
    };

    const playerRef = useRef<any>(null);
    const boxRef = useRef<any>(null);
    useEffect(() => {
      if (moment?.account_relationships?.following && !moment.page) {
        setIsFollowMoment(true);
      } else if (moment?.page?.page_relationship?.following && moment.page) {
        setIsFollowMoment(true);
      } else {
        setIsFollowMoment(false);
      }
    }, []);
    const isCentered = () => {
      const element = boxRef.current;
      const rect = element.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      const halfViewHeight = viewHeight / 2;
      const isCentered =
        rect.top <= halfViewHeight && rect.bottom >= halfViewHeight;
      return isCentered;
    };

    useEffect(() => {
      if (isVisible) {
        setCenterView(isCentered());
      }
    });
    useEffect(() => {
      const handleScroll = () => {
        if (isVisible) {
          setCenterView(isCentered());
          if (isCentered()) {
            updatePostInview && updatePostInview(moment?.id);
          }
        }
      };

      if (isVisible) {
        window.addEventListener('scroll', handleScroll);
      } else {
        window.removeEventListener('scroll', handleScroll);
      }

      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }, [isVisible]);

    let aspect = moment?.media_attachments[0].meta.original.aspect;
    const calculateWidthHeight = () => {
      const maxWidth = 724; // 724px
      const maxHeight = 75; // 75vh
      const windowHeight = window.innerHeight;
      if (((windowHeight * maxHeight) / 100) * aspect > maxWidth) {
        return {
          width: !typeShare ? 'calc(100% - 78px)' : '100%',
          height: 'auto'
        };
      } else {
        return {
          width: 'auto',
          height: '75vh'
        };
      }
    };

    const renderAvatar = style => {
      return (
        <AvatarSocial
          type="feed"
          style={{ width: 56, height: 56, cursor: 'pointer', ...style }}
          avatarObj={
            moment?.page?.avatar_media ?? moment?.account?.avatar_media
          }
          isPopup
          object={moment?.page ?? moment?.account}
        />
      );
    };

    const handleClickVideo = () => {
      setPlaying(false);
      selectMoment && selectMoment(index);
      dispatch(watchSaveTimeRun(moment.media_attachments[0].id, played, true));
    };
    React.useEffect(() => {
      // Đăng ký event listener cho sự kiện khi tab được chuyển
      if (previousVideoState && isVisible) {
        document.addEventListener('visibilitychange', handleVisibilityChange);
      } else {
        // Huỷ đăng ký event listener khi previousVideoState là false
        document.removeEventListener(
          'visibilitychange',
          handleVisibilityChange
        );
      }

      return () => {
        // Hủy đăng ký event listener khi component bị unmount
        document.removeEventListener(
          'visibilitychange',
          handleVisibilityChange
        );
      };
    }, [
      previousVideoState,
      isVisible,
      openCUPost,
      openDialogShareToGroup,
      openMediaPost
    ]);

    React.useEffect(() => {
      if (
        watchSave &&
        Object.keys(watchSave).length !== 0 &&
        moment.media_attachments[0].id === watchSave.idWatch &&
        watchSave.openDialog == false
      ) {
        setPlayed(watchSave.timePlay);
        playerRef.current?.seekTo(watchSave.timePlay as number, 'seconds');
        if (previousVideoState) {
          setPlaying(true);
        }
      }
    }, [watchSave]);

    React.useEffect(() => {
      if (played > 3 && !view3s) {
        setView3s(true);
        postWatchHistoriesApi({
          action_type: 'view_3s',
          status_ids: [moment.id]
        });
      }
      if (played > 60 && !view60s) {
        setView60s(true);
        postWatchHistoriesApi({
          action_type: 'view_60s',
          status_ids: [moment.id]
        });
      }
    }, [played]);

    const handleCallAPIClickVote = async (
      idReaction: number,
      idPage: string | null,
      momentPayload: any
    ) => {
      let data = {
        custom_vote_type: EnumEmojiReactType[idReaction],
        page_id: ['admin', 'owner'].includes(rolePage?.role) ? idPage : null
      };

      let reactions = cloneDeep(momentPayload.reactions);
      let reaction_love = reactions.find(el => el.type == 'love');
      if (idReaction < 0) {
        unReactionPostApi(momentPayload.id, {
          page_id: ['admin', 'owner'].includes(rolePage?.role) ? idPage : null
        });
        reaction_love.loves_count -= 1;
        dispatch(reactionPost(momentPayload.id, [], null, reactions));
      } else {
        reactionPostApi(momentPayload.id, data);
        reaction_love.loves_count += 1;
        dispatch(reactionPost(momentPayload.id, [], 'love', reactions));
      }
    };

    const debounceClickPost = React.useCallback(
      _.debounce((idReaction, moment) => {
        handleCallAPIClickVote(idReaction, rolePage?.page_owner_id, moment);
      }, 500),
      [rolePage?.page_owner_id]
    );

    const handleReactPost = async (idReaction: number, moment) => {
      debounceClickPost(idReaction, moment);
    };

    const handleAction = type => {
      if (type === 'love') {
        if (moment?.viewer_reaction) {
          handleReactPost(EnumEmojiReactType.default, moment);
        } else {
          handleReactPost(EnumEmojiReactType.love, moment);
        }
      } else if (type === 'comment') {
        handleClickVideo();
      }
    };

    React.useEffect(() => {
      //Playing video khi tắt CUPost
      if (!openCUPost && !playing) setPlaying(true);
    }, [openCUPost]);

    React.useEffect(() => {
      //Playing video khi tắt CU Share Group or Page or Trang bạn bè
      if (!openDialogShareToGroup && !playing) setPlaying(true);
    }, [openDialogShareToGroup]);

    const handleVisibilityChange = () => {
      // Kiểm tra nếu tab bị chuyển đi (trở thành "hidden" state)
      if (document.visibilityState === 'hidden') {
        // Kiểm tra nếu video đang phát, thì tạm dừng nó
        setPlaying(false);
      }
      //Quay lại tab và kiểm tra xem CUPost và DialogPreviewPost có đang mở hay không. Nếu không mới playvideo
      else if (!openCUPost && !openMediaPost && !openDialogShareToGroup) {
        setPlaying(true);
      }
    };

    let listMenu = [
      //for video owner
      {
        key: 'edit-visibility',
        icon: 'fa-light fa-pen',
        label: 'Chỉnh sửa quyền riêng tư',
        action: () => {
          setOpenDialogVisibility(true);
          handleCloseMenu();
        },
        visible:
          moment?.course ||
          moment?.project ||
          moment?.event ||
          (moment?.page && moment?.post_type === 'moment') ||
          moment?.account?.id !== meInfo?.id
      },
      {
        key: 'delete',
        icon: 'fa-light fa-trash',
        label: 'Xóa video',
        action: () => {
          handleCloseMenu();
          setOpenDialogDelete(true);
        },
        visible:
          moment?.course ||
          moment?.project ||
          moment?.event ||
          (moment?.page && moment?.post_type === 'moment') ||
          moment?.account?.id !== meInfo?.id
      },

      //for watcher video
      {
        key: 'save-moment',
        //action trong dialog cho dữ liệu trong redux. Nên dùng dữ liệu hiển thị icon của biến moment chứ không dùng moment
        icon: moment?.bookmarked
          ? 'fa-light fa-bookmark-slash'
          : 'fal fa-bookmark',
        label: moment?.bookmarked ? 'Bỏ lưu khoảnh khắc' : 'Lưu khoảnh khắc',
        action: () => {
          if (!moment?.bookmarked) {
            setOpenDialogCreateCollection(2);
          } else {
            handleUnbookmark({ bookmark_id: moment?.id });
          }
          handleCloseMenu();
        },
        visible: moment?.account?.id === meInfo?.id
      },
      {
        key: 'copy-moment',
        icon: 'fal fa-link',
        label: 'Sao chép liên kết',
        action: () => {
          handleCloseMenu();
          let originLocation = window.location.origin;
          navigator.clipboard.writeText(
            `${originLocation}/moment?mediaId=${moment?.media_attachments[0]?.id}`
          );
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message: 'Đã sao chép'
          });
        },
        visible: moment?.account?.id === meInfo?.id
      },
      {
        key: 'report-moment',
        icon: 'fa-light fa-flag',
        label: 'Báo cáo bài viết',
        action: () => {
          handleCloseMenu();
          setOpenDialogReport(true);
        },
        visible: moment?.account?.id === meInfo?.id
      }
    ];

    const handleUpdateVisibility = async key => {
      let res = await createUpdatePostApi(
        {
          visibility: key
        },
        moment.id
      );
      if (res.status === 200) {
        dispatch(updatePostSuccessAction(res.data));
      }
    };

    const handleDelete = async () => {
      try {
        let res = await deletePostApi(moment.id);
        if (res.status === 200) {
          dispatch(deleteOldPostSuccess(moment.id));
          dispatch(
            notiSharePost({
              code: 200,
              msg: 'Bài viết khoảnh khắc của bạn đã bị xóa.'
            })
          );
        }
      } catch (err: any) {
        dispatch(
          notiSharePost({
            code: 400,
            msg: 'Có lỗi xảy ra vui lòng thử lại.'
          })
        );
      }
    };

    const handleClick = (event: any) => {
      setAnchorEl(event.currentTarget);
      setOpenPopper(true);
    };

    const handleCloseMenu = () => {
      setAnchorEl(null);
    };

    const renderActionPost = () => {
      return (
        <div
          className={classes.wrapButtonMore}
          onClick={handleClick}
          style={{
            height: '30px',
            width: '30px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <i className="fa-solid fa-ellipsis-vertical"></i>
        </div>
      );
    };

    const handleUnbookmark = async (data: any) => {
      let res: any = await crudBookmarkApi('DELETE', null, data, '1', null);
      if (res.status === 200) {
        dispatch(
          unbookmarkPostSuccess(data.bookmark_id, {
            ...moment,
            bookmarked: false
          })
        );
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Đã xóa thành công'
        });
      }
    };

    const renderReaction = (icon, count, type) => {
      return (
        <div className={classes.wrapReactionInfor}>
          <div
            onClick={() => handleAction(type)}
            className={
              type === 'love' && moment?.viewer_reaction
                ? classes.wrapReactionLove
                : classes.wrapReaction
            }
            style={{
              backgroundColor: 'rgba(0,0,0,0.1)'
            }}
          >
            {icon}
          </div>
          <Typography
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: '#65676b'
            }}
          >
            {shortenLargeNumber(count)}
          </Typography>
        </div>
      );
    };

    const renderActionReaction = () => {
      return (
        <div className={classes.wrapListReaction}>
          {renderReaction(
            <i
              className={`fa-solid fa-heart ${
                moment?.viewer_reaction ? 'fa-beat' : ''
              }`}
            ></i>,
            moment?.favourites_count,
            'love'
          )}

          {renderReaction(
            <i className="fa-solid fa-comment-dots"></i>,
            moment?.replies_total,
            'comment'
          )}

          {renderReaction(
            <IconButtonOptions
              startIcon="fa-solid fa-share"
              startIconStyle={{
                fontSize: '22px'
              }}
              styleListMenu={{ minWidth: '300px' }}
              style={{
                color: 'text.primary',
                borderRadius: '50%',
                height: '48px',
                backgroundColor: 'transparent',
                '&:hover': {
                  backgroundColor: 'transparent'
                }
              }}
              options={optionsShare}
              openPopup={true}
            />,
            moment?.reblogs_count,
            'share'
          )}
        </div>
      );
    };

    const handleFollowMoment = async (action, postMoment) => {
      try {
        let response: any;
        if (action === 'unfollows' && !postMoment.page) {
          response = await unFollowUser(postMoment.account.id);
        } else if (action === 'follows' && !postMoment.page) {
          response = await followUser(postMoment.account.id);
        } else if (action && postMoment.page) {
          response = await likeFollowPage(postMoment.page.id, action);
        }
        if (response.status === 200) {
          setIsReload(true);
          setIsFollowMoment(prev => !prev);
        }
      } catch (error) {}
    };

    const renderButtonFollow = itemMoment => {
      if (!isFollowMoment) {
        return (
          <Box
            className={classes.textFollow}
            onClick={() => {
              handleFollowMoment('follows', itemMoment);
            }}
          >
            Theo dõi
          </Box>
        );
      } else if (isFollowMoment && isReload) {
        return (
          <Box
            className={classes.textFollow}
            onClick={() => {
              handleFollowMoment('unfollows', itemMoment);
            }}
          >
            Đang theo dõi
          </Box>
        );
      } else if (!isReload) {
        return null;
      }
    };

    const handleSeekChange = (event: Event, newValue: number | number[]) => {
      setPlayed(newValue as number);
      playerRef.current.seekTo(newValue as number, 'seconds');
    };

    const handleProgress = (progress: { playedSeconds: number }) => {
      setPlayed(progress.playedSeconds);
    };

    const renderContent = (pageMoment = null) => {
      return (
        <Box sx={{ display: 'flex', width: '100%', alignItems: 'end' }}>
          <div
            className={classes.wrapContent}
            style={{
              width: calculateWidthHeight().width,
              height: calculateWidthHeight().height,
              maxHeight: '75vh',
              borderRadius: '12px'
            }}
            ref={ref}
            onMouseEnter={() => {
              setShowControl(true);
            }}
            onMouseLeave={() => {
              setShowControl(false);
            }}
          >
            <img
              ref={boxRef}
              style={{
                width: '100%',
                height: '100%',
                maxHeight: '75vh',
                borderRadius: '12px',
                objectFit: 'contain',
                backgroundColor: '#000'
              }}
              src={moment?.media_attachments[0]?.preview_url}
              alt="Thumbnail"
            />

            {isVisible && centerView && !typeShare ? (
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  borderRadius: '12px'
                }}
              >
                <ReactPlayer
                  ref={playerRef}
                  url={moment?.media_attachments[0]?.remote_url}
                  playing={isVisible && playing}
                  muted={muted}
                  playsinline
                  width="100%"
                  height="100%"
                  config={{
                    file: {
                      attributes: {
                        // poster: moment?.media_attachments[0]?.preview_url,
                        style: {
                          borderRadius: '12px',
                          width: '100%',
                          height: '100%'
                        }
                      },
                      forceHLS: true,
                      hlsOptions: {
                        startLevel: 3,
                        maxBufferLength: 10,
                        maxBufferSize: 0.5 * 1000 * 1000,
                        backBufferLength: 3,
                        autoStartLoad: true
                      }
                    }
                  }}
                  // onBuffer={() => {
                  //   setLoading(true);
                  // }}
                  // onBufferEnd={() => {
                  //   setLoading(false); // Đặt isLoading thành false khi video sẵn sàng
                  // }}
                  onEnded={() => {
                    setPlaying(false);
                  }}
                  onProgress={handleProgress}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: '50px',
                    left: 0,
                    width: '100%',
                    height: 'calc(100% - 50px)',
                    background: 'rgba(0, 0, 0, 0)',
                    padding: '10px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                  onMouseDown={handleClickVideo}
                >
                  {/* {loading && <CircularProgress />} */}
                </Box>

                {showControl ? (
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      width: '100%',
                      background: 'rgba(0, 0, 0, 0)',
                      padding: '10px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <IconButton
                      style={{ color: '#fff' }}
                      onMouseDown={() => {
                        setPlaying(!playing);
                        setPreviousVideoState(!playing);
                      }}
                    >
                      {playing ? <PauseIcon /> : <PlayArrowIcon />}
                    </IconButton>
                    <Slider
                      size="small"
                      max={
                        moment?.media_attachments[0]?.meta.original.duration ||
                        0
                      }
                      value={played}
                      onChange={handleSeekChange}
                      aria-labelledby="continuous-slider"
                      sx={{ color: '#fff' }}
                    />
                    <IconButton
                      style={{ color: '#fff' }}
                      onClick={() => {
                        setMuted && setMuted(!muted);
                      }}
                    >
                      {muted ? <VolumeOffIcon /> : <VolumeDownIcon />}
                    </IconButton>
                  </Box>
                ) : null}
              </Box>
            ) : null}
          </div>
          {!typeShare && renderActionReaction()}
        </Box>
      );
    };
    let optionsShare: any = [
      [
        {
          id: 0,
          key: 'share_now',
          label: 'Chia sẻ ngay',
          icon: 'fal fa-share',
          styleIcon: { fontSize: '20px' },
          action: () => {
            setSharePostNow(true);
          }
        },
        {
          id: 1,
          key: 'share',
          label: 'Chia sẻ lên bảng tin',
          icon: 'fal fa-edit',
          styleIcon: { fontSize: '20px' },
          action: () => {
            //Mở dialog share moment thì pause video. Bên trong dialog đã có video
            setPlaying(false);
            setOpenCUPost(true);
          }
        },
        {
          id: 2,
          key: 'sendMessenger',
          label: 'Gửi bằng Emso chat',
          icon: 'fal fa-comment',
          styleIcon: { fontSize: '20px' },
          action: () => {
            setOpenDialogShareToMessenger(true);
          }
        },
        {
          id: 3,
          key: 'shareToGroup',
          label: 'Chia sẻ lên cộng đồng',
          icon: 'fal fa-users',
          styleIcon: { fontSize: '20px' },
          action: () => {
            //Mở dialog share moment thì pause video. Bên trong dialog đã có video
            setPlaying(false);
            setShareTo('group');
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
            //Mở dialog share moment thì pause video. Bên trong dialog đã có video
            setPlaying(false);
            setShareTo('page');
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 5,
          key: 'shareToFriend',
          label: 'Chia sẻ lên trang cá nhân của bạn bè',
          icon: 'fal fa-user-friends',
          styleIcon: { fontSize: '20px' },
          action: () => {
            //Mở dialog share moment thì pause video. Bên trong dialog đã có video
            setPlaying(false);
            setShareTo('friend');
            setOpenDialogShareToGroup(true);
          }
        }
      ]
    ];

    const increment_reblog_count = () => {
      dispatch(updateReblogsCount(moment));
    };

    return (
      <Box key={'box' + moment.id}>
        {moment && (
          <div
            className={classes.root}
            style={{
              border: 'unset',
              borderBottom: 'unset',
              borderRadius: '10px 10px 0px 0px'
            }}
          >
            {!typeShare && (
              <div
                className={classes.wrapAvatar}
                id={`moment-${moment?.media_attachments[0]?.id}`}
              >
                {renderAvatar({})}
              </div>
            )}

            <div className={classes.wrapMedia}>
              <div className={classes.wrapInformation}>
                {!typeShare && (
                  <div className={classes.boxHeaderMoment}>
                    <div className={classes.headerMomentLeft}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        <NameSocial
                          post={moment}
                          name={
                            moment.page?.title ?? moment.account?.display_name
                          }
                          isPopup
                          object={moment.page ?? moment?.account}
                        />
                        <div>
                          {(!moment?.page &&
                            moment?.account?.id !== meInfo?.id) ||
                          (moment?.page &&
                            moment?.page?.account?.id !== meInfo?.id)
                            ? renderButtonFollow(moment)
                            : null}
                        </div>
                      </div>

                      <Typography component="div" className={classes.wrapBody}>
                        <TextCollapse
                          type={true}
                          data={getBody()}
                          //   status_tags={status_tags}
                          //   typeShare={typeShare}
                          info={moment}
                        />
                      </Typography>
                    </div>
                    <div>{renderActionPost()}</div>
                  </div>
                )}
                {!typeShare && moment?.song && (
                  <Typography style={{ fontSize: 15, fontWeight: 500 }}>
                    <i className="fa-solid fa-music"></i> {moment?.song}
                  </Typography>
                )}
                {renderContent()}
              </div>
            </div>
            {!typeShare && (
              <div
                style={{ width: '110px' }}
                id={`follow-button-${moment?.media_attachments[0]?.id}`}
              >
                {/* <div className={classes.headerMomentRight}>
                  {(!moment?.page && moment?.account?.id !== meInfo?.id) ||
                  (moment?.page && moment?.page?.account?.id !== meInfo?.id)
                    ? renderButtonFollow(moment)
                    : null}
                </div> */}
              </div>
            )}
          </div>
        )}
        <CUPost
          post={moment}
          openCUPost={openCUPost}
          setOpenCUPost={setOpenCUPost}
          shareNow={sharePostNow}
          increment_reblog_count={increment_reblog_count}
          setSharePostNow={setSharePostNow}
        />
        {openDialogShareToGroup && (
          <DialogShareToGroup
            shareTo={shareTo}
            post={moment}
            open={openDialogShareToGroup}
            handleClose={() => {
              setOpenDialogShareToGroup(false);
            }}
            increment_reblog_count={increment_reblog_count}
            isSharePost={true}
            // pageInfo={null}
          />
        )}
        {openDialogShareToMessenger && (
          <DialogShareToMessenger
            open={openDialogShareToMessenger}
            handleClose={() => setOpenDialogShareToMessenger(false)}
            post={moment}
            meInfo={meInfo}
            type={'moment'}
          />
        )}
        {openDialogVisibility && (
          <DialogVisibility
            value={moment.visibility}
            handleAction={key => {
              handleUpdateVisibility(key);
            }}
            open={openDialogVisibility}
            setOpen={setOpenDialogVisibility}
          />
        )}
        {openDialogDelete && (
          <DialogConfirmDelete
            title="Xóa video"
            text="Bạn chắc chắn muốn xóa video này? Video sau khi xóa sẽ không thể hoàn tác"
            labelButton="Xóa"
            handleClose={() => setOpenDialogDelete(false)}
            open={openDialogDelete}
            action={handleDelete}
          />
        )}

        {openDialogCreateCollection && (
          <DialogCreateCollectionSaved
            open={openDialogCreateCollection}
            handleClose={() => {
              setOpenDialogCreateCollection(null);
            }}
            bookmarkId={moment.id}
            entityType="Status"
            setOpenSnackbar={setOpenSnackbar}
            setNoti={setNoti}
          />
        )}
        {openDialogReport && (
          <DialogReport
            open={openDialogReport}
            handleClose={() => setOpenDialogReport(false)}
            title={'Báo cáo'}
            headerText={'Tìm hỗ trợ hoặc báo cáo bình luận'}
            headerSubText={'Bạn có thể báo cáo bình luận sau khi chọn vấn đề.'}
            listCategoriesReport={listReport}
            postReport={moment}
            // typeReport={typeReport}
          />
        )}
        {anchorEl && (
          <MenuAction
            anchorEl={anchorEl}
            openPopper={openPopper}
            setOpenPopper={setOpenPopper}
            handleCloseMenu={handleCloseMenu}
            setOpenSnackbar={setOpenSnackbar}
            listMenu={listMenu.filter(item => !item.visible)}
          />
        )}
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      </Box>
    );
  }
);

export default MomentItem;
