import { Box, Grid, Typography, CardHeader, Card, Skeleton } from '@mui/material';import { useTheme } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { getPlaylistApi } from 'src/apis/SocialMusic.api';
import { detailAlbum } from 'src/store/action/socialMusicAction';
import DialogAddPlaylist from '../MusicComponent/DialogAddPlaylist';
import LoadingCardSquare from '../MusicComponent/LoadingCardSquare';
import Emso from 'src/assets/images/logoEmso/logoEmso.png';
import InfiniteScroll from 'react-infinite-scroll-component';
import { createStyles, makeStyles } from '@mui/styles';
import offersBackground from 'src/assets/images/offers_background.png';
const useStyles = makeStyles(() => createStyles({
  cardBox: {
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'column',
    borderRadius: '10px',
    borderColor: '#ced0d3 !important',
    padding: '30px 10px',
    width: '100%',
    margin: '20px 0px'
  },
  boxLoader: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: '-10px'
  },
  boxNodata: {
    backgroundColor: 'background.primary',
    borderRadius: 10,
    width: '100%',
    padding: '10px',
    margin: '20px 0px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
}))
export default function MyPlaylist(props) {
  const { setNoti, setOpenSnackbar } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const history = useHistory();
  const dispatch = useDispatch();
  const [openDialog, setOpenDialog] = React.useState<boolean>(false);
  const [isLoadingPlaylist, setIsLoadingPlaylist] =
    React.useState<boolean>(false);
  const [dataPlaylist, setDataPlaylist] = useState<any>([]);
  const [page, setPage] = React.useState(1);
  const [hasMore, setHasMore] = React.useState(true);
  const getPlaylist = async (pageNum) => {
    setIsLoadingPlaylist(true);
    try {
      let res = await getPlaylistApi({limit: 10, page: pageNum});
      if (res.status === 200) {
        setDataPlaylist((prevData) => [...prevData, ...res.data]);
        // Nếu số lượng dữ liệu nhận được ít hơn limit, dừng tải thêm dữ liệu
        if (res.data.length < 10) {
          setHasMore(false);
        }
        setIsLoadingPlaylist(false);
      }
    } catch (error) {
      console.log(error);
      setIsLoadingPlaylist(false);
    }
  };
  useEffect(() => {
    getPlaylist(page);
  }, [page]);
  const fetchMoreData = () => {
    if (hasMore) {
      setPage(prevPage => prevPage + 1);
    }
  };
  const userSkeleton = (
    <Card className={classes.cardBox}>
      <Box className={classes.boxLoader}>
        <CardHeader
          avatar={
            <Skeleton
              animation="wave"
              variant="circular"
              width={60}
              height={60}
            />
          }
          title={<Skeleton animation="wave" height={20} width={250} />}
          subheader={<Skeleton animation="wave" height={20} width={350} />}
        />
      </Box>
    </Card>
  );
  return (
    <Box sx={{ marginBottom: '90px' }}>
      {isLoadingPlaylist && page === 1 ? (
        <LoadingCardSquare />
      ) : (
          <InfiniteScroll
            dataLength={dataPlaylist.length}
            next={fetchMoreData}
            hasMore={hasMore}
            loader={userSkeleton}
            scrollThreshold={0.8}
            endMessage={
              <Box className={classes.boxNodata}>
                <div style={{ marginRight: '20px' }}>
                  <Typography style={{ fontSize: 20 }}>
                    <b>Không còn dữ liệu!</b>
                  </Typography>
                </div>
                <img
                  alt="image"
                  src={offersBackground}
                  style={{ width: '50px' }}
                />
              </Box>
            }
          >
            <Grid container spacing={4}>
              <Grid item xs={6} sm={4} md={4} lg={3}>
                <Box
                  sx={{
                    boxShadow: 'rgba(0, 0, 0, 0.1) 1px 0px 5px 0.4px',
                    width: '100%',
                    paddingBottom:
                      dataPlaylist.length <= 0 ? 'calc(100% + 10px)' : null,
                    boxSizing: 'border-box',
                    borderRadius: '4px',
                    border:
                      theme.palette.mode === 'dark'
                        ? '1px solid #353535 '
                        : '1px solid #E5E5E5',
                    cursor: 'pointer',
                    position: 'relative',
                    height: '100%'
                  }}
                  onClick={() => {
                    setOpenDialog(true);
                  }}
                >
                  <i
                    className="fa-thin fa-circle-plus"
                    style={{
                      fontSize: '3rem',
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)'
                    }}
                  ></i>
                </Box>
              </Grid> 
              {dataPlaylist?.map((el: any, index: any) => (
                <Grid item xs={6} sm={4} md={4} lg={3} key={index}>
                  <Box
                    sx={{
                      boxShadow: 'rgba(0, 0, 0, 0.1) 1px 0px 5px 0.4px !important',
                      background: theme.palette.mode === 'dark' ? '#181818 !important' : 'hsla(0,0%,100%,0.1) !important',
                      cursor: 'pointer',
                      padding: '10px',
                      borderRadius: '8px',
                      height: '100%',
                      '&:hover': {
                        background: theme.palette.mode === 'dark' ? '#282828' : 'unset'
                      }
                    }}
                    onClick={() => {
                      history.push(`/music_space/my_Playlist/${el.id}`);
                      dispatch(detailAlbum(el));
                    }}
                  >
                    <Box
                      sx={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'center',
                        transition: 'transform 0.4s ease-in-out',
                        '&:hover': {
                          transform: 'scale(1.04)',
                          cursor: 'pointer'
                        }
                      }}
                    >
                      <img
                        src={el?.banner?.preview_url ?? Emso}
                        alt=""
                        style={{
                          width: '100%',
                          height: '180px',
                          objectFit: 'cover',
                          borderRadius: '6px'
                        }}
                      />
                    </Box>
                    <Box sx={{ marginTop: '10px' }}>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        sx={{
                          fontWeight: 'bold',
                          textTransform: 'capitalize'
                        }}
                        noWrap
                      >
                        {el.name}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        sx={{
                          fontSize: 12,
                          fontWeight: 200,
                          textTransform: 'none'
                        }}
                        noWrap
                      >
                        {el.account.display_name}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </InfiniteScroll>
      )}

      {openDialog && (
        <DialogAddPlaylist
          open={openDialog}
          setOpen={setOpenDialog}
          setDataPlaylist={setDataPlaylist}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
        />
      )}
    </Box>
  );
}
