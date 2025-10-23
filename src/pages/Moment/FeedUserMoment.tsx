import { Box, Grid, Link, Skeleton, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import axios from 'axios';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import { shortenLargeNumber } from 'src/common/number';
import { destroyUser } from 'src/store/action/socialUserAction';

import InfiniteScroll from 'react-infinite-scroll-component';
import { getInforUser, getMediaUser } from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import MenuAction from 'src/components/Menu';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import VideoCardHashTag from './VideoCardHashTag';

import _ from 'lodash';
import { getGroupDetailApi, getMediaGroupApi } from 'src/apis/socialGroup';
import { getDetailPageApi, getMediaPage } from 'src/apis/socialPages.api';
import {
  approveRequestFriendApi,
  cancelRequestFriendApi,
  deleteRequestFriendApi,
  followUser,
  requestFriendApi,
  unFollowUser,
  unFriendUser
} from 'src/apis/socialUser';

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%',
    height: '100%'
  },
  wrapHashtag: {
    display: 'flex',
    alignItems: 'center',
    height: '120px',
    minWidth: 500,
    backgroundColor: theme.palette.background.secondary,
    boxShadow: '0px 1px 2px rgb(0, 0, 0, 0.1)'
  },
  wrapIcon: {
    width: 120,
    height: 120,
    borderRadius: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapInforHashtag: {
    marginLeft: 15
  },
  wrapContent: {
    padding: 20
  }
}));

