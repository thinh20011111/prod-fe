import { Box, Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React, { Dispatch, SetStateAction } from 'react';
import { useHistory } from 'react-router-dom';
import { getListTopLives } from 'src/apis/socialLive';
import VideoPlayer from 'src/components/VideoPlayer/WatchPlayer';
import emptyStream from 'src/assets/images/empty-stream.png';

const useStyles = makeStyles((theme: any) =>
  createStyles({
    boxList: {
      position: 'relative',
      cursor: 'pointer'
    },

    itemFlex: {
      display: 'flex',
      alignItems: 'center'
    },
    lineClamp: {
      display: '-webkit-box',
      WebkitLineClamp: '2',
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    },
    boxListLive: {
      width: '100%',
      margin: '0 auto'
    },
    boxVideo: {
      padding: '0px '
    },
    wrapEmptyStream: {
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      margin: '30px 0'
    },
    wrapEmptyLive: {
      width: '100%',
      height: '90vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    },
    emptyImage: {
      width: '280px',
      height: '175px'
    },
    emptyTitle: {
      color: theme.palette.mode === 'dark' ? '#fff' : '#000'
    }
  })
);

interface Props {
  renderCarousel: (item1, item2, item3, item4) => void;
  renderCarouselLive: (item1, item2) => void;
  setOpenPreview: Dispatch<SetStateAction<boolean>>;
  setLiveSelected: Dispatch<SetStateAction<any>>;
  renderVideo: any;
  listLiveFollow: any;
  listLiveSells: any;
  listLiveGames: any;
  renderLoadingVideo: () => void;
}

const LiveStreamHome = (props: Props) => {
  const {
    renderCarousel,
    renderCarouselLive,
    setOpenPreview,
    setLiveSelected,
    renderVideo,
    listLiveFollow,
    listLiveSells,
    listLiveGames,
    renderLoadingVideo
  } = props;
  const classes = useStyles();
  const history = useHistory();
  const [listTopLive, setListTopLive] = React.useState<any>([]);
  const [loadingLive, setLoadingLive] = React.useState<boolean>(true);

  const listTopLiveStreams = async () => {
    let res = await getListTopLives();
    if (res.status === 200) {
      setListTopLive(res.data);
      setLoadingLive(false);
    }
  };

  React.useEffect(() => {
    listTopLiveStreams();
  }, []);

  const renderListLive = item => {
    return (
      <Box
        className={classes.boxList}
        onClick={() => {
          setLiveSelected(item);
          history.push(
            `/live/detail/${item?.id}?host=${item?.account?.username}`
          );
        }}
      >
        <VideoPlayer
          video={item?.media_attachments[0]}
          videoPost={item}
          typePage="preview-watch"
          autoPlay={true}
        />
      </Box>
    );
  };

  return (
    <>
      {loadingLive ? (
        renderLoadingVideo()
      ) : !listLiveFollow.length &&
        !listLiveSells.length &&
        !listLiveGames.length ? (
        <Box className={classes.wrapEmptyLive}>
          <Box>
            <img
              src={emptyStream}
              alt="empty stream"
              className={classes.emptyImage}
            />
          </Box>
        </Box>
      ) : (
        <>
          {listTopLive.length ? (
            <Box className={classes.boxListLive}>
              {renderCarouselLive(listTopLive, renderListLive)}
            </Box>
          ) : null}
          <>
            {listLiveFollow && listLiveFollow.length > 0 ? (
              <Box className={classes.boxVideo}>
                {renderCarousel(
                  listLiveFollow,
                  renderVideo,
                  'Video của người phát trực tiếp đã theo dõi',
                  'follow'
                )}
              </Box>
            ) : (
              <Box sx={{ margin: '30px 0' }}>
                <Typography
                  fontSize={20}
                  fontWeight={500}
                  className={classes.emptyTitle}
                >
                  Video của người phát trực tiếp đã theo dõi
                </Typography>
                <Box className={classes.wrapEmptyStream}>
                  <Box>
                    <img
                      src={emptyStream}
                      alt="empty stream"
                      className={classes.emptyImage}
                    />
                  </Box>
                </Box>
              </Box>
            )}
            {listLiveSells && listLiveSells.length > 0 ? (
              <Box className={classes.boxVideo}>
                {renderCarousel(
                  listLiveSells,
                  renderVideo,
                  ' Video trực tiếp bán hàng',
                  'sell'
                )}
              </Box>
            ) : (
              <Box sx={{ margin: '30px 0' }}>
                <Typography
                  fontSize={20}
                  fontWeight={500}
                  className={classes.emptyTitle}
                >
                  Video trực tiếp bán hàng
                </Typography>
                <Box className={classes.wrapEmptyStream}>
                  <Box>
                    <img
                      src={emptyStream}
                      alt="empty stream"
                      className={classes.emptyImage}
                    />
                  </Box>
                </Box>
              </Box>
            )}
            {listLiveGames && listLiveGames?.length > 0 ? (
              <Box className={classes.boxVideo}>
                {renderCarousel(
                  listLiveGames,
                  renderVideo,
                  'Video trực tiếp chơi game',
                  'game'
                )}
              </Box>
            ) : (
              <Box sx={{ margin: '30px 0' }}>
                <Typography
                  fontSize={20}
                  fontWeight={500}
                  className={classes.emptyTitle}
                >
                  Video trực tiếp chơi game
                </Typography>
                <Box className={classes.wrapEmptyStream}>
                  <Box>
                    <img
                      src={emptyStream}
                      alt="empty stream"
                      className={classes.emptyImage}
                    />
                  </Box>
                </Box>
              </Box>
            )}
          </>
        </>
      )}
    </>
  );
};

export default LiveStreamHome;
