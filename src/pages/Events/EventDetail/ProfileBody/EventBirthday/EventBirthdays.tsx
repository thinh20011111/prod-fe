import React from 'react';
import { Box, Typography, Avatar, Link, Tooltip, Grid } from '@mui/material';
import { makeStyles, createStyles } from '@mui/styles';
import {
  getListMemberBirthdays,
  getListMemberBirthdaysRecent,
  getListMemberBirthdaysToday,
  getListMemberBirthdaysUpcoming
} from 'src/apis/socialEvent.api';
import { boxShadow, buttonColor } from 'src/constants/styles';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { useDispatch, useSelector } from 'react-redux';
import { createDirectMessage, getSubscriptionRoom } from 'src/apis/socialChat.apis';
import Dexie from 'dexie';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';

const useStyles = makeStyles((theme: any) =>
  createStyles({
    root: {
      display: 'flex',
      justifyContent: 'center',
      flexDirection: 'column',
      alignItems: 'center',
      marginTop: 10,
      marginBottom: 10,
      minWidth: '800px'
    },
    birthday: {
      width: '100%',
      padding: '18px',
      marginBottom: '8px',
      borderRadius: '10px',
      ...boxShadow
    },
    textBirthday: {
      fontSize: '20px !important',
      fontWeight: '700 !important'
    },
    infoBirthday: {
      display: 'flex',
      alignItems: 'center',
      marginTop: '10px'
    },
    textBold: {
      fontSize: '16px !important',
      fontWeight: '500 !important'
    },
    avatarUser: {
      display: 'flex',
      alignItems: 'center',
      marginTop: '15px'
    },
    imageUser: {
      '&:nth-child(1)': {
        marginLeft: '0px !important'
      },
      width: '60px !important',
      height: '60px !important'
    },
    linkUsers: {
      textDecoration: 'none !important',
      color: theme.palette.mode === 'dark' ? '#fff' : '#050505 !important',
      cursor: 'pointer',
      '&:hover': {
        textDecoration: 'underline !important',
        textDecorationColor:
          theme.palette.mode === 'dark' ? '#fff' : '#050505 !important'
      }
    },
    textInput: {
      display: 'block',
      position: 'relative',
      height: '100%',
      width: '100%',
      fontSize: '14px !important',
      marginTop: '5px',
      padding: '2px 5px',
      border: '1px solid #eee',
      borderRadius: '20px',
      backgroundColor: theme.palette.button.primary.hover,
      color: theme.palette.text.primary
    },
    textDay: {
      fontSize: '12px !important',
      color: '#65676b !important'
    },
    info: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    backGroundSkeleton: {
      background: theme.palette.scrollY.color
    }
  })
);

