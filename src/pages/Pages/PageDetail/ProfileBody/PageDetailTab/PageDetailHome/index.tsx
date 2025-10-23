import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React, { Suspense, lazy } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { getMediaPage } from 'src/apis/socialPages.api';
import { useMatchMedia } from 'src/common/useMatchMedia';
import { resetActivities } from 'src/store/action/socialPostAction';
import Intro from '../../Intro';
import PageTransparency from './PageTransparency';
import PhotoPage from './PhotoPage';
import QuickInviteLikePage from './QuickInviteLikePage';
import QuickSetupPage from './QuickSetupPage';
import SuggestGroupPage from './SuggestGroupPage';
import VideoPage from './VideoPage';

import StickyBox from 'react-sticky-box';
import { searchFriendUser } from 'src/apis/socialUser';
import Footer from 'src/components/Footer';
import {
  NUMBER_OF_STEPS_TO_COMPLETE_A_PAGE,
  NUMBER_YOU_NEED_TO_INVITE
} from 'src/constants/pageType';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';

const Feed = lazy(() => import('src/components/Feed/Index'));

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    width: '100%'
  },
  rootRight: {
    position: 'static',
    top: -10
  }
}));

interface Props {
  idPage: any;
  refScroll: any;
  pageInfo: any;
  rolePreviewEdit: RolePreviewEdit;
}

const PageDetailHome = (props: Props) => {
  const classes = useStyles();
  const { idPage, refScroll, pageInfo, rolePreviewEdit } = props;
  const isDesktopResolution = useMatchMedia(
    rolePreviewEdit.role ? '(min-width:1120px)' : '(min-width:808px)',
    true
  );
  const [isLoadingImage, setIsLoadingImage] = React.useState(true);
  const [isLoadingVideo, setIsLoadingVideo] = React.useState(true);
  const [imageData, setImageData] = React.useState(null);
  const [videoData, setVideoData] = React.useState(null);
  const history = useHistory();
  const dispatch = useDispatch();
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
  const [loadMoreData, setLoadMoreData] = React.useState(false as any);
  const meInfo = useSelector((state: any) => state?.meReducer.info);

  const [progress, setProgress] = React.useState<number>(0);
  const [showQuickSettings, setShowQuickSettings] = React.useState(false);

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

  async function getMediaInfo(type) {
    let response: any = await getMediaPage(idPage, {
      media_type: type,
      limit: type === 'image' ? 10 : 1
    });

    if (idPage && type === 'image') {
      setIsLoadingImage(false);
      setImageData(response.data);
    } else {
      setIsLoadingVideo(false);
      setVideoData(response.data);
    }
  }

  const getListInvitedUser = async () => {
    let response: any = await searchFriendUser(meInfo?.id, {
      included_invitation_follow_page: pageInfo.id
    });
    if (response.status === 200) {
      setShowQuickSettings(
        response.data?.data?.length < NUMBER_YOU_NEED_TO_INVITE
      );
    }
  };

  React.useEffect(() => {
    if (idPage) {
      getListInvitedUser();
      getMediaInfo('image');
      getMediaInfo('video');
    }
  }, [idPage]);

  React.useEffect(() => {
    return () => {
      dispatch(resetActivities());
    };
  }, []);

  const renderStickyBox = () => {
    return (
      <StickyBox offsetTop={50} offsetBottom={10} style={{ zIndex: 40 }}>
        <div
          className={classes.rootRight}
          style={{
            maxWidth: isDesktopResolution ? '500px' : 780,
            width: '100%'
          }}
        >
          {['admin', 'moderator', 'owner'].includes(rolePreviewEdit.role) &&
            progress < NUMBER_OF_STEPS_TO_COMPLETE_A_PAGE &&
            showQuickSettings && (
              <QuickSetupPage
                progress={progress}
                setProgress={setProgress}
                pageInfo={pageInfo}
              />
            )}
          <Intro pageInfo={pageInfo} />
          <QuickInviteLikePage pageId={idPage} pageInfo={pageInfo} />
          {rolePreviewEdit.role && <SuggestGroupPage pageInfo={pageInfo} />}
          <PhotoPage
            isLoadingImage={isLoadingImage}
            itemData={imageData}
            action={() => {
              if (
                pageInfo?.page_purpose === 'sell_products' &&
                pageInfo?.page_relationship?.role === 'admin'
              ) {
                history.push(`/marketplace/shop/home/file?page_id=${idPage}`);
              } else {
                history.push(`${idPage}/file/photos`);
              }
            }}
          />
          <VideoPage
            isLoadingVideo={isLoadingVideo}
            isDesktopResolution={isDesktopResolution}
            pageInfo={pageInfo}
            itemData={videoData}
            action={() => {
              history.push(`${idPage}/video`);
            }}
          />
          <PageTransparency pageInfo={pageInfo} />
          <Footer />
        </div>
      </StickyBox>
    );
  };
  return (
    <div
      style={{
        display: 'flex',
        alignItems: isDesktopResolution ? 'start' : 'center',
        flexDirection: isDesktopResolution ? 'row' : 'column',
        width: '100%'
      }}
    >
      {!isDesktopResolution ? (
        <div style={{ position: 'relative' }}>{renderStickyBox()}</div>
      ) : (
        renderStickyBox()
      )}
      <div
        id="feed"
        style={{
          width: isDesktopResolution ? '60%' : '100%',
          maxWidth: 780,
          marginLeft: isDesktopResolution ? '15px' : '0px'
        }}
      >
        <Suspense fallback={<></>}>
          <Feed
            loadMoreData={loadMoreData}
            type={'page'}
            idPage={idPage}
            refScroll={refScroll}
            pageInfo={pageInfo}
          />
        </Suspense>
      </div>
    </div>
  );
};

export default PageDetailHome;
