import { Avatar, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useRouteMatch } from 'react-router-dom';
import NotificationUi from 'src/Notification/NotificationUi';
import logo from 'src/assets/images/LogoEmso.svg';

import SocialPost from 'src/components/SocialPost';

import { getPostDetailApi } from 'src/apis/socialPost.api';

import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { getListUsers } from 'src/apis/socialChat.apis';
import { getFriendUser } from 'src/apis/socialUser';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import SocialLoadingLayout from 'src/components/SocialEmptyLayout/SocialLoadingLayout';
import {
  getListFriendsSuccess,
  getListStatusFriendsSuccess
} from 'src/store/action/socialFriendsAction';
import { getPostSuccessAction } from 'src/store/action/socialPostAction';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%',
    // minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center'
  },
  wrapPost: {
    [theme.breakpoints.down('xl')]: {
      width: '55%'
    },
    width: '40%',
    marginBottom: 20
  },
  wrapContent: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column'
  },
  textContent: {
    color: '#65676B',
    fontSize: '20px !important',
    fontWeight: '500 !important',
    margin: '20px 0px !important'
  },
  subText: {
    color: theme.palette.text.customColor,
    fontSize: '15px !important',
    marginTop: 17,
    padding: '0px 5px 0px 5px'
  }
}));

const PostDetail = () => {
  const match: any = useRouteMatch();
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const [loadSuccess, setLoadSuccess] = React.useState<any>(false);
  const [postDetail, setPostDetail] = React.useState<any>({});
  const [openNoti, setOpenNoti] = React.useState(false);
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const friends =
    useSelector((state: any) => state.socialFriendsReducer.listFriends) ?? [];
  const isUpdatingPost = useSelector(
    (state: any) => state.socialPostReducer.isUpdatingPost
  );
  const pageAction: RolePreviewEdit = useSelector(
    (state: any) => state.pageReducer.rolePreviewEdit
  );
  let activities =
    useSelector((state: any) => {
      return state.socialPostReducer.activities;
    }) || [];

  const fetchPostDetail = async id => {
    try {
      const paramsApi = {
        page_owner_id: pageAction?.page_owner_id
          ? pageAction.page_owner_id
          : null
      };
      let res: any = await getPostDetailApi(id, paramsApi);
      if (res.status === 200) {
        if (
          res.data.page_owner
            ? !res?.data?.page_owner.block_page
            : !res?.data?.account_relationships?.blocking &&
              !res?.data?.account_relationships?.blocked_by
        )
          dispatch(
            getPostSuccessAction(
              [res.data],
              'banner_group',
              window.location.href
            )
          );
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    }
    setLoadSuccess(true);
  };

  React.useEffect(() => {
    if (match && match.path) {
      let params: any = match.params;
      if ((params && params.id) || (params?.id && isUpdatingPost)) {
        fetchPostDetail(params.id);
      }
    }
  }, [match.params.id, isUpdatingPost, pageAction?.page_owner_id]);

  React.useEffect(() => {
    if (activities.length) {
      setPostDetail(activities[0]);
    }
  }, [JSON.stringify(activities)]);

  async function fetchFriendUser(maxId = null) {
    let response = await getFriendUser(
      meInfo.id,
      {
        limit: 20,
        max_id: maxId
      } as any,
      null
    );

    if (response.status === 200) {
      dispatch(getListFriendsSuccess(response.data));

      const ids = response.data.map(el => el.id).toString();
      const _response = await getListUsers(ids);
      if (_response.status === 200) {
        dispatch(getListStatusFriendsSuccess(_response.data.users));
      }
    }
  }

  React.useEffect(() => {
    if (meInfo?.id && friends.length < 1) {
      fetchFriendUser();
    }
  }, [meInfo?.id]);

  React.useEffect(() => {
    const processPostDetail = async () => {
      if (postDetail?.processing === 'pending') {
        await new Promise(resolve => setOpenNoti(true));

        history.push(`/user/${meInfo?.username ?? meInfo?.id}`);
      }
    };

    processPostDetail();
  }, [postDetail, history, meInfo]);

  return (
    <div className={classes.root}>
      {loadSuccess ? (
        Object.keys(postDetail).length ? (
          <div className={classes.wrapPost}>
            {match?.params?.userName ? (
              match?.params?.userName === postDetail?.account?.username ||
              match?.params?.userName === postDetail?.account?.id ||
              match?.params?.userName === postDetail?.page?.username ||
              match?.params?.userName === postDetail?.page?.id ||
              match?.params?.userName === postDetail?.group?.username ||
              match?.params?.userName === postDetail?.group?.id ? (
                <SocialPost
                  post={postDetail}
                  type="post-detail"
                  fetchPostDetail={fetchPostDetail}
                  setPostDetail={setPostDetail}
                />
              ) : (
                <SocialEmptyLayout
                  icon="fa-light fa-link"
                  primaryText="Trang này không hiển thị"
                  secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
            bạn đang cố mở có chính xác không."
                />
              )
            ) : (
              <SocialPost
                post={postDetail}
                type="post-detail"
                fetchPostDetail={fetchPostDetail}
              />
            )}
          </div>
        ) : (
          <SocialEmptyLayout
            icon="fa-light fa-file-lock"
            primaryText="Nội dung không có sẵn tại thời điểm này"
          />
        )
      ) : (
        <SocialLoadingLayout />
      )}
      {openNoti && (
        <NotificationUi
          openNoti={openNoti}
          setOpenNoti={setOpenNoti}
          component={() => (
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Avatar
                style={{
                  cursor: 'pointer',
                  width: '50px',
                  height: 'auto'
                }}
                alt="Emso"
                src={logo}
              />
              <Typography className={classes.subText}>
                Video của bạn đang trong quá trình xử lý, chúng tôi sẽ thông báo
                cho bạn khi video đã sẵn sàng.
              </Typography>
            </div>
          )}
        />
      )}
    </div>
  );
};

export default PostDetail;
function dispatch(arg0: any) {
  throw new Error('Function not implemented.');
}
