import React from 'react';
import { makeStyles } from '@mui/styles';
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  Skeleton,
  Theme,
  Typography
} from '@mui/material';
import InfiniteScroll from 'react-infinite-scroll-component';
import SocialPost from 'src/components/SocialPost';
import { useDispatch, useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import { PATHS } from 'src/constants/paths';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

import {
  getPostRequestAction,
  resetActivities
} from 'src/store/action/socialPostAction';
import { boxShadow } from 'src/constants/styles';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: '100%'
  },
  wrapLoading: {
    width: '820px',
    marginTop: '20px',
    alignSelf: 'center',
    ...boxShadow
  },
  wrapMediaLoading: {
    height: '40vh !important'
  }
}));

const FeedWatch = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const match: any = useRouteMatch();
  let activities =
    useSelector((state: any) => {
      return state.socialPostReducer.activities;
    }) || [];
  let hasMore = useSelector((state: any) => {
    return state.socialPostReducer?.hasMore;
  });
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [feedKey, setFeedKey] = React.useState<string | null>(null);

  React.useEffect(() => {
    // random feed_key
    const randomFeedKey = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, '0');
    setFeedKey(randomFeedKey);
  }, []);

  const loadActivity = React.useCallback(
    maxId => {
      if (match.path === PATHS.WATCH) {
        if (feedKey) {
          dispatch(
            getPostRequestAction(
              {
                feed_key: feedKey,
                max_id: maxId,
                limit: 2
              },
              !match.params.key ? 'watch-discover' : match.params.key,
              window.location.href
            )
          );
        }
      }
    },
    [dispatch, match.params.key, match.path, feedKey]
  );

  const resetActivity = React.useCallback(
    () => dispatch(resetActivities()),
    [dispatch]
  );

  const funcLoad = () => {
    let postLast = [...activities].pop();
    let maxId = postLast?.score;
    loadActivity(maxId);
  };

  React.useEffect(() => {
    return () => {
      resetActivity();
    };
  }, []);

  React.useEffect(() => {
    if (feedKey) {
      loadActivity(null);
    }
  }, [match.params.key, match.path, feedKey]);

  return (
    <div className={classes.root}>
      {!activities.length && !hasMore && (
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
      )}
      <InfiniteScroll
        dataLength={activities.length}
        next={funcLoad}
        hasMore={hasMore}
        loader={
          <Card className={classes.wrapLoading}>
            <CardHeader
              avatar={
                <Skeleton
                  animation="wave"
                  variant="circular"
                  width={40}
                  height={40}
                />
              }
              title={<Skeleton animation="wave" height={20} width="80%" />}
              subheader={<Skeleton animation="wave" height={20} width="40%" />}
            />
            {
              <Skeleton
                className={classes.wrapMediaLoading}
                animation="wave"
                variant="rectangular"
              />
            }
            <CardContent>
              <React.Fragment>
                <Skeleton
                  animation="wave"
                  height={20}
                  style={{ marginBottom: 6 }}
                />
                <Skeleton animation="wave" height={20} width="80%" />
              </React.Fragment>
            </CardContent>
          </Card>
        }
        style={{ overflow: 'hidden' }}
        scrollThreshold={0.75}
      >
        <div>
          {activities.length
            ? activities.map((el: any) => {
                const ref: any = React.createRef();

                const handleClick = () =>
                  ref.current.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                  });

                return (
                  <Grid ref={ref}>
                    <SocialPost
                      key={el.id}
                      post={el}
                      type="watch"
                      offset={window.innerHeight / 2}
                      setNoti={setNoti}
                      setOpenSnackbar={setOpenSnackbar}
                      scrollToTop={handleClick}
                    />
                  </Grid>
                );
              })
            : null}
        </div>
      </InfiniteScroll>
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti.code}
        message={noti.message}
      />
    </div>
  );
};

export default FeedWatch;
