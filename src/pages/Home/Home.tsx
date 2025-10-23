import React, { Suspense, lazy } from 'react';
import { makeStyles, createStyles } from '@mui/styles';
import { Theme } from '@mui/material';
import Widgets from './Widgets/Widgets';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { PAGE_TYPE } from 'src/constants/pageType';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useDispatch, useSelector } from 'react-redux';
import { resetActivities } from 'src/store/action/socialPostAction';
import {
  getListFriendsSuccess,
  getListStatusFriendsSuccess
} from 'src/store/action/socialFriendsAction';
import { getFriendUser } from 'src/apis/socialUser';
import { getListUsers } from 'src/apis/socialChat.apis';
import _ from 'lodash';
const Feed = lazy(() => import('src/components/Feed/Index'));
const Welcome = lazy(() => import('src/pages/Welcome/index'));

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      rootRight: {
        maxWidth: 360,
        minWidth: 300,
        height: '100%',
        width: '20%'
      },
      coverWidgets: {
        position: 'fixed',
        right: 0,
        // marginRight: '5px',
        maxWidth: 360,
        minWidth: 300,
        height: '100%',
        width: '20%'
      },
      feed: {
        width: '60%',
        [theme.breakpoints.down('lg')]: {
          width: '78%'
        },
        [theme.breakpoints.down('xl')]: {
          maxWidth: 580
        },
        maxWidth: 680,
        margin: '0 auto',
        minHeight: 'calc(100vh - 60px) !important'
      }
    }),
  { index: 1 }
);

const Home = (props: any) => {
  const { refScroll } = props;
  const match = useRouteMatch();
  const classes = useStyles();
  const matches = useMediaQuery('(min-width:976px)');
  const matchesSub = useMediaQuery('(min-width:800px)');
  const dispatch = useDispatch();
  const meSelected = useSelector((state: any) => state.meReducer.info);
  const friends =
    useSelector((state: any) => state.socialFriendsReducer.listFriends) ?? [];
  let timeout;
  const [flag, setFlag] = React.useState(false);
  async function fetchListUser(friend) {
    try {
      const ids = friend.map(el => el.id).toString();
      const _response = await getListUsers(ids);
      dispatch(getListStatusFriendsSuccess(_response.data.users));
    } catch (error) {
      console.log('🚀 ~ fetchFriendUser ~ error:', error);
    }
  }
  const responsiveRedux = useSelector((state: any) => state?.scrollReducer);
  const { marginRight } = responsiveRedux || {};
  const timeoutRef = React.useRef<NodeJS.Timeout>();

  const handleScrollY = React.useCallback(() => {
    const currentPosition: any = window.scrollY;
    if (currentPosition) {
      sessionStorage.setItem('scrollPosition', currentPosition?.toString());
    }
  }, []);

  const restoreScrollPosition = React.useCallback(() => {
    const scrollPosition = parseInt(
      sessionStorage.getItem('scrollPosition') as any,
      10
    );

    if (!isNaN(scrollPosition)) {
      timeoutRef.current = setTimeout(() => {
        window.scrollTo({ top: scrollPosition });
      }, 100);
    }
  }, []);

  React.useEffect(() => {
    restoreScrollPosition();

    window?.addEventListener('scroll', handleScrollY);
    return () => {
      window?.removeEventListener('scroll', handleScrollY);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [handleScrollY, restoreScrollPosition]);

  React.useEffect(() => {
    return () => {
      dispatch(resetActivities());
    };
  }, []);

  React.useEffect(() => {
    if (meSelected?.id && friends.length > 0 && !flag) {
      setFlag(true);
      fetchListUser(friends);
    }
  }, [meSelected?.id, friends]);

  return (
    <>
      {Object.keys(match?.params).length >
      0 ? null : !meSelected.first_update_profile ? (
        <Welcome />
      ) : (
        <React.Fragment>
          <div
            className={classes.feed}
            style={
              !matches && matchesSub
                ? { width: '80%' }
                : !matchesSub
                ? { width: '100%' }
                : {}
            }
          >
            <Suspense fallback={<></>}>
              <Feed type={PAGE_TYPE.home} refScroll={refScroll} />
            </Suspense>
          </div>
          {matches && (
            <div className={classes.rootRight}>
              <div
                className={classes.coverWidgets}
                style={{ marginRight: marginRight }}
              >
                <Widgets />
              </div>
            </div>
          )}
        </React.Fragment>
      )}
    </>
  );
};

export default Home;
