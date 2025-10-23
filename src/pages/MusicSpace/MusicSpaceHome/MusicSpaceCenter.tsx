import { Box, Button, Grid, Typography } from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React, { useEffect, useState } from 'react';

import { TabContext, TabPanel } from '@mui/lab';

import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  getArtistApi,
  getListAlbumAdmin,
  getNewMusicApi,
  getTopAlbumApi,
  getTopMusicApi,
  getMusicChartApi
} from 'src/apis/SocialMusic.api';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import musicGif from 'src/assets/images/music_equal.gif';
import CarouselV3 from 'src/components/Carousel/CarouselV3';
import { buttonColor } from 'src/constants/styles';
import { handleTimeShow } from 'src/helpers/string';
import {
  actionMusic,
  activeMusic,
  getListMusic,
  getTopMusicAction,
  getMusicChartAction,
  resetMusicData
} from 'src/store/action/socialMusicAction';
import ArtistComponent from '../MusicComponent/ArtistComponent';
import CardMusic from '../MusicComponent/CardMusic';
import Chart from '../MusicComponent/Chart';
import LoadingCardSquare from '../MusicComponent/LoadingCardSquare';
import LoadingMPH from '../MusicComponent/LoadingMPH';
import MediaCard from '../MusicComponent/MediaCard';
import MenuOption from '../MusicComponent/MenuOption';
import emptyAlbum from 'src/assets/images/Music/no-data.png';

const useStyles = makeStyles((theme: any) =>
  createStyles({
    bgHome: {
      minHeight: '120vh'
    },
    Recently: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    txtAll: {
      display: 'flex',
      alignItems: 'center',
      color: '#ffffff80'
    },
    hiddenBox: {
      overflow: 'hidden',
      height: '265px'
    },
    root: {
      padding: '10px 0px !important'
    },
    card: {
      boxShadow: 'rgba(0, 0, 0, 0.1) 1px 0px 5px 0.4px !important',
      margin: '0px 2px 10px 2px'
    },
    titleCustom: {
      display: '-webkit-box',
      overflow: 'hidden',
      WebkitLineClamp: 1,
      WebkitBoxOrient: 'vertical',

      '&:hover': {
        cursor: 'pointer',
        color: '#9900EF'
      }
    },
    cardMedia: {
      position: 'relative',
      transition: 'transform 0.4s ease-in-out',
      '&:hover': {
        transform: 'scale(1.04)',
        cursor: 'pointer'
      }
    },
    cardIcon: {
      position: 'absolute',
      top: '40%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      opacity: 1,
      transition: 'opacity 0.2s ease-in-out',
      color: '#fff',
      width: '100%',
      display: 'flex',
      justifyContent: 'space-evenly',
      alignItems: 'center'
    },
    textBold: {
      fontSize: '20px !important',
      fontWeight: '600 !important',
      margin: '24px 0px 10px !important',
      padding: '15px 0px 15px 15px'
    },
    imageMusic: {
      width: '96%',
      height: '240px',
      objectFit: 'cover',
      borderRadius: '10px'
    },
    tab: {
      '& .MuiTabs-indicator': {
        backgroundColor: 'unset'
      },
      '& .MuiButtonBase-root': {
        border: '1px solid #E5E5E5',
        borderRadius: '50px',
        height: '30px',
        minHeight: 'unset',
        padding: '0px 20px',
        margin: '0px 10px',
        color: theme.palette.mode === 'dark' ? '#fff' : '#000'
      },
      '& .MuiButtonBase-root.Mui-selected': {
        background: '#9900EF',
        border: '1px solid #9900EF',
        color: '#fff'
      }
    },
    nameSinger: {
      display: '-webkit-box',
      overflow: 'hidden',

      WebkitBoxOrient: 'vertical'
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
    activeRow: {
      backgroundColor: theme.palette.action.selected,
      borderRadius: '6px'
    },
    activeEmsoChar: {
      background: 'hsla(0,0%,100%,.2) !important'
    },
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0, 0, 0, 0.5)',
      zIndex: 1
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
    boxListMusic: {
      display: 'flex',
      height: '164px',
      boxShadow: 'rgba(0, 0, 0, 0.1) 1px 0px 5px 0.4px',
      background:
        theme.palette.mode === 'dark' ? '#181818 ' : 'hsla(0,0%,100%,0.1) ',
      margin: '5px',
      borderRadius: '4px',
      cursor: 'pointer'
    },
    imageBanner: {
      width: '100%',
      height: '100%',
      maxHeight: '140px',
      objectFit: 'cover',
      margin: '15px 15px 10px 15px',
      borderRadius: '6px'
    },
    boxTitle: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '15px 10px 0px 20px',
      width: '100%',
      height: '100%'
    },
    textTitle: {
      fontWeight: '500 !important',
      display: '-webkit-box',
      overflow: 'hidden',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      lineHeight: '1.4rem',
      margin: '0 !important'
    },
    boxSubTitle: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    },
    titleMusic: {
      fontWeight: '900 !important',
      fontSize: '35px !important',
      paddingTop: '5px',
      color: 'transparent',
      WebkitTextStroke:
        theme.palette.mode === 'dark' ? '1px #868686' : '1px #C4AECD',
      marginRight: '15px'
    },
    lineClamp: {
      display: '-webkit-box',
      WebkitLineClamp: '1',
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    },
    boxChart: {
      display: 'flex',
      justifyContent: 'center',
      width: '100%'
    },
    boxList: {
      borderBottom: 1,
      borderColor: 'divider',
      display: 'flex',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'top'
    },
    buttonAll: {
      height: '30px',
      color: '#666666 !important',
      '&:hover': {
        background: 'unset',
        color: '#9900EF'
      }
    },
    boxData: {
      background: 'rgba(51,16,76,.95)',
      margin: '30px 0px 150px 0px',
      borderRadius: '8px',
      padding: '15px'
    },
    textChart: {
      background:
        'radial-gradient(50% 124.93% at 95.86% -10%,#3efad9 0,hsla(0,0%,100%,0) 100%),linear-gradient(91.56deg,#ff9357 1.54%,#9100ff 98.71%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      display: 'inline'
    },
    boxListItem: {
      display: 'flex',
      padding: '10px',
      borderRadius: '4px',
      margin: '15px 0px',
      cursor: 'pointer',
      '&: hover': {
        background: 'hsla(0,0%,100%,.2)!important'
      }
    },
    textItem: {
      padding: '5px 10px 0px 0px ',
      color: 'transparent',
      WebkitTextStroke: '1px #50ADA8'
    },
    imageBannerItem: {
      width: '60px',
      height: '60px',
      objectFit: 'cover',
      borderRadius: '4px'
    },
    boxTopMusic: {
      width: '100%',
      height: '60px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingLeft: '8px'
    },
    buttonMore: {
      border: '1px solid #fff',
      borderRadius: '30px',
      padding: '5px 15px',
      color: '#fff'
    },
    loaderAlbum: {
      width: '100% !important',
      height: '240px !important',
      borderRadius: '10px'
    }
  })
);

