import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import {
  Box,
  IconButton,
  ListItemText,
  Stack,
  Tab,
  Typography
} from '@mui/material';
import { tabsClasses } from '@mui/material/Tabs';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import UploadtedImage from 'src/assets/images/music_uploadted.png';
import musicGif from 'src/assets/images/music_equal.gif';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import LoadingCardSquare from './LoadingCardSquare';
import LoadingTable from './LoadingTable';
import MediaCard from './MediaCard';
import { buttonColor } from 'src/constants/styles';
import { limitText } from 'src/common/limitText';
import { useDispatch, useSelector } from 'react-redux';
import { actionMusic, activeMusic } from 'src/store/action/socialMusicAction';
import MenuOption from 'src/pages/MusicSpace/MusicComponent/MenuOption';

const useStyles = makeStyles((theme: any) =>
  createStyles({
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
        color: theme.palette.mode === 'dark' ? '#fff' : '#000',
        textTransform: 'none'
      },
      '& .MuiButtonBase-root.Mui-selected': {
        background: 'rgba(113, 101, 224, 0.1)',
        color: '#7165E0'
      }
    },
    noItem: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center'
    },
    boxMusic: {
      display: 'flex',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'top'
    },
    tabList: {
      '& .MuiButtonBase-root': {
        textTransform: 'none',
        color: theme.palette.mode === 'dark' ? '#fff' : '#000',
        fontSize: '16px'
      },
      '& .MuiButtonBase-root.Mui-selected': {
        color: theme.palette.mode === 'dark' ? '#fff' : '#000'
      },
      '& .MuiTabs-indicator': {
        backgroundColor: '#7165E0'
      }
    },
    activeRow: {
      backgroundColor: theme.palette.action.selected,
      borderRadius: '6px'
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
    textStatus: {
      fontSize: '14px !important',
      fontWeight: '500 !important'
    }
  })
);

