import { Box, Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';

import { PATHS } from 'src/constants/paths';
import useWindowDimensions from 'src/hooks/useSizeScreen';
import { resetActivities } from 'src/store/action/socialPostAction';
import FeedUserMoment from './FeedUserMoment';
import ListMoment from './ListMoment';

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
    width: '730px',
    padding: '20px 12px'
  },
  bodyLoading: {
    borderRadius: '10px',
    marginTop: '15px'
  }
}));

const Moment = () => {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const { width } = useWindowDimensions();
  const resetActivity = React.useCallback(
    () => dispatch(resetActivities()),
    [dispatch]
  );

  React.useEffect(() => {
    return () => {
      resetActivity();
    };
  }, []);

  React.useEffect(() => {
    // Cuộn lên đầu trang khi component được render
    window.scrollTo(0, 0);
  }, []);

  const renderComponent = () => {
    switch (match.path) {
      case PATHS.MOMENT:
        return <ListMoment />;

      case PATHS.MOMENT_USER:
        return (
          <div className={classes.wrapPageHashtag}>
            <FeedUserMoment width={width} />
          </div>
        );
    }
  };

  return (
    <Box
      className={classes.root}
      sx={{ backgroundColor: 'background.primary' }}
    >
      {renderComponent()}
    </Box>
  );
};

export default Moment;
