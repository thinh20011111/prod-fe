import { IconButton } from '@material-ui/core';
import ExpandLess from '@mui/icons-material/ExpandLess';
import {
  default as ExpandMore,
  default as ExpandMoreIcon
} from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Card,
  CardContent,
  Divider,
  FormControlLabel,
  Grid,
  InputBase,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography
} from '@mui/material';
import Switch, { SwitchProps } from '@mui/material/Switch';
import { alpha, styled, useTheme } from '@mui/material/styles';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  NavLink,
  useHistory,
  useLocation,
  useRouteMatch
} from 'react-router-dom';
import Webcam from 'react-webcam';
import io from 'socket.io-client';
import {
  createLiveStreamPeerTube,
  getInformationLiveStream,
  getLinkRTMP,
  updateLiveStreamPeerTube,
  updateVideoPeerTube
} from 'src/apis/socialLivestream.api';
import { createMediaMastodon } from 'src/apis/socialPost.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import CUPost from 'src/components/CUPost';
import DialogDiaryLiveStream from 'src/components/Dialog/DialogLiveStream/DialogDiaryLiveStream';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import VideoJs from 'src/components/VideoPlayer/VideoJs';
import { listMenuPost, videoUrlApi } from 'src/constants/common';
import { PATHS } from 'src/constants/paths';
import { buttonColor } from 'src/constants/styles';
import {
  addLiveStreamSocket,
  resetLiveStreamSocket,
  updateInforLivestream
} from 'src/store/action/socialLiveStreamAction';
import { getPageDetailReq } from 'src/store/action/socialPageAction';
import { getTokenVideoUpload } from 'src/util/config';

import SocialPostAction from 'src/components/SocialPost/SocialPostAction';
import {
  newPeopleJoin,
  subStreaming,
  unSubStreaming
} from 'src/socket/Streaming';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        marginBottom: 20,
        maxWidth: '1100px',
        width: '100%',
        display: 'flex',
        height: 'fit-content',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '16px 16px 0px 16px'
      },
      wrapChatBox: {
        padding: '16px 0',
        backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526',
        borderRadius: '6px',
        margin: '16px 0',
        position: 'relative',
        minWidth: '365px',
        maxHeight: '86vh'
      },
      gridItem: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        '&:hover': {
          cursor: 'pointer',
          backgroundColor: theme.palette.button.primary.hover
        },
        padding: '6px !important',
        width: 232,
        margin: 3
      },
      message_sender_top: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '12px'
      },
      buttonCreatePost: {
        width: '92%',
        borderRadius: 20,
        padding: 10,
        marginLeft: 10,
        height: 40,
        display: 'flex',
        alignItems: 'center',
        marginTop: '10px',
        marginBottom: '10px'
      },

      icon_stream: {
        width: 32,
        height: 32,
        display: 'flex'
      },
      icon: {
        width: 38,
        height: 38,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        margin: '0px 2px'
      },
      text: {
        fontWeight: '500 !important',
        fontSize: '17px !important',

        marginLeft: '-5px !important'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      },
      styleBoxDiv_1: {
        display: 'flex',
        flex: 1,
        marginTop: 7
      },
      styleBoxDiv_2: {
        display: 'flex',
        flex: 2
      },
      styleBoxMargin: {
        marginRight: '10px'
      },
      styleBoxDetailInput: {
        display: 'flex',
        width: '100%'
      },
      styleBoxInforLive_root: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      },
      styleBoxInforLive_child: {
        display: 'flex',
        justifyContent: 'space-between'
      },
      styleCardRenderLive: {
        width: '100%',
        height: 'fit-content',
        backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526',
        borderRadius: '6px',
        padding: '16px'
      },
      styleGrid_root_infoLive: {
        display: 'flex',
        width: '100%',
        height: 'calc(100% - 480px)',
        marginTop: '20px'
      },
      styleBox_root_infoLive: {
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center'
      },
      styleBox_optionsLive_root: {
        marginTop: '10px',
        display: 'flex',
        width: '100%',
        height: '100%',
        justifyContent: 'space-between',
        marginBottom: '10px'
      },
      styleListItem_root: {
        display: 'flex',
        flexDirection: 'column',
        paddingLeft: '0px !important',
        paddingRight: '8px !important'
      },
      styleCard_contentLive_root: {
        width: '100%',
        minHeight: '272px'
      },
      boxIcon: {
        width: '100%',
        minHeight: '100px',
        borderRadius: '5px',
        marginBottom: '10px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer'
      },
      webCam: {
        width: '100%',
        height: '100%',
        borderRadius: '10px'
      },
      boxWebcam: {
        width: '100%',
        height: '96%',
        padding: '0px !important'
      }
    }),
  { index: 1 }
);
const IOSSwitch = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 2,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: theme.palette.mode === 'dark' ? '#2ECA45' : '#f7f7f',
        opacity: 1,
        border: 0
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.5
      }
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      color: '#33cf4d',
      border: '6px solid #fff'
    },
    '&.Mui-disabled .MuiSwitch-thumb': {
      color:
        theme.palette.mode === 'light'
          ? theme.palette.grey[100]
          : theme.palette.grey[600]
    },
    '&.Mui-disabled + .MuiSwitch-track': {
      opacity: theme.palette.mode === 'light' ? 0.7 : 0.3
    }
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 22,
    height: 22
  },
  '& .MuiSwitch-track': {
    borderRadius: 26 / 2,
    backgroundColor: theme.palette.mode === 'light' ? '#E9E9EA' : '#39393D',
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 500
    })
  }
}));
const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3)
  },
  '& .MuiInputBase-root': { width: '80% !important' },
  '& .MuiInputBase-input': {
    borderRadius: 10,
    position: 'relative',
    border: '1px solid #ced4da',
    fontSize: 16,
    padding: '6px 6px',
    width: '95%',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow'
    ]),
    // Use the system font instead of the default Roboto font.
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',

      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"'
    ].join(','),
    '&:focus': {
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main
    }
  }
}));

