import React, { useEffect } from 'react';
import {
  Alert,
  Box,
  Divider,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import Loading from 'src/components/Loading/Loading';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { handleTimeShow } from 'src/helpers/string';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import noti from 'src/assets/images/Noti.svg';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { getAccountBacker } from 'src/apis/socialGrow.api';
import { handleChatNow } from 'src/pages/Chat/functionChat';
import { useDispatch, useSelector } from 'react-redux';
const useStyles = makeStyles((theme: Theme) => ({
  rootCourse: {
    width: '100%',
    height: 'auto',
    padding: '20px',
    borderRadius: '10px'
  },
  titleGrow: {
    fontSize: '15px !important',
    fontWeight: '700 !important'
  },
  textTimeJoin: {
    color: '#65676b',
    fontSize: '.875rem'
  },
  alertBacker: {
    marginTop: '10px'
  },
  listUsers: {
    paddingLeft: '0px !important'
  }
}));

const ListBackerGrow = (props: any) => {
  const { idGrow } = props;
  const [listBackerUser, setlistBackerUser] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const classes = useStyles();
  const theme = useTheme();
  const rocketId = useSelector((state: any) => state.meReducer.info).id || '';
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );
  const dispatch = useDispatch();
  async function getListBackerUser(idGrow) {
    let response = await getAccountBacker(idGrow);

    if (response.status === 200) {
      setIsLoading(false);
      setlistBackerUser(prev => response.data);
    }
  }

  useEffect(() => {
    setlistBackerUser([]);
    if (idGrow) {
      getListBackerUser(idGrow);
    }
  }, [idGrow]);

  const listUserDonate = listBackerUser?.data?.filter(
    (el: any) => el?.detail_type === 'donate_project'
  );

  const listUserInvest = listBackerUser?.data?.filter(
    (item: any) => item.detail_type === 'invest_project'
  );

  const renderListUser = (item: any) => {
    return (
      <ListItem key={item?.id} className={classes.listUsers}>
        <ListItemAvatar>
          <AvatarSocial
            type="feed"
            avatarObj={item?.account?.avatar_media}
            style={{ width: 60, height: 60, marginRight: '15px' }}
            userId={item?.account?.id}
            isPopup
            object={item?.account}
          />
        </ListItemAvatar>
        <ListItemText
          primary={
            <>
              <NameSocial
                isPopup
                name={item.account?.display_name}
                object={item?.account}
              />
              <div>
                <Typography className={classes.textTimeJoin}>
                  {`
                    Đã ${
                      item.detail_type === 'donate_project'
                        ? 'ủng hộ'
                        : 'đầu tư'
                    } ${item.donate_value
                    .toLocaleString('vi-VN')
                    .replace(/\./g, '.')} ${
                    item.detail_type === 'donate_project' ? 'Coin ' : 'VND'
                  } vào ${handleTimeShow(item?.updated_at)}
                  `}
                </Typography>
              </div>
            </>
          }
        />
        {/* <ButtonInherit
          label="Nhắn tin"
          icon={
            <SocialCutImage
              image={noti}
              item={{
                positionX: 0,
                positionY: theme.palette.mode === 'dark' ? -663 : -83
              }}
              zoom={0.6}
              style={{ height: '35px', width: '36px' }}
            />
          }
          action={() => {
            const existsPopup = listPopupChat.find(el =>
              el.conversation.rid.includes(item?.id)
            );
            if (!existsPopup) {
              handleChatNow(item?.account, rocketId, dispatch);
            }
          }}
        /> */}
      </ListItem>
    );
  };

  return (
    <Box
      className={classes.rootCourse}
      sx={{ backgroundColor: 'background.primary' }}
    >
      {listBackerUser?.data?.length ? (
        <>
          {listUserDonate?.length ? (
            <div>
              <Typography className={classes.titleGrow}>
                Danh sách những người ủng hộ(
                {listUserDonate?.length})
              </Typography>
              {listUserDonate?.map((item: any) => renderListUser(item))}
              <Divider sx={{ marginBottom: '10px' }} />
            </div>
          ) : null}
          {listUserInvest?.length ? (
            <div>
              <Typography className={classes.titleGrow}>
                Danh sách những người đầu tư(
                {listUserInvest?.length})
              </Typography>
              {listUserInvest?.map((item: any) => renderListUser(item))}
            </div>
          ) : null}
        </>
      ) : (
        <>
          <Typography className={classes.titleGrow}>
            Danh sách những người ủng hộ/đầu tư dự án
          </Typography>
          <Alert severity="info" className={classes.alertBacker}>
            Chưa có người nào ủng hộ hoặc đầu tư dự án!
          </Alert>
        </>
      )}
    </Box>
  );
};

export default ListBackerGrow;
