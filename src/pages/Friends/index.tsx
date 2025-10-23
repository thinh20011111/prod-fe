import React from 'react';
import { makeStyles, useTheme } from '@mui/styles';
import { Typography, Theme } from '@mui/material';
import { useRouteMatch } from 'react-router-dom';

import User from 'src/pages/User/User';
import Feed from 'src/components/Feed/Index';

const useStyles = makeStyles((theme: Theme) => ({
  feed: {
    width: '60%',
    margin: '0 auto',
    maxWidth: 680,
    minHeight: 'calc(100vh - 60px) !important'
  },
  textPage: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column'
  }
}));
const Friends = () => {
  const match: any = useRouteMatch();
  const classes = useStyles();
  const theme: any = useTheme();

  return (
    <div style={{ width: '100%' }}>
      {match?.params?.userId ? (
        <User type={match?.params?.keyFriend} />
      ) : !match?.params?.keyFriend ? (
        <div className={classes.feed}>
          <Feed type="friend-discover" />
        </div>
      ) : (
        <div className={classes.textPage}>
          <Typography
            style={{
              fontSize: 20,
              color: theme.palette.mode === 'dark' ? '#e4e6eb' : '#65676b',
              fontWeight: 500,
              paddingTop: '20px'
            }}
          >
            Chọn bạn bè để xem trang cá nhân
          </Typography>
        </div>
      )}
    </div>
  );
};

export default Friends;
