import { Box, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { boxShadow, buttonColor } from 'src/constants/styles';

import { useDispatch, useSelector } from 'react-redux';
import {
  getAlbumGroup,
  getAlbumPage,
  getAlbumUser
} from 'src/apis/SocialAlbum.api';
import { getMediaEvent } from 'src/apis/socialEvent.api';
import { getMediaGroupApi } from 'src/apis/socialGroup';
import { getMediaUser } from 'src/apis/socialUser';
import TabSocial from 'src/components/Tabs/TabSocial';

import Album from './Album';
import MediaDetail from './MediaDetail';

import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import { getMediaGrow } from 'src/apis/socialGrow.api';
import { getMediaPage } from 'src/apis/socialPages.api';
import { getListAlbum, resetAlbum } from 'src/store/action/socialAlbumAction';
const _ = require('lodash');

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: '100%',
    height: '100%',
    ...boxShadow,
    border: '0',
    borderRadius: 10,
    margin: '20px 0px',
    padding: 16,
    minHeight: '650px'
  },
  textTitle: {
    fontSize: '20px !important',
    fontWeight: '700 !important'
  },
  buttonText: {
    fontSize: '15px !important',
    color: buttonColor.backgroundColor,
    fontWeight: '500 !important',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  wrapTitle: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  wrapTab: {
    margin: 20
  }
}));

interface DetailPhoto {
  type?: string | any;
  groupSelected?: any;
  eventId?: string | any;
  growId?: string | any;
  pageId?: string | any;
  pageInfo?: any;
  typeLink?: string | any;
}

