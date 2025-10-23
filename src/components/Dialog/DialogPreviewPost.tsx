import CloseIcon from '@mui/icons-material/Close';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Avatar,
  Box,
  Dialog,
  IconButton,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import MediaPreview from 'src/components/ImageGrid/components/MediaPreview';
import SocialContent from 'src/components/SocialPost/SocialContent';
import SocialPostAction from 'src/components/SocialPost/SocialPostAction';
import SocialPostInformation from 'src/components/SocialPost/SocialPostInformartion';
import { PATHS } from 'src/constants/paths';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'react-perfect-scrollbar/dist/css/styles.css';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import { useMatchMedia } from 'src/common/useMatchMedia';
import { EnumEmojiReactType } from 'src/constants/enum/emojiReact';
import { buttonColor } from 'src/constants/styles';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import {
  newPeopleJoin,
  subStreaming,
  unSubStreaming
} from 'src/socket/Streaming';
import ButtonInherit from '../Button/ButtonInherit';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import { reactionPostApi, unReactionPostApi } from 'src/apis/socialPost.api';
import angryStaticUrl from 'src/assets/images/iconEmojiStatic/angry.png';
import hahaStaticUrl from 'src/assets/images/iconEmojiStatic/haha.png';
import loveStaticUrl from 'src/assets/images/iconEmojiStatic/love.png';
import sadStaticUrl from 'src/assets/images/iconEmojiStatic/sad.png';
import yayStaticUrl from 'src/assets/images/iconEmojiStatic/yay.png';
import wowStaticUrl from 'src/assets/images/iconEmojiStatic/wow.png';
import likeStaticUrl from 'src/assets/images/iconEmojiStatic/like.png';
import {
  addLiveStreamSocket,
  reactionPostLive,
  resetLiveStreamSocket
} from 'src/store/action/socialLiveStreamAction';
import _, { cloneDeep } from 'lodash';
import { watchSaveTimeRun } from 'src/store/action/socialWatchAction';

interface Props {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  post?: any;
  setMediaSelected?: React.Dispatch<React.SetStateAction<any>> | any;
  postMedia?: any;
  setPostMedia?: React.Dispatch<React.SetStateAction<any>> | any;
  setMediaData?: React.Dispatch<React.SetStateAction<any>> | any;
  indexMedia?: any;
  setIndexMedia?: React.Dispatch<React.SetStateAction<any>> | any;
  listMoments?: any;
  listPostMoment?: any;
  isAddMoment?: any;
  setIsLoadMore?: React.Dispatch<React.SetStateAction<any>> | any;
  type?: String | any;
  typePreview?: String | any;
  typeMedia?: String | any;
  typeMomentVideo?: String | any;
  keyword?: String | any;
  groupSelected?: any;
  pageSelected?: any;
  userSelected?: any;
  albumSelected?: any;
}

