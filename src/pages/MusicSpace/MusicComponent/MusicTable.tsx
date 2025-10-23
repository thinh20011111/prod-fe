import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import {
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import musicGif from 'src/assets/images/music_equal.gif';
import { PATHS } from 'src/constants/paths';
import { buttonColor } from 'src/constants/styles';
import {
  actionMusic,
  activeMusic,
  getListMusic,
  isShowMiniAudio,
  randomMusic
} from 'src/store/action/socialMusicAction';
import MenuOption from './MenuOption';
import noData from 'src/assets/images/no-data.png';
import { limitText } from 'src/common/limitText';

const useStyles = makeStyles((theme: any) => ({
  rankTableBox: {
    borderRadius: 16,
    padding: '8px'
  },
  boxSong: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    position: 'relative'
  },
  itemSong: {
    width: '50px',
    height: '50px',
    marginRight: '10px',
    borderRadius: '8px',
    objectFit: 'cover'
  },
  truncateText: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    maxWidth: '30vw'
  },
  btnShowAll: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    marginTop: 20
  },
  showHover: {
    display: 'none'
  },
  bgHover: {
    '&:hover': {
      // backgroundColor: 'blue'
      '& .MuiBox-root': {
        opacity: 1
      }
    }
  },
  activeRow: {
    backgroundColor: theme.palette.action.selected,
    borderRadius: '6px'
  },
  textStatus: {
    fontSize: '14px !important',
    fontWeight: '500 !important'
  }
}));

interface Props {
  category?: any;
  item?: any;
  setNoti?: React.Dispatch<React.SetStateAction<any>>;
  setOpenSnackbar?: React.Dispatch<React.SetStateAction<boolean>>;
  type?: String;
  setNewDataAfterDelete?: React.Dispatch<React.SetStateAction<any>>;
  action?: any;
  listMusicSuggest?: any;
  isShowStatus?: boolean;
}