const Index: React.FC<DetailPhoto> = props => {
  const classes = useStyles();
  const { type, groupSelected, eventId, growId, pageId, pageInfo, typeLink } =
    props;
  const [keyTab, setKeyTab] = React.useState<any>('photos');
  const [mediaData, setMediaData] = React.useState<any>([]);
  const [videoData, setVideoData] = React.useState<any>([]);
  const [momentData, setMomentData] = React.useState<any>([]);
  const [photosData, setPhotosData] = React.useState<any>([]);
  const [hasMore, setHasMore] = React.useState(true);
  const dispatch = useDispatch();
  const match: any = useRouteMatch();
  const history = useHistory();
  const userReducer =
    useSelector((state: any) => state?.userReducer.infor) ?? {};
  const albumData = useSelector(
    (state: any) => state.socialAlbumReducer.listAlbum
  );
  const listMenu = [
    { text: 'Ảnh', id: 'photos', type: 'image' },
    { text: 'Video', id: 'videos', type: 'video' },
    { text: 'Khoảnh khắc', id: 'moments', type: 'video' },
    { text: 'Album', id: 'albums', type: 'image' }
  ];
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  let query = useQuery();

  const handleChange = (event: React.ChangeEvent<{}>, newValue: number) => {
    let newKeyValue = (
      groupSelected
        ? listMenu
        : listMenu?.filter((item: any) =>
            type === 'video' ? item.type === 'video' : item.type !== 'video'
          )
    )[newValue].id;
    if (newKeyValue !== match?.params?.tab) {
      if (type === 'group') {
        history.push(`/group/${match?.params?.id}/file/${newKeyValue}`);
      } else if (userReducer?.id) {
        if (type === 'user') {
          if (typeLink) {
            history.push(
              `/friends/${typeLink}/${
                userReducer?.username ? userReducer?.username : userReducer?.id
              }/file_albums/${newKeyValue}`
            );
          } else {
            history.push(
              `/user/${
                userReducer?.username ? userReducer?.username : userReducer?.id
              }/file_albums/${newKeyValue}`
            );
          }
        } else {
          if (typeLink) {
            history.push(
              `/friends/${typeLink}/${
                userReducer?.username ? userReducer?.username : userReducer?.id
              }/file_videos/${newKeyValue}`
            );
          } else {
            history.push(
              `/user/${
                userReducer?.username ? userReducer?.username : userReducer?.id
              }/file_videos/${newKeyValue}`
            );
          }
        }
      } else if (type === 'page') {
        history.push(`/page/${match.params?.id ?? pageId}/file/${newKeyValue}`);
      } else if (type === 'marketplace') {
        history.push(
          `/marketplace/shop/home/file?page_id=${pageId}&tab=${newKeyValue}`
        );
      }
      setMediaData([]);
      setKeyTab(newKeyValue);
    }
  };
  async function getMediaInfo(maxId = null) {
    let response;
    let params = {
      media_type:
        keyTab === 'moments' ||
        keyTab === 'videos' ||
        match?.params?.key === 'video' ||
        match.params.key === 'file_videos'
          ? 'video'
          : 'image',
      post_type: keyTab === 'moments' ? 'moment' : null,
      limit: 10,
      max_id: userReducer?.id ? null : maxId,
      page: (() => {
        switch (keyTab) {
          case 'moments':
            return momentData.length / 10 + 1;
          case 'videos':
            return videoData.length / 10 + 1;
          case 'photos':
            return mediaData.length / 10 + 1;
          default:
            return null;
        }
      })()
    };
    if (groupSelected?.id) {
      response = await getMediaGroupApi(groupSelected.id, params);
    } else if (userReducer?.id) {
      response = await getMediaUser(userReducer?.id, params, null);
    } else if (eventId) {
      response = await getMediaEvent(eventId, params);
    } else if (growId) {
      response = await getMediaGrow(growId, params);
    } else if (pageId) {
      response = await getMediaPage(pageId, params);
    }
    if (response.status === 200) {
      if (response.data.length < 10) {
        setHasMore(false);
      }
      setMediaData(prev => _.uniqBy([...prev, ...response.data], 'id'));
    } else {
      setHasMore(false);
    }
  }

  async function getListAlbums(maxId = null) {
    let response;
    if (type === 'group') {
      response = await getAlbumGroup(groupSelected?.id, {
        limit: 10,
        max_id: maxId
      });
    } else if (type === 'user') {
      response = await getAlbumUser(userReducer?.id, {
        limit: 10,
        max_id: maxId
      });
    } else if (type === 'page' || type === 'marketplace') {
      response = await getAlbumPage(pageId, {
        limit: 10,
        max_id: maxId
      });
    }
    if (response.status === 200) {
      if (response.data.length) {
        dispatch(getListAlbum([...albumData, ...response.data]));
      } else {
        setHasMore(false);
      }
    }
  }

  const funcLoad = () => {
    let mediaLast =
      keyTab === 'albums' ? [...albumData].pop() : [...mediaData].pop();
    let maxId = mediaLast?.id;

    if (mediaData.length && keyTab !== 'albums') {
      getMediaInfo(maxId);
    } else if (albumData.length && keyTab === 'albums') {
      getListAlbums(maxId);
    }
  };

  React.useEffect(() => {
    if (mediaData !== 'undefined' && keyTab !== 'albums') {
      let dataVideos = mediaData?.filter(
        (item: any) =>
          item?.status_media?.post_type !== 'moment' && item?.type === 'video'
      );
      let dataMoments = mediaData?.filter(
        (item: any) =>
          item?.post_type === 'moment' || //group
          item?.status_media?.post_type === 'moment' //account
      );
      let dataImages = mediaData?.filter((item: any) => item?.type === 'image');
      // Đoạn này gây ra call thừa lần cuối cùng
      // if (
      //   dataVideos.length < 10 &&
      //   keyTab !== 'moments' &&
      //   keyTab !== 'photos'
      // ) {
      //   setHasMore(false);
      // } else {
      //   setHasMore(true);
      // }
      setVideoData(dataVideos);
      setMomentData(dataMoments);
      setPhotosData(dataImages);
    }
  }, [mediaData.length]);

  React.useEffect(() => {
    if (type === 'marketplace') {
      setKeyTab(query.get('tab') || 'photos');
    } else if (match?.params?.key) {
      setMediaData([]);
      // grow/id/video
      setKeyTab(match?.params?.tab ?? match?.params?.key);
    }
  }, [match?.params?.key, type, userReducer?.id, match?.params?.tab]);

  React.useEffect(() => {
    if (!mediaData.length && keyTab) {
      if (
        (groupSelected?.id || userReducer?.id || eventId || growId || pageId) &&
        keyTab !== 'albums'
      ) {
        setHasMore(true);
        getMediaInfo();
      }
    }
  }, [
    userReducer?.id,
    groupSelected?.id,
    eventId,
    growId,
    pageId,
    mediaData.length,
    keyTab
  ]);

  React.useEffect(() => {
    if (
      keyTab === 'albums' &&
      !albumData.length &&
      (userReducer?.id || groupSelected?.id || pageId)
    ) {
      dispatch(getListAlbum([]));
      getListAlbums();
    }
  }, [keyTab, userReducer?.id, groupSelected?.id, pageId]);

  React.useEffect(() => {
    return () => {
      dispatch(resetAlbum());
    };
  }, []);

  React.useEffect(() => {
    if (keyTab === 'albums' && albumData?.length < 10 && albumData.length) {
      setHasMore(false);
    }
  }, [keyTab, JSON.stringify(albumData)]);

  const renderComponentTag = () => {
    if (type === 'marketplace') {
      switch (query.get('tab')) {
        case 'albums':
          return (
            <Album
              funcLoad={funcLoad}
              hasMore={hasMore}
              albumData={albumData}
              groupSelected={groupSelected}
              userInfo={userReducer}
              pageInfo={pageInfo}
              type={type}
            />
          );
        case 'moments':
          return (
            <MediaDetail
              funcLoad={funcLoad}
              mediaData={momentData}
              hasMore={hasMore}
              setMediaData={setMediaData}
              groupSelected={groupSelected}
            />
          );
        default:
          return (
            <MediaDetail
              groupSelected={groupSelected}
              funcLoad={funcLoad}
              mediaData={keyTab === 'photos' ? photosData : videoData}
              type={keyTab}
              hasMore={hasMore}
              setMediaData={setMediaData}
              setVideoData={setVideoData}
              pageInfo={pageInfo}
            />
          );
      }
    } else {
      switch (match?.params?.tab) {
        case 'albums':
          return (
            <Album
              funcLoad={funcLoad}
              hasMore={hasMore}
              albumData={albumData}
              groupSelected={groupSelected}
              userInfo={userReducer}
              pageInfo={pageInfo}
              type={type}
            />
          );
        case 'moments':
          return (
            <MediaDetail
              funcLoad={funcLoad}
              mediaData={momentData}
              hasMore={hasMore}
              setMediaData={setMediaData}
              groupSelected={groupSelected}
            />
          );
        default:
          return (
            <MediaDetail
              groupSelected={groupSelected}
              funcLoad={funcLoad}
              mediaData={keyTab === 'photos' ? photosData : videoData}
              hasMore={hasMore}
              setMediaData={setMediaData}
              pageInfo={pageInfo}
            />
          );
      }
    }
  };
  return (
    <Box
      className={classes.root}
      sx={{ backgroundColor: 'background.primary' }}
    >
      <div className={classes.wrapTitle}>
        {groupSelected && (
          <Typography className={classes.textTitle}>
            {groupSelected
              ? 'File phương tiện'
              : type === 'image'
              ? 'Ảnh'
              : 'Video'}
          </Typography>
        )}
        {(eventId || growId) && (
          <Typography
            className={classes.textTitle}
            sx={{ paddingBottom: '10px' }}
          >
            {match.params.key === 'video' ? 'Tất cả video' : 'Tất cả ảnh'}
          </Typography>
        )}
      </div>

      {type ? (
        <div className={classes.wrapTab}>
          <TabSocial
            value={keyTab}
            style={{ borderBottom: `3px solid ${buttonColor.backgroundColor}` }}
            listTabs={(!groupSelected
              ? listMenu?.filter((item: any) =>
                  type === 'video'
                    ? item.type === 'video'
                    : item.type !== 'video'
                )
              : listMenu
            )?.map((el: any) => ({
              ...el,
              text: (
                <Typography
                  style={
                    keyTab === el.id
                      ? {
                          fontSize: 15,
                          color: buttonColor.backgroundColor,
                          fontWeight: 500
                        }
                      : { fontSize: 15, color: '#65676B', fontWeight: 500 }
                  }
                >
                  {el.text}
                </Typography>
              )
            }))}
            handleChange={handleChange}
          />
        </div>
      ) : null}

      <div>{renderComponentTag()}</div>
    </Box>
  );
};

export default Index;
