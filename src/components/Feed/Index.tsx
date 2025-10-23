import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardHeader,
  Skeleton,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import _ from 'lodash';
import React, { useEffect } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import NotificationUi from 'src/Notification/NotificationUi';
import {
  getPostDetailApi,
  postWatchHistoriesApi
} from 'src/apis/socialPost.api';
import logo from 'src/assets/images/LogoEmso.svg';
import CUPost from 'src/components/CUPost';
import CarouselV2Pinned from 'src/components/Carousel/CarouselV2';
import VisibilityComponent from 'src/components/Visibility';
import { GROUP_TYPE } from 'src/constants/groupType';
import { PAGE_TYPE } from 'src/constants/pageType';
import { PATHS } from 'src/constants/paths';
import { boxShadow } from 'src/constants/styles';
import CourseSuggest from 'src/pages/Courses/CourseSuggest';
import FriendSuggest from 'src/pages/Friends/FriendDiscover';
import GroupSuggest from 'src/pages/Groups/GroupSuggestFeed';
import MarketSuggest from 'src/pages/Marketplaces/MarketSuggest';
import MomentSuggest from 'src/pages/Moment/MomentSuggest';
import MusicSuggest from 'src/pages/MusicSpace/MusicSuggest';
import PageSuggest from 'src/pages/Pages/PageSuggest';
import {
  saveCachePage,
  saveCachePageUser,
  typeSaveCache
} from 'src/store/action/saveCacheAction';
import {
  actionReload,
  getListPinPostReq,
  getListPinPostSuccess,
  getPostRequestAction,
  getPostSuccessAction,
  getSchedulePostReq,
  resetActivities,
  resetNotiSharePost,
  resetPinnedPost,
  statusProcessing,
  updateIdsWatchHistory,
  updatePath
} from 'src/store/action/socialPostAction';
import DialogListPost from '../Dialog/DialogListPost';
import SocialPost from '../SocialPost';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';
const useStyles = makeStyles((theme: any) => ({
  hiddenDiscussion: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.mode === 'dark' ? '#aaaa18' : '#fff',
    padding: '20px',
    borderRadius: '10px'
  },
  textHiddent: {
    fontSize: '16px !important',
    fontWeight: '500 !important'
  },
  subText: {
    color: theme.palette.text.customColor,
    fontSize: '15px !important',
    marginTop: 17,
    padding: '0px 5px 0px 5px'
  }
}));
const Feed = React.memo((props: any) => {
  let {
    type,
    idPage,
    uuid,
    visibility,
    idEvent,
    userInfo,
    hiddenCUPost,
    idProject,
    idCourse,
    loadMoreData,
    infoData,
    typeCheck,
    allowDiscussion
  } = props;
  const classes = useStyles();
  const dispatch = useDispatch();
  const [openCUPost, setOpenCUPost] = React.useState(false);
  const [sortBy, setSortBy] = React.useState('new_post');
  const [postDetail, setPostDetail] = React.useState<any>(''); //Có thể detail status được trả về từ thông báo
  const [numberItem, setNumberItem] = React.useState<any>(2);
  const [shouldSaveCache, setShouldSaveCache] = React.useState(false);
  const [maxId, setMaxId] = React.useState<any>(null);
  const [backdatedTimestamp, setBackdatedTimestamp] = React.useState<any>(null);

  const [openNoti, setOpenNoti] = React.useState(false);
  const [openDialogListPost, setOpenDialogListPost] =
    React.useState<any>(false);
  const history = useHistory();
  const match: any = useRouteMatch();
  const groupSelected =
    useSelector((state: any) => state?.groupReducer?.groupSelected) || {};
  const page = useSelector((state: any) => state?.pageReducer.info);
  const rolePage: RolePreviewEdit = useSelector(
    (state: any) => state.pageReducer?.rolePreviewEdit
  );
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [feedKey, setFeedKey] = React.useState<string | null>(null);
  const eventInfo = useSelector((state: any) => state.eventReducer.info);
  const growInfo = useSelector((state: any) => state.growReducer.info);
  const courseInfo = useSelector((state: any) => state.courseReducer.info);
  const meInfo = useSelector((state: any) => state.meReducer?.info);
  const groupRelationShip =
    useSelector((state: any) => state.groupReducer.groupRelationShip) || {};
  const errorPost =
    useSelector((state: any) => state.socialPostReducer.error) || {};
  let activities =
    useSelector((state: any) => {
      return state.socialPostReducer.activities;
    }) || [];
  const containerRef: any = React.useRef(null);

  let activitiesCache =
    useSelector((state: any) => {
      return state.saveCacheReducer.activitiesCache;
    }) || [];

  let activitiesCacheUser = useSelector((state: any) => {
    return state.saveCacheReducer.activitiesCacheUser;
  })?.filter(el => el.userId === uuid);

  const pinUser = useSelector(
    (state: any) => state?.socialSaveUserReducer.pinUser
  )?.filter(item => uuid === item?.userId);

  const reload = useSelector((state: any) => {
    return state.socialPostReducer.reload;
  });

  let typeCache = useSelector((state: any) => {
    return state.saveCacheReducer.typeCache;
  });
  let pinnedPost = useSelector(
    (state: any) => state.socialPostReducer.pinnedPost
  );
  let isLoadActivities = useSelector((state: any) => {
    return state.socialPostReducer.isLoadActivities;
  });

  let processingPost = useSelector(
    (state: any) => state.socialPostReducer.processing
  );

  let scheduledPost = useSelector(
    (state: any) => state.socialPostReducer.scheduledPost
  );
  const [widthPin, setWidthPin] = React.useState(333.5);
  //Xử lý danh sách status trả về. Loại bỏ postDetail
  let activitiesNoti = activities?.filter(
    (el: any) => el.id !== postDetail?.id
  );
  const scrollPosition = parseInt(
    sessionStorage.getItem('scrollPosition') as any,
    10
  );

  let query = useQuery();
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const [idPostNoti, setIdPostNoti] = React.useState<any>(query.get('post')); //Có thể target vào id status được trả về từ thông báo
  const [tempViewedPostIds, setTempViewedPostIds] = React.useState<number[]>(
    []
  );
  const listIdsWatchHistory = useSelector(
    (state: any) => state.socialPostReducer.listIdsWatchHistory
  );

  function differenceArray(arrA, arrB) {
    return arrA.filter(item => !arrB.includes(item));
  }
  const callApiWatchHistory = async (data: any) => {
    let res = await postWatchHistoriesApi({
      action_type: 'impressions',
      status_ids: data
    });
    if (res.status === 200) {
      dispatch(updateIdsWatchHistory(data));
    }
  };

  const loaderRef: any = React.useRef();

  const getDetailPost = async idPost => {
    let response;
    response = await getPostDetailApi(idPost);

    if (response.status === 200) {
      setPostDetail(response.data);
    }
  };

  useEffect(() => {
    // random feed_key
    const randomFeedKey = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, '0');
    setFeedKey(randomFeedKey);
  }, []);

  useEffect(() => {
    // random feed_key
    if (reload) {
      const randomFeedKey = Math.floor(Math.random() * 1000000)
        .toString()
        .padStart(6, '0');
      setFeedKey(randomFeedKey);
      setMaxId(null);
      setBackdatedTimestamp(null);
    }
  }, [reload]);

  const loadActivity = React.useCallback(
    (maxId, backdated_timestamp, limit) => {
      if (feedKey) {
        dispatch(
          getPostRequestAction(
            {
              feed_key: feedKey,
              role:
                type === 'page' && rolePage?.role && rolePage?.page_owner_id
                  ? 'page'
                  : null,
              max_backdated_timestamp:
                type === 'page' ? backdated_timestamp : null,
              max_id: type !== 'page' ? maxId : null,
              sort_by:
                type === PAGE_TYPE.group && sortBy
                  ? sortBy
                  : type === GROUP_TYPE.allGroup
                  ? visibility
                  : null,
              page_id: type === 'page' ? idPage : null,
              page_owner_id: type === 'page' ? idPage : null,
              event_id: type === 'event' ? idEvent : null,
              project_id: type === 'project' ? idProject : null,
              course_id: type === 'course' ? idCourse : null,
              exclude_replies: true,
              id: uuid ? uuid : null,
              limit: type === 'page' && !backdated_timestamp ? 10 : limit //Lần đầu call sẽ là 10
            },
            type,
            window.location.href
          )
        );
      }
    },
    [
      dispatch,
      visibility,
      idPage,
      uuid,
      idEvent,
      window.location.href,
      sortBy,
      idProject,
      idCourse,
      loadMoreData,
      feedKey,
      rolePage?.role
    ]
  );
  const resetActivity = React.useCallback(() => {
    return dispatch(resetActivities('activity'));
  }, [dispatch]);

  let hasMore = useSelector((state: any) => {
    return state.socialPostReducer?.hasMore;
  });
  const funcLoad = () => {
    dispatch(updatePath(match.path));
    dispatch(actionReload(false));

    let postLast = [...activities].pop();
    if (postLast?.score ?? postLast?.id) {
      setMaxId(postLast?.score ?? postLast?.id);
    }

    if (postLast?.backdated_timestamp) {
      setBackdatedTimestamp(postLast?.backdated_timestamp);
    }
  };

  useEffect(() => {
    // Nếu backdatedTimestamp bằng null thì sẽ gọi do setBackdatedTimestamp(null) không làm thay đổi state dẫn đến không gọi loadActivity

    if (type === 'page' && !backdatedTimestamp) {
      loadActivity(null, null, 3);
    }
    return () => {
      resetActivity();
      setMaxId(null);
      setBackdatedTimestamp(null);
      // dispatch(typeSaveCache(null));
    };
  }, [rolePage?.role]);

  useEffect(() => {
    if (type === 'page' && feedKey) {
      loadActivity(maxId, backdatedTimestamp, 3);
    }
  }, [backdatedTimestamp, idPage, feedKey]);

  useEffect(() => {
    if (type !== 'page' && feedKey) {
      loadActivity(maxId, backdatedTimestamp, 3);
    }
  }, [maxId, feedKey]);

  const handleLoad = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    sessionStorage.setItem('scrollPosition', '0');
  };

  const handleLoaderApi = _.debounce(async () => {
    let postLast = [...activities].pop();
    let maxId = postLast?.score ?? postLast?.id;
    if (maxId) {
      funcLoad();
    }
  }, 1000);

  const handleSavePost = () => {
    if (typeCache === 'stream_home') {
      dispatch(saveCachePage(activities));
    } else if (typeCache === 'stream_profile' && activities) {
      dispatch(
        saveCachePageUser({
          activitiesUser: activities.slice(0, 3),
          userId: uuid
        })
      );
    }
  };

  useEffect(() => {
    if (type === 'stream_home' && typeCache !== 'update') {
      if (!activities.length && !activitiesCache.length) {
        funcLoad();
        handleLoad();
      } else if (!activities.length && activitiesCache.length) {
        dispatch(
          getPostSuccessAction(activitiesCache, type, window.location.href)
        );
      }
    } else if (type === 'stream_profile') {
      if (
        !activities.length &&
        !activitiesCacheUser[0]?.activitiesUser?.length
      ) {
        funcLoad();
      } else if (
        !activities.length &&
        activitiesCacheUser[0]?.activitiesUser?.length
      ) {
        dispatch(
          getPostSuccessAction(
            activitiesCacheUser[0]?.activitiesUser,
            type,
            window.location.href
          )
        );
      }
    } else if (!activities.length) {
      funcLoad();
    }
  }, [
    loadMoreData,
    JSON.stringify(activities),
    JSON.stringify(activitiesCache)
  ]);

  useEffect(() => {
    const screenHeight = window.innerHeight;
    const containerHeight = containerRef.current?.clientHeight;

    if (
      hasMore &&
      activities.length > 0 &&
      typeof containerHeight === 'number' &&
      containerHeight > 0 &&
      containerHeight < screenHeight
    ) {
      funcLoad();
    }
  }, [hasMore, activities, maxId]);

  useEffect(() => {
    if (idPostNoti) {
      getDetailPost(idPostNoti);
    }
  }, [idPostNoti]);

  useEffect(() => {
    if (activities.length == 0) {
      setShouldSaveCache(true);
    }
  }, [activities.length]);

  React.useEffect(() => {
    if (
      page &&
      page?.id &&
      (page?.page_relationship?.following || page?.page_relationship?.like)
    ) {
      dispatch(getSchedulePostReq(page?.id, 'page'));
    } else if (
      groupSelected &&
      groupSelected?.id &&
      (groupRelationShip?.admin || groupRelationShip?.moderator)
    ) {
      dispatch(getSchedulePostReq(groupSelected?.id, 'group'));
    }
  }, [JSON.stringify(groupSelected), JSON.stringify(groupRelationShip)]);

  React.useEffect(() => {
    return () => {
      resetActivity();
      setMaxId(null);
      setBackdatedTimestamp(null);
      setShouldSaveCache(false);
      // dispatch(typeSaveCache(null));
    };
  }, [visibility, type, match.path, sortBy, idPage]);

  React.useEffect(() => {
    setIdPostNoti(query.get('post'));
  }, [query.get('post')]);

  React.useEffect(() => {
    if (!activities.length) {
      dispatch(updatePath(match.path));
      if (type === 'stream_home') {
        dispatch(typeSaveCache('stream_home'));
      } else if (type === 'stream_profile') {
        dispatch(typeSaveCache('stream_profile'));
      } else {
        dispatch(typeSaveCache(null));
      }
    }
  }, [type]);

  React.useEffect(() => {
    if (idPage) {
      dispatch(getListPinPostReq(idPage, type, window.location.href));
    } else if (groupSelected?.id) {
      dispatch(
        getListPinPostReq(groupSelected?.id, type, window.location.href)
      );
    } else {
      if (type === 'stream_profile' && pinUser.length) {
        dispatch(getListPinPostSuccess(pinUser[0]?.pinUser));
      } else {
        dispatch(getListPinPostReq(uuid, type, window.location.href));
      }
    }
  }, [idPage, idEvent, uuid, groupSelected?.id, type, pinUser?.length]);

  useEffect(() => {
    // Khi back về feed cần đợi activities reset xong sau đó mới lưu lại cache
    if (shouldSaveCache) {
      handleSavePost();
    }
  }, [JSON.stringify(activities), typeCache]);

  useEffect(() => {
    if (loaderRef.current && scrollPosition < 200 && type === 'stream_home') {
      handleLoaderApi();
    }
  }, []);

  useEffect(() => {
    return () => {
      dispatch(resetPinnedPost('pinned_post'));
    };
  }, []);

  React.useEffect(() => {
    if (processingPost === 'pending') {
      dispatch(resetNotiSharePost());
      setOpenNoti(true);
    }
    return () => {
      dispatch(statusProcessing(''));
    };
  }, [processingPost]);

  const renderBoxCreatePost = () => {
    if (type === GROUP_TYPE.allGroup) {
      return null;
    } else if (groupSelected?.inactivate_reason) {
      return null;
    } else if (type && type === 'group') {
      return null;
    } else if (type === 'friend-discover') {
      return null;
    } else if (
      groupSelected?.post_approval_setting === 'ADMIN_ONLY' &&
      !groupRelationShip.admin
    ) {
      return null;
    } else if (type && type === 'page') {
      return ['admin', 'moderator', 'owner'].includes(rolePage.role) ? (
        <CUPost
          type={type}
          openCUPost={openCUPost}
          setOpenCUPost={setOpenCUPost}
          pageInfo={page}
          errorPost={errorPost}
          idPostNoti={idPostNoti}
          setIdPostNoti={setIdPostNoti}
        />
      ) : null;
    } else if (type && type === 'event') {
      return !hiddenCUPost ? (
        <CUPost
          type={type}
          openCUPost={openCUPost}
          setOpenCUPost={setOpenCUPost}
          eventInfo={eventInfo}
          errorPost={errorPost}
          idPostNoti={idPostNoti}
          setIdPostNoti={setIdPostNoti}
        />
      ) : null;
    } else if (type && type === 'project') {
      return !hiddenCUPost ? (
        <CUPost
          type={type}
          openCUPost={openCUPost}
          setOpenCUPost={setOpenCUPost}
          projectInfo={growInfo}
          errorPost={errorPost}
          idPostNoti={idPostNoti}
          setIdPostNoti={setIdPostNoti}
        />
      ) : null;
    } else if (type && type === 'course') {
      return !hiddenCUPost ? (
        <CUPost
          type={type}
          openCUPost={openCUPost}
          setOpenCUPost={setOpenCUPost}
          courseInfo={courseInfo}
          errorPost={errorPost}
          idPostNoti={idPostNoti}
          setIdPostNoti={setIdPostNoti}
          allowDiscussion={allowDiscussion}
        />
      ) : null;
    } else if (type && meInfo?.id !== uuid) {
      return !hiddenCUPost ? (
        <CUPost
          type={type}
          openCUPost={openCUPost}
          setOpenCUPost={setOpenCUPost}
          friendShared={userInfo}
          errorPost={errorPost}
          idPostNoti={idPostNoti}
          setIdPostNoti={setIdPostNoti}
        />
      ) : null;
    } else {
      return !hiddenCUPost ? (
        <CUPost
          type={type}
          openCUPost={openCUPost}
          setOpenCUPost={setOpenCUPost}
          errorPost={errorPost}
          idPostNoti={idPostNoti}
          setIdPostNoti={setIdPostNoti}
        />
      ) : null;
    }
  };

  const renderSortPost = () => {
    let typeSort: any = [
      {
        key: 'newest_activity',
        label: 'Hoạt động mới nhất',
        subLabel: 'Hiển thị bài viết có bình luận gần đây đầu tiên.'
      },
      {
        key: 'new_post',
        label: 'Bài viết mới',
        subLabel: 'Hiển thị bài viết gần đây đầu tiên.'
      }
    ];
    return (
      <div style={{ margin: '8px 0px -8px 0px' }}>
        <VisibilityComponent
          visibility={sortBy}
          setVisibility={setSortBy}
          listVisibility={typeSort}
        />
      </div>
    );
  };
  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 1160) {
        setNumberItem(1);
        setWidthPin(window.innerWidth - 20);
      } else {
        setNumberItem(2);
        setWidthPin(window.innerWidth / 2 - 10);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const renderItem = (item: any, index: any) => {
    return (
      <SocialPost
        key={item.id}
        post={item}
        type={type}
        typePost={'pinned'}
        stylePost={{
          height: '100%',
          width: '100%',
          position: 'relative',
          marginTop: 0
        }}
        actionContent={() => {
          if (type === 'stream_profile') {
            //Dùng action close trong dialog preview media
          } else {
            history.push(
              `/${
                item.page?.username ??
                item.page?.id ??
                item.group?.username ??
                item.group?.id ??
                item.account?.username ??
                item.account?.id
              }/posts/${item.id}`
            );
          }
        }}
        setTempViewedPostIds={setTempViewedPostIds}
        tempViewedPostIds={tempViewedPostIds}
        setOpenSnackbar={setOpenSnackbar}
        setNoti={setNoti}
      />
    );
  };
  const renderPinedPost = () => {
    return (
      <CarouselV2Pinned
        widthPin={widthPin}
        id="pinned"
        title={type === 'stream_profile' ? 'Bài viết đã ghim' : 'Đáng chú ý'}
        component={renderItem}
        data={pinnedPost}
        elOfPage={numberItem}
        styleRoot={{
          minHeight: '600px'
        }}
        itemComponentStyle={{
          boxShadow: '0px 5px 15px 0px rgba(0, 0, 0, 0.15)'
        }}
        typeCarousel="pinnedPost"
      />
    );
  };

  const renderLoadPost = () => {
    return (
      <Card
        sx={{ width: '100%', marginTop: '20px', ...boxShadow }}
        ref={loaderRef}
      >
        <CardHeader
          avatar={
            <Skeleton
              animation="wave"
              variant="circular"
              width={40}
              height={40}
              // sx={{ bgcolor: '#f0f0f0' }}
            />
          }
          title={
            <Skeleton
              animation="wave"
              height={20}
              width="27%"
              // sx={{ bgcolor: '#f0f0f0' }}
            />
          }
          subheader={
            <Skeleton
              animation="wave"
              height={20}
              width="30%"
              // sx={{ bgcolor: '#f0f0f0' }}
            />
          }
        />
        {
          <Skeleton
            sx={{ height: '380px' }}
            animation="wave"
            variant="rectangular"
          />
        }
        <CardContent sx={{ display: 'flex', justifyContent: 'space-around' }}>
          <React.Fragment>
            <Skeleton
              animation="wave"
              height={20}
              width="18%"
              // sx={{ bgcolor: '#f0f0f0' }}
            />
            <Skeleton
              animation="wave"
              height={20}
              width="18%"
              // sx={{ bgcolor: '#f0f0f0' }}
            />
            <Skeleton
              animation="wave"
              height={20}
              width="18%"
              // sx={{ bgcolor: '#f0f0f0' }}
            />
          </React.Fragment>
        </CardContent>
      </Card>
    );
  };

  //Xử lý lượt hiển thị bài viết
  React.useEffect(() => {
    const intervalId = setInterval(() => {
      // Gọi hàm bạn muốn thực hiện sau mỗi 3 giây ở đây
      const currentListIds = listIdsWatchHistory; // Lấy giá trị mới nhất từ reducer
      const newIds = differenceArray(tempViewedPostIds, currentListIds);
      if (newIds.length) {
        callApiWatchHistory(newIds);
      }
    }, 3000);

    return () => {
      clearInterval(intervalId); // Đảm bảo xóa interval khi component bị unmount
    };
  }, [tempViewedPostIds, listIdsWatchHistory]);
  return (
    <React.Fragment>
      {renderBoxCreatePost()}
      {pinnedPost?.length > 0 && type !== 'stream_home' && renderPinedPost()}
      {type === PAGE_TYPE.group &&
        !idPostNoti &&
        !visibility &&
        typeCheck !== 'preview' &&
        renderSortPost()}

      {typeCheck !== 'preview' ? (
        <InfiniteScroll
          dataLength={activities.length}
          next={funcLoad}
          hasMore={hasMore}
          loader={renderLoadPost()}
          style={{ overflow: 'hidden' }}
          scrollThreshold={0.6}
          endMessage={
            <Box
              sx={{
                backgroundColor: 'background.primary',
                borderRadius: 10,
                width: '100%',
                padding: '10px',
                margin: '20px 0px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                ...boxShadow
              }}
            >
              <div style={{ marginRight: '20px' }}>
                <Typography style={{ fontSize: 20 }}>
                  <b>
                    {!courseInfo?.allow_discussion && type === 'course'
                      ? 'Khóa học đã ẩn tính năng thảo luận!'
                      : 'Không còn dữ liệu cũ hơn!'}
                  </b>
                </Typography>
              </div>
              <img
                alt=""
                src="https://s3.hn-1.cloud.cmctelecom.vn/sn-web/media_attachments/files/111/508/555/905/552/797/original/cd936091a537ac71.png"
                style={{ width: '50px' }}
              ></img>
            </Box>
          }
        >
          <div className="container" ref={containerRef}>
            <>
              {postDetail && idPostNoti ? (
                <>
                  <Typography
                    marginTop="12px"
                    paddingLeft="16px"
                    fontWeight={600}
                  >
                    Từ thông báo
                  </Typography>
                  <SocialPost
                    key={postDetail?.id}
                    post={postDetail}
                    type={type}
                    setTempViewedPostIds={setTempViewedPostIds}
                    tempViewedPostIds={tempViewedPostIds}
                    setOpenSnackbar={setOpenSnackbar}
                    setNoti={setNoti}
                  />
                  <Typography
                    marginTop="12px"
                    paddingLeft="16px"
                    fontWeight={600}
                  >
                    Hoạt động gần đây
                  </Typography>
                </>
              ) : null}
            </>
            {activities.length ? (
              (postDetail && idPostNoti
                ? activitiesNoti //Xử lý trùng status
                : activities.filter(item => item.processing !== 'pending')
              )?.map((el: any, index) => {
                return (
                  <React.Fragment key={el.id}>
                    <SocialPost
                      post={el}
                      type={type}
                      setTempViewedPostIds={setTempViewedPostIds}
                      tempViewedPostIds={tempViewedPostIds}
                      infoData={infoData}
                      pageInfo={page}
                      eventInfo={eventInfo}
                      courseInfo={courseInfo}
                      projectInfo={growInfo}
                      setOpenSnackbar={setOpenSnackbar}
                      setNoti={setNoti}
                    />

                    {match.path === PATHS.HOME && (
                      <>
                        {index === 10 ? <MomentSuggest /> : null}
                        {index === 20 ? <GroupSuggest /> : null}
                        {index === 30 ? <MusicSuggest /> : null}
                        {index === 40 ? <FriendSuggest /> : null}
                        {index === 50 ? <PageSuggest /> : null}
                      </>
                    )}
                  </React.Fragment>
                );
              })
            ) : !isLoadActivities && type !== 'course' ? (
              <>
                <MarketSuggest />
                <CourseSuggest />
                <FriendSuggest />
                <GroupSuggest />
                <PageSuggest />
                <MomentSuggest />
                <MusicSuggest />
              </>
            ) : type === 'course' && activities?.length === 0 ? (
              <></>
            ) : (
              <Card sx={{ width: '100%', marginTop: '20px', ...boxShadow }}>
                <CardHeader
                  avatar={
                    <Skeleton
                      animation="wave"
                      variant="circular"
                      width={40}
                      height={40}
                      // sx={{ bgcolor: '#f0f0f0' }}
                    />
                  }
                  title={
                    <Skeleton
                      animation="wave"
                      height={20}
                      width="27%"
                      // sx={{ bgcolor: '#f0f0f0' }}
                    />
                  }
                  subheader={
                    <Skeleton
                      animation="wave"
                      height={20}
                      width="30%"
                      // sx={{ bgcolor: '#f0f0f0' }}
                    />
                  }
                />
                {
                  <Skeleton
                    sx={{ height: '380px' }}
                    animation="wave"
                    variant="rectangular"
                  />
                }
                <CardContent
                  sx={{ display: 'flex', justifyContent: 'space-around' }}
                >
                  <React.Fragment>
                    <Skeleton
                      animation="wave"
                      height={20}
                      width="18%"
                      // sx={{ bgcolor: '#f0f0f0' }}
                    />
                    <Skeleton
                      animation="wave"
                      height={20}
                      width="18%"
                      // sx={{ bgcolor: '#f0f0f0' }}
                    />
                    <Skeleton
                      animation="wave"
                      height={20}
                      width="18%"
                      // sx={{ bgcolor: '#f0f0f0' }}
                    />
                  </React.Fragment>
                </CardContent>
              </Card>
            )}
          </div>
        </InfiniteScroll>
      ) : null}

      {openDialogListPost && (
        <DialogListPost
          open={openDialogListPost}
          handleClose={() => setOpenDialogListPost(false)}
          title="Bài viết đã lên lịch"
          type={type}
          listPost={scheduledPost}
        />
      )}
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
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
    </React.Fragment>
  );
});

export default Feed;