export default function MusicTable(props: Props) {
  const {
    category,
    item,
    setNoti,
    setOpenSnackbar,
    type,
    setNewDataAfterDelete,
    action,
    listMusicSuggest,
    isShowStatus = false
  } = props;

  const [flag, setflag] = React.useState(false);
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [activeItemTable, setActiveItemTable] = React.useState<any>(null);
  const open = Boolean(anchorEl);
  const [dataMusic, setDataMusic] = React.useState<null>(null);
  const [idMusic, setIdMusic] = React.useState<any>(null);
  const dispatch = useDispatch();
  const history = useHistory();
  const theme: any = useTheme();
  const match = useRouteMatch();
  const [isHover, setIsHover] = React.useState<any>({
    index: null,
    hover: false
  });
  const musicData = useSelector((state: any) => state.musicReducer);

  const activeItem = useSelector(
    (state: any) => state.musicReducer.activeMusic
  );

  React.useEffect(() => {
    if (
      musicData.activeMusic &&
      Object.keys(musicData.activeMusic).length > 0 &&
      item.some(el => el.id === musicData.activeMusic.id)
    ) {
      setActiveItemTable(musicData.activeMusic);
    } else {
      setActiveItemTable(null);
    }
  }, [musicData, item]);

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

  React.useEffect(() => {
    return () => {
      dispatch(randomMusic(true));
    };
  }, []);

  const renderStatus = item => {
    if (item.status === 'pending') {
      return (
        <Typography color="orange" className={classes.textStatus}>
          Đang chờ
        </Typography>
      );
    } else if (item.status === 'rejected') {
      return (
        <Typography color="red" className={classes.textStatus}>
          Từ chối
        </Typography>
      );
    } else if (item.status === 'locked') {
      return (
        <Typography color="red" className={classes.textStatus}>
          Vi phạm
        </Typography>
      );
    } else {
      return (
        <Typography color="green" className={classes.textStatus}>
          Đã phê duyệt
        </Typography>
      );
    }
  };

  const handleClickItem = (e, index) => {
    if (
      match.path === PATHS.PAGE_DETAIL ||
      match.path === PATHS.MARKETPLACE_SHOP
    ) {
      dispatch(isShowMiniAudio(true));
    }
    dispatch(activeMusic(e));
    //nếu chưa click lần nào sẽ là false  => chạy vào if
    if (!flag) {
      dispatch(
        getListMusic({
          data: listMusicSuggest ? item.concat(listMusicSuggest) : item,
          index: index,
          playAudio: true
        })
      );
      setflag(true); // set true
    }
    //đã click chạy vào else
    else {
      // nếu nhạc đang phát và nhạc vừa click giống nhau vào if
      if (activeItem?.id === e.id) {
        // đang phát
        if (musicData.paused) {
          dispatch(
            actionMusic({
              audioIndex: musicData.audioIndex,
              playAudio: false,
              paused: false
            })
          );
        }
        //đang tạm dừng
        else {
          dispatch(
            actionMusic({
              audioIndex: musicData.audioIndex,
              playAudio: true,
              paused: true
            })
          );
        }
      }
      // nếu nhạc đang phát và nhạc vừa click không giống nhau dispatch nhạc mới
      else {
        dispatch(
          getListMusic({
            data: listMusicSuggest ? item.concat(listMusicSuggest) : item,
            index: index,
            playAudio: true
          })
        );
      }
    }
  };
  return (
    <Box
      className={classes.rankTableBox}
      boxShadow={3}
      sx={{
        background:
          theme.palette.mode === 'dark'
            ? category === ''
              ? 'unset'
              : '#2D223F'
            : category === ''
            ? 'unset'
            : 'hsla(0,0%,100%,0.8)',
        boxShadow: 'unset'
      }}
    >
      {category !== '' ? (
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            padding: '0 0 10px 40px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#8D22C3',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            position: 'relative'
          }}
        >
          {category} <PlayCircleIcon sx={{ fontSize: 35, marginLeft: '5px' }} />
        </Typography>
      ) : null}
      <List
        style={{
          padding: '0px',
          borderBottom:
            category === ''
              ? theme.palette.mode === 'dark'
                ? '1px solid #292929'
                : '1px solid #E6E6E8'
              : 'unset'
        }}
      >
        {item && item.length > 0 ? (
          item.map((e: any, index: any) => {
            return (
              <ListItem
                key={index}
                disablePadding
                className={`${
                  activeItem?.id === e.id || (open && e.id === idMusic)
                    ? classes.activeRow
                    : ''
                }`}
                sx={{
                  position: 'relative',
                  '&:hover': {
                    '& .MuiBox-root': {
                      opacity: 1
                    }
                  }
                }}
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
                onClick={() => handleClickItem(e, index)}
              >
                <ListItemButton>
                  <ListItemIcon>
                    {activeItemTable?.id === e.id && musicData.paused ? (
                      <img src={musicGif} alt="svg" />
                    ) : (
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 900,
                          fontSize: 35,
                          color: 'rgba(74,144,226,0)',
                          WebkitTextStroke:
                            theme.palette.mode === 'dark'
                              ? '1.5px #868686'
                              : '1.5px #32323d'
                        }}
                      >
                        {index + 1}
                      </Typography>
                    )}
                  </ListItemIcon>
                  <Box
                    className={classes.boxSong}
                    onClick={() => handleClickItem(e, index)}
                  >
                    <Box
                      sx={{
                        opacity: 0,
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        zIndex: 1,
                        cursor: 'pointer'
                      }}
                    >
                      <Box
                        sx={{
                          width: '50px',
                          height: '50px',
                          background: 'rgba(0,0,0,0.4)',
                          borderRadius: '6px',
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center'
                        }}
                      >
                        <i
                          className="fa-solid fa-play"
                          style={{ color: '#fff' }}
                        ></i>
                      </Box>
                      {e.status !== 'approved' &&
                      match.path === PATHS.MUSICSPACE_TRACK ? null : (
                        <Box
                          onClick={event => {
                            event.stopPropagation();
                            setIdMusic(e.id);
                            setAnchorEl(event.currentTarget);
                            setDataMusic(e);
                          }}
                        >
                          <IconButton
                            aria-label="delete"
                            sx={{
                              '&:hover': {
                                backgroundColor: 'rgba(0, 0, 0, 0.04)'
                              }
                            }}
                          >
                            <i className="fa-regular fa-ellipsis"></i>
                          </IconButton>
                        </Box>
                      )}
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <img
                        src={e?.banner?.preview_url ?? e.img ?? logoEmso}
                        alt="preview_media"
                        className={classes.itemSong}
                      />
                      <ListItemText
                        sx={{
                          overflow: 'hidden',
                          maxWidth:
                            match.path === PATHS.MUSICSPACE_CHART
                              ? '280px'
                              : 'auto'
                        }}
                        primary={
                          <Typography
                            sx={{ fontWeight: 600 }}
                            variant="subtitle1"
                            className={classes.truncateText}
                          >
                            {limitText(e.name, 90)}
                          </Typography>
                        }
                        secondary={
                          <Box
                            sx={{
                              '&:hover': {
                                textDecoration: 'underline',
                                color: buttonColor.backgroundColor
                              }
                            }}
                            onClick={event => {
                              event.stopPropagation();
                              if (e?.page_owner) {
                                history.push(
                                  `/music_space/detail_artist/${e.page_owner?.id}/music`
                                );
                              }
                            }}
                          >
                            <span>{e.writer ?? e?.page_owner?.title}</span>
                          </Box>
                        }
                      />
                    </Box>
                    <Box sx={{ width: '90px' }}>
                      {isShowStatus &&
                        (isHover.hover && isHover.index === index
                          ? null
                          : renderStatus(e))}
                      {isHover.hover && isHover.index === index ? null : (
                        <Typography variant="subtitle2">
                          {e.time ??
                            convertNumberToMinutes(
                              e?.media?.meta?.original?.duration
                            )}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </ListItemButton>
              </ListItem>
            );
          })
        ) : (
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <img src={noData} alt="noData" height={200} />
          </Box>
        )}
      </List>

      {category !== '' ? (
        <Box className={classes.btnShowAll}>
          <Button
            sx={{
              borderRadius: 8,
              border:
                theme.palette.mode === 'dark'
                  ? '1px solid #fff'
                  : '1px solid #8D22C3',
              color: theme.palette.mode === 'dark' ? '#fff' : '#8D22C3',
              padding: '5px 10px'
            }}
            onClick={() => action && action()}
          >
            Xem tất cả
          </Button>
        </Box>
      ) : null}
      {anchorEl && (
        <MenuOption
          setAnchorEl={setAnchorEl}
          anchorEl={anchorEl}
          open={open}
          type={type}
          dataMusic={dataMusic}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          idMusic={idMusic}
          setNewDataAfterDelete={setNewDataAfterDelete}
        />
      )}
    </Box>
  );
}
