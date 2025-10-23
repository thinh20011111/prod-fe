import React, { useEffect } from 'react';
import {
  Box,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { getListPaid } from 'src/apis/socialCourse.api';
import Loading from 'src/components/Loading/Loading';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { handleTimeShow } from 'src/helpers/string';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import noti from 'src/assets/images/Noti.svg';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { handleChatNow } from 'src/pages/Chat/functionChat';
import { useDispatch, useSelector } from 'react-redux';

const useStyles = makeStyles((theme: Theme) => ({
  rootCourse: {
    width: '100%',
    height: 'auto',
    padding: '20px',
    borderRadius: '10px'
  },
  titleCourse: {
    fontSize: '20px !important',
    fontWeight: '700 !important'
  },
  textTimeJoin: {
    color: '#65676b',
    fontSize: '.875rem'
  }
}));

const DetailCoursePaid = (props: any) => {
  const { idCourse, courseInfo } = props;
  const [listPaidUser, setlistPaidUser] = React.useState([]);
  const [total, setTotal] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(true);
  const classes = useStyles();
  const theme = useTheme();
  const dispatch = useDispatch();
  const rocketId = useSelector((state: any) => state.meReducer.info).id || '';
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );
  async function getListPaidUser(idCourse) {
    try {
      setIsLoading(true);
      let response = await getListPaid(idCourse);
      if (response.status === 200) {
        setTotal(response?.data?.meta?.total);
        setIsLoading(false);
        setlistPaidUser(
          response?.data?.data?.filter(item => !item.account.locked) || []
        );
      }
    } catch (error) {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    setlistPaidUser([]);
    if (idCourse) {
      getListPaidUser(idCourse);
    }
  }, [idCourse]);

  return (
    <Box
      className={classes.rootCourse}
      sx={{ backgroundColor: 'background.primary' }}
    >
      <Typography className={classes.titleCourse}>
        {`Danh sách những người mua khóa học (${total})`}
      </Typography>
      {isLoading ? (
        <Loading style={{ marginTop: '10px', textAlign: 'center' }} />
      ) : !!listPaidUser.length ? (
        listPaidUser.map((item: any) => (
          <ListItem key={item?.id}>
            <ListItemAvatar>
              <AvatarSocial
                type="feed"
                avatarObj={item?.account?.avatar_url}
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
                      Đã mua khóa học vào {handleTimeShow(item?.updated_at)}
                    </Typography>
                  </div>
                </>
              }
            />
            <ButtonInherit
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
                  el.conversation.rid.includes(item.id)
                );
                if (!existsPopup) {
                  handleChatNow(item?.account, rocketId, dispatch);
                }
              }}
            />
          </ListItem>
        ))
      ) : courseInfo?.course_relationships?.host_course ? (
        <Typography>Chưa có người nào mua khóa học!!</Typography>
      ) : (
        <Typography>
          Thông tin này chỉ hiển thị đối với chủ sở hữu khoá học!!
        </Typography>
      )}
    </Box>
  );
};

export default DetailCoursePaid;
