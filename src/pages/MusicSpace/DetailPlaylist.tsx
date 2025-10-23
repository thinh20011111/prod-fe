import {
  Box,
  Button,
  CardMedia,
  Grid,
  Hidden,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useParams, useRouteMatch } from 'react-router-dom';
import {
  getDetailMusic,
  getDetailPlaylistApi,
  getMusicInPlaylistApi,
  getTopMusicApi,
  removeMusicInPlaylistApi,
  removePlaylistApi
} from 'src/apis/SocialMusic.api';
import iconPlaying from 'src/assets/images/icon-playing.gif';
import Emso from 'src/assets/images/logoEmso/logoEmso.png';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { PATHS } from 'src/constants/paths';
import {
  actionMusic,
  actionShowMusicPlayer,
  activeMusic,
  getDataPlaylist,
  getListMusic,
  isShowMiniAudio,
  randomMusic
} from 'src/store/action/socialMusicAction';
import DialogAddPlaylist from './MusicComponent/DialogAddPlaylist';
import LoadingDetailPlaylist from './MusicComponent/LoadingDetailPlaylist';
import MusicTable from './MusicComponent/MusicTable';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import MenuOption from './MusicComponent/MenuOption';
const useStyles = makeStyles((theme: any) => ({
  songImg: {
    display: 'flex',
    alignItems: 'center'
  },
  itemSong: {
    width: '40px',
    height: '40px',
    marginRight: '10px',
    borderRadius: '8px',
    objectFit: 'cover',
    position: 'relative'
  },
  activeRow: {
    backgroundColor: theme.palette.action.selected
  },
  noData: {
    width: '100%',
    height: '220px',
    background: theme.palette.mode === 'dark' ? '#353535' : '#E8E8EB',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '20px'
  },
  labelInfo: {
    fontSize: '13px !important',
    lineHeight: '18px !important',
    fontweight: 400
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    overflowWrap: 'break-word'
  },
  imageIcon: {
    width: '18px',
    height: '18px',
    position: 'absolute',
    top: '30%',
    left: '30%',
    zIndex: '1000'
  }
}));

interface Props {
  setNoti?: React.Dispatch<React.SetStateAction<any>> | any;
  setOpenSnackbar?: React.Dispatch<React.SetStateAction<boolean>> | any;
  meInfo?: any;
}