interface LiveProps {
  pageId: string;
  meInfo: any;
}

const LiveStreamCreate = (props: LiveProps) => {
  const { pageId, meInfo } = props;
  const dispatch = useDispatch();
  const history = useHistory();
  const classes = useStyles();
  const theme = useTheme();
  const pageInfo = useSelector((state: any) => state?.pageReducer?.info) || {};
  const openDialog = useSelector(
    (state: any) => state?.socialLiveStreamReducer?.openDialog
  );
  const liveStreamSocket = useSelector(
    (state: any) => state.socialLiveStreamReducer.liveStreamSocket
  );
  const [openItem, setOpenItem] = React.useState(false);
  const [videoId, setVideoId] = React.useState<any>(null);
  const [videoUUID, setVideoUUID] = React.useState<any>(null);
  const [shortUUID, setShortUUID] = React.useState<any>(null);
  const [inforLiveStream, setInforLiveStream] = React.useState<any>(null);
  const [urlBoot, setUrlBoot] = React.useState<any>('');
  const [streamKey, setStreamKey] = React.useState<any>('');
  const [openCUPost, setOpenCUPost] = React.useState(false);
  const [textContentLive, setTextContentLive] = React.useState<any>(null);
  const [openInfor, setOpenInfor] = React.useState(false);
  const [methodLiveSelected, setMethodLiveSelected] =
    React.useState<any>('camera');
  const webcamRef: any = React.useRef(null);
  const [permissionGranted, setPermissionGranted] = React.useState(false);
  const match: any = useRouteMatch();
  const [gridLive, setGridLive] = React.useState<any>(null);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();
  let typeLive: any = query.get('host');
  const liveStreamInfo =
    useSelector(
      (state: any) => state.socialLiveStreamReducer.inforLiveStream
    ) ?? {};

  const [postDetail, setPostDetail] = React.useState<any>(null);
  const [openDialogDiaryLiveStream, setOpenDialogDiaryLiveStream] =
    React.useState(false);

  React.useEffect(() => {
    setPostDetail(liveStreamInfo.post);
  }, [JSON.stringify(liveStreamInfo.post)]);

  React.useEffect(() => {
    dispatch(addLiveStreamSocket(postDetail));
    if (postDetail?.page?.id) {
      subStreaming(postDetail?.id, meInfo?.id, postDetail.page.id);
    } else {
      subStreaming(postDetail?.id, meInfo?.id, null);
    }
    newPeopleJoin(postDetail?.id, {
      userId: meInfo?.id,
      display_name: meInfo?.display_name
    });

    return () => {
      if (postDetail?.page?.id) {
        unSubStreaming(postDetail.id, meInfo?.id, postDetail.page.id);
      } else {
        unSubStreaming(postDetail?.id, meInfo?.id, null);
      }
      dispatch(resetLiveStreamSocket());
    };
  }, [JSON.stringify(postDetail)]);

  const handleClickOpenDiaryLiveStream = () => {
    setOpenDialogDiaryLiveStream(true);
  };
  const handleCloseDiaryLiveStream = () => {
    setOpenDialogDiaryLiveStream(false);
  };
  const handleStartCapture = () => {
    // navigator.mediaDevices
    //   .getUserMedia({ video: true })
    //   .then(stream => {
    //     setPermissionGranted(true);
    //     webcamRef.current.srcObject = stream;
    //   })
    //   .catch(error => {
    //     console.error(error);
    //   });
  };

  const optionMethodLive = [
    {
      id: 'camera',
      text: 'Webcam',
      icon: 'fa-solid fa-camera',
      action: () => {
        handleStartCapture();
      }
    },
    {
      id: 'software',
      text: 'Phần mềm phát trực tiếp',
      icon: 'fa-solid fa-key',
      action: () => {
        setPermissionGranted(false);
      }
    }
  ];

  const handleAction = () => {
    setOpenInfor(prev => !prev);
  };
  const getInforLiveStream = async (shortUUID: any) => {
    let res = await getInformationLiveStream(shortUUID);
    if (res.status === 200) {
      setInforLiveStream(res.data);
    }
  };
  const connectSocket = () => {
    const socket = io(`${videoUrlApi}/live-videos`, {
      query: { accessToken: getTokenVideoUpload(), EIO: 4 },
      transports: ['websocket']
    });

    socket.emit('subscribe', { videoId });
    socket.on('connect', () => {
      console.log('connect');
    });
    socket.on('state-change', arg => {
      if (arg.state === 1) {
        getInforLiveStream(shortUUID);
      } else if (arg.state === 4) {
        //loading liveStream
      } else if (arg.state === 5) {
        //stop liveStream
      }
    });
  };
  const handleCreateMastodon = async () => {
    let res = await createMediaMastodon({
      video_id: videoId,
      remote_url: 'master.m3u8',
      mimeType: 'video/mp4'
    });
    if (res.status === 200) {
      console.log(res.data);
    }
  };
  const handleClick = () => {
    setOpenItem(prev => !prev);
  };
  const fetchConnectPeerTube = async () => {
    let response = await createLiveStreamPeerTube({
      name: 'Live',
      privacy: 3,
      nsfw: false,
      waitTranscoding: true,
      permanentLive: false,
      latencyMode: 1,
      saveReplay: true,
      replaySettings: { privacy: 1 },
      channelId: 2
    });

    if (response.status === 200) {
      await updateLiveStreamPeerTube(response.data.video.id, {
        saveReplay: true,
        replaySettings: { privacy: 1 },
        latencyMode: 1,
        permanentLive: false
      });

      let formData = new FormData();
      formData.append('name', 'Live');
      formData.append('category', 'null');
      formData.append('licence', 'null');
      formData.append('language', 'null');
      formData.append('support', 'null');
      formData.append('description', 'null');
      formData.append('channelId', '2');
      formData.append('privacy', '1');
      formData.append('tags', 'null');
      formData.append('nsfw', 'false');
      formData.append('waitTranscoding', 'true');
      formData.append('commentsEnabled', 'true');
      formData.append('downloadEnabled', 'true');
      formData.append('previewfile', '');
      formData.append('scheduleUpdate', 'null');
      formData.append('originallyPublishedAt', 'null');
      updateVideoPeerTube(response.data.video.id, formData);

      setShortUUID(response.data.video.shortUUID);
      setVideoUUID(response.data.video.uuid);
      setVideoId(response.data.video.id);
      let res = await getLinkRTMP(response.data.video.id);
      if (res.status === 200) {
        setUrlBoot(res.data.rtmpUrl);
        setStreamKey(res.data.streamKey);
      }
    }
  };

  const handleCopy = value => {
    const textToCopy = value;

    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Sao chép thành công.'
        });
      })
      .catch(error => {
        setOpenSnackbar(true);
        setNoti({
          code: 400,
          message: 'Sao chép thất bại!'
        });
      });
  };

  const subscribeSocketLive = React.useCallback(() => {
    if (liveStreamSocket?.page?.id) {
      subStreaming(liveStreamSocket.id, meInfo.id, liveStreamSocket.page.id);
    } else {
      subStreaming(liveStreamSocket.id, meInfo.id, null);
    }
  }, [liveStreamSocket?.id]);

  React.useEffect(() => {
    if (methodLiveSelected === 'camera' && !permissionGranted) {
      handleStartCapture();
    } else {
      setPermissionGranted(false);
    }
  }, [methodLiveSelected]);

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 1200) {
        setGridLive(12);
      } else if (window.innerWidth > 1200 && window.innerWidth > 1600) {
        setGridLive(6);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  React.useEffect(() => {
    fetchConnectPeerTube();
  }, []);
  React.useEffect(() => {
    if (textContentLive) {
      dispatch(
        updateInforLivestream({
          textContentLive: textContentLive
        })
      );
    }
  }, [textContentLive]);

  React.useEffect(() => {
    if (videoId) {
      connectSocket();
    }
  }, [videoId]);
  React.useEffect(() => {
    if (inforLiveStream && videoUUID) {
      dispatch(
        updateInforLivestream({
          connectOBS: true,
          videoUUID: videoUUID
        })
      );
    }
  }, [inforLiveStream]);

  React.useEffect(() => {
    if (pageId) {
      dispatch(getPageDetailReq(pageId));
    }
  }, []);

  React.useEffect(() => {
    if (liveStreamSocket?.id) {
      subscribeSocketLive();
    }

    return () => {
      if (liveStreamSocket?.id) {
        if (liveStreamSocket?.page?.id) {
          unSubStreaming(
            liveStreamSocket.id,
            meInfo?.id,
            liveStreamSocket.page.id
          );
        } else {
          unSubStreaming(liveStreamSocket.id, meInfo?.id, null);
        }
      }
    };
  }, [liveStreamSocket?.id]);

  const renderDetailInput = (
    textHeader: string,
    textBody: string,
    detailValue: any
  ) => {
    return (
      <>
        <Typography
          fontWeight="500"
          color={theme.palette.mode === 'dark' ? '#fffff' : '#050505'}
          sx={{ paddingBottom: '12px' }}
        >
          {textHeader}
        </Typography>
        <Box className={classes.styleBoxDetailInput}>
          <BootstrapInput
            fullWidth
            defaultValue={detailValue}
            sx={{
              fontWeight: 500
            }}
            // onChange={e => setDataEmbed(e.target.value)}
          />
          <ButtonInherit
            label="Sao chép"
            style={{
              backgroundColor: '#e7f3ff',
              color: buttonColor.backgroundColor,
              minWidth: '100px',
              marginRight: 0,
              marginLeft: '10px'
            }}
            action={() => {
              handleCopy(detailValue);
            }}
          />
        </Box>
        <Typography
          fontWeight="400"
          fontSize="12px"
          color={theme.palette.mode === 'dark' ? '#fffff' : '#050505'}
        >
          {textBody}
        </Typography>
      </>
    );
  };
  const renderListItemButton = (
    textHeader: string,
    textBody: string,
    checkedOption: boolean,
    styleTextHeader: any = null,
    styleTextBody: any = null
  ) => {
    return (
      <ListItemButton sx={{ paddingLeft: '0px', paddingRight: '8px' }}>
        <ListItemText
          primary={
            <>
              <Typography
                fontWeight="600px"
                fontSize="15px"
                sx={{ ...styleTextHeader }}
              >
                {textHeader}
              </Typography>
              <Typography
                fontWeight="400px"
                fontSize="12px"
                sx={{ ...styleTextBody }}
              >
                {textBody}
              </Typography>
            </>
          }
        />
        <FormControlLabel
          style={{ marginRight: -20 }}
          control={<IOSSwitch sx={{ m: 1 }} defaultChecked={checkedOption} />}
          label=""
        />
      </ListItemButton>
    );
  };
  const renderBoxLiveStream = item => {
    return (
      <Box sx={{ width: '48%' }}>
        <Box
          className={classes.boxIcon}
          sx={{
            border:
              methodLiveSelected === item.id
                ? `2px solid ${buttonColor.backgroundColor}`
                : '2px solid #ccc'
          }}
          onClick={() => {
            setMethodLiveSelected(item.id);
            if (item.id === 'camera' && !permissionGranted) {
              handleStartCapture();
            }
          }}
        >
          <Box>
            <i
              className={item.icon}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#fff' : '#ccc',
                fontSize: '20px',
                padding: '10px'
              }}
            ></i>
          </Box>
        </Box>
        <Typography>{item.text}</Typography>
      </Box>
    );
  };

  const renderIcon = (nameIcon: any, styleBg: any) => {
    return (
      <IconButton
        onClick={() => {}}
        style={{
          width: 24,
          height: 24,
          display: 'flex',
          alignItems: 'center',
          ...styleBg
        }}
      >
        <i
          className={nameIcon}
          style={{
            fontSize: '15px',
            color: '#fff'
            // color: theme.palette.mode === 'dark' ? '#e5e5e5' : '#050505'
          }}
        ></i>
      </IconButton>
    );
  };
  const renderIconEmoji = (
    nameIcon_1: any,
    nameIcon_2: any = null,
    number1: any = null,
    number2: any = null,
    contentIcon_1: any,
    contentIcon_2: any = null,
    styleBg1: any,
    styleBg2: any = null
  ) => {
    return (
      <Box className={classes.styleBoxDiv_2}>
        <Grid container>
          <Grid item xs={12} lg={6}>
            <Box sx={{ display: 'flex', marginTop: 2 }}>
              {renderIcon(nameIcon_1, styleBg1)}
              <Box sx={{ padding: '0px 6px 0px 10px' }}>{number1 ?? 0}</Box>
              <div>{contentIcon_1}</div>
            </Box>
          </Grid>
          <Grid item xs={12} lg={6}>
            {nameIcon_2 && (
              <Box sx={{ display: 'flex', marginTop: 2 }}>
                {renderIcon(nameIcon_2, styleBg2)}
                <Box sx={{ padding: '0px 6px 0px 10px' }}>{number2 ?? 0}</Box>
                <div>{contentIcon_2}</div>
              </Box>
            )}
          </Grid>
        </Grid>
      </Box>
    );
  };
  const renderInforLiveStream = () => {
    return (
      <Card sx={{ width: '100%' }}>
        <Accordion defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography
              fontWeight="500"
              color={theme.palette.mode === 'dark' ? '#fffff' : '#050505'}
            >
              Thông tin chi tiết
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              {renderIconEmoji(
                'fa-solid fa-eye',
                'fa-solid fa-message',
                liveStreamSocket?.eye,
                liveStreamSocket?.replies_total,
                'Người xem',
                'Bình luận',
                {
                  backgroundColor: '#050505',
                  '&:hover': {
                    backgroundColor: '#050505'
                  }
                },
                {
                  backgroundColor: '#45bd62',
                  '&:hover': {
                    backgroundColor: '#45bd62'
                  }
                }
              )}
              {renderIconEmoji(
                'fa-solid fa-thumbs-up',
                'fa-sharp fa-solid fa-share',
                liveStreamSocket?.favourites_count,
                liveStreamSocket?.reblogs_count,
                'Cảm xúc',
                'Lượt chia sẻ',
                {
                  backgroundColor: buttonColor.backgroundColor,
                  '&:hover': {
                    backgroundColor: buttonColor.backgroundColor
                  }
                },
                {
                  backgroundColor: buttonColor.backgroundColor,
                  '&:hover': {
                    backgroundColor: buttonColor.backgroundColor
                  }
                }
              )}
              {renderIconEmoji(
                'fa-solid fa-clipboard',
                null,
                null,
                null,
                'Clip',
                null,
                {
                  backgroundColor: '#f3425f',
                  '&:hover': {
                    backgroundColor: '#f3425f'
                  }
                },
                null
              )}
            </Box>
          </AccordionDetails>
        </Accordion>
      </Card>
    );
  };
  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'row', width: '100%' }}>
        <Grid container className={classes.root}>
          <Box className={classes.styleCardRenderLive}>
            {permissionGranted ? (
              <Box className={classes.boxWebcam}>
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  className={classes.webCam}
                />
              </Box>
            ) : (
              <Box
                style={{
                  width: '100%',
                  height: '420px',
                  borderRadius: '8px',
                  backgroundColor: !inforLiveStream
                    ? '#050505'
                    : theme.palette.mode === 'light'
                    ? 'inherit'
                    : '#1e1e1e'
                }}
              >
                {inforLiveStream ? (
                  <VideoJs
                    typePage="preview_livehost"
                    processingLiveStream={'done'}
                    src={inforLiveStream.streamingPlaylists[0]?.playlistUrl}
                    previewMedia={
                      inforLiveStream.streamingPlaylists[0]?.preview_url ??
                      inforLiveStream.streamingPlaylists[0]?.preview_remote_url
                    }
                    isLiveStream={true}
                    autoPlay={true}
                  />
                ) : null}
              </Box>
            )}
            {!inforLiveStream && (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '5px'
                }}
              >
                <ButtonInherit
                  icon={
                    <i
                      style={{ marginTop: 1 }}
                      className="fa-duotone fa-book"
                    ></i>
                  }
                  label="Nhật ký sự kiện"
                  style={{
                    width: '200px',
                    height: '100%',
                    padding: '8px',
                    backgroundColor:
                      theme.palette.mode === 'dark' ? '#1e1e1e' : '#fff'
                  }}
                  action={() => {
                    setOpenDialogDiaryLiveStream(true);
                  }}
                />
                <ListItemIcon sx={{ minWidth: 24 }}>
                  <i className="fa-solid fa-down-left-and-up-right-to-center"></i>
                </ListItemIcon>
              </Box>
            )}
          </Box>
          <Grid container spacing={2} sx={{ marginTop: '10px' }}>
            <Grid
              item
              md={gridLive ? gridLive : 6}
              xs={gridLive ? gridLive : 12}
            >
              {match.path === PATHS.LIVESTREAM_REALTIME
                ? renderInforLiveStream()
                : null}
              {match.path === PATHS.LIVESTREAM_CREATE && (
                <>
                  <Card sx={{ width: '100%' }}>
                    <CardContent>
                      <Typography
                        fontWeight="500"
                        color={
                          theme.palette.mode === 'dark' ? '#fffff' : '#050505'
                        }
                      >
                        Chọn nguồn video
                      </Typography>
                      <Box className={classes.styleBox_optionsLive_root}>
                        {optionMethodLive?.map(item =>
                          renderBoxLiveStream(item)
                        )}
                      </Box>
                      <Typography
                        style={{
                          color:
                            theme.palette.mode === 'dark'
                              ? '#fffff !important'
                              : '#050505 !important',
                          fontWeight: 400,
                          fontSize: 12,
                          textDecorationLine: 'underline',
                          cursor: 'pointer'
                        }}
                        onClick={() =>
                          history.push(
                            '/terms_item/action_live_video?helpref=hc_enav'
                          )
                        }
                      >
                        Các buổi phát xem trước qua phần mềm phát trực tiếp sẽ
                        phải tuân thủ Tiêu chuẩn cộng đồng của chúng tôi và
                        chính sách về EMSO Live. Ngoài ra, EMSO có thể giữ lại
                        những nội dung này để xem xét và thực thi.
                      </Typography>
                    </CardContent>
                  </Card>
                  {methodLiveSelected === 'camera' ? null : (
                    <Card sx={{ width: '100%', marginTop: '10px' }}>
                      <CardContent>
                        <Typography
                          fontWeight="500"
                          color={
                            theme.palette.mode === 'dark' ? '#fffff' : '#050505'
                          }
                        >
                          Thiết lập phần mềm phát trực tiếp
                        </Typography>
                        <Typography
                          fontWeight="400"
                          color={
                            theme.palette.mode === 'dark' ? '#fffff' : '#050505'
                          }
                          sx={{ paddingTop: '12px', paddingBottom: '12px' }}
                        >
                          Sao chép và dán khóa luồng này vào phần mềm phát trực
                          tiếp bạn đang dùng.
                        </Typography>
                        {renderDetailInput(
                          'Khóa luồng',
                          ' Khóa luồng này có hiệu lực cho đến khi bạn đăng xuất khỏi EMSO. Sau  khi bắt đầu xem trước nội dung phát, bạn sẽ có đến 5 giờ để phát trực tiếp.',
                          urlBoot
                        )}

                        <Divider />
                        <ListItem className={classes.styleListItem_root}>
                          {renderListItemButton(
                            'Khóa luồng ổn định',
                            'Bạn có thể dùng lại khóa này mỗi khi phát trực tiếp. Mỗi lần, bạn chỉ có thể phát một video trực tiếp bằng khóa luồng cố định này',
                            false
                          )}
                          {renderListItemButton(
                            'Luồng dự phòng',
                            ' Bạn không thể gỡ luồng dự phòng sau khi thêm vào  video trực tiếp. Nếu bạn không   dùng thì luồng dự phòng này không ảnh hưởng gì đến luồng của bạn.',
                            true
                          )}
                          <Box>
                            {renderDetailInput(
                              'URL máy chủ',
                              'URL máy chủ này có thể tương ứng với "URL" hoặc "Địa chỉ" trong phần mềm phát trực tiếp bạn đang dùng.',
                              urlBoot
                            )}
                          </Box>
                          <Box sx={{ width: '100%' }}>
                            {renderDetailInput('Stream Key', '', streamKey)}
                          </Box>
                        </ListItem>
                      </CardContent>
                    </Card>
                  )}
                </>
              )}
            </Grid>
            <Grid
              item
              md={gridLive ? gridLive : 6}
              xs={gridLive ? gridLive : 12}
            >
              {(match.path === PATHS.LIVESTREAM_CREATE ||
                match.path === PATHS.LIVESTREAM_REALTIME) && (
                <Card className={classes.styleCard_contentLive_root}>
                  <CardContent>
                    <Typography
                      fontWeight="500"
                      color={
                        theme.palette.mode === 'dark' ? '#fffff' : '#050505'
                      }
                    >
                      Thêm chi tiết về bài viết
                    </Typography>

                    <CUPost
                      type="livestream"
                      openCUPost={openCUPost === true ? openCUPost : openDialog}
                      setOpenCUPost={setOpenCUPost}
                      styleLiveStream={{
                        border: 'none',
                        marginTop: '0px',
                        boxShadow: 'none !important'
                      }}
                      listMenuLiveStream={listMenuPost?.filter(
                        (el: any) =>
                          el.key === 'tag-people' || el.key === 'checkin'
                      )}
                      textContentLive={textContentLive}
                      setTextContentLive={setTextContentLive}
                      pageInfo={pageInfo}
                    />
                  </CardContent>
                </Card>
              )}
            </Grid>
          </Grid>
        </Grid>
        <Box className={classes.wrapChatBox}>
          {postDetail?.id && (
            <SocialPostAction
              type="previewMedia"
              key={`${postDetail?.id}-socialAction`}
              post={liveStreamSocket?.id ? liveStreamSocket : postDetail}
              setPostData={setPostDetail}
              typeLive={typeLive}
              typeComment="liveChat"
              userType="host"
            />
          )}
        </Box>
      </Box>
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
      {
        <DialogDiaryLiveStream
          handleClose={handleCloseDiaryLiveStream}
          open={openDialogDiaryLiveStream}
        />
      }
    </>
  );
};

export default LiveStreamCreate;
