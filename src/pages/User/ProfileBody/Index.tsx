import React, { Suspense, lazy } from 'react';
import { createStyles, makeStyles } from '@mui/styles';
import { Box, Grid, Skeleton, Theme, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { PAGE_TYPE } from 'src/constants/pageType';
import DetailIntro from './DetailIntro/Index';
import Friend from './Friends/Index';
import DetailPhoto from './DetailPhoto/Index';
import Intro from './Intro/Index';
import Photo from './Photo/Index';
import {
  getFriendUser,
  getListNoticeableCollection,
  getMediaUser
} from 'src/apis/socialUser';
import { resetActivities } from 'src/store/action/socialPostAction';
import { useDispatch } from 'react-redux';
import FriendTabRight from './Friends/FriendTabRight';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { getFriendDiscover } from 'src/apis/socialUser';
import Carousel from 'src/components/Carousel';
import FriendDiscoverItem from 'src/pages/Friends/FriendDiscoverItem';
import { PATHS } from 'src/constants/paths';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import StickyBox from 'react-sticky-box';
import { useMatchMedia } from 'src/common/useMatchMedia';
import Footer from 'src/components/Footer';
import Loading from 'src/components/Loading/Loading';
import axios from 'axios';
import {
  saveFriendSuggestUser,
  saveListFriend,
  saveMediaUser,
  saveNotiListCollection
} from 'src/store/action/saveUser';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import { deleteLock } from 'src/store/action/socialUserAction';
const Feed = lazy(() => import('src/components/Feed/Index'));

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      rootRight: {
        position: 'static',
        top: -10
      },
      grid: {
        height: '100%'
      },
      gridItem: {
        height: '100%'
      },
      wrapSticky: {
        position: 'sticky',
        top: '0vh'
      }
    }),
  { index: 1 }
);