const FeedUserMoment = ({ width }) => {
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const classes = useStyles();
  const { key, idUser } = match.params;
  const [userInfor, setUserInfor] = React.useState<any>('');
  const [listMomentUser, setListMomentUser] = React.useState<any>([]);
  const [hasMore, setHasMore] = React.useState(true);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [openConfirm, setOpenConfirm] = React.useState(false);
  const [loadingVideoMoment, setLoadingVideoMoment] =
    React.useState<any>(false);
  const [timestamp, setTimestamp] = React.useState(Date.now());

  const [page, setPage] = React.useState(1);
  async function getMediaInfo(source: any = null) {
    try {
      let response;
      setLoadingVideoMoment(true);
      let params = {
        media_type: 'video',
        limit: 20,
        page,
        post_type: 'moment'
      };
      if (key === 'group') {
        response = await getMediaGroupApi(idUser, params);
      } else if (key === 'page') {
        response = await getMediaPage(idUser, params);
      } else if (key === 'user') {
        response = await getMediaUser(idUser, params, source);
      }
      if (response.status === 200) {
        setLoadingVideoMoment(false);
        if (response.data.length) {
          setListMomentUser(prev =>
            _.uniqBy([...prev, ...response.data], 'id')
          );
        } else {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.log(error);
      setLoadingVideoMoment(false);
    }
  }
  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };
  const handleAction = async type => {
    let response;
    if (type === 'removeRequest') {
      response = await cancelRequestFriendApi(userInfor.id);
    } else if (type === 'addFriend') {
      response = await requestFriendApi(userInfor.id);
    } else if (type === 'delete') {
      response = await deleteRequestFriendApi(userInfor.id);
    } else if (type === 'approve') {
      response = await approveRequestFriendApi(userInfor.id);
    } else if (type === 'unFollow') {
      response = await unFollowUser(userInfor.id);
    } else if (type === 'unFriend') {
      response = await unFriendUser(userInfor.id);
    } else if (type === 'follow') {
      response = await followUser(userInfor.id);
    }
    if (response && response.status === 200) {
      setUserInfor(prevUserInfor => ({
        ...prevUserInfor,
        relationships: {
          ...prevUserInfor.relationships,
          friendship_status: response.data.friendship_status,
          following: response.data.following
        }
      }));
    }
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };
  let listMenu = [
    {
      key: 'unFollow',
      icon: 'fa-light fa-square-xmark',
      label: userInfor?.relationships?.following ? 'Bỏ theo dõi' : 'Theo dõi',
      action: () => {
        handleAction(
          userInfor?.relationships?.following ? 'unFollow' : 'follow'
        );
        handleCloseMenu();
      }
    },
    {
      key: 'unFriend',
      icon: 'fa-light fa-user-xmark',
      label: 'Hủy kết bạn',
      action: () => {
        setOpenConfirm(true);
        handleCloseMenu();
      }
    }
  ];

  const funcLoad = () => {
    if (hasMore) {
      setPage(prevPage => prevPage + 1);
    }
  };

  React.useEffect(() => {
    getMediaInfo(page);
  }, [page]);

  const renderButton = () => {
    if (userInfor?.relationships?.friendship_status === 'ARE_FRIENDS') {
      return (
        <div onClick={handleClick}>
          <ButtonInherit
            label="Bạn bè"
            style={{ marginLeft: '10px' }}
            icon={
              <i
                style={{ fontSize: 15 }}
                className="fa-solid fa-user-check"
              ></i>
            }
          />
        </div>
      );
    } else if (
      userInfor?.relationships?.friendship_status === 'OUTGOING_REQUEST'
    ) {
      return (
        <ButtonInherit
          label="Hủy yêu cầu"
          style={{ marginLeft: '10px' }}
          icon={
            <i style={{ fontSize: 15 }} className="fa-solid fa-user-xmark"></i>
          }
          action={() => handleAction('removeRequest')}
        />
      );
    } else if (userInfor?.relationships?.friendship_status === 'CAN_REQUEST') {
      return (
        <ButtonInherit
          label="Thêm bạn bè"
          style={{ marginLeft: '10px' }}
          icon={
            <i style={{ fontSize: 15 }} className="fa-solid fa-user-plus"></i>
          }
          action={() => handleAction('addFriend')}
        />
      );
    }
  };

  React.useEffect(() => {
    if (idUser) {
      const CancelToken = axios.CancelToken;
      const source = CancelToken.source();
      setListMomentUser([]);
      setHasMore(true);
      setPage(1);
      fetchUserInfo(source);
      getMediaInfo(source);
      // return () => {
      //   dispatch(destroyUser());
      // };
      return () => {
        window.scrollTo(0, 0);
        dispatch(destroyUser());
        source.cancel('Operation canceled by the user.');
      };
    }
  }, [idUser, key, timestamp]);
  // React.useEffect(() => {
  //   // Cuộn lên đầu trang khi component được render
  //   window.scrollTo(0, 0);
  // }, []);

  const fetchUserInfo = async (source: any = null) => {
    let response;
    if (key === 'group') {
      response = await getGroupDetailApi(idUser);
    } else if (key === 'page') {
      response = await getDetailPageApi(idUser);
    } else if (key === 'user') {
      response = await getInforUser(idUser, source);
    }
    if (response.status === 200) {
      setUserInfor(response.data);
    }
  };
  const renderText = () => {
    if (key === 'page') {
      return <>{userInfor.follow_count ?? 0} người theo dõi</>;
    } else if (key === 'group') {
      return <>{userInfor.member_count ?? 0} thành viên</>;
    } else if (key === 'user') {
      return (
        <>{userInfor?.relationships?.mutual_friend_count ?? 0} bạn chung</>
      );
    } else return null;
  };
  return (
    <Box className={classes.root}>
      <Box className={classes.wrapHashtag}>
        <div className={classes.wrapIcon}>
          <AvatarSocial
            type="feed"
            avatarObj={userInfor?.avatar_media}
            style={{ width: 100, height: 100 }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            minWidth: '300px',
            justifyContent: 'space-between'
          }}
        >
          <div className={classes.wrapInforHashtag}>
            <Link
              href={
                key === 'page'
                  ? `/page/${userInfor?.username ?? userInfor.id}`
                  : key === 'group'
                  ? `/group/${userInfor?.username ?? userInfor.id}`
                  : `/user/${userInfor?.username ?? userInfor.id}`
              }
              underline="none"
              style={{}}
            >
              <Typography style={{ fontSize: 22, fontWeight: 700 }}>
                {userInfor.display_name ?? userInfor.title}
              </Typography>
            </Link>
            <Typography style={{ fontSize: 17, color: '#65676b' }}>
              {renderText()}
            </Typography>{' '}
            <Typography style={{ fontSize: 17, color: '#65676b' }}>
              {shortenLargeNumber(
                userInfor?.moments_count || listMomentUser.length || 0
              )}{' '}
              video
            </Typography>
          </div>
          {renderButton()}
        </div>
      </Box>

      <div className={classes.wrapContent}>
        {listMomentUser.length > 0 ? (
          <InfiniteScroll
            dataLength={listMomentUser?.length}
            next={funcLoad}
            hasMore={hasMore}
            loader={''}
            scrollThreshold={0.8}
          >
            <Grid container spacing={1}>
              {listMomentUser.map((item: any, index) => (
                <VideoCardHashTag
                  key={index}
                  item={item}
                  index={index}
                  listMoments={listMomentUser}
                  typePage="moment-user"
                />
              ))}
            </Grid>
          </InfiniteScroll>
        ) : loadingVideoMoment ? (
          <Grid container spacing={2}>
            {Array.from(new Array(21)).map((item, index) => (
              <Grid key={index} item sm={6} md={3} lg={2.4} xl={1.7143}>
                <Skeleton
                  variant="rectangular"
                  height={260}
                  sx={{ borderRadius: '4px' }}
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography
            sx={{
              margin: '20px',
              color: 'text.secondary',
              fontSize: 20,
              fontWeight: 700,
              textAlign: 'center'
            }}
          >
            {userInfor.display_name ?? userInfor.title} chưa đăng video moment
            nào!
          </Typography>
        )}
      </div>

      {anchorEl && (
        <MenuAction
          anchorEl={anchorEl}
          openPopper={openPopper}
          setOpenPopper={setOpenPopper}
          handleCloseMenu={handleCloseMenu}
          listMenu={listMenu}
        />
      )}

      {openConfirm && (
        <DialogConfirm
          open={openConfirm}
          handleClose={() => setOpenConfirm(false)}
          title={`Hủy kết bạn với ${userInfor.display_name}`}
          text={`Bạn có chắc chắn muốn xóa ${userInfor.display_name} khỏi danh sách bạn bè không?`}
          labelButton="Xác nhận"
          action={() => {
            handleAction('unFriend');
            setOpenConfirm(false);
          }}
        />
      )}
    </Box>
  );
};

export default FeedUserMoment;
