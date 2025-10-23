import React from 'react';
import { useDispatch } from 'react-redux';
import { useRouteMatch, useHistory } from 'react-router-dom';
import { makeStyles } from '@mui/styles';
import {
  Grid,
  Typography,
  Link,
  Box,
  CircularProgress,
  Skeleton
} from '@mui/material';
import InfiniteScroll from 'react-infinite-scroll-component';

import _, { max } from 'lodash';
import {
  getListPostTagApi,
  getListWatchShowFriend,
  getListWatchShows
} from 'src/apis/socialPost.api';

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%',
    height: '100%'
  },
  wrapVideo: {
    width: '100%',
    borderRadius: 5,
    objectFit: 'cover',
    objectPosition: 'center',
    height: 260
  },
  wrapHashtag: {
    display: 'flex',
    alignItems: 'center',
    height: '120px',
    minWidth: 500,
    backgroundColor: theme.palette.background.secondary,
    boxShadow: '0px 1px 2px rgb(0, 0, 0, 0.1)'
  },
  wrapIcon: {
    width: 120,
    height: 120,
    borderRadius: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapInforHashtag: {
    marginLeft: 15
  },
  wrapContent: {
    padding: '0px 20px 20px 20px'
  },
  gridItem: {
    paddingLeft: '12px !important',
    '&:hover': {
      cursor: 'pointer'
    }
  }
}));

const WatchShow = () => {
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const history = useHistory();
  const classes = useStyles();
  const { key, idUser } = match.params;
  const [userInfor, setUserInfor] = React.useState<any>('');
  const [watchShowFriend, setWatchShowFriend] = React.useState<any>([]);
  const [listWatchShow, setListWatchShow] = React.useState<any>([]);
  const [hasMore, setHasMore] = React.useState(true);
  const [loadingWatchShow, setLoadingWatchShow] = React.useState<boolean>(true);
  const [timestamp, setTimestamp] = React.useState(Date.now());
  async function getListWatchFriendShow() {
    try {
      let res = await getListWatchShowFriend();
      if (res.status === 200) {
        setWatchShowFriend(res.data);
      }
    } catch (error) {}
  }
  async function getListWatchShow(maxId = null, source: any = null) {
    try {
      // let response;
      setLoadingWatchShow(true);
      // let response = await getListPostTagApi('football', params);
      let response = await getListWatchShows();
      if (response.status === 200) {
        setLoadingWatchShow(false);

        if (response.data.length) {
          setListWatchShow(prev => [...prev, ...response.data]);
        } else {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.log(error);
      setLoadingWatchShow(false);
    }
  }
  const funcLoad = () => {
    let mediaLast = [...listWatchShow].pop();
    let maxId = mediaLast?.id;

    if (listWatchShow?.length) {
      getListWatchShow(maxId);
    }
  };

  React.useEffect(() => {
    getListWatchShow();
    getListWatchFriendShow();
  }, []);
  const renderWatchShow = (item: any, index: any) => {
    return (
      <Grid
        onMouseEnter={() => {}}
        onMouseLeave={() => {}}
        className={classes.gridItem}
        style={{ flexDirection: 'column' }}
        key={index}
        item
        sm={6}
        md={3}
        lg={2.4}
        xl={1.7143}
      >
        <div
          style={{ position: 'relative' }}
          onClick={() => {
            history.push(`/watch/watch-show/${item.id}`);
          }}
        >
          {/* {isHover && (
            <video
              style={{ position: 'absolute', top: 0, left: 0, zIndex: 8 }}
              autoPlay
              muted
              className={classes.wrapVideo}
              src={
                typePage === 'moment-user'
                  ? item.url
                  : postMoment?.media_attachments?.[0]?.url
              }
            ></video>
          )} */}

          <img
            alt=""
            className={classes.wrapVideo}
            src={item?.banner_url}
          ></img>
        </div>
      </Grid>
    );
  };

  return (
    <Box className={classes.root}>
      {watchShowFriend?.length > 0 ? (
        <>
          <Box>
            <Typography
              sx={{
                margin: '20px',
                color: 'text.secondary',
                fontSize: 20,
                fontWeight: 700
              }}
            >
              Chương trình bạn đang theo dõi
            </Typography>
          </Box>
          <div className={classes.wrapContent}>
            <Grid container spacing={1}>
              {watchShowFriend?.map((item: any, index) =>
                renderWatchShow(item, index)
              )}
            </Grid>
          </div>
        </>
      ) : null}
      <Box>
        <Typography
          sx={{
            margin: '20px',
            color: 'text.secondary',
            fontSize: 20,
            fontWeight: 700
          }}
        >
          Danh sách Chương trình
        </Typography>
      </Box>
      <div className={classes.wrapContent}>
        {listWatchShow?.length > 0 ? (
          <Grid container spacing={1}>
            {listWatchShow?.map((item: any, index) =>
              renderWatchShow(item, index)
            )}
          </Grid>
        ) : // </InfiniteScroll>
        loadingWatchShow ? (
          <Grid container spacing={2}>
            {Array.from(new Array(21)).map((item, index) => (
              <Grid key={index} item sm={6} md={3} lg={2.4} xl={1.7143}>
                <Skeleton
                  variant="rectangular"
                  height={260}
                  sx={{ borderRadius: '4px' }}
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography
            style={{
              margin: 20,
              color: '#65676b',
              fontSize: 20,
              fontWeight: 700,
              textAlign: 'center'
            }}
          >
            Không có video nào về nội dung này
          </Typography>
        )}
      </div>
    </Box>
  );
};

export default WatchShow;