function Index(props) {
  const {
    refScroll,
    friendData,
    setFriendData,
    aboutUser,
    setAboutUser,
    keyTab,
    setKeyTab,
    lifeEvents,
    countFollow,
    isLoading,
    type
  } = props;
  const classes = useStyles();
  const history = useHistory();
  const match: any = useRouteMatch();
  const [mediaData, setMediaData] = React.useState();
  const [isLoadingCollection, setIsLoadingCollection] =
    React.useState<any>(true);
  const [isLoadingImage, setIsLoadingImage] = React.useState<any>(true);
  const [isLoadingFriend, setIsLoadingFriend] = React.useState<any>(true);
  const [listData, setListData] = React.useState([]);
  const dispatch = useDispatch();
  const [listCollection, setListCollection] = React.useState<any>([]);
  const [infoCollection, setInfoCollection] = React.useState<any>({
    idCollection: '',
    title: 'Collection',
    idBanner: ''
  });
  const [listMedia, setListMedia] = React.useState([]);

  const userReducer = useSelector((state: any) => state?.userReducer) ?? {};
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  let { id }: any = userReducer?.infor ?? null;
  const isDesktopResolution = useMatchMedia('(min-width:1000px)', true);
  const hasScroll = useSelector(
    (state: any) => state.settingReducer?.hasScroll
  );
  let activities =
    useSelector((state: any) => {
      return state.socialPostReducer.activities;
    }) || [];
  let hasMore = useSelector((state: any) => {
    return state.socialPostReducer?.hasMore;
  });
  let checkLoadMore = useSelector((state: any) => {
    return state.socialPostReducer?.checkLoadMore;
  });
  const listCollectionCache = useSelector(
    (state: any) => state?.socialSaveUserReducer.listCollection
  )?.filter(
    item =>
      match.params?.userId === item?.userId ||
      match.params?.userId === item?.userName
  );
  const friendSuggestCache = useSelector(
    (state: any) => state.socialSaveUserReducer.friendSuggestUser
  )?.filter(item => match.params?.userId === item?.userId);

  const listFriendCache = useSelector(
    (state: any) => state?.socialSaveUserReducer.listFriends
  )?.filter(
    item =>
      match.params?.userId === item?.userId ||
      match.params?.userId === item?.userName
  );
  const mediaUserCache = useSelector(
    (state: any) => state?.socialSaveUserReducer.mediaUser
  )?.filter(item => match.params?.userId === item?.userId);
  const [loadMoreData, setLoadMoreData] = React.useState(false as any);
  const [numberItem, setNumberItem] = React.useState<any>(0);
  const idRemovePost = useSelector(
    (state: any) => state.socialPostReducer.idRemoveTagMention
  );
  React.useEffect(() => {
    let heightClient = document.body.clientHeight;
    let heightFeed: any = document.getElementById('feed')?.offsetHeight;
    if (
      heightClient > heightFeed &&
      hasMore &&
      hasScroll !== true &&
      activities?.length
    ) {
      setLoadMoreData(pre => !pre);
    }
  }, [hasMore, activities?.length, hasScroll, checkLoadMore]);

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 400) {
        setNumberItem(1);
      } else if (window.innerWidth > 400 && window.innerWidth < 900) {
        setNumberItem(2);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setNumberItem(4);
      } else if (window.innerWidth > 1200) {
        setNumberItem(6);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const action = () => {
    history.push('/friends/suggestions');
  };

  React.useEffect(() => {
    if (listCollectionCache.length) {
      setListCollection(listCollectionCache[0]?.listCollection);
      setIsLoadingCollection(false);
    } else if (id) {
      setListCollection([]);
      fetchListCollection(id);
    }
  }, [id]);

  const fetchListCollection = async id => {
    let response = await getListNoticeableCollection(id);
    if (response.status === 200) {
      setIsLoadingCollection(false);
      if (response.data?.length) {
        setListCollection(response.data);
      }
      dispatch(
        saveNotiListCollection({
          listCollection: response.data,
          userId: userReducer?.infor?.id,
          userName: userReducer?.infor?.username
        })
      );
    }
  };

  async function getFriendData(source) {
    let response = await getFriendUser(
      userReducer?.infor?.id,
      { limit: 9 },
      source
    );

    if (id) {
      setIsLoadingFriend(false);
      setFriendData(response.data);
      dispatch(
        saveListFriend({
          friends: response.data,
          userId: userReducer?.infor?.id,
          userName: userReducer?.infor?.username
        })
      );
    }
  }

  async function getMediaInfo(source) {
    let response = await getMediaUser(
      userReducer?.infor?.id,
      {
        media_type: 'image',
        limit: 9
      },
      source
    );
    if (id) {
      setIsLoadingImage(false);
      setMediaData(response.data);
      dispatch(
        saveMediaUser({
          mediaUsers: response.data,
          userId: match.params?.userId
        })
      );
    }
  }

  React.useEffect(() => {
    const CancelToken = axios.CancelToken;
    const source = CancelToken.source();
    if (listFriendCache.length) {
      setFriendData(listFriendCache[0]?.friends);
      setMediaData(mediaUserCache[0]?.mediaUsers);
      setIsLoadingImage(false);
      setIsLoadingFriend(false);
    } else if (id) {
      getFriendData(source);
      getMediaInfo(source);
    }

    return () => source.cancel('Operation canceled by the user.');
  }, [id]);

  React.useEffect(() => {
    return () => {
      dispatch(resetActivities('activity'));
    };
  }, [match.params?.userId]);

  const fetchDataMoment = async () => {
    let response = await getFriendDiscover({
      limit: 25
    });
    if (response.status === 200) {
      const listFriendSuggest = response.data
        ?.filter((el: any) => el.avatar_media)
        ?.slice(0, 10);
      setListData(listFriendSuggest);
      dispatch(
        saveFriendSuggestUser({
          friendSuggest: listFriendSuggest,
          userId: match.params?.userId
        })
      );
    }
  };

  React.useEffect(() => {
    if (friendSuggestCache.length) {
      setListData(friendSuggestCache[0]?.friendSuggest);
    } else {
      fetchDataMoment();
    }
  }, []);
  const FriendItem = (item, index) => {
    return <FriendDiscoverItem item={item} index={index} />;
  };

  const renderBody = key => {
    let result: any = null;
    switch (key) {
      case 'post': {
        result = (
          <div
            id="feed"
            style={{
              width: isDesktopResolution ? '60%' : '100%',
              maxWidth: 700,
              marginLeft: isDesktopResolution ? '15px' : '0px'
            }}
          >
            {Object.keys(userReducer?.infor).length ? (
              <Suspense fallback={<></>}>
                <Feed
                  loadMoreData={loadMoreData}
                  type={PAGE_TYPE?.user}
                  uuid={userReducer?.infor?.id}
                  refScroll={refScroll}
                  userInfo={userReducer?.infor}
                  hiddenCUPost={!userReducer?.infor?.allow_post_status}
                />
              </Suspense>
            ) : null}
          </div>
        );

        break;
      }
      case 'intro': {
        result = (
          <DetailIntro
            isLoading={isLoading}
            aboutUser={aboutUser}
            setAboutUser={setAboutUser}
            lifeEvents={lifeEvents}
          />
        );
        break;
      }
      case 'member': {
        result = <Friend />;
        break;
      }
      case 'file_albums': {
        result = <DetailPhoto type="user" typeLink={type} />;
        break;
      }
      case 'file_videos': {
        result = <DetailPhoto type="video" typeLink={type} />;
        break;
      }
      default:
        result = (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
          bạn đang cố mở có chính xác không."
          />
        );
        break;
    }
    return result;
  };

  const renderStickyBox = () => {
    return (
      <StickyBox offsetTop={50} offsetBottom={10} style={{ zIndex: 100 }}>
        <div
          className={classes.rootRight}
          style={{
            maxWidth: isDesktopResolution ? '500px' : '700px',
            width: '100%',
            minWidth: isDesktopResolution ? '450px' : 'none'
          }}
        >
          <Intro
            isLoadingUser={isLoading}
            isLoadingCollection={isLoadingCollection}
            aboutUser={aboutUser}
            setAboutUser={setAboutUser}
            countFollow={countFollow}
            mediaData={mediaData}
            listCollection={listCollection}
            setListCollection={setListCollection}
            listMedia={listMedia}
            setListMedia={setListMedia}
            infoCollection={infoCollection}
            setInfoCollection={setInfoCollection}
            userReducer={userReducer}
            lifeEvents={lifeEvents}
          />

          <Photo
            isLoading={isLoadingImage}
            itemData={mediaData}
            action={() => {
              setKeyTab({ id: 'photos' });
              history.push(`/user/${match.params?.userId}/file_albums/photos`);
            }}
          />
          <div className={classes.wrapSticky}>
            <FriendTabRight
              isLoading={isLoadingFriend}
              itemData={friendData}
              action={() => {
                setKeyTab({ id: 'member' });
                history.push(`/user/${match.params?.userId}/member`);
              }}
              mutualFriend={
                userReducer?.infor?.relationships?.mutual_friend_count
              }
            />
          </div>
          <Footer />
        </div>
      </StickyBox>
    );
  };

  const renderLoader = () => (
    <Box>
      <Skeleton variant="rectangular" width={'100%'} height={'300px'} />
      <Skeleton />
      <Skeleton />
    </Box>
  );
  React.useEffect(() => {
    //check event component unmount
    return () => {
      dispatch(deleteLock(''));
    };
  }, []);
  return (
    <>
      {!userReducer?.isLock ? (
        <div>
          {(match.params.userId === userReducer?.infor?.id ||
            match.params.userId === userReducer?.infor?.username) &&
          match.path === PATHS.USER &&
          match.params.userId === meInfo.username &&
          !match.params.key &&
          listData?.length > 0 &&
          userReducer?.infor?.friends_count < 50 ? (
            <CarouselV2
              title="Bạn bè bạn có thể biết, hãy kết bạn và làm quen"
              iconTitle={<i className="fa-solid fa-user-group fa-xl"></i>}
              elOfPage={numberItem}
              component={listData.length ? FriendItem : renderLoader}
              data={
                listData?.length
                  ? listData
                  : Array.from(Array(numberItem).keys())
              }
              action={action}
              styleText={{
                display: 'flex',
                alignItems: 'center'
              }}
              itemComponentStyle={{
                height: '30vh'
              }}
            />
          ) : null}
          {Object.keys(userReducer?.infor)?.length > 0 ? (
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: isDesktopResolution ? 'start' : 'center',
                flexDirection: isDesktopResolution ? 'row' : 'column',
                width: '100%'
              }}
            >
              {keyTab === 'post' ? (
                !isDesktopResolution ? (
                  <div style={{ position: 'relative' }}>
                    {renderStickyBox()}
                  </div>
                ) : (
                  renderStickyBox()
                )
              ) : null}
              {userReducer.failed === true ? (
                <SocialEmptyLayout
                  icon="fa-light fa-link"
                  primaryText="Trang này không hiển thị"
                  secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà bạn đang cố mở có chính xác không."
                />
              ) : (
                renderBody(keyTab)
              )}
            </div>
          ) : (
            <Loading
              style={{
                height: '100%',
                '& div:not(:first-child)': {
                  display: 'none'
                }
              }}
            />
          )}
        </div>
      ) : (
        <SocialEmptyLayout
          icon="fa-light fa-link"
          primaryText="Trang này không hiển thị"
          secondaryText={userReducer?.isLock}
        />
      )}
    </>
  );
}

export default Index;