const EventBirthdays = props => {
  const { renderLoadingOne, setIsLoading, isLoading } = props;
  const dispatch = useDispatch();
  const meInfo = useSelector((state: any) => state.meReducer.info) || {};
  const [birthdays, setBirthdays] = React.useState<any>([]);
  const [birthdaysToday, setBirthdaysToday] = React.useState<any>([]);
  const [birthdaysRecent, setBirthdaysRecent] = React.useState<any>([]);
  const [birthdaysUpcoming, setBirthdaysUpcoming] = React.useState<any>([]);
  const rocketId = meInfo.id || '';

  const classes = useStyles();

  async function getListBirthdays() {
    try {
      setIsLoading && setIsLoading(true);
      let response = await getListMemberBirthdays();
      if (response.status === 200) {
        setBirthdays(response.data);
        setIsLoading && setIsLoading(false);
      }
    } catch (error) {
      return error;
    }
  }

  async function getListBirthdaysToday() {
    try {
      setIsLoading && setIsLoading(true);
      let response = await getListMemberBirthdaysToday();
      if (response.status === 200) {
        setBirthdaysToday(response.data);
        setIsLoading && setIsLoading(false);
      }
    } catch (error) {
      return error;
    }
  }

  async function getListBirthdaysRecent() {
    try {
      setIsLoading && setIsLoading(true);
      let response = await getListMemberBirthdaysRecent();
      if (response.status === 200) {
        setBirthdaysRecent(response.data);
        setIsLoading && setIsLoading(false);
      }
    } catch (error) {
      return error;
    }
  }

  async function getListBirthdaysUpcoming() {
    try {
      setIsLoading && setIsLoading(true);
      let response = await getListMemberBirthdaysUpcoming();
      if (response.status === 200) {
        setBirthdaysUpcoming(response.data);
        setIsLoading && setIsLoading(false);
      }
    } catch (error) {
      return error;
    }
  }

  const handleClickUser = async item => {
    try {
      const response = await createDirectMessage(item?.username);
      if (response.status === 200) {
        const roomId = JSON.parse(response.data.message).result.rid;
        const db: any = await new Dexie(`chat_emso_db_${rocketId}`);
        db.version(1).stores({
          conversations: '++rid',
          conversations_pinned: '++rid'
        });

        if (item) {
          const res = await getSubscriptionRoom(roomId);
          dispatch(selectedUserBoxChat(res.data.subscription));
        }
      }
    } catch (error) {}
  };
  React.useEffect(() => {
    getListBirthdays();
    getListBirthdaysToday();
    getListBirthdaysRecent();
    getListBirthdaysUpcoming();
  }, []);

  const renderInfo = (items: any, index) => {
    return (
      <Grid key={index} className={classes.infoBirthday}>
        <AvatarSocial
          avatarObj={items.avatar_media}
          style={{
            marginTop: '10px ',
            margin: '0',
            height: 80,
            width: 80
          }}
          isPopup
          object={items}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            marginLeft: '16px'
          }}
        >
          <NameSocial name={items?.display_name} isPopup object={items} />
          <Typography>
            {items?.birth_date} {`tháng ${items?.birth_month}`},{' '}
            {items?.birth_year}
          </Typography>
        </div>
        <Grid style={{ marginLeft: 'auto' }}>
          <ButtonInherit
            label={
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <i className="fab fa-facebook-messenger"></i> &nbsp;
                <Typography className={classes.textBold}>Nhắn tin</Typography>
              </Box>
            }
            action={() => {
              handleClickUser(items);
            }}
          />
        </Grid>
      </Grid>
    );
  };
  return (
    <div className={classes.root}>
      {birthdaysToday?.accounts?.length ? (
        <Box
          className={classes.birthday}
          sx={{
            backgroundColor: 'background.primary'
          }}
        >
          <Typography className={classes.textBirthday}>
            Sinh nhật hôm nay
          </Typography>
          {birthdaysToday?.accounts?.map((items: any, index) =>
            renderInfo(items, items?.id)
          )}
        </Box>
      ) : null}
      {birthdaysRecent?.accounts?.length ? (
        <Box
          className={classes.birthday}
          sx={{
            backgroundColor: 'background.primary'
          }}
        >
          <Typography className={classes.textBirthday}>
            Sinh nhật gần đây
          </Typography>
          {birthdaysRecent?.accounts?.map((items: any, index) =>
            renderInfo(items, items.id)
          )}
        </Box>
      ) : null}
      {birthdaysUpcoming?.accounts?.length ? (
        <Box
          className={classes.birthday}
          sx={{
            backgroundColor: 'background.primary'
          }}
        >
          <Typography className={classes.textBirthday}>
            Sinh nhật sắp tới
          </Typography>
          {birthdaysUpcoming?.accounts?.map((items: any, index) =>
            renderInfo(items, items.id)
          )}
        </Box>
      ) : null}
      {isLoading ? (
        renderLoadingOne(classes.backGroundSkeleton)
      ) : birthdays.length > 0 ? (
        birthdays?.map((items: any, index) => {
          let arr: any = items?.accounts?.filter(
            (el: any) => el?.birth_month === items?.month
          );
          return (
            <Box
              className={classes.birthday}
              sx={{
                backgroundColor: 'background.primary'
              }}
              key={items?.id}
            >
              <Typography className={classes.textBold}>
                Tháng {items?.month}
              </Typography>
              <Typography component="span" className={classes.textBold}>
                {arr?.slice(0, 2)?.map((item: any, index) =>
                  index === 0 && arr?.length > 1 ? (
                    <Link
                      key={index}
                      className={classes.linkUsers}
                      href={`/user/${item?.id}`}
                    >
                      {item?.display_name + ', '}
                    </Link>
                  ) : (
                    <Link
                      className={classes.linkUsers}
                      href={`/user/${item?.id}`}
                    >
                      {item?.display_name}
                    </Link>
                  )
                )}
              </Typography>{' '}
              {items?.count_accounts > 2 && (
                <Typography component="span">
                  và {items?.count_accounts - 2} người khác
                </Typography>
              )}
              <Box className={classes.avatarUser}>
                {arr?.map((item: any, index) => (
                  <Tooltip
                    key={item?.id ?? index}
                    title={`${item?.birth_date} tháng ${item?.birth_month} là sinh nhật của ${item?.display_name}`}
                    style={{ fontSize: '16px' }}
                  >
                    <Avatar
                      className={classes.imageUser}
                      style={{ marginLeft: '10px', cursor: 'pointer' }}
                      src={item?.show_url}
                    />
                  </Tooltip>
                ))}
              </Box>
            </Box>
          );
        })
      ) : (
        <Typography>Không có dữ liệu sinh nhật bạn bè</Typography>
      )}
    </div>
  );
};
export default EventBirthdays;