interface MusicProps {
  listTabs: any[];
  listTabSong: any[];
  valueTab: string;
  typeTab: string;
  handleChange?: (event, newValue) => void;
  setNoti: () => void;
  setOpenSnackbar: () => void;
  apiData: any;
  styleTabPanel?: any;
  params?: any;
}
export default function MusicTabs(props: MusicProps) {
  const {
    listTabs,
    listTabSong,
    valueTab,
    typeTab,
    setNoti,
    setOpenSnackbar,
    handleChange,
    apiData,
    styleTabPanel
  } = props;
  const classes = useStyles();

  const dispatch = useDispatch();
  const musicData = useSelector((state: any) => state.musicReducer);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [dataMusic, setDataMusic] = React.useState<any>(null);
  const [valueTabMusic, setValueTabMusic] = React.useState<number>(0);
  const [musicCategoryId, setMusicCategoryId] = React.useState<
    number | undefined
  >(undefined);

  const [isHover, setIsHover] = React.useState<any>({
    index: null,
    hover: false
  });
  const [reLoadData, setReloadData] = React.useState<any>(1);

  const renderNoData = type => {
    return (
      <Stack spacing={2} className={classes.noItem}>
        <img src={UploadtedImage} alt="uploadted" style={{ width: '100px' }} />
        <Typography>
          {type === 'music'
            ? '  Chưa có bài hát tải lên trong thư viện cá nhân'
            : 'Chưa có album được tải lên trong thư viện cá nhân '}
        </Typography>
      </Stack>
    );
  };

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

  const handleChangeTabMusic = (
    event: React.SyntheticEvent,
    newValue: number
  ) => {
    setValueTabMusic(newValue);
    setMusicCategoryId(listTabSong.find((_, index) => index === newValue).id);
  };

  const handleClickItem = (music, index) => {
    dispatch(activeMusic(music));
    if (musicData.activeMusic?.id === music.id) {
      // đang phát => dừng
      if (musicData.paused) {
        dispatch(
          actionMusic({
            audioIndex: musicData.audioIndex,
            playAudio: false,
            paused: false
          })
        );
      }
      //đang tạm dừng => chạy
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
    // đổi nhạc
    else {
      dispatch(
        actionMusic({
          audioIndex: index,
          playAudio: true,
          paused: true
        })
      );
    }
  };

  const renderItem = album => {
    return (
      <MediaCard
        items={album}
        setNoti={setNoti}
        setOpenSnackbar={setOpenSnackbar}
      />
    );
  };

  return (
    <Box sx={{ width: '100%', typography: 'body1' }}>
      <TabContext value={valueTab}>
        {listTabs?.length > 0 && (
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <TabList
              onChange={handleChange}
              aria-label="lab API tabs example"
              className={classes.tabList}
            >
              {listTabs.map((item, index) => (
                <Tab label={item.label} value={item.value} key={index} />
              ))}
            </TabList>
          </Box>
        )}
        <TabPanel
          value={typeTab}
          sx={{ padding: '10px 0px', marginBottom: '40px', ...styleTabPanel }}
        >
          <TabContext value={valueTabMusic}>
            {listTabSong?.length ? (
              <Box
                className={classes.boxMusic}
                sx={{
                  flexGrow: 1
                }}
              >
                <TabList
                  onChange={handleChangeTabMusic}
                  className={classes.tab}
                  aria-label="lab API tabs example"
                  scrollButtons={true}
                  allowScrollButtonsMobile
                  variant="scrollable"
                  sx={{
                    [`& .${tabsClasses.scrollButtons}`]: {
                      '&.Mui-disabled': { opacity: 0.3 }
                    }
                  }}
                >
                  {listTabSong.map((el, index) => (
                    <Tab label={el.text} value={el.value} key={index} />
                  ))}
                </TabList>
              </Box>
            ) : null}
            <TabPanel value={valueTabMusic} sx={{ padding: '0px' }}>
              <Box>
                {valueTab === 'album' ? (
                  <SocialInfinityScroll
                    reLoadData={reLoadData}
                    key={valueTab}
                    renderItem={(album: any) => renderItem(album)}
                    typeLoadMore="page"
                    limit={10}
                    type="musicSpace"
                    apiGetData={apiData}
                    xs={6}
                    sm={4}
                    md={4}
                    lg={3}
                    xl={2.4}
                    styleRoot={{ boxSizing: 'border-box' }}
                    loader={<LoadingCardSquare />}
                    noData={renderNoData('album')}
                    params={
                      musicCategoryId
                        ? { music_category_id: musicCategoryId }
                        : {}
                    }
                  />
                ) : valueTab === 'song' ? (
                  <SocialInfinityScroll
                    reLoadData={reLoadData}
                    key={musicCategoryId}
                    renderItem={(music: any, index: any) => (
                      <Box
                        display={'flex'}
                        className={`${
                          musicData.activeMusic?.id === music.id
                            ? classes.activeRow
                            : ''
                        }`}
                        sx={{
                          position: 'relative',
                          '&:hover': {
                            color: buttonColor.backgroundColor,
                            backgroundColor: 'rgba(0, 0, 0, 0.04)'
                          }
                        }}
                        onMouseEnter={() => {
                          setIsHover({
                            index: index,
                            hover: true
                          });
                        }}
                        onMouseLeave={() => {
                          setIsHover({
                            index: null,
                            hover: false
                          });
                        }}
                        onClick={() => {
                          handleClickItem(music, index);
                        }}
                      >
                        <Box
                          minWidth={56}
                          display={'flex'}
                          justifyContent={'center'}
                          alignItems={'center'}
                        >
                          {musicData?.activeMusic?.id === music.id &&
                          musicData.paused ? (
                            <img src={musicGif} alt="svg" />
                          ) : (
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 900,
                                fontSize: 35,
                                color: 'rgba(74,144,226,0)',
                                WebkitTextStroke: '1.5px #32323d'
                              }}
                            >
                              {index + 1}
                            </Typography>
                          )}
                        </Box>
                        <Box
                          width={'100%'}
                          display={'flex'}
                          justifyContent={'space-between'}
                          alignItems={'center'}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <img
                              src={music?.banner?.preview_url ?? music?.img}
                              alt="preview_media"
                              className={classes.itemSong}
                            />
                            <ListItemText
                              sx={{
                                overflow: 'hidden',
                                maxWidth: '280px'
                              }}
                              primary={
                                <Typography
                                  sx={{ fontWeight: 600 }}
                                  variant="subtitle1"
                                  className={classes.truncateText}
                                >
                                  {limitText(music.name, 90)}
                                </Typography>
                              }
                              secondary={
                                <Box
                                  sx={{
                                    '&:hover': {
                                      // textDecoration: 'underline',
                                      color: buttonColor.backgroundColor
                                    }
                                  }}
                                >
                                  <span>
                                    {music?.writer ?? music?.page_owner?.title}
                                  </span>
                                </Box>
                              }
                            />
                          </Box>
                          <Box sx={{ width: '90px' }}>
                            {isHover.hover && isHover.index === index ? (
                              <Box
                                sx={{
                                  display: 'flex',
                                  justifyContent: 'right',
                                  marginRight: '15px',
                                  cursor: 'pointer'
                                }}
                                onClick={event => {
                                  event.stopPropagation();
                                  setAnchorEl(
                                    event.currentTarget.parentElement
                                  );
                                  setDataMusic(music);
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
                            ) : (
                              <>
                                <Typography
                                  color="red"
                                  className={classes.textStatus}
                                >
                                  {renderStatus(music)}
                                </Typography>
                                <Typography variant="subtitle2">
                                  {music.time ??
                                    convertNumberToMinutes(
                                      music?.media?.meta?.original?.duration
                                    )}
                                </Typography>
                              </>
                            )}
                          </Box>
                        </Box>
                      </Box>
                    )}
                    typeLoadMore="page"
                    limit={10}
                    type="music_upload"
                    apiGetData={apiData}
                    noData={renderNoData('music')}
                    styleRoot={{ boxSizing: 'border-box' }}
                    loader={<LoadingTable number={3} />}
                    params={
                      musicCategoryId
                        ? { music_category_id: musicCategoryId }
                        : {}
                    }
                  />
                ) : null}
              </Box>
            </TabPanel>
          </TabContext>
        </TabPanel>
      </TabContext>
      {anchorEl && dataMusic && (
        <MenuOption
          setAnchorEl={setAnchorEl}
          anchorEl={anchorEl}
          open={open}
          type={''}
          dataMusic={dataMusic}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          idMusic={dataMusic.id}
          setNewDataAfterDelete={() => {
            setReloadData(prev => prev + 1);
          }}
        />
      )}
    </Box>
  );
}
