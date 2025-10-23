import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { makeStyles } from '@mui/styles';
import { Theme, Typography, Link, Skeleton } from '@mui/material';
import { getCalendarCourseApi } from 'src/apis/socialCourse.api';
import { likeFollowPage } from 'src/apis/socialPages.api';

import {
  destroyUser,
  getInforlUserReq
} from 'src/store/action/socialUserAction';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import MenuAction from 'src/components/Menu';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';

import _ from 'lodash';
import {
  followUser,
  requestFriendApi,
  deleteRequestFriendApi,
  approveRequestFriendApi,
  unFollowUser,
  unFriendUser,
  cancelRequestFriendApi,
  getInforUser
} from 'src/apis/socialUser';
import { getPageDetailReq } from 'src/store/action/socialPageAction';
import { buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  rootDiv: {
    border: '1px solid rgba(0,0,0,0.1)',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    borderRadius: '10px !important',
    margin: '10px',
    width: '100%',
    minWidth: '400px',
    maxWidth: '900px'
  },
  wrapHashtag: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 120,
    minWidth: 900,
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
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
  wrapInfor: {
    display: 'flex',
    alignItems: 'center'
  },
  secondaryText: {
    fontSize: '17px !important',
    color: '#65676b !important'
  },
  title: {
    fontSize: '22px !important',
    fontWeight: '700 !important'
  },
  wrapTitle: {
    display: 'flex',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff'
  },
  typography: {
    margin: '12px 20px !important',
    fontWeight: '700 !important',
    fontSize: '24px !important'
  }
}));

const CourseDetailHost = props => {
  const { renderCardCourse, optionShare } = props;

  const dispatch = useDispatch();
  const classes = useStyles();
  const userInfor = useSelector((state: any) => state?.userReducer.infor);
  const pageInfor = useSelector((state: any) => state?.pageReducer.info) ?? {};
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [allDataInfinity, setAllDataInfinity] = React.useState<any>([]);

  const [openConfirm, setOpenConfirm] = React.useState(false);
  let query = useQuery();
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const userId = query.get('userId');
  const pageId = query.get('pageId');

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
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
    } else if (type === 'likes') {
      response = await likeFollowPage(pageInfor.id, 'likes');
    } else if (type === 'unlikes') {
      response = await likeFollowPage(pageInfor.id, 'unlikes');
    }
    if (response.status === 200) {
      if (userId) {
        dispatch(getInforlUserReq(userId as any));
      } else if (pageId) dispatch(getPageDetailReq(pageId as any));
    }
  };

  const getInfoUser = async userId => {
    let res = await getInforUser(userId, '');
    if (res.status === 200) {
      dispatch(getInforlUserReq(res.data));
    }
    return () => {
      dispatch(destroyUser());
    };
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
  const renderButtonPage = () => {
    if (pageInfor?.page_relationship?.like === true) {
      return (
        <ButtonInherit
          label="Đã thích"
          icon={
            <i style={{ fontSize: 15 }} className="fa-solid fa-thumbs-up"></i>
          }
          action={() => handleAction('unlikes')}
        />
      );
    } else {
      return (
        <ButtonInherit
          label="Thích"
          icon={
            <i
              style={{ fontSize: 15, color: buttonColor.backgroundColor }}
              className="fa-solid fa-thumbs-up"
            ></i>
          }
          style={{
            backgroundColor: '#e7f3ff',
            color: buttonColor.backgroundColor
          }}
          action={() => handleAction('likes')}
        />
      );
    }
  };
  const renderButton = () => {
    if (userInfor?.relationships?.friendship_status === 'ARE_FRIENDS') {
      return (
        <div onClick={handleClick}>
          <ButtonInherit
            label="Bạn bè"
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
          icon={
            <i style={{ fontSize: 15 }} className="fa-solid fa-user-plus"></i>
          }
          action={() => handleAction('addFriend')}
        />
      );
    }
  };

  React.useEffect(() => {
    if (userId) {
      getInfoUser(userId);
    } else if (pageId) {
      dispatch(getPageDetailReq(pageId as any));
    }
  }, [userId, pageId]);

  return (
    <div className={classes.root}>
      <div className={classes.wrapHashtag}>
        <div className={classes.wrapInfor}>
          <div className={classes.wrapIcon}>
            <AvatarSocial
              type="feed"
              avatarObj={
                userId ? userInfor?.avatar_media : pageInfor?.avatar_media
              }
              style={{ width: 100, height: 100 }}
            />
          </div>
          <div>
            <div className={classes.wrapInforHashtag}>
              <Link
                href={
                  userId
                    ? `/user/${userInfor.id}`
                    : pageId
                    ? `/page/${pageInfor?.username ?? pageInfor?.id}`
                    : ''
                }
                underline="none"
                style={{}}
              >
                <Typography className={classes.title}>
                  {userId ? userInfor?.display_name : pageInfor?.title}
                </Typography>
              </Link>
              {userId && (
                <Typography className={classes.secondaryText}>
                  {userInfor?.relationships?.mutual_friend_count ?? 0} bạn chung
                </Typography>
              )}{' '}
              {pageId && (
                <Typography className={classes.secondaryText}>
                  {pageInfor?.like_count ?? 0} lượt thích
                </Typography>
              )}
            </div>
          </div>
        </div>
        {userId && renderButton()}
        {pageId && renderButtonPage()}
      </div>

      <div className={classes.rootDiv} style={{ marginTop: 20 }}>
        <div className={classes.wrapTitle}>
          <Typography className={classes.typography}>
            Khóa học đã đăng
          </Typography>
        </div>
        <SocialInfinityScroll
          setAllDataInfinity={setAllDataInfinity}
          renderItem={(course: any) =>
            renderCardCourse(
              course,
              { style: { width: '68%', margin: '0px 8px' } },
              {
                options: optionShare(course),
                styleListMenu: { width: '328px' }
              }
            )
          }
          typeLoadMore="maxId"
          limit={10}
          apiGetData={getCalendarCourseApi}
          params={
            userId
              ? {
                  account_id: userId,
                  status: 'approved'
                }
              : pageId
              ? { page_owner_id: pageId }
              : ''
          }
          sm={6}
          lg={4}
          xl={4}
          md={12}
          styleRoot={{ boxSizing: 'border-box' }}
          loader={
            <Skeleton
              animation="wave"
              height={50}
              width="100%"
              sx={{ bgcolor: '#f0f0f0' }}
            />
          }
        />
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
    </div>
  );
};

export default CourseDetailHost;
