import { Box, Typography } from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import iconPlaying from 'src/assets/images/icon-playing.gif';
import { buttonColor } from 'src/constants/styles';
import {
  actionMusic,
  getListMusic,
  activeMusic
} from 'src/store/action/socialMusicAction';

const useStyles: any = makeStyles((theme: any) =>
  createStyles({
    activeRow: {
      backgroundColor: theme.palette.action.selected,
      borderRadius: '6px'
    },
    showBackgroundActive: {
      display: 'flex',
      position: 'absolute',
      left: 10,
      transform: 'translateY(-50%)',
      justifyContent: 'center',
      alignItems: 'center',
      width: '60px',
      height: '60px',
      backgroundColor: 'rgba(0,0,0,0.4)',
      borderRadius: '4px',
      top: '45%'
    },
    showBackground: {
      position: 'absolute',
      transform: 'translateY(-50%)',
      margin: 'auto',
      opacity: 0,
      left: 10,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '60px',
      height: '60px',
      backgroundColor: 'rgba(0,0,0,0.4)',
      top: '50%'
    },
    showMoreAction: {
      opacity: 0,
      position: 'absolute',
      top: '50%',
      right: '20px',
      padding: '7px 10px',
      transform: 'translateY(-50%)',
      '&:hover': {
        background:
          theme.palette.mode === 'dark'
            ? 'hsla(0,0%,100%,0.1)'
            : 'rgba(0,0,0,0.1)',
        padding: '7px 10px',
        justifyContent: 'center',
        alignItem: 'center',
        borderRadius: '50%'
      }
    },
    showMoreActionActive: {
      position: 'absolute',
      top: '50%',
      right: '20px',
      padding: '7px 10px',
      transform: 'translateY(-50%)',
      opacity: 1
    },
    imageMusic: {
      width: '60px',
      height: '60px',
      objectFit: 'cover',
      borderRadius: '4px'
    },
    boxTitle: {
      paddingLeft: '8px',
      height: '60px',
      width: 'calc(100% - 110px)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    },
    lineClamp: {
      display: '-webkit-box',
      WebkitLineClamp: '1',
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
      overflowWrap: 'break-word'
    }
  })
);

interface CardMusic {
  el?: any;
  index?: any;
  arr?: any;
  type?: String;
  postSearchHistory?: any;
  setAnchorEl?: React.Dispatch<React.SetStateAction<any>> | any;
  setIdMusic?: React.Dispatch<React.SetStateAction<any>> | any;
  setDataMusic?: React.Dispatch<React.SetStateAction<any>> | any;
  flag?: boolean;
  setflag?: React.Dispatch<React.SetStateAction<boolean>>;
  open?: boolean;
}

export default function CardMusic(props: CardMusic) {
  const {
    el,
    index,
    arr,
    type,
    postSearchHistory,
    setAnchorEl,
    setIdMusic,
    setDataMusic,
    flag,
    setflag,
    open
  } = props;

  const classes: any = useStyles();
  const theme: any = useTheme();
  const [activeRow, setActiveRow] = useState(null);
  const history = useHistory();

  const musicData = useSelector((state: any) => state.musicReducer);

  const dispatch = useDispatch();

  useEffect(() => {
    if (
      musicData.activeMusic &&
      Object.keys(musicData.activeMusic).length > 0 &&
      el.id === musicData.activeMusic.id
    ) {
      setActiveRow(musicData.audioIndex);
    } else {
      setActiveRow(null);
    }
  }, [musicData.activeMusic, el]);

  const handleClickItem = index => {
    //nếu chưa click lần nào sẽ là false  => chạy vào if
    if (!flag) {
      dispatch(
        getListMusic({
          data: arr,
          index: index,
          playAudio: true
        })
      );
      setflag && setflag(true); // set true
    }
    //đã click chạy vào else
    else {
      // nếu nhạc đang phát và nhạc vừa click giống nhau vào if
      if (activeRow === musicData.audioIndex) {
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
            data: arr,
            index: index,
            playAudio: true
          })
        );
      }
    }
  };

  const handleRowClick = index => {
    setActiveRow(index);
  };

  const handleTimeMusic = time => {
    const currentTime: any = new Date();
    const inputTime: any = new Date(time);
    // Lấy ngày tháng năm hiện tại và ngày tháng năm của inputTime
    const currentDay = currentTime.getDate();
    const currentMonth = currentTime.getMonth();
    const currentYear = currentTime.getFullYear();

    const inputDay = inputTime.getDate();
    const inputMonth = inputTime.getMonth();
    const inputYear = inputTime.getFullYear();

    // Tính toán sự khác biệt giữa các ngày, tháng, năm
    const daysDiff = (currentTime - inputTime) / (1000 * 60 * 60 * 24);

    if (
      currentYear === inputYear &&
      currentMonth === inputMonth &&
      currentDay === inputDay
    ) {
      return 'Hôm nay';
    } else if (
      daysDiff < 2 &&
      (currentDay - inputDay === 1 ||
        (inputDay > currentDay && currentTime - inputTime >= 86400000))
    ) {
      return 'Hôm qua';
    } else if (daysDiff < 7) {
      return `${Math.floor(daysDiff)} ngày trước`;
    } else {
      const weeksDiff = Math.floor(daysDiff / 7);
      return `${weeksDiff} tuần trước`;
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        cursor: 'pointer',
        padding: '5px 10px',
        position: 'relative',
        width: '100%',
        height: '100%',
        '&:hover': {
          backgroundColor:
            theme.palette.mode === 'dark'
              ? 'hsla(0,0%,100%,0.1)'
              : 'rgba(0,0,0,0.05)',
          borderRadius: '8px',
          opacity: 1,
          '& .MuiBox-root': {
            opacity: 1
          }
        }
      }}
      className={`${
        activeRow === musicData.audioIndex || open ? classes.activeRow : ''
      }`}
      onClick={e => {
        if (type === 'searchPlaylist') {
          history.push(`/music_space/album/${el.id}`);
          postSearchHistory(el.name);
        } else if (type === 'searchMusic') {
          history.push(`/music_space/track/${el.id}`);
          postSearchHistory(el.name);
        } else {
          handleRowClick(index);
          handleClickItem(index);
          dispatch(activeMusic(el));
        }
      }}
      key={index}
    >
      <Box>
        <Box
          className={`${
            activeRow === musicData.audioIndex
              ? classes.showBackgroundActive
              : classes.showBackground
          }`}
        >
          {activeRow === musicData.audioIndex && musicData.playAudio ? (
            <img
              src={iconPlaying}
              alt="icon_playing"
              style={{ width: '18px', height: '18px' }}
            />
          ) : (
            <i className="fa-duotone fa-play" style={{ color: '#fff' }}></i>
          )}
        </Box>
        <Box
          className={
            open ? classes.showMoreActionActive : classes.showMoreAction
          }
          aria-controls="basic-menu"
          onClick={(event: any) => {
            // event.stopPropagation();
            setAnchorEl(event.currentTarget);
            setDataMusic(el);
            setIdMusic(el.id);
          }}
        >
          <i className="fa-solid fa-ellipsis fa-lg"></i>
        </Box>
      </Box>
      <Box>
        <img
          src={el?.banner?.preview_url ?? logoEmso}
          alt="preview_music"
          className={classes.imageMusic}
        />
      </Box>
      <Box className={classes.boxTitle}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 500
          }}
          className={classes.lineClamp}
        >
          {el.name}
        </Typography>
        <Box
          onClick={event => {
            event.stopPropagation();
            if (el?.page_owner) {
              history.push(`/page/${el.page_owner.id}/music`);
            }
          }}
          sx={{ width: 'fit-content' }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 350,
              fontSize: 12,
              lineHeight: '1rem',
              '&:hover': {
                textDecoration: 'underline',
                color: buttonColor.backgroundColor
              }
            }}
            className={classes.lineClamp}
            onClick={e => {
              e.stopPropagation();
              history.push(
                `/music_space/detail_artist/${el.page_owner?.id}/music`
              );
            }}
          >
            {type === 'searchPlaylist' ? 'Playlist •' : ''}{' '}
            {el?.page_owner?.title ?? el?.name}
          </Typography>
        </Box>
        {!type && el?.approval_time ? (
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 300,
              fontSize: 12,
              lineHeight: '1rem'
            }}
            className={classes.lineClamp}
          >
            {handleTimeMusic(el?.approval_time)}
          </Typography>
        ) : null}
      </Box>
    </Box>
  );
}
