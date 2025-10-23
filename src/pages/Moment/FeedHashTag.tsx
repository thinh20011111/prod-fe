import React from 'react';
import { makeStyles } from '@mui/styles';
import {
  Theme,
  Grid,
  Typography,
  CircularProgress,
  Box,
  Skeleton
} from '@mui/material';
import { shortenLargeNumber } from 'src/common/number';
import VideoCardHashTag from './VideoCardHashTag';
import InfiniteScroll from 'react-infinite-scroll-component';
import { getListPostTagApi } from 'src/apis/socialPost.api';
const _ = require('lodash');
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: '100%',
    height: '100%'
  },
  wrapHashtag: {
    display: 'flex',
    alignItems: 'center',
    height: 120,
    minWidth: 500,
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
    padding: 20
  },
  noContent: {
    margin: 20,
    color: '#65676b !important',
    fontSize: '20px !important',
    fontWeight: '700 !important'
  }
}));

const FeedHashTag = props => {
  const {
    listContentHashtag,
    hashtag,
    loadingHashtag,
    setLoadingHashtag,
    setListContentHashtag
  } = props;
  const [hasMore, setHasMore] = React.useState(true);
  const classes = useStyles();

  async function getMediaInfo(maxId = null, source: any = null) {
    try {
      setLoadingHashtag(true);
      let params = {
        media_type: 'video',
        limit: 21,
        max_id: maxId,
        post_type: 'moment'
      };
      let response = await getListPostTagApi(hashtag, params);
      if (response.status === 200) {
        setLoadingHashtag(false);
        if (response.data.data.length) {
          setListContentHashtag((prev: any) => ({
            ...response.data,
            data: _.uniqBy([...prev.data, ...response.data.data], 'id')
          }));
        } else {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.log(error);
      setLoadingHashtag(false);
    }
  }
  const funcLoad = () => {
    let mediaLast = [...listContentHashtag?.data].pop();
    let maxId = mediaLast?.id;

    if (listContentHashtag?.data.length) {
      getMediaInfo(maxId);
    }
  };

  const renderLoader = () => {
    return (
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
    );
  };

  return (
    <div className={classes.root}>
      <div className={classes.wrapHashtag}>
        <div className={classes.wrapIcon}>
          <i className="fa-light fa-hashtag fa-4x"></i>
        </div>
        <div className={classes.wrapInforHashtag}>
          <Typography style={{ fontSize: 22, fontWeight: 700 }}>
            {hashtag}
          </Typography>
          <Typography style={{ fontSize: 17, color: '#65676b' }}>
            {shortenLargeNumber(listContentHashtag.meta?.total ?? 0)} video
          </Typography>
        </div>
      </div>
      <div className={classes.wrapContent}>
        <InfiniteScroll
          dataLength={listContentHashtag.data?.length}
          next={funcLoad}
          hasMore={hasMore}
          loader={renderLoader()}
          style={{
            overflow: 'hidden',
            width: '100%'
          }}
          scrollThreshold={0.7}
        >
          {listContentHashtag.data.length ? (
            <Grid container spacing={1}>
              {listContentHashtag.data?.map((item: any, index) => (
                <VideoCardHashTag
                  key={index}
                  item={item}
                  index={index}
                  listMoments={listContentHashtag.data}
                />
              ))}
            </Grid>
          ) : !hasMore && !listContentHashtag.data.length ? (
            <Typography className={classes.noContent} textAlign={'center'}>
              Không có video nào về nội dung này
            </Typography>
          ) : null}
        </InfiniteScroll>
      </div>
    </div>
  );
};

export default FeedHashTag;