export default function DetailPlaylist(props: Props) {
  const { setNoti, setOpenSnackbar, meInfo } = props;
  const theme: any = useTheme();
  const { id } = useParams<any>();
  const classes = useStyles();
  const [listMusicSuggest, setListMusicSuggest] = React.useState<any>([]);
  const dispatch = useDispatch();
  const match = useRouteMatch();
  const [isLoadingMusicPlayList, setIsLoadingMusicPlayList] =
    React.useState<boolean>(false);
  const detailAlbum = useSelector(
    (state: any) => state.musicReducer.detailAlbum
  );
  const history = useHistory();
  const isPatchTrack = history.location.pathname.includes('/music_space/track');
  const isPlaylist = history.location.pathname.includes(
    '/music_space/my_Playlist'
  );
  const [dataPlaylist, setDataPlaylist] = useState<any>({});
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState<any>(false);
  const [isHover, setIsHover] = React.useState<any>({
    index: null,
    hover: false
  });
  const [openDialog, setOpenDialog] = React.useState<boolean>(false);
  const [isShowPlayAutoMusic, setIsShowPlayAutoMusic] =
    React.useState<boolean>(true);
  const [isShowPlayAllMusic, setIsShowPlayAllMusic] =
    React.useState<boolean>(true);
  const [isShowPausePlayMusic, setIsShowPausePlayMusic] =
    React.useState<boolean>(false);
  const [isShowContinuePlayMusic, setIsShowContinuePlayMusic] =
    React.useState<boolean>(false);
  const [songlistMusicId, setSonglistMusicId] = useState<any>(null);
  const musicData = useSelector((state: any) => state.musicReducer);
  const activeItem = useSelector(
    (state: any) => state.musicReducer.activeMusic
  );

  const showDataPlaylist = useSelector(
    (state: any) => state.musicReducer.dataDetailPlaylist
  );
  const audioIndex = useSelector((state: any) => state.musicReducer.audioIndex);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [anchorElMusic, setAnchorElMusic] = React.useState<null | HTMLElement>(
    null
  );
  const open = Boolean(anchorEl);
  const openMusic = Boolean(anchorElMusic);
  const [dataMusic, setDataMusic] = React.useState<null>(null);
  const [idMusic, setIdMusic] = React.useState<any>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const isPlaylistCreator = React.useMemo(() => {
    if (detailAlbum?.account?.id && detailAlbum?.account?.id === meInfo.id) {
      return true;
    }
    if (dataPlaylist?.account?.id && dataPlaylist?.account?.id === meInfo.id) {
      return true;
    }
    return false;
  }, [detailAlbum, dataPlaylist, meInfo]);
  const getMusic = async () => {
    setIsLoadingMusicPlayList(true);
    try {
      if (isPatchTrack) {
        let res = await getDetailMusic(id);

        if (res.status === 200) {
          dispatch(getDataPlaylist([res.data]));
          setIsLoadingMusicPlayList(false);
          setDataPlaylist(res.data);
        }
      } else {
        let res = await getMusicInPlaylistApi(id, { limit: 10 });
        if (res.status === 200) {
          dispatch(getDataPlaylist(res.data));

          setIsLoadingMusicPlayList(false);
        }
      }
    } catch (error) {
      setIsLoadingMusicPlayList(false);
      dispatch(actionShowMusicPlayer(false));
      dispatch(
        actionMusic({
          audioIndex: audioIndex,
          playAudio: false,
          paused: false
        })
      );
      dispatch(isShowMiniAudio(false));
      console.log(error);
    }
  };
  const getTopMusic = async () => {
    try {
      let res: any = await getTopMusicApi({ limit: 10 });
      if (res.status === 200) {
        setListMusicSuggest(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    getMusic();
    getTopMusic();
  }, [id]);

  const getPlaylist = async () => {
    try {
      if (!isPatchTrack) {
        const res = await getDetailPlaylistApi(id);
        setDataPlaylist(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (detailAlbum === null) {
      getPlaylist();
    }
  }, [detailAlbum]);

  function convertNumberToMinutes(number) {
    const hours = Math.floor(number / 3600);
    const minutes = Math.floor((number % 3600) / 60);
    const seconds = Math.floor(number % 60);
    let formattedDuration = '';
    if (hours > 0) {
      formattedDuration += `${hours}:`;
    }
    formattedDuration += `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;

    return formattedDuration;
  }

  const handleRemovePlaylist = async () => {
    setIsLoadingDelete(true);
    try {
      let res = await removePlaylistApi(id);
      if (res.status === 200) {
        setIsLoadingDelete(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Đã xoá danh sách phát'
        });
        history.push('/music_space/my_Playlist');
      }
    } catch (error) {
      setIsLoadingDelete(false);
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Xoá danh sách phát thất bại'
      });
    }
  };

  const handleRemoveMusicInPlaylist = async () => {
    try {
      let res = await removeMusicInPlaylistApi(id, {
        songlist_music_id: songlistMusicId
      });
      if (res.status === 200) {
        dispatch(
          getDataPlaylist(
            showDataPlaylist.filter(el => el.id !== songlistMusicId)
          )
        );
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Đã xoá bài hát ra khỏi danh sách phát'
        });
      }
    } catch (error) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Xoá bài hát thất bại'
      });
    }
  };
  const filterMusic =
    showDataPlaylist.length > 0 && showDataPlaylist.map(e => e.music);

  React.useEffect(() => {
    return () => {
      dispatch(randomMusic(true));
    };
  }, []);

  const listMusic = data => {
    return showDataPlaylist.length > 0 ? (
      <Box>
        <TableContainer
          component={Paper}
          sx={{
            backgroundColor: 'unset !important',
            boxShadow: 'none !important'
          }}
        >
          <Table aria-label="simple table">
            <TableHead>
              <TableRow
                sx={{
                  '& .MuiTableCell-root': {
                    color:
                      theme.palette.mode === 'dark'
                        ? 'hsla(0,0%,100%,0.5)'
                        : 'rgba(0,0,0,0.6)'
                  }
                }}
              >
                <TableCell>BÀI HÁT</TableCell>
                <Hidden smDown>
                  <TableCell align="right">ALBUM</TableCell>
                </Hidden>
                <TableCell align="right" width={110}>
                  THỜI GIAN
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row: any, index: any) => {
                return (
                  <TableRow
                    hover
                    key={row.id}
                    sx={{ cursor: 'pointer' }}
                    className={` ${
                      activeItem?.music?.id === row?.music?.id ||
                      activeItem?.id === row?.music?.id
                        ? classes.activeRow
                        : ''
                    }`}
                    onMouseEnter={() => {
                      setIsHover({
                        index: index,
                        hover: true
                      });
                    }}
                    onMouseOver={() => {
                      if (!isHover.hover || isHover.index !== index) {
                        setIsHover({
                          index: index,
                          hover: true
                        });
                      }
                    }}
                    onMouseLeave={() => {
                      setIsHover({
                        index: null,
                        hover: false
                      });
                    }}
                    onClick={() => {
                      if (!openMusic) {
                        dispatch(activeMusic(row.music, true));
                        if (isPatchTrack) {
                          dispatch(
                            getListMusic({
                              data: showDataPlaylist,
                              index: index,
                              playAudio: true
                            })
                          );
                        } else {
                          dispatch(
                            getListMusic({
                              data: filterMusic,
                              index: index,
                              playAudio: true
                            })
                          );
                        }
                      }
                    }}
                  >
                    <TableCell component="th" scope="row" sx={{ width: '45%' }}>
                      <Box className={classes.songImg}>
                        <Box className={classes.itemSong}>
                          {activeItem?.id === row?.music?.id &&
                          musicData?.playAudio ? (
                            <img
                              src={iconPlaying}
                              alt="player"
                              className={classes.imageIcon}
                            />
                          ) : null}
                          <img
                            src={
                              row.music && row?.music?.banner?.preview_url
                                ? row?.music?.banner?.preview_url
                                : row?.banner?.preview_url
                            }
                            alt="preview_url"
                            className={classes.itemSong}
                          />
                        </Box>
                        <Box>
                          <Typography
                            variant="subtitle1"
                            sx={{
                              fontWeight: 600,
                              lineHeight: '1.5rem',
                              color:
                                theme.palette.mode === 'dark'
                                  ? 'hsla(0,0%,100%,0.5)'
                                  : '#32323d',
                              display: '-webkit-box',
                              WebkitLineClamp: 1,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden'
                            }}
                          >
                            {row.music && row.music.name
                              ? row.music.name
                              : row.name}
                          </Typography>
                          <Box
                            sx={{ width: 'fit-content' }}
                            onClick={event => {
                              event.stopPropagation();
                              if (row?.music?.page_owner || row?.page_owner) {
                                history.push(
                                  `/page/${
                                    row.music.page_owner.id ??
                                    row?.page_owner?.id
                                  }/music`
                                );
                              }
                            }}
                          >
                            <span
                              style={{
                                color:
                                  theme.palette.mode === 'dark'
                                    ? 'hsla(0,0%,100%,0.5)'
                                    : 'rgba(0,0,0,0.6)'
                              }}
                            >
                              {row.music && row?.music?.page_owner?.title
                                ? row.music.page_owner.title
                                : row?.page_owner?.title ?? ''}
                            </span>
                          </Box>
                        </Box>
                      </Box>
                    </TableCell>
                    <Hidden smDown>
                      <TableCell
                        align="right"
                        sx={{
                          color:
                            theme.palette.mode === 'dark'
                              ? 'hsla(0,0%,100%,0.5)'
                              : 'rgba(0,0,0,0.6)',
                          width: '45%'
                        }}
                      >
                        {row.music &&
                        row.music.playlists &&
                        row.music.playlists.length > 0
                          ? row.music.playlists[0]?.name
                          : ''}
                      </TableCell>
                    </Hidden>
                    <TableCell
                      align="right"
                      sx={{
                        color:
                          theme.palette.mode === 'dark'
                            ? 'hsla(0,0%,100%,0.5)'
                            : 'rgba(0,0,0,0.6)',
                        width: '10%'
                      }}
                    >
                      {isHover.hover && isHover.index === index ? (
                        <Box style={{ position: 'relative' }}>
                          <IconButton
                            onClick={event => {
                              event.stopPropagation();
                              setSonglistMusicId(row.id);
                              setDataMusic(row.music);
                              setIdMusic(row.music.id);
                              setAnchorElMusic(event.currentTarget);
                            }}
                            aria-label="more options"
                            sx={{ backgroundColor: 'rgba(0, 0, 0, 0.04)' }}
                          >
                            <MoreHorizIcon />
                          </IconButton>
                          {anchorElMusic && (
                            <MenuOption
                              setAnchorEl={setAnchorElMusic}
                              anchorEl={anchorElMusic}
                              open={openMusic}
                              dataMusic={dataMusic}
                              setNoti={setNoti}
                              setOpenSnackbar={setOpenSnackbar}
                              idMusic={idMusic}
                              handleRemoveMusicInPlaylist={
                                handleRemoveMusicInPlaylist
                              }
                              isShowRemoveMusicInPlaylist={true}
                            />
                          )}
                        </Box>
                      ) : (
                        convertNumberToMinutes(
                          row.music && row.music.media.meta.original.duration
                            ? row.music.media.meta.original.duration
                            : row.media.meta.original.duration
                        )
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    ) : (
      <Box className={classes.noData} sx={{}}>
        <i
          className="fa-regular fa-music "
          style={{
            fontSize: '3.5rem',
            color: '#B3B3B3',
            marginBottom: '20px'
          }}
        ></i>
        Không có bài hát trong playlist của bạn
      </Box>
    );
  };
  const checkDisableBtn = () => {
    if (isPatchTrack) {
      if (showDataPlaylist.length > 0) {
        return false;
      } else {
        return true;
      }
    } else {
      if (filterMusic.length > 0) {
        return false;
      } else {
        return true;
      }
    }
  };
  function formatDate(isoString) {
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${day}/${month}/${year}`;
  }

  const toggleMusicState = (stateName: string) => {
    setIsShowPlayAutoMusic(stateName === 'isShowPlayAutoMusic');
    setIsShowPlayAllMusic(stateName === 'isShowPlayAllMusic');
    setIsShowPausePlayMusic(stateName === 'isShowPausePlayMusic');
    setIsShowContinuePlayMusic(stateName === 'isShowContinuePlayMusic');
  };

  const togglePlayMusic = (playAudio, paused = true) => {
    if (isPatchTrack) {
      dispatch(activeMusic(showDataPlaylist[0], true));
      dispatch(
        getListMusic({
          data: showDataPlaylist,
          index: 0,
          playAudio
        })
      );
    } else {
      dispatch(
        actionMusic({
          audioIndex: musicData.audioIndex,
          playAudio,
          paused
        })
      );
    }
  };

  // phát ngẫu nhiên
  const onPlayAutoMusic = () => {
    toggleMusicState('isShowPausePlayMusic');
    const indexMusic = Math.floor(Math.random() * filterMusic.length);
    // nếu phát ngẫu nhiên trùng bài hát đang phát thì phát lại từ đầu
    const isReplay = musicData.activeMusic?.id === filterMusic[indexMusic]?.id;
    dispatch(activeMusic(filterMusic[indexMusic], true, isReplay));
    dispatch(
      getListMusic({
        data: filterMusic,
        index: indexMusic,
        playAudio: true
      })
    );
  };

  // phát tất cả
  const onPlayAllMusic = () => {
    toggleMusicState('isShowPausePlayMusic');
    togglePlayMusic(true);
  };

  // tạm dừng
  const onPausePlayMusic = () => {
    toggleMusicState('isShowContinuePlayMusic');
    togglePlayMusic(false, false);
  };

  // tiếp tục
  const onContinuePlayMusic = () => {
    toggleMusicState('isShowPausePlayMusic');
    togglePlayMusic(true);
  };

  useEffect(() => {
    if (musicData.activeMusic && listMusicSuggest) {
      // nếu bài hát đang phát không nằm trong playlist hoặc track => hiện button phát ngẫu nhiên(playlist), phát tất cả(track)
      if (
        !showDataPlaylist.find(item =>
          isPatchTrack
            ? item?.id === musicData.activeMusic?.id
            : item?.music?.id === musicData.activeMusic?.id
        )
      ) {
        toggleMusicState(
          isPatchTrack ? 'isShowPlayAllMusic' : 'isShowPlayAutoMusic'
        );
      } else {
        // Phát 1 bài hát có trong playlist nhưng không được bật trong play list → truy cập vào play list có bài hát đó → button phát nhạc ở status “Phát ngẫu nhiên“
        if (!musicData?.activeMusic?.is_play_in_playlist) {
          toggleMusicState('isShowPlayAutoMusic');
        } else {
          // đồng bộ status của button khi play/pause trên thanh phát nhạc
          setIsShowPlayAllMusic(false);
          setIsShowPlayAutoMusic(false);
          setIsShowPausePlayMusic(musicData.paused);
          setIsShowContinuePlayMusic(!musicData.paused);
        }
      }
    }
  }, [musicData, listMusicSuggest]);

  const menuItemList = [
    {
      id: 1,
      text: 'Sao chép link',
      action: e => {
        const originLocation = window.location.origin;
        navigator.clipboard.writeText(
          `${originLocation}/music_space/my_Playlist/${id}`
        );
        handleClose();
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Sao chép thành công'
        });
      },
      icon: <i className="fa-thin fa-link fa-lg"></i>
    },
    // {
    //   id: 2,
    //   text: 'Chia sẻ',
    //   action: () => {},
    //   icon: <i className="fa-thin fa-share fa-lg"></i>
    // },
    {
      id: 3,
      text: 'Chỉnh sửa playlist',
      action: () => {
        setOpenDialog(true);
        handleClose();
      },
      icon: <i className="fa-thin fa-pen"></i>
    },
    {
      id: 4,
      text: 'Xóa playlist',
      action: () => {
        setOpenDialogDelete(true);
        handleClose();
      },
      icon: <i className="fa-sharp fa-thin fa-trash"></i>
    }
  ];
  return (
    <Box>
      {isLoadingMusicPlayList ? (
        <LoadingDetailPlaylist />
      ) : showDataPlaylist[0]?.status !== 'approved' &&
        meInfo?.id !== showDataPlaylist[0]?.account?.id &&
        match.path === PATHS.MUSICSPACE_TRACK ? (
        <SocialEmptyLayout
          icon="fa-light fa-link"
          primaryText="Trang này không hiển thị"
          secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
bạn đang cố mở có chính xác không."
        />
      ) : (
        <Grid container spacing={3} sx={{ marginBottom: '100px' }}>
          <Grid item xs={12} lg={4}>
            <Box sx={{ position: 'sticky', top: 0 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={4} lg={12}>
                  <Box>
                    <CardMedia
                      component="img"
                      sx={{
                        width: '100%',
                        height: { lg: '300px', xs: '200px' },
                        objectFit: 'cover',
                        borderRadius: '8px'
                      }}
                      image={
                        detailAlbum?.banner?.preview_url ??
                        dataPlaylist?.banner?.preview_url ??
                        Emso
                      }
                      alt="Detail_Playlist"
                    />
                  </Box>
                </Grid>
                <Grid item xs={12} sm={8} lg={12}>
                  <Box
                    sx={{
                      textAlign: { lg: 'center', xs: 'center', sm: 'start' },
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      justifyContent: 'space-between'
                    }}
                  >
                    <Box>
                      <Typography
                        variant="h6"
                        gutterBottom
                        sx={{ wordBreak: 'break-all' }}
                      >
                        {detailAlbum?.name ?? dataPlaylist.name}
                      </Typography>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: {
                            lg: 'center',
                            xs: 'center',
                            sm: 'start'
                          },
                          alignItems: 'center',
                          fontSize: '12px',
                          color:
                            theme.palette.mode === 'dark'
                              ? 'hsla(0,0%,100%,0.5)'
                              : 'rgba(0,0,0,0.6)'
                        }}
                      >
                        Tạo bởi&nbsp;
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontSize: '12px',
                            color:
                              theme.palette.mode === 'dark' ? '' : '#32323d',
                            fontWeight: 500
                          }}
                          className={classes.lineClamp}
                        >
                          {isPatchTrack
                            ? showDataPlaylist[0]?.page_owner?.title
                            : detailAlbum?.account?.display_name ??
                              dataPlaylist?.account?.display_name}
                        </Typography>
                      </Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontSize: '12px',
                          color:
                            theme.palette.mode === 'dark'
                              ? 'hsla(0,0%,100%,0.5)'
                              : 'rgba(0,0,0,0.6)'
                        }}
                      >
                        Công khai
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: { xs: 'flex', lg: 'unset' },
                        marginTop: '16px',
                        justifyContent: { xs: 'center', sm: 'unset' }
                      }}
                    >
                      <Box>
                        {isShowPlayAutoMusic && isPlaylist && (
                          <Button
                            variant="contained"
                            sx={{
                              borderRadius: '20px',
                              backgroundColor: '#8D22C3',
                              color: '#fff',
                              '&:hover': {
                                backgroundColor: '#8D22C3',
                                filter: 'brightness(.9)'
                              }
                            }}
                            disabled={checkDisableBtn()}
                            onClick={onPlayAutoMusic}
                          >
                            <i
                              className="fa-solid fa-play"
                              style={{ paddingRight: '8px' }}
                            />
                            Phát ngẫu nhiên
                          </Button>
                        )}
                        {isShowPlayAllMusic && isPatchTrack && (
                          <Button
                            variant="contained"
                            sx={{
                              borderRadius: '20px',
                              backgroundColor: '#8D22C3',
                              color: '#fff',
                              '&:hover': {
                                backgroundColor: '#8D22C3',
                                filter: 'brightness(.9)'
                              }
                            }}
                            disabled={checkDisableBtn()}
                            onClick={onPlayAllMusic}
                          >
                            <i
                              className="fa-solid fa-play"
                              style={{ paddingRight: '8px' }}
                            />
                            Phát tất cả
                          </Button>
                        )}
                        {isShowPausePlayMusic && (
                          <Button
                            variant="contained"
                            sx={{
                              borderRadius: '20px',
                              backgroundColor: '#8D22C3',
                              color: '#fff',
                              '&:hover': {
                                backgroundColor: '#8D22C3',
                                filter: 'brightness(.9)'
                              }
                            }}
                            disabled={checkDisableBtn()}
                            onClick={onPausePlayMusic}
                          >
                            <i
                              className="fa-solid fa-pause"
                              style={{ paddingRight: '8px' }}
                            />
                            Tạm dừng
                          </Button>
                        )}
                        {isShowContinuePlayMusic && (
                          <Button
                            variant="contained"
                            sx={{
                              borderRadius: '20px',
                              backgroundColor: '#8D22C3',
                              color: '#fff',
                              '&:hover': {
                                backgroundColor: '#8D22C3',
                                filter: 'brightness(.9)'
                              }
                            }}
                            disabled={checkDisableBtn()}
                            onClick={onContinuePlayMusic}
                          >
                            <i
                              className="fa-solid fa-play"
                              style={{ paddingRight: '8px' }}
                            />
                            Tiếp tục phát
                          </Button>
                        )}
                      </Box>
                      {!isPatchTrack && isPlaylistCreator && (
                        <Box
                          sx={{
                            marginTop: { lg: '15px' },
                            marginLeft: { xs: '10px', lg: 'unset' }
                          }}
                        >
                          <IconButton
                            aria-label="delete"
                            sx={{
                              backgroundColor: open
                                ? theme.palette.action.selected
                                : 'rgba(0, 0, 0, 0.04)'
                            }}
                            onClick={handleClick}
                          >
                            <MoreHorizIcon />
                          </IconButton>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>
          <Grid item xs={12} lg={8}>
            {isPatchTrack ? (
              <Box sx={{ marginBottom: '48px' }}>
                <MusicTable
                  category={''}
                  type=""
                  item={showDataPlaylist}
                  setNoti={setNoti}
                  setOpenSnackbar={setOpenSnackbar}
                  listMusicSuggest={listMusicSuggest.filter(
                    el => el.id !== showDataPlaylist[0].id
                  )}
                />
                {showDataPlaylist.length > 0 && (
                  <Box>
                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: '14px',
                        lineHeight: '20px',
                        margin: '20px 0px 8px 0px',
                        fontWeight: 500
                      }}
                    >
                      Thông Tin
                    </Typography>
                    <Box sx={{ display: 'flex' }}>
                      <Box
                        sx={{
                          marginRight: '16px',
                          display: 'flex',
                          flexDirection: 'column',
                          gridGap: '8px',
                          minWidth: '96px'
                        }}
                      >
                        <Typography className={classes.labelInfo}>
                          Số bài hát
                        </Typography>
                        <Typography className={classes.labelInfo}>
                          Ngày phát hành
                        </Typography>
                        <Typography className={classes.labelInfo}>
                          Cung cấp bởi
                        </Typography>
                        <Typography className={classes.labelInfo}>
                          Mô tả bài hát
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          gridGap: '8px'
                        }}
                      >
                        <Typography
                          className={classes.labelInfo}
                          sx={{ fontWeight: 500 }}
                        >
                          {showDataPlaylist.length}
                        </Typography>
                        <Typography
                          className={classes.labelInfo}
                          sx={{ fontWeight: 500 }}
                        >
                          {formatDate(showDataPlaylist[0]?.media?.created_at)}
                        </Typography>
                        <Typography
                          className={classes.labelInfo}
                          sx={{ fontWeight: 500 }}
                        >
                          {showDataPlaylist[0].page_owner.title}
                        </Typography>
                        <Typography
                          className={classes.labelInfo}
                          sx={{ fontWeight: 500, wordBreak: 'break-word' }}
                        >
                          {showDataPlaylist[0]?.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                )}
              </Box>
            ) : (
              listMusic(showDataPlaylist)
            )}

            <Box>
              <Typography variant="h6" gutterBottom>
                Bài Hát Gợi Ý
              </Typography>

              <MusicTable
                category={''}
                type="musicPlaylistSuggest"
                item={listMusicSuggest.filter(
                  el =>
                    !showDataPlaylist?.some(item => item?.music?.id === el?.id)
                )}
                setNoti={setNoti}
                setOpenSnackbar={setOpenSnackbar}
                setNewDataAfterDelete={setListMusicSuggest}
              />
            </Box>
          </Grid>
        </Grid>
      )}
      {openDialog && (
        <DialogAddPlaylist
          open={openDialog}
          setOpen={setOpenDialog}
          dataPlaylist={detailAlbum === null ? dataPlaylist : detailAlbum}
          type="update"
          idPlaylist={id}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
        />
      )}
      {openDialogDelete && (
        <DialogConfirmDelete
          title="Xoá danh sách phát"
          text="Bạn có chắc chắn muốn danh sách phát này không?"
          open={openDialogDelete}
          handleClose={() => setOpenDialogDelete(false)}
          action={handleRemovePlaylist}
          labelButton="Xóa"
          loading={isLoadingDelete}
        />
      )}
      <Menu
        anchorEl={anchorEl}
        id="more"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
      >
        {menuItemList.map(item => (
          <MenuItem onClick={item.action} key={item.id}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            {item.text}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
