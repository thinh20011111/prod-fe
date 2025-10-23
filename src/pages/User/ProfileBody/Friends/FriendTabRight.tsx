import React from 'react';
import { useSelector } from 'react-redux';
import { makeStyles, createStyles } from '@mui/styles';
import { Grid, Theme, Typography, Button, Box, Skeleton } from '@mui/material';
import { Link } from 'react-router-dom';
import { boxShadow, buttonColor } from 'src/constants/styles';
import avatar_default from 'src/assets/images/avatar_default.jpg';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      cardRoot: {
        margin: '20px 0px 15px 0px',
        borderRadius: '10px !important',
        ...boxShadow,
        border: '0px !important',
        padding: 10
      },
      listRoot: { width: '100%' },
      typography: {
        margin: 10,
        marginBottom: 0,
        fontWeight: 'bold'
      },
      listItem: {
        padding: '0 16px'
      },
      textSecondary: {
        width: '110px',
        fontSize: '13px !important',
        color: '#65676b'
      },
      typographyFriend: {
        display: 'flex',
        width: '100%',
        fontSize: '17px!important',
        color: '#65676b!important',
        marginBottom: '12px!important'
      },
      textShowAllFriend: {
        textTransform: 'none',
        fontSize: '17px'
      }
    }),
  { index: 1 }
);

function FriendTabRight(props) {
  const classes = useStyles();
  const { itemData, action, mutualFriend, isLoading } = props;
  const userInfo = useSelector((state: any) => state.userReducer.infor);
  return (
    <>
      {isLoading ? (
        <Box
          className={classes.cardRoot}
          sx={{ backgroundColor: 'background.primary' }}
          id="friend_tab_right"
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: '5px'
            }}
          >
            <Skeleton variant="text" sx={{ width: '100px', height: '35px' }} />
            <Skeleton variant="text" sx={{ width: '130px', height: '30px' }} />
          </Box>
          <Skeleton variant="text" sx={{ width: '110px', height: '30px' }} />
          <Grid container spacing={1}>
            {Array.from(new Array(9)).map((el, index) => (
              <Grid key={index} item xs={4}>
                <Grid container>
                  <Skeleton
                    variant="rectangular"
                    sx={{
                      width: '145px',
                      height: '145px',
                      borderRadius: '10px'
                    }}
                  />
                  <Skeleton
                    variant="text"
                    sx={{ width: '100px', height: '30px' }}
                  />
                  <Skeleton
                    variant="text"
                    sx={{ width: '80px', height: '30px' }}
                  />
                </Grid>
              </Grid>
            ))}
          </Grid>
        </Box>
      ) : itemData?.length ? (
        <Box
          className={classes.cardRoot}
          sx={{ backgroundColor: 'background.primary' }}
          id="friend_tab_right"
        >
          <Typography variant="h6">
            <b>Bạn bè</b>
            <Button
              onClick={() => {
                action && action();
              }}
              sx={{ float: 'right' }}
            >
              <Typography
                className={classes.textShowAllFriend}
                sx={{ color: buttonColor.backgroundColor }}
              >
                Xem tất cả bạn bè
              </Typography>
            </Button>
          </Typography>
          <Typography className={classes.typographyFriend}>
            {userInfo?.friends_count}
            {mutualFriend ? (
              <Typography sx={{ marginLeft: '5px' }}>
                ({mutualFriend} bạn chung)
              </Typography>
            ) : (
              ' người bạn'
            )}
          </Typography>
          <Grid container spacing={1}>
            {itemData.map((el, index) => (
              <Grid key={el.id} item xs={4} container>
                <Link style={{ textDecoration: 'none' }} to={`/user/${el.id}`}>
                  <Grid item xs={4}>
                    <AvatarSocial
                      avatarObj={el?.avatar_media ?? avatar_default}
                      style={{
                        width: `145px`,
                        height: `145px`,
                        borderRadius: 10
                      }}
                      userId={el?.id}
                      isPopup
                      object={el}
                      isBanner
                    />
                    <NameSocial
                      style={{
                        width: `145px`,
                        fontWeight: '500 !important',
                        fontSize: '13px !important',
                        wordBreak: 'break-word',
                        '&:hover': {
                          textDecoration: 'underline'
                        },
                        color: 'text.primary'
                      }}
                      name={el.display_name}
                      isPopup="true"
                      object={el}
                    />
                    <Typography>
                      {el?.relationships?.mutual_friend_count ? (
                        <Typography className={classes.textSecondary}>
                          {el.relationships.mutual_friend_count} bạn chung
                        </Typography>
                      ) : (
                        ''
                      )}
                    </Typography>
                  </Grid>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Box>
      ) : null}
    </>
  );
}

export default FriendTabRight;
