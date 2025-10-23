import {
  Box,
  Hidden,
  IconButton,
  ListItemIcon,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useParams } from 'react-router-dom';
import {
  getAlbumMusicApi,
  getDetailAlbumAdmin,
  getDetailAlbumApi
} from 'src/apis/SocialMusic.api';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import {
  actionMusic,
  activeMusic,
  getListMusic
} from 'src/store/action/socialMusicAction';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import MenuOption from '../MusicComponent/MenuOption';
import { buttonColor } from 'src/constants/styles';
import InfiniteScroll from 'react-infinite-scroll-component';
import musicGif from 'src/assets/images/music_equal.gif';

const useStyles = makeStyles((theme: any) => ({
  boxPlayList: {
    width: '100%',
    minHeight: '100vh'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    padding: '50px 60px 0px 60px'
  },
  ListSong: {
    display: 'grid',
    padding: '20px 60px 0px 60px',
    position: 'relative'
  },
  listIcon: {
    margin: 15,
    display: 'flex',
    alignItems: 'center'
  },
  songImg: {
    display: 'flex',
    alignItems: 'center'
  },
  noData: {
    width: '100%',
    maxWidth: '1500px',
    margin: 'auto',
    height: '250px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '20px'
  },
  boxAlbum: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0
  },
  imageAlbum: {
    width: 232,
    height: 232,
    objectFit: 'cover',
    borderRadius: '6px'
  },
  logoEmso: {
    width: '20px',
    height: '20px',
    objectFit: 'cover',
    borderRadius: '50%'
  },
  imageItem: {
    width: 40,
    height: 40,
    marginRight: 10,
    borderRadius: 8,
    objectFit: 'cover'
  },
  activeRow: {
    backgroundColor: theme.palette.action.selected
  }
}));
export default function DetailAlbum(props) {
  const { setNoti, setOpenSnackbar } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const history = useHistory();
  const { id } = useParams() as any;
  const matches = useMediaQuery('(max-width:600px)');
  const [detailAlbum, setDetailAlbum] = useState<any>({});
  const [listMusic, setListMusic] = React.useState<any>([]);
  const [isHover, setIsHover] = React.useState<any>({
    index: null,
    hover: false
  });
  const [isStart, setIsStart] = useState(false);
  const [flag, setflag] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [dataMusic, setDataMusic] = React.useState<null>(null);
  const [idMusic, setIdMusic] = React.useState<any>(null);
  const dispatch = useDispatch();
  const [openEmpty, setOpenEmpty] = React.useState<boolean>(false);
  const [hasMore, setHasMore] = React.useState<boolean>(false);
  const [page, setPage] = useState(1);

  const activeItem = useSelector(
    (state: any) => state.musicReducer.activeMusic
  );
  const musicData = useSelector((state: any) => state.musicReducer);
  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();

  let typeDetail: any = query.get('album_admin');

  const funcLoad = async () => {
    const nextPage = page + 1;
    const newAlbums = await getAlbumMusicApi({ page: nextPage, limit: 10 }, id);
    if (newAlbums?.data?.length === 0) {
      setHasMore(false);
    } else {
      setListMusic(prevPosts => [...prevPosts, ...newAlbums?.data]);
      setPage(nextPage);
      setHasMore(newAlbums?.data?.length === 10);
    }
  };

  const getMusicAlbum = async () => {
    try {
      const res = await getAlbumMusicApi({ page: 1, limit: 10 }, id);
      if (res.status === 200) {
        setListMusic(res.data);
        setHasMore(res.data?.length === 10);
      }
    } catch (error) {
      console.log(error);
      setOpenEmpty(true);
    }
  };

  const getDetailAlbum = async () => {
    try {
      let res = await getDetailAlbumApi(id);
      if (res.status === 200) {
        setDetailAlbum(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchDetailAlbumAdmin = async () => {
    let res = await getDetailAlbumAdmin(id);
    if (res.status === 200) {
      setDetailAlbum(res.data);
    }
  };

  useEffect(() => {
    if (typeDetail) {
      fetchDetailAlbumAdmin();
    } else {
      getDetailAlbum();
    }
  }, []);

  useEffect(() => {
    getMusicAlbum();
  }, []);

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
  const handleClickItem = (e, index) => {
    dispatch(activeMusic(e));

    //nếu chưa click lần nào sẽ là false  => chạy vào if
    if (!flag) {
      dispatch(
        getListMusic({
          data: listMusic,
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
            data: listMusic,
            index: index,
            playAudio: true
          })
        );
      }
    }
  };

  const renderIconPlay = () => {
    if (
      musicData.paused &&
      listMusic.some(music => music.id === musicData.activeMusic?.id)
    ) {
      return (
        <i
          className="fa-duotone fa-circle-pause fa-2xl"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            //stop album
            dispatch(
              actionMusic({
                audioIndex: musicData.audioIndex,
                playAudio: false,
                paused: false
              })
            );
          }}
        ></i>
      );
    } else {
      return (
        <i
          className="fa-duotone fa-circle-play fa-2xl"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            if (!isStart) {
              //start album
              setIsStart(true);
              dispatch(
                getListMusic({
                  data: listMusic,
                  index: 0,
                  playAudio: true
                })
              );
              dispatch(activeMusic(listMusic[0]));
            }
            if (isStart) {
              //continue album
              dispatch(
                actionMusic({
                  audioIndex: musicData.audioIndex,
                  playAudio: true,
                  paused: true
                })
              );
            }
          }}
        ></i>
      );
    }
  };

  return (
    <Box className={classes.boxPlayList}>
      <Box
        className={classes.header}
        sx={{
          flexDirection: matches ? 'column' : 'row',
          backgroundColor:
            theme.palette.mode === 'dark'
              ? detailAlbum?.music_category?.color
              : null
        }}
      >
        <Box
          sx={{
            background:
              theme.palette.mode === 'dark'
                ? '-webkit-gradient(linear,left top,left bottom,from(transparent),to(rgba(0,0,0,.5)))'
                : null
          }}
          className={classes.boxAlbum}
        ></Box>
        <Box>
          <img
            src={detailAlbum?.banner?.preview_url ?? logoEmso}
            alt="album"
            className={classes.imageAlbum}
            onError={(e: any) => (e.target.src = logoEmso)}
          />
        </Box>
        <Hidden smDown>
          <Box sx={{ marginLeft: 5, zIndex: 5 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
              Album
            </Typography>
            <Typography
              variant="h2"
              sx={{ fontWeight: 'bold', wordBreak: 'break-all' }}
            >
              {detailAlbum?.name}
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <img src={logoEmso} alt="logoEmso" className={classes.logoEmso} />
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 'bold', marginLeft: 1 }}
              >
                {detailAlbum.views_count} lượt nghe {detailAlbum.musics_count}{' '}
                bài hát
              </Typography>
            </Box>
            <Typography sx={{ wordBreak: 'break-word' }}>
              {detailAlbum?.description}
            </Typography>
          </Box>
        </Hidden>
      </Box>
      <Box
        className={classes.ListSong}
        sx={{
          background:
            theme.palette.mode === 'dark'
              ? detailAlbum?.music_category?.color
              : null,
          backgroundImage:
            theme.palette.mode === 'dark'
              ? '-webkit-gradient(linear,left top,left bottom,from(rgba(0,0,0,0.6)),to(#121212))'
              : null
        }}
      >
        {listMusic.length > 0 ? (
          <div>
            <Box className={classes.listIcon}>{renderIconPlay()}</Box>
            <InfiniteScroll
              dataLength={listMusic.length}
              next={funcLoad}
              hasMore={hasMore}
              loader={''}
            >
              <TableContainer
                component={Paper}
                sx={{
                  background: 'rgba(0,0,0,0)',
                  border: 'none',
                  padding: '0px 0px 150px 0px'
                }}
              >
                <Table aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <TableCell width={'10px'}>#</TableCell>
                      <TableCell>Bài hát</TableCell>

                      <TableCell align="right">
                        <i className="fa-solid fa-clock"></i>
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {listMusic.map((row, index) => (
                      <TableRow
                        key={row.id}
                        sx={{
                          '&:last-child td, &:last-child th': { border: 0 },
                          cursor: 'pointer'
                        }}
                        className={` ${
                          activeItem?.id === row?.id ||
                          (open && row.id === idMusic)
                            ? classes.activeRow
                            : ''
                        }`}
                        hover
                        onClick={() => handleClickItem(row, index)}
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
                      >
                        <TableCell align="center">
                          <ListItemIcon>
                            {activeItem?.id === row.id && musicData.paused ? (
                              <img src={musicGif} alt="svg" />
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: '16px',
                                  fontWeight: '500'
                                }}
                              >
                                {index + 1}
                              </Typography>
                            )}
                          </ListItemIcon>
                        </TableCell>
                        <TableCell component="th" scope="row">
                          <Box className={classes.songImg}>
                            <Box sx={{ position: 'relative' }}>
                              <img
                                src={row?.banner?.preview_url ?? logoEmso}
                                alt="preview_image"
                                className={classes.imageItem}
                              />
                            </Box>

                            <Box>
                              <Typography
                                variant="subtitle1"
                                sx={{
                                  fontWeight: 600,
                                  lineHeight: '0.95rem'
                                }}
                              >
                                {row.name}
                              </Typography>
                              <Typography
                                sx={{
                                  fontWeight: 350,
                                  '&:hover': {
                                    textDecoration: 'underline',
                                    color: buttonColor.backgroundColor
                                  }
                                }}
                                onClick={e => {
                                  e.stopPropagation();
                                  history.push(
                                    `/music_space/detail_artist/${row.page_owner?.id}/music`
                                  );
                                }}
                              >
                                {row.page_owner?.title}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>

                        <TableCell
                          align="right"
                          onClick={event => {
                            event.stopPropagation();
                            setIdMusic(row.id);
                            setAnchorEl(event.currentTarget);
                            setDataMusic(row);
                          }}
                        >
                          {isHover.hover && isHover.index === index ? (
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
                          ) : (
                            convertNumberToMinutes(
                              row.media.meta.original.duration
                            )
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </InfiniteScroll>
          </div>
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
            Không có bài hát nào trong Album của bạn
          </Box>
        )}
      </Box>
      {anchorEl && (
        <MenuOption
          setAnchorEl={setAnchorEl}
          anchorEl={anchorEl}
          open={open}
          type="home"
          dataMusic={dataMusic}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          idMusic={idMusic}
          setNewDataAfterDelete={setListMusic}
        />
      )}

      {openEmpty && (
        <SocialEmptyLayout
          icon="fa-light fa-file-lock"
          primaryText="Bạn hiện không xem được nội dung này"
          secondaryText="Lỗi này thường do chủ sở hữu chỉ chia sẻ nội dung với một nhóm nhỏ,
        thay đổi người được xem hoặc đã xóa nội dung."
        />
      )}
    </Box>
  );
}
