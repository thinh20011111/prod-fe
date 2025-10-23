/* eslint-disable react-hooks/exhaustive-deps */ import { Theme } from '@mui/material';

import SocialEmptyLayout from 'src/components/SocialEmptyLayout';

import { createStyles, makeStyles } from '@mui/styles';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import { getListUsers } from 'src/apis/socialChat.apis';
import {
  getAboutUser,
  getFriendUser,
  getInforUser,
  socialCategories
} from 'src/apis/socialUser';
import SearchGlobalCenter from 'src/pages/SeachGlobal/SearchGlobalCenter';
import {
  saveAboutUser,
  saveListFriend,
  saveSocialCategory,
  saveStatusFriend,
  saveUserInfo,
  userBlock
} from 'src/store/action/saveUser';
import {
  getListFriendsSuccess,
  getListStatusFriendsSuccess
} from 'src/store/action/socialFriendsAction';
import {
  actionFriend,
  destroyUser,
  getInforlUserReq,
  getListLifeEventSuccess,
  getListLifeEventsRes,
  getListSocial,
  resetUser,
  userLock
} from 'src/store/action/socialUserAction';
import ProfileBody from './ProfileBody/Index';
import ProfileHeader from './ProfileHeader/Index';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      },
      profileBody: {
        maxWidth: 1200,
        width: '95%',
        height: '100%'
      }
    }),
  { index: 1 }
);

