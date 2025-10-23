import { Box, Skeleton, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React, { useCallback } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useRouteMatch } from 'react-router-dom';
import { PATHS } from 'src/constants/paths';
import useWindowDimensions from 'src/hooks/useSizeScreen';
import {
  getPostRequestAction,
  resetActivities,
  updateIdsWatchHistory
} from 'src/store/action/socialPostAction';
import MomentItem from './MomentItem';
import DialogPreviewPost from 'src/components/Dialog/DialogPreviewPost';
import { postWatchHistoriesApi } from 'src/apis/socialPost.api';

const _ = require('lodash');

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center'
  },
  wrapFeed: {
    maxWidth: '924px',
    margin: '20px 0px'
  },
  wrapPageHashtag: {
    width: '100%'
  },
  wrapLoading: {
    marginTop: '20px',
    display: 'flex',
    gap: '10px',
    minWidth: '600px',
    padding: '20px 12px'
  },
  bodyLoading: {
    borderRadius: '10px',
    marginTop: '15px'
  }
}));

const ListMoment = () => {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const location = useLocation();
  let activities =
    useSelector((state: any) => {
      return state.socialPostReducer.activities;
    }) || [];
  let hasMore = useSelector((state: any) => {
    return state.socialPostReducer?.hasMore;
  });

  const [tempViewedPostIds, setTempViewedPostIds] = React.useState<string[]>(
    []
  );
  const tempViewedPostIdsRef = React.useRef<string[]>();
  tempViewedPostIdsRef.current = tempViewedPostIds;

  const { width } = useWindowDimensions();
  const [muted, setMuted] = React.useState<any>(false);
  const [openMediaPost, setOpenMediaPost] = React.useState(false);
  const [indexMedia, setIndexMedia] = React.useState(0);

  const resetActivity = React.useCallback(() => {
    dispatch(resetActivities());
  }, [dispatch]);

  const [feedKey, setFeedKey] = React.useState<string | null>(null);

  React.useEffect(() => {
    // random feed_key
    const randomFeedKey = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, '0');
    setFeedKey(randomFeedKey);
  }, []);

  const loadActivity = React.useCallback(
    (maxId, type) => {
      if (feedKey) {
        dispatch(
          getPostRequestAction(
            {
              feed_key: feedKey,
              max_id: maxId,
              limit: 3
            },
            type === 'video-follow' ? 'moment' : 'discover-moment',
            window.location.href
          )
        );
      }
    },
    [dispatch, window.location.href, match.path, feedKey]
  );

  const funcLoad = (type = null) => {
    let postLast: any = [...activities].pop();
    let maxId = postLast?.score ?? postLast?.id;
    loadActivity(maxId, type);
    // Nếu mảng lớn hơn 10
  };

  const resetTempViewedPostIds = () => {
    if (
      tempViewedPostIdsRef.current &&
      tempViewedPostIdsRef.current.length > 0
    ) {
      setTempViewedPostIds([]);
      callApiWatchHistory(tempViewedPostIdsRef.current);
    }
  };

  React.useEffect(() => {
    return () => {
      resetActivity();
      resetTempViewedPostIds();
    };
  }, []);

  React.useEffect(() => {
    if (match.path !== PATHS.MOMENT) return;
    if (match.params.key === 'video-live') {
      resetActivity();
    } else {
      if (feedKey) {
        resetTempViewedPostIds();
        loadActivity(null, match.params.key);
      }
    }
  }, [match.params.key, match.path, feedKey]);

  React.useEffect(() => {
    // Cuộn lên đầu trang khi component được render
    window.scrollTo(0, 0);
  }, []);

  const callApiWatchHistory = async (data: any) => {
    postWatchHistoriesApi({
      action_type: 'impressions',
      status_ids: data
    });
  };

  React.useEffect(() => {
    if (tempViewedPostIds.length > 0) {
      if (tempViewedPostIds.length % 10 === 0) {
        setTempViewedPostIds([]);
        callApiWatchHistory(tempViewedPostIds);
      }
    }
  }, [tempViewedPostIds]);

  const MomentLoading = () => {
    return (
      <Box className={classes.wrapLoading}>
        <Skeleton variant="circular" width={56} height={56} />
        <Box className={classes.wrapPageHashtag}>
          <Skeleton width="40%" />
          <Skeleton width="60%" />
          <Skeleton
            variant="rectangular"
            className={classes.bodyLoading}
            width="50%"
            height={600}
          />
        </Box>
      </Box>
    );
  };
  const selectMomentCallback = useCallback(
    index => {
      setIndexMedia(index);
      setOpenMediaPost(true);
    },
    [] // No dependencies since setIndexMedia is constant
  );
  const setMutedCallback = useCallback(
    (value: boolean) => {
      setMuted(value);
    },
    [] // No dependencies since setMuted is constant
  );

  const updatePostInview = useCallback((postId: string) => {
    setTempViewedPostIds(prevTempViewedPostIds => {
      if (!prevTempViewedPostIds.includes(postId)) {
        return [...prevTempViewedPostIds, postId];
      }
      return prevTempViewedPostIds;
    });
  }, []);

  return (
    <Box
      className={classes.root}
      sx={{ backgroundColor: 'background.primary' }}
    >
      <InfiniteScroll
        dataLength={activities.length}
        next={() => {
          activities.length && funcLoad(match.params.key);
        }}
        hasMore={hasMore}
        loader={<MomentLoading />}
        style={{
          overflow: 'hidden',
          width:
            match.path === PATHS.MOMENT || width < 1000
              ? '100%'
              : 'calc(100vw - 377px)'
        }}
        scrollThreshold={0.85}
      >
        <div className={classes.wrapFeed}>
          {!activities.length ? (
            hasMore ? (
              <MomentLoading />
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
                Chưa có bài viết nào
              </Typography>
            )
          ) : null}
          {activities?.map((moment: any, index) => {
            return (
              moment.post_type == 'moment' && ( // Check trong trường hợp activities từ feed khác chưa kịp reset
                <MomentItem
                  key={moment.id}
                  moment={moment}
                  setMuted={setMutedCallback}
                  muted={muted}
                  index={index}
                  selectMoment={selectMomentCallback}
                  updatePostInview={updatePostInview}
                  openMediaPost={openMediaPost}
                />
              )
            );
          })}
        </div>
        <DialogPreviewPost
          open={openMediaPost}
          setOpen={setOpenMediaPost}
          indexMedia={indexMedia}
          post={activities[indexMedia]}
          setIndexMedia={setIndexMedia}
          type={'media_detail'}
        />
      </InfiniteScroll>
    </Box>
  );
};

export default ListMoment;