interface MusicSpaceCenter {
  setNoti?: React.Dispatch<React.SetStateAction<any>>;
  setOpenSnackbar: React.Dispatch<React.SetStateAction<boolean>>;
}

const MusicSpaceCenter: React.FC<MusicSpaceCenter> = props => {
  const { setNoti, setOpenSnackbar } = props;

  const classes = useStyles();

  const [value, setValue] = React.useState<any>('1');
  const theme: any = useTheme();
  const [listNewMusic, setListNewMusic] = React.useState<any>([]);
  const [listAlbumAdmin, setListAlbumAdmin] = React.useState<any>([]);
  const [listAlbum, setListAlbum] = useState<any>([]);
  const [listArtist, setListArtist] = useState<any>([]);
  const [loadingAlbum, setLoadingAlbum] = useState<boolean>(false);
  const [loadingArtist, setLoadingArtist] = useState<boolean>(false);
  const [listTopMusic, setListTopMusic] = React.useState<any>([]);
  const [newMusic, setNewMusic] = React.useState<any>([]);
  const [dataChart, setDataChart] = React.useState<any>([]);
  const [numberItem, setNumberItem] = React.useState<any>(0);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [dataMusic, setDataMusic] = React.useState<null>(null);
  const [activeEmsoChart, setActiveEmsoChart] = useState(null);
  const [idMusic, setIdMusic] = React.useState<any>(null);
  const [flag, setflag] = React.useState(false);
  const [flagChart, setflagChart] = React.useState(false);
  const open = Boolean(anchorEl);
  const history = useHistory();
  const dispatch = useDispatch();
  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 600) {
        setNumberItem(1);
      } else if (window.innerWidth > 600 && window.innerWidth < 900) {
        setNumberItem(2);
      } else if (window.innerWidth > 900 && window.innerWidth < 1000) {
        setNumberItem(3);
      } else if (window.innerWidth > 1000 && window.innerWidth < 1250) {
        setNumberItem(2);
      } else if (window.innerWidth > 1250) {
        setNumberItem(3);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const musicData = useSelector((state: any) => state.musicReducer);
  const musicFromDataChart = dataChart?.map(chart => chart.music).flat() || [];
  const handleClickItem = index => {
    //nếu chưa click lần nào sẽ là false  => chạy vào if
    if (!flagChart) {
      dispatch(
        getListMusic({
          data:
            musicFromDataChart?.length > 0
              ? musicFromDataChart
              : musicData.musicChart,
          index: index,
          playAudio: true
        })
      );
      setflagChart(true); // set true
    }
    //đã click chạy vào else
    else {
      // nếu nhạc đang phát và nhạc vừa click giống nhau vào if
      if (activeEmsoChart === index) {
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
            data:
              musicFromDataChart?.length > 0
                ? musicFromDataChart
                : musicData.musicChart,
            index: index,
            playAudio: true
          })
        );
      }
    }
  };
  const getTopMusic = async () => {
    try {
      let res: any = await getTopMusicApi({ limit: 10 });
      if (res.status === 200) {
        setListTopMusic(res.data);
        dispatch(getTopMusicAction(res.data));
      }
    } catch (error) {}
  };
  const getMusicChart = async () => {
    try {
      let res: any = await getMusicChartApi({ limit: 10 });
      if (res.status === 200) {
        setDataChart(res.data?.charts);
        dispatch(getMusicChartAction(res.data?.charts));
      }
    } catch (error) {}
  };
  React.useEffect(() => {
    if (musicData.listMusic && musicData.listMusic?.length > 0) {
      setNewMusic(musicData.listMusic.slice(0, 10));
    }
  }, [musicData.listMusic]);

  const getListAlbum = async () => {
    setLoadingAlbum(true);
    try {
      let res = await getTopAlbumApi({
        limit: 10,
        sort_by: 'views_count'
      });
      if (res.status === 200) {
        setListAlbum(res.data);
        setLoadingAlbum(false);
      }
    } catch (error) {
      setLoadingAlbum(false);
    }
  };

  const getArtist = async () => {
    try {
      setLoadingArtist(true);
      let res = await getArtistApi({
        limit: 5
      });
      if (res.status === 200) {
        setLoadingArtist(false);
        setListArtist(res.data);
      }
    } catch (error) {
      setLoadingArtist(false);
    }
  };

  const getNewMusic = async () => {
    try {
      let res = await getNewMusicApi({ limit: 12 });
      if (res.status === 200) setListNewMusic(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchListAlbumAdmin = async () => {
    setLoadingAlbum(true);
    let res = await getListAlbumAdmin();
    if (res.status === 200) {
      setListAlbumAdmin(res.data);
      setLoadingAlbum(false);
    }
  };

  useEffect(() => {
    getListAlbum();
    getArtist();
    fetchListAlbumAdmin();
    getNewMusic();
    getTopMusic();
    getMusicChart();
  }, []);

  useEffect(() => {
    if (
      musicData.activeMusic &&
      Object.keys(musicData.activeMusic).length > 0 &&
      musicData?.topMusic.some(el => el.id === musicData.activeMusic.id)
    ) {
      setActiveEmsoChart(
        musicData.topMusic.findIndex(el => el.id === musicData.activeMusic.id)
      );
    } else {
      setActiveEmsoChart(null);
    }
  }, [musicData]);

  React.useEffect(() => {
    return () => {
      dispatch(resetMusicData());
    };
  }, []);

  const renderItem = item => {
    return (
      <Box
        onClick={() => {
          history.push(
            `/music_space/album/${item.id}?album_admin=${item.name}`
          );
        }}
        sx={{ cursor: 'pointer' }}
      >
        <img
          src={item.banner.preview_url ?? item.banner.url ?? logoEmso}
          alt="image"
          className={classes.imageMusic}
          onError={(e: any) => (e.target.src = logoEmso)}
        />
      </Box>
    );
  };
  const renderBXH = (item, type, index) => {
    return (
      <Box
        className={classes.boxListMusic}
        onClick={() => {
          dispatch(
            getListMusic({
              data: listTopMusic,
              index,
              playAudio: true
            })
          );
          dispatch(activeMusic(item));
        }}
      >
        <Box>
          <img
            src={item?.banner?.preview_url ?? logoEmso}
            alt="banner_music"
            className={classes.imageBanner}
          />
        </Box>
        <Box className={classes.boxTitle}>
          <Box>
            <Typography
              variant="subtitle1"
              gutterBottom
              className={classes.textTitle}
            >
              {item?.name}
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 300,
                fontSize: 12,
                width: 'fit-content',
                '&:hover': {
                  textDecoration: 'underline',
                  color: buttonColor.backgroundColor
                }
              }}
              onClick={event => {
                event.stopPropagation();
                if (item?.page_owner) {
                  history.push(
                    `/music_space/detail_artist/${item.page_owner?.id}/music`
                  );
                }
              }}
            >
              {item?.page_owner?.title}
            </Typography>
          </Box>
          <Box className={classes.boxSubTitle}>
            <Typography variant="subtitle1" className={classes.titleMusic}>
              #{index + 1}
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: '12px'
              }}
              className={classes.lineClamp}
            >
              {' '}
              {handleTimeShow(item?.media?.created_at)}
            </Typography>
          </Box>
        </Box>
      </Box>
    );
  };

  const newSong = (music: any) => {
    return (
      <Box>
        <Grid container spacing={2}>
          {music.length > 0 ? (
            music.map((el: any, index: any) => {
              return (
                <Grid item xs={12} sm={6} lg={4} key={index}>
                  <CardMusic
                    el={el}
                    index={index}
                    arr={music}
                    setAnchorEl={setAnchorEl}
                    open={Boolean(anchorEl) && el.id === idMusic}
                    setDataMusic={setDataMusic}
                    setIdMusic={setIdMusic}
                    flag={flag}
                    setflag={setflag}
                  />
                </Grid>
              );
            })
          ) : (
            <Typography sx={{ width: '100%' }} align="center">
              Không có dữ liệu
            </Typography>
          )}
        </Grid>
      </Box>
    );
  };

  const renderData = () => {
    //tính %
    const totalCountMusicChart = dataChart.slice(0, 3).reduce((total, item) => {
      const totalHoursValue = item.hours.reduce((sum, hourItem) => {
        return sum + hourItem.value;
      }, 0);

      return total + totalHoursValue;
    }, 0);

    const roundedNumbers = dataChart.slice(0, 3).map(item => {
      const totalHoursValue = item.hours.reduce((sum, hourItem) => {
        return sum + hourItem.value;
      }, 0);

      return Math.round((totalHoursValue / totalCountMusicChart) * 100);
    });

    const roundedSum = roundedNumbers.reduce((acc, curr) => acc + curr, 0);

    roundedNumbers[roundedNumbers.length - 1] += 100 - roundedSum;

    return dataChart?.lenght > 0
      ? dataChart.slice(0, 3)
      : musicData.musicChart.slice(0, 3).map((el: any, index: any) => {
          const percentage = roundedNumbers[index];
          return (
            <Box
              key={index}
              sx={{
                backgroundColor:
                  activeEmsoChart === index ? 'hsla(0,0%,100%,.2) ' : '#4E296A'
              }}
              className={classes.boxListItem}
              onClick={() => {
                setActiveEmsoChart(index);
                handleClickItem(index);
                dispatch(activeMusic(el.music));
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 900,
                  fontSize: 30
                }}
                className={classes.textItem}
              >
                {musicData?.activeMusic?.id === el?.music?.id &&
                musicData.paused ? (
                  <img src={musicGif} alt="svg" />
                ) : (
                  index + 1
                )}
              </Typography>
              <Box>
                <img
                  src={el?.music?.banner?.preview_url ?? logoEmso}
                  alt="banner_music"
                  className={classes.imageBannerItem}
                />
              </Box>
              <Box className={classes.boxTopMusic}>
                <Box sx={{ width: '70%' }}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 500,
                      color: '#fff'
                    }}
                    className={classes.lineClamp}
                  >
                    {el?.music?.name}
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 400,
                      fontSize: 12,
                      color: 'hsla(0,0%,100%,.5)',
                      '&:hover': {
                        textDecoration: 'underline',
                        color: buttonColor.backgroundColor
                      }
                    }}
                    onClick={e => {
                      e.stopPropagation();
                      history.push(
                        `/music_space/detail_artist/${el?.music?.page_owner?.id}/music`
                      );
                    }}
                  >
                    {el?.music?.page_owner?.title}
                  </Typography>
                </Box>
                <Box sx={{ paddingLeft: '10px' }}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 700,
                      color: '#fff'
                    }}
                  >
                    {percentage}%
                  </Typography>
                </Box>
              </Box>
            </Box>
          );
        });
  };

  return (
    <>
      <Box>
        {loadingAlbum || listAlbumAdmin.length ? (
          <CarouselV3
            component={renderItem}
            slidesToShow={numberItem}
            slidesToScroll={numberItem}
            data={listAlbumAdmin || Array.from(Array(3).keys())}
          />
        ) : null}
      </Box>
      <Box>
        <Box className={classes.Recently}>
          <Typography variant="h5" gutterBottom className={classes.textBold}>
            Mới Phát Hành
          </Typography>
          <Button
            className={classes.buttonAll}
            onClick={() => {
              history.push('/music_space/new-release/song/vn');
            }}
            sx={{
              textTransform: 'none'
            }}
          >
            TẤT CẢ
            <i
              className="fa-solid fa-chevron-right"
              style={{ paddingLeft: '5px' }}
            ></i>
          </Button>
        </Box>
        <TabContext value={value}>
          <TabPanel value="1">{newSong(listNewMusic.slice(0, 12))}</TabPanel>
        </TabContext>
      </Box>
      <Box>
        {loadingAlbum ? (
          <LoadingCardSquare />
        ) : (
          !!listAlbum.length && (
            <>
              <Box className={classes.Recently}>
                <Typography
                  variant="h5"
                  gutterBottom
                  className={classes.textBold}
                >
                  Album Phổ Biến
                </Typography>
              </Box>
              <Box>
                <Grid container columns={24} spacing={2}>
                  {listAlbum.map((item: any, index: any) => (
                    <Grid
                      item
                      xs={12}
                      sm={8}
                      md={8}
                      lg={6}
                      xl={4.8}
                      key={index}
                    >
                      <MediaCard items={item} type="home" />
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </>
          )
        )}
        <Box>
          {loadingArtist ? (
            <LoadingCardSquare />
          ) : listArtist.length ? (
            <>
              <Box className={classes.Recently}>
                <Typography variant="h5" className={classes.textBold}>
                  Nghệ Sĩ Thịnh Hành
                </Typography>
                <Button
                  className={classes.buttonAll}
                  onClick={() => {
                    history.push('/music_space/artist');
                  }}
                  sx={{
                    textTransform: 'none'
                  }}
                >
                  TẤT CẢ
                  <i
                    className="fa-solid fa-chevron-right"
                    style={{ paddingLeft: '5px' }}
                  ></i>
                </Button>
              </Box>
              <Box sx={{ padding: '0px 15px' }}>
                <Grid container columns={24} spacing={2}>
                  {listArtist.length &&
                    listArtist.map((el: any, index: any) => (
                      <Grid
                        item
                        xs={12}
                        sm={8}
                        md={8}
                        lg={6}
                        xl={4.8}
                        key={index}
                      >
                        <ArtistComponent
                          artist={el}
                          type="home"
                          history={history}
                          theme={theme}
                        />
                      </Grid>
                    ))}
                </Grid>
              </Box>
            </>
          ) : null}
        </Box>
        <Box sx={{ marginTop: '20px' }}>
          {listTopMusic.length ? (
            <CarouselV3
              title="BXH Nhạc Mới"
              button="TẤT CẢ"
              action={() => {
                history.push('/music_space/new_chart');
              }}
              component={renderBXH}
              slidesToShow={numberItem}
              slidesToScroll={numberItem}
              data={listTopMusic}
            />
          ) : null}
        </Box>
        <Box className={classes.boxData}>
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              fontSize: 25,
              fontWeight: 700
            }}
            className={classes.textChart}
          >
            #emsochart
          </Typography>
          <Grid container direction="row-reverse" spacing={2}>
            {dataChart?.length ? (
              <Grid item xs={12} lg={8}>
                <Box>
                  <Chart data={dataChart} />
                </Box>
              </Grid>
            ) : null}
            {!!(dataChart?.length || musicData?.musicChart?.length) && (
              <Grid item xs={12} lg={4}>
                <Box>
                  {renderData()}
                  <Box className={classes.boxChart}>
                    <Button
                      onClick={() => {
                        history.push('/music_space/charts');
                        window.scrollTo(0, 0);
                      }}
                      className={classes.buttonMore}
                    >
                      Xem thêm
                    </Button>
                  </Box>
                </Box>
              </Grid>
            )}
            {!dataChart?.length && (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  position: 'relative'
                }}
              >
                <img src={emptyAlbum} alt="noData" height={200} />
                <Typography
                  color={'#fff'}
                  sx={{ position: 'absolute', top: '158px' }}
                >
                  Không có dữ liệu
                </Typography>
              </Box>
            )}
          </Grid>
        </Box>
      </Box>

      {open && (
        <MenuOption
          setAnchorEl={setAnchorEl}
          anchorEl={anchorEl}
          open={open}
          type="home"
          dataMusic={dataMusic}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          idMusic={idMusic}
          setNewDataAfterDelete={setNewMusic}
        />
      )}
    </>
  );
};

export default MusicSpaceCenter;