export default function User(props) {
  const { refScroll, type } = props;

  const classes = useStyles();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = React.useState<any>(true);
  const [keyTab, setKeyTab] = useState({ id: 'post' });
  const [aboutUser, setAboutUser] = React.useState<any>({});
  const userInfor = useSelector((state: any) => state?.userReducer.infor);
  const userId = match.params?.userId;
  const listLifeEvent = useSelector(
    (state: any) => state?.userReducer.listLifeEvents
  );
  const userCache = useSelector(
    (state: any) => state?.socialSaveUserReducer.userInfo
  )?.filter(item => userId === item?.username || userId === item?.id);
  const aboutUserCache = useSelector(
    (state: any) => state?.socialSaveUserReducer.aboutUser
  )?.filter(item => userId === item?.username || userId === item?.id);
  const lifeEventsCache = useSelector(
    (state: any) => state?.socialSaveUserReducer?.lifeEvents
  )?.filter(item => userId === item?.userName || userId === item?.userId);
  const listFriendCache = useSelector(
    (state: any) => state?.socialSaveUserReducer.listFriends
  )?.filter(item => userId === item?.userId || userId === item?.userName);
  const statusFriendCache = useSelector(
    (state: any) => state?.socialSaveUserReducer.statusFriends
  )?.filter(item => userId === item?.userId || userId === item?.userName);
  const socialCategoriesCache = useSelector(
    (state: any) => state?.socialSaveUserReducer.socialCategory
  );
  const [friendData, setFriendData] = React.useState([]) as any;
  const [friendDataFilter, setFriendDataFilter] = React.useState([]) as any;
  const [isLoadingAction, setIsLoadingAction] = useState<any>(false);

  const handleInforUser = async (userId, source: any) => {
    try {
      let res = await getInforUser(userId, source);
      if (res.status === 200) {
        setIsLoadingAction(false);
        dispatch(getInforlUserReq(res.data));
        dispatch(saveUserInfo(res.data));
        dispatch(userBlock(false));
      }
    } catch (error: any) {
      if (error?.response?.status === 404 || error?.response?.status === 403) {
        setIsLoadingAction(false);
        dispatch(userBlock(true));
      } else if (error?.response?.status === 422) {
        setIsLoadingAction(false);
        dispatch(userLock(error?.response?.data.error));
      }
    }
  };
  const blockUser = useSelector(
    (state: any) => state.socialSaveUserReducer.blockUser
  );
  const friends =
    useSelector((state: any) => state.socialFriendsReducer.listFriends) ?? [];

  async function fetchAboutUser(id, source) {
    let response = await getAboutUser(id, source);
    if (response.status === 200) {
      setIsLoading(false);
      setAboutUser(response.data);
      dispatch(saveAboutUser(response.data));
    }
  }

  async function fetchCategorieSocials(source) {
    let response = await socialCategories(source);
    if (response.status === 200) {
      dispatch(getListSocial(response.data));
      dispatch(saveSocialCategory(response.data));
    }
  }
  async function fetchFriendUser(maxId = null, source) {
    if (userInfor?.id) {
      let response = await getFriendUser(
        userInfor?.id,
        {
          limit: 20,
          max_id: maxId
        } as any,
        source
      );

      if (response.status === 200) {
        dispatch(getListFriendsSuccess(response.data));
        dispatch(
          saveListFriend({
            friends: response.data,
            userId: userInfor?.id,
            userName: userInfor?.username
          })
        );
        const ids = response.data.map(el => el.id).toString();
        const _response = await getListUsers(ids);
        if (_response.status === 200) {
          dispatch(getListStatusFriendsSuccess(_response.data.users));
          dispatch(
            saveStatusFriend({
              statusFriend: _response.data.users,
              userId: userInfor?.id,
              userName: userInfor?.username
            })
          );
        }
      }
    }
  }

  useEffect(() => {
    if (match?.params?.key) {
      setKeyTab({ id: match?.params?.key });
    }
  }, [match?.params?.key]);

  useEffect(() => {
    const CancelToken = axios.CancelToken;
    const source = CancelToken.source();
    if (!userCache?.length) {
      if (userId === userInfor?.id || userId === userInfor?.username) {
        handleInforUser(userInfor.id, source);
        document
          .getElementById('scroll-top')
          ?.scrollIntoView({ behavior: 'smooth' });
        return () => {
          dispatch(destroyUser());
          source.cancel('Operation canceled by the user.');
        };
      } else {
        handleInforUser(userId, source);
      }
    } else {
      dispatch(getInforlUserReq(userCache[0]));
    }
  }, [userId]);

  React.useEffect(() => {
    const CancelToken = axios.CancelToken;
    const source = CancelToken.source();
    setAboutUser({});
    if (userInfor?.id && !aboutUserCache?.length) {
      fetchAboutUser(userInfor?.id, source);
      dispatch(getListLifeEventsRes(userInfor));
      if (friends.length < 1) {
        fetchFriendUser(null, source);
      }
      fetchCategorieSocials(source);
    } else if (aboutUserCache.length) {
      setAboutUser(aboutUserCache[0]);
      dispatch(getListLifeEventSuccess(lifeEventsCache[0]?.lifeEvents));
      if (friends.length < 1) {
        dispatch(getListFriendsSuccess(listFriendCache[0]?.friends));
        dispatch(
          getListStatusFriendsSuccess(statusFriendCache[0]?.statusFriend)
        );
      }
      dispatch(getListSocial(socialCategoriesCache));
      setIsLoading(false);
    }

    return () => source.cancel('Operation canceled by the user.');
  }, [JSON.stringify(userInfor)]);

  React.useEffect(() => {
    if (!match.params.key && !match.params.tab) {
      setKeyTab({ id: 'post' });
    }
  }, [match.params?.key, match.params.tab]);

  React.useEffect(() => {
    return () => {
      dispatch(resetUser('user'));
      dispatch(actionFriend('reset'));
      dispatch(userBlock(false));
    };
  }, [userId]);

  React.useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [userId]);
  return (
    <React.Fragment>
      {match.params.key === 'search' ? (
        <SearchGlobalCenter />
      ) : !blockUser ? (
        <div className={classes.root}>
          <ProfileHeader
            keyTab={keyTab}
            setKeyTab={setKeyTab}
            setAboutUser={setAboutUser}
            aboutUser={aboutUser}
            friendDataFilter={friendDataFilter}
            setFriendDataFilter={setFriendDataFilter}
            handleInforUser={handleInforUser}
            lifeEvents={listLifeEvent}
            type={type}
            isLoading={isLoadingAction}
            setIsLoading={setIsLoadingAction}
          />
          <div className={classes.profileBody}>
            <ProfileBody
              isLoading={isLoading}
              keyTab={keyTab?.id}
              setKeyTab={setKeyTab}
              refScroll={refScroll}
              aboutUser={aboutUser}
              setAboutUser={setAboutUser}
              friendData={friendData}
              setFriendData={setFriendData}
              lifeEvents={listLifeEvent}
              countFollow={userInfor?.followers_count}
              type={type}
            />
          </div>
        </div>
      ) : (
        <SocialEmptyLayout
          icon="fa-solid fa-file-lock"
          primaryText="Bạn hiện không xem được nội dung này"
          secondaryText="Lỗi này thường cho chủ sở hữu chỉ chia sẻ nội dung với một 
          nhóm nhỏ, thay đổi người được xem hoặc đã xoá nội dung."
        />
      )}
    </React.Fragment>
  );
}