export default function FullScreenDialog(props: Props) {
  const { open, setOpen, post, indexMedia, setIndexMedia } = props;

  const [isFullScreen, setIsFullScreen] = React.useState<any>(false);
  const isMobile = useMatchMedia('(min-width:1200px)', true);
  const [currentMedia, setCurrentMedia] = React.useState<any>();
  const [currentUrl, setCurrentUrl] = React.useState<any>('');
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const history = useHistory();
  const match = useRouteMatch();
  const [mutedVideo, setMutedVideo] = React.useState(false);
  const videoRef: any = React.useRef();

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();

  let typeLive: any = query.get('host');
  let postSaved: any = query.get('type');
  let IdAlbum: any = query.get('album_selected');
  let v: any = query.get('v');

  const useStyles = makeStyles((theme: any) => ({
    root: {
      display: 'flex',
      overflow: 'hidden',
      position: 'relative'
    },
    buttonAngle: {
      backgroundColor: theme.palette.button.primary.background,
      width: 42,
      height: 42,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: 10,
      '&:hover': {
        cursor: 'pointer',
        backgroundColor: 'rgba(255,255,255,0.8)'
      },
      transition: '0.3s'
    },
    buttonAngleDisabled: {
      width: 42,
      margin: 10,
      borderRadius: '50%',
      height: 42
    },
    divLeft: {
      backgroundColor: '#000',
      height: '100vh',
      display: 'flex',
      position: 'relative'
    },
    divCloseButton: {
      position: 'absolute',
      top: 10,
      left: 20,
      zIndex: 1000
    },
    divActionButton: {
      position: 'absolute',
      top: '40%',
      right: isFullScreen ? 0 : post?.post_type === 'moment' ? 549 : 0,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column'
    },
    divWrapIcon: {
      width: 'fit-content',
      height: '35px',
      marginTop: '15px',
      display: 'flex',
      position: 'absolute',
      top: 0,
      right: isFullScreen ? 5 : post?.post_type === 'moment' ? 549 : 375,
      zIndex: 1000
    },
    styleIcon: {
      margin: '0px 5px 0px 10px !important',
      '&.Mui-disabled': {
        pointerEvents: 'auto !important'
      }
    },
    boxEye: {
      position: 'absolute',
      top: '10px',
      marginLeft: '10px',
      zIndex: '1000'
    },
    avatarImage: {
      width: '40px !important',
      height: '40px !important'
    },
    textEye: {
      fontSize: '12px  !important',
      fontWeight: '500 !important',
      color: '#fff'
    },
    emojiLive: {
      height: '60px',
      display: 'flex',
      alignItems: 'end',
      padding: '3px 0px 1px 0px',
      marginBottom: '5px',
      position: 'absolute',
      bottom: '10px',
      right: '34%',
      zoom: '0.8'
    },
    typing: {
      width: '240px',
      height: '12px !important',
      position: 'relative',
      padding: '8px 4px',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    typingDot: {
      float: 'left',
      width: '6px',
      height: '6px',
      margin: '0 3px',
      background: theme.palette.mode === 'light' ? '#8d8c91' : '#FAFAFA',
      borderRadius: '50%',
      opacity: '0'
    },
    typingText: {
      marginLeft: '6px',
      fontColor: theme.palette.mode === 'light' ? '#8d8c91' : '#FAFAFA'
    }
  }));

  const classes = useStyles();
  const dispatch = useDispatch();
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const pageInfo = useSelector((state: any) => state?.pageReducer.info);

  const liveStreamSocket = useSelector(
    (state: any) => state.socialLiveStreamReducer.liveStreamSocket
  );
  const openRef = React.useRef<any>();
  const [emojiReactId, setEmojiReactId] = React.useState(-1);
  const [idReaction, setIdReaction] = React.useState<number | null>(null);
  const [animationReact, setAnimationReaction] = React.useState<string | null>(
    null
  );

  const handleAnimationReaction = react => {
    setAnimationReaction(react);

    setTimeout(() => {
      setAnimationReaction(null);
    }, 1000);
  };

  const handleChangeReactionAfterCallAPI = response => {
    dispatch(reactionPostLive(response));
  };

  const handleCallAPIClickVote = async (
    idReaction: number,
    idPage: string | null,
    postPayload: any
  ) => {
    let response;

    let data = {
      custom_vote_type: EnumEmojiReactType[idReaction],
      page_id: idPage
    };
    let reactions = cloneDeep(postPayload.reactions);
    let reaction_love = reactions.find(el => el.type == 'love');
    if (idReaction < 0) {
      reaction_love.loves_count -= 1;
      unReactionPostApi(postPayload.id, { page_id: idPage });
      handleChangeReactionAfterCallAPI({
        favourites: [],
        viewer_reaction: null,
        reactions: reactions
      });
    } else {
      reactionPostApi(postPayload.id, data);
      reaction_love.loves_count += 1;

      handleChangeReactionAfterCallAPI({
        favourites: [],
        viewer_reaction: 'love',
        reactions: reactions
      });

      // if (response.status === 200) {
      //   handleChangeReactionAfterCallAPI(response.data);
      // }
    }
  };

  const debounceClickPost = React.useCallback(
    _.debounce((idReaction, post) => {
      handleCallAPIClickVote(idReaction, null, post);
    }, 300),
    []
  );

  const handleClickPost = async (idReaction: number) => {
    setIdReaction(idReaction);
    if (emojiReactId < 0) {
      setEmojiReactId(idReaction);
    } else if (idReaction === emojiReactId) {
      setEmojiReactId(idReaction);
    } else {
      setEmojiReactId(idReaction);
    }

    debounceClickPost(idReaction, post);
  };

  const onChange = id => {
    handleClickPost(id);
  };

  const handleClickReactEmoji = (id: number) => {
    openRef.current && clearTimeout(openRef.current);
    onChange(id);
  };

  const spanTextEmoji = text => {
    return (
      <span
        className="reactionLabel"
        style={{
          marginBottom: '-5px'
        }}
      >
        {text}
      </span>
    );
  };

  const renderEyeLive = () => {
    return (
      <Box
        className={classes.boxEye}
        sx={{
          marginLeft: '10px',
          top: '12px',
          left: '38px'
        }}
      >
        <ButtonInherit
          label={
            <Avatar
              alt="logo Emso"
              src={logoEmso}
              className={classes.avatarImage}
            />
          }
          style={{
            backgroundColor: 'transparent',
            margin: '0px'
          }}
          action={() => history.push('/')}
        />

        <ButtonInherit
          label={<Typography className={classes.textEye}>Trực tiếp</Typography>}
          style={{
            height: '28px',
            textTransform: 'uppercase',
            backgroundColor: '#D33115'
          }}
        />
        {liveStreamSocket.eye ? (
          <ButtonInherit
            color={buttonColor.backgroundColor}
            label={
              <Typography className={classes.textEye}>
                <i
                  className="fa-regular fa-eye"
                  style={{ marginRight: '6px', fontSize: '12px' }}
                ></i>
                {liveStreamSocket.eye}
              </Typography>
            }
            style={{
              height: '28px',
              backgroundColor: '#666666'
            }}
          />
        ) : null}
      </Box>
    );
  };

  const handleClose = () => {
    setOpen(false);
    history.push('/moment');
  };

  const handleNextMoment = type => {};
  const listIcons = [
    {
      key: 'iconPlus',
      icon: 'far fa-search-plus',
      type: 'zoomIn'
    },
    {
      key: 'iconMinus',
      icon: 'far fa-search-minus',
      type: 'zoomOut'
    },
    {
      key: 'iconFullScreen',
      icon: isFullScreen ? 'fas fa-compress-alt' : 'fas fa-expand-alt',
      action: () => setIsFullScreen(prev => !prev)
    }
  ];

  function myKeyPress(e) {}

  React.useEffect(() => {
    if (post && open) {
      history.push(`?mediaId=${post.media_attachments[0].id}`);
    }
  }, [JSON.stringify(open)]);

  const renderBoxText = (item, text) => (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#fff',
        position: 'fixed',
        bottom: '5px',
        marginLeft: '10px',
        width: '100%'
      }}
    >
      <i
        className="fa-regular fa-arrow-right-from-bracket"
        style={{
          borderRadius: '50%',
          padding: '4px',
          background: '#16182399',
          color: '#fff',
          fontSize: '10px',
          marginRight: '5px'
        }}
      ></i>
      <Typography>
        <span style={{ color: '#16182399' }}>{item?.display_name}</span>{' '}
        <span style={{ color: '#16182399' }}>{text}</span>
      </Typography>
    </Box>
  );

  return (
    <div>
      <Dialog
        fullScreen
        open={open}
        onClose={handleClose}
        onKeyDown={myKeyPress}
      >
        <div
          className={classes.root}
          style={{ flexDirection: isMobile ? 'row' : 'column' }}
        >
          <div
            className={classes.divLeft}
            style={{
              width: !isMobile
                ? '100%'
                : isFullScreen
                ? '100%'
                : post?.post_type === 'moment'
                ? 'calc(100% - 544px)'
                : 'calc(100% - 390px)'
            }}
          >
            <div className={classes.divCloseButton}>
              <Tooltip title="Nhấn ESC để đóng">
                <IconButton
                  onClick={() => {
                    handleClose();
                  }}
                  style={{ color: '#fff' }}
                >
                  <CloseIcon />
                </IconButton>
              </Tooltip>
            </div>
            <div
              style={{
                width: '100%',
                position: typeLive ? 'relative' : 'static'
              }}
            >
              {post?.media_attachments?.length ? (
                <>
                  <MediaPreview
                    videoRef={videoRef}
                    indexMedia={indexMedia}
                    postMedia={post}
                    isFullScreen={isFullScreen}
                    medias={post?.media_attachments}
                    typeLive={typeLive}
                    mutedVideo={mutedVideo}
                    setMutedVideo={setMutedVideo}
                    handleClose={handleClose}
                    controls={post}
                    open={open}
                  />
                </>
              ) : null}
            </div>
          </div>
          {post?.id ? (
            <PerfectScrollbar
              options={{ suppressScrollX: true }}
              style={{
                width: !isMobile
                  ? '100%'
                  : isFullScreen
                  ? 0
                  : post?.post_type === 'moment'
                  ? 544
                  : typeLive
                  ? '380px'
                  : 390,
                height: isMobile ? '100vh' : '100%',
                maxHeight: liveStreamSocket?.userJoin ? '900px' : '100%',
                position: 'static'
              }}
              id="dialog-comment"
            >
              <SocialPostInformation
                key={`${post.id}-postInformation`}
                post={post ?? post}
                // setPostData={setPostMedia}
                // setMediaData={setMediaData}
                setOpenSnackbar={setOpenSnackbar}
                setNoti={setNoti}
                type="previewMedia"
              />
              <SocialContent
                key={`${post.id}-socialContent`}
                post={post}
                // setPostData={setPostMedia}
                type="previewMedia"
              />
              <SocialPostAction
                type="previewMedia"
                key={`${post.id}-socialAction`}
                post={liveStreamSocket?.id ? liveStreamSocket : post}
                // setPostData={setPostMedia}
                // setMediaData={setMediaData}
                typeLive={typeLive}
              />
              {post?.isTyping && (
                <div id="typing" className={classes.typing}>
                  <div className={`typing__dot ${classes.typingDot}`}></div>
                  <div className={`typing__dot ${classes.typingDot}`}></div>
                  <div className={`typing__dot ${classes.typingDot}`}></div>
                  <Typography className={classes.typingText} variant="caption">
                    Ai đó đang viết bình luận ...
                  </Typography>
                </div>
              )}
            </PerfectScrollbar>
          ) : null}
        </div>
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      </Dialog>
    </div>
  );
}
