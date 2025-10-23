import React from 'react';import FeedWatch from './FeedWatch';
import { makeStyles } from '@mui/styles';
import { Theme } from '@mui/material';
import { useRouteMatch } from 'react-router-dom';
import { PATHS } from 'src/constants/paths';

import WatchSaved from './WatchSaved';
import PageDetail from 'src/pages/Pages/PageDetail';
import { resetActivities } from 'src/store/action/socialPostAction';
import { useDispatch } from 'react-redux';
import WatchShow from './WatchShow';
import WatchDetailShow from './WatchDetailShow';
import LiveStream from '../LiveStream';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    width: '100%'
  }
}));

const Watch = () => {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();

  const renderComponent = () => {
    if (match.path === PATHS.WATCH_SHOW_DETAIL) {
      return <WatchDetailShow />;
    } else if (match.path === PATHS.WATCH) {
      switch (match.params.key) {
        case 'watch-save':
          return <WatchSaved />;
        case 'watch-live':
          return <LiveStream />;
        case 'watch-shows':
          return <WatchShow />;
        default:
          return (
            <div style={{ width: '95%', maxWidth: '820px' }}>
              <FeedWatch />
              <div style={{ height: 20 }}></div>
            </div>
          );
      }
    } else if (match.path === PATHS.WATCH_PAGE && match.params.id) {
      return <PageDetail typePage="watch" />;
    }
  };

  React.useEffect(() => {
    return () => {
      dispatch(resetActivities());
    };
  }, []);

  return <div className={classes.root}>{renderComponent()}</div>;
};

export default Watch;
