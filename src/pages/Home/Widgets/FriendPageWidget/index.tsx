import React from 'react';
import {
  Typography,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Box
} from '@mui/material';
import { Link } from 'react-router-dom';
import {
  deleteRequestFriendApi,
  approveRequestFriendApi
} from 'src/apis/socialUser';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import {
  respondInviteFollowsPage,
  respondInviteManagePage
} from 'src/apis/socialPages.api';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import { buttonColor } from 'src/constants/styles';
import { useDispatch } from 'react-redux';
import {
  saveListFriendRequest,
  saveListPage,
  saveListPageManage
} from 'src/store/action/saveCacheAction';
import {
  notiSharePost,
  resetNotiSharePost
} from 'src/store/action/socialPostAction';
const Index = props => {
  const { type, role, listFriend, setListFriend, setListPage, listPage } =
    props;
  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);
  const [typeAction, setTypeAction] = React.useState('');
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const handleAction = async action => {
    try {
      let response;
      if (type === 'friendRequest') {
        if (action === 'rejected') {
          response = await deleteRequestFriendApi(listFriend[0].account.id);
        } else if (action === 'approved') {
          response = await approveRequestFriendApi(listFriend[0].account.id);
        }
        if (response.status === 200) {
          dispatch(saveListFriendRequest([]));
          setLoading(false);
          setListFriend([]);
        }
      } else if (type === 'pageInvite') {
        if (!role) {
          if (action === 'rejected') {
            response = await respondInviteFollowsPage(listPage[0].page.id, {
              type: 'rejected'
            });
          } else if (action === 'approved') {
            response = await respondInviteFollowsPage(listPage[0].page.id, {
              type: 'approved'
            });
          }
        } else {
          if (action === 'rejected') {
            response = await respondInviteManagePage(listPage[0].page.id, {
              type: 'rejected'
            });
          } else if (action === 'approved') {
            response = await respondInviteManagePage(listPage[0].page.id, {
              type: 'approved'
            });
          }
        }
        if (response.status === 200) {
          setListPage([]);
          dispatch(saveListPage([]));
          dispatch(saveListPageManage([]));
          setLoading(false);
        }
      }
    } catch (error: any) {
      //bắt lỗi chung
      const message =
        error?.response?.data?.error === 'Record not found'
          ? 'Đã có lỗi xảy ra'
          : 'Tài khoản của bạn đã đạt tối đa số lượng 25 page có thể làm quản trị viên.';
      setOpenSnackbar(true);
      dispatch(
        notiSharePost({
          code: error?.response?.status,
          msg: message
        })
      );
    }
  };

  React.useEffect(() => {
    if (loading) {
      setTimeout(() => {
        dispatch(resetNotiSharePost());
        setLoading(false);
      }, 5000);
    }
  }, [loading, dispatch]);

  const [dimensions, setDimensions] = React.useState({
    height: window.innerHeight,
    width: window.innerWidth
  });
  React.useEffect(() => {
    function handleResize() {
      setDimensions({
        height: window.innerHeight,
        width: window.innerWidth
      });
    }

    window.addEventListener('resize', handleResize);
  });

  const renderWidget = (
    icon,
    alt,
    title,
    link,
    created_at,
    avatarObj,
    object,
    name,
    secondaryText
  ) => {
    return (
      <Box
        sx={{
          padding: '10px',
          borderRadius: '10px',
          width: dimensions.width * 0.2,
          maxWidth: '360px',
          minWidth: '300px',
          overflowX: 'hidden',
          marginBottom: '2px'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <SocialCutImage
              item={{ positionY: icon?.positionY, positionX: icon?.positionX }}
              image={
                'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/uploads/menu/IconMenu.png'
              }
              alt={alt}
            />
            <Typography style={{ fontSize: 13, fontWeight: 500 }}>
              {title}
            </Typography>
          </div>
          <div>
            {
              <Link
                to={link}
                style={{
                  fontSize: 13,
                  textDecoration: 'none',
                  color: buttonColor.backgroundColor
                }}
              >
                Xem thêm
              </Link>
            }
          </div>
        </div>
        <div>
          <ListItem
            secondaryAction={
              <Typography style={{ fontSize: 13, color: '#65676b' }}>
                {/* {handleTimeShow(created_at)} */}
              </Typography>
            }
          >
            <ListItemAvatar>
              <AvatarSocial
                type="feed"
                style={{ height: 48, width: 48 }}
                avatarObj={avatarObj}
                object={object}
              />
            </ListItemAvatar>
            <ListItemText
              primary={
                <NameSocial
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: buttonColor.backgroundColor
                  }}
                  name={name}
                  object={object}
                />
              }
              secondary={
                <Typography style={{ fontSize: 12, color: '#65676b' }}>
                  {secondaryText}
                </Typography>
              }
            />
          </ListItem>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end'
          }}
        >
          <ButtonInherit
            solid={true}
            action={() => {
              handleAction('approved');
              setLoading(true);
              setTypeAction('approved');
            }}
            label={
              <Typography sx={{ fontSize: '13px', fontWeight: '500' }}>
                Chấp nhận
              </Typography>
            }
            loading={loading && typeAction === 'approved' ? true : false}
            color={buttonColor.backgroundColor}
          />
          <ButtonInherit
            action={() => {
              handleAction('rejected');
              setLoading(true);
              setTypeAction('rejected');
            }}
            style={{ marginRight: '0px' }}
            label={
              <Typography sx={{ fontSize: '13px', fontWeight: '500' }}>
                Xóa
              </Typography>
            }
            loading={loading && typeAction === 'rejected' ? true : false}
          />
        </div>
      </Box>
    );
  };

  return (
    <>
      {type === 'friendRequest'
        ? renderWidget(
            { positionX: 2, positionY: -225 },
            'friend request',
            'Lời mời Thêm bạn bè',
            '/friends/requests',
            listFriend[0].created_at,
            listFriend[0].account.avatar_media,
            listFriend[0].account,
            listFriend[0].account.display_name,
            listFriend[0].account.relationships.mutual_friend_count
              ? `${listFriend[0].account.relationships.mutual_friend_count} bạn chung`
              : null
          )
        : type === 'pageInvite'
        ? renderWidget(
            { positionX: 2, positionY: -256 },
            'page invite',
            listPage[0].role === 'moderator'
              ? 'Mời làm Người kiểm duyệt'
              : listPage[0].role === 'admin'
              ? 'Mời làm Quản trị viên'
              : 'Lời mời Thích trang',
            'pages/invites',
            listPage[0].created_at,
            listPage[0].page.avatar_media,
            listPage[0].page,
            listPage[0].page.title,
            listPage[0].page.like_count
              ? `${listPage[0].page.like_count} lượt thích`
              : null
          )
        : null}
    </>
  );
};

export default Index;
