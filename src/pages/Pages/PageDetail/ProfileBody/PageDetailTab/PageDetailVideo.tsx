// Vấn đề còn: Lần đầu bắt buộc phải chờ api của (video hoặc moment) và listPlay được gọi xong
// mới hiển thị dữ liệu thay cho loading

import { Box, Divider, Grid, Skeleton, Theme, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { getMediaPage, getPlaylistPage } from 'src/apis/socialPages.api';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import CUPost from 'src/components/CUPost';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import TabSocial from 'src/components/Tabs/TabSocial';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { handleTimeShow } from 'src/helpers/string';
import MediaDetail from 'src/pages/User/ProfileBody/DetailPhoto/MediaDetail';

const _ = require('lodash');

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 30,
    minWidth: '436px'
  },
  wrapContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: '10px',
    padding: '10px 10px 0px 10px'
  },
  wrapHeader: {
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '93%',
    [theme.breakpoints.down('xl')]: {
      width: '95%'
    },
    marginTop: 20,
    ...boxShadow
  },
  typography: {
    margin: 10,
    marginBottom: 0,
    fontWeight: 'bold'
  },
  wrapTab: {
    margin: 20
  }
}));

interface PageDetailVideoInterface {
  idPage: any;
  type: string;
  pageInfo: any;
}

const PageDetailVideo: React.FC<PageDetailVideoInterface> = props => {
  const classes = useStyles();
  const { idPage, type, pageInfo } = props;
  const [mediaData, setMediaData] = React.useState<any>([]);
  const [videoPage, setVideoPage] = React.useState<any>([]);
  const [momentPage, setMomentPage] = React.useState<any>([]);
  const [dataPlaylist, setDataPlaylist] = React.useState<any>([]);
  const [isLoadingMedia, setIsLoadingMedia] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasMore, setHasMore] = React.useState(true);
  const [openDialog, setOpenDialog] = React.useState(false);
  const [filesSelected, setFilesSelected] = React.useState<any>([]);
  const [dataPostPlaylist, setDataPostPlaylist] = React.useState<any>([]);
  const [playlistNumber, setPlaylistNumber] = React.useState<any>(0);
  const [keyTab, setKeyTab] = React.useState<any>(type);
  const history = useHistory();

  const theme: any = useTheme();
  useEffect(() => {
    if (filesSelected.length) {
      setOpenDialog(true);
    }
  }, [JSON.stringify(filesSelected)]);

  useEffect(() => {
    if (openDialog === false) {
      setFilesSelected([]);
    }
  }, [openDialog]);

  const funcLoad = () => {
    let mediaLast = [...mediaData].pop();
    let maxId = mediaLast?.id;
    if (idPage && maxId) {
      getMediaInfo(maxId);
    }
  };

  async function getMediaInfo(maxId = null) {
    let response = await getMediaPage(idPage, {
      media_type: type,
      limit: 10,
      max_id: maxId,
      post_type: keyTab === 'moment' ? keyTab : ['default', 'watch']
    });
    if (response.status === 200) {
      setIsLoadingMedia(false);
      const data = response.data;
      const dataVideo = data.filter(
        (item: any) => item?.post_type !== 'moment'
      );
      const dataMoment = data.filter(
        (item: any) => item?.post_type === 'moment'
      );
      if (response.data.length) {
        setMediaData(prev => _.uniqBy([...prev, ...response.data], 'id'));
        if (
          (dataVideo.length < 10 && keyTab !== 'moment') ||
          (dataMoment.length < 10 && keyTab === 'moment')
        ) {
          setHasMore(false);
        }
      } else {
        setHasMore(false);
      }
    }
  }

  //Luồng cũ đối với playlist chỉ lần 10 phần tử đầu. Không phải infiniteScroll
  async function getPlaylistInfo() {
    try {
      let response = await getPlaylistPage(idPage, {
        limit: 10,
        page: 1,
        with_statuses: true
      });
      if (response.status === 200) {
        setIsLoading(false);
        if (response.data.length) {
          setHasMore(false);
          setDataPlaylist(response.data);
        } else {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  React.useEffect(() => {
    if (idPage) {
      getPlaylistInfo();
    }
  }, [idPage]);

  React.useEffect(() => {
    if (keyTab !== 'playList') {
      setMediaData([]);
      setHasMore(true);
    }
    if (idPage) {
      getMediaInfo();
    }
  }, [idPage, keyTab]);

  const listMenu = [
    { text: 'Bài đăng ', id: 'video', type: 'video' },
    { text: 'Khoảnh khắc', id: 'moment', type: 'video' },
    {
      text: 'Danh sách phát',
      id: 'playList',
      type: 'video',
      total: mediaData.length
    }
  ];

  const handleChange = (event: React.ChangeEvent<{}>, newValue: number) => {
    let newKeyValue = (listMenu?.filter((item: any) => item.type === type))[
      newValue
    ].id;
    setKeyTab(newKeyValue);
  };
  useEffect(() => {
    if (mediaData !== 'undefined') {
      setVideoPage(
        mediaData?.filter((item: any) => item?.post_type !== 'moment')
      );
      setMomentPage(
        mediaData?.filter((item: any) => item?.post_type === 'moment')
      );
    }
  }, [mediaData]);

  const GroupItem = (data, index) => {
    return (
      <Box
        sx={{ height: '280px' }}
        onClick={() => {
          history.push(`?v=${data.status.media_attachments[0].id}`, {
            prevPath: history.location.pathname
          });
        }}
      >
        <img
          src={data.status?.media_attachments[0].preview_url || logoEmso}
          alt=""
          style={{
            width: '100%',
            height: '155px',
            objectFit: 'cover',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        />
        <Box
          sx={{
            padding: index === 'watch' ? '5px 0px 0px 0px' : '5px 10px 0px 10px'
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              display: '-webkit-box',
              overflow: 'hidden',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical'
            }}
          >
            {data.status?.content}
          </Typography>
          <Typography variant="subtitle1" gutterBottom sx={{ fontSize: 12 }}>
            {handleTimeShow(data.status?.media_attachments[0].created_at)}
            <span> · </span>
            {data.status?.view_3s} lượt xem
          </Typography>
          <Typography
            variant="subtitle1"
            gutterBottom
            sx={{ fontSize: 12, marginBottom: '25px' }}
          >
            lượt thích {data.status?.favourites_count}
          </Typography>
        </Box>
      </Box>
    );
  };

  useEffect(() => {
    const data = dataPlaylist.filter(item => item.status_series.length);
    setPlaylistNumber(data.length);
  }, [dataPlaylist]);

  return (
    <Box className={classes.root}>
      <Box
        className={classes.wrapHeader}
        sx={{
          ...boxShadow,
          flexDirection: 'column',
          backgroundColor: 'background.primary'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '10px'
          }}
        >
          <Typography className={classes.typography} style={{ fontSize: 20 }}>
            <b>Tất cả video</b>
          </Typography>
        </div>
        <div className={classes.wrapTab}>
          <TabSocial
            value={keyTab}
            style={{ borderBottom: `3px solid ${buttonColor.backgroundColor}` }}
            listTabs={listMenu
              ?.filter((item: any) => item.type === type)
              ?.map((el: any) => ({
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
        <div style={{ width: '100%', padding: '20px', margin: '10px' }}>
          {isLoading || isLoadingMedia ? (
            <Grid container spacing={3}>
              {Array.from(new Array(8)).map((el: any) => {
                return (
                  <Grid item md={3} sm={6} xs={12}>
                    <Skeleton
                      variant="rectangular"
                      sx={{
                        width: '100%',
                        height: '200px',
                        borderRadius: '10px'
                      }}
                    />
                  </Grid>
                );
              })}
            </Grid>
          ) : keyTab === 'moment' ? (
            <MediaDetail
              type="page"
              funcLoad={funcLoad}
              mediaData={momentPage}
              hasMore={hasMore}
              setMediaData={setMediaData}
              pageInfo={pageInfo}
              typeMedia="moment_detail"
            />
          ) : keyTab === 'playList' ? (
            <MediaDetail
              playList
              type="page"
              videoData={videoPage}
              setVideoData={setVideoPage}
              setDataPlaylist={setDataPlaylist}
              funcLoad={funcLoad}
              mediaData={dataPlaylist}
              hasMore={hasMore}
              setMediaData={setMediaData}
              pageInfo={pageInfo}
              setDataPostPlaylist={setDataPostPlaylist}
            />
          ) : (
            <MediaDetail
              type="page"
              funcLoad={funcLoad}
              mediaData={videoPage}
              hasMore={hasMore}
              setVideoData={setVideoPage}
              pageInfo={pageInfo}
            />
          )}
        </div>
      </Box>

      {dataPlaylist.filter(item => item.status_series.length).length > 0 ? (
        <Box
          sx={{
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
            background: theme.palette.mode === 'dark' ? '#242526' : '#fff',
            marginTop: '15px',
            width: '93%',
            borderRadius: '10px',
            padding: '15px'
          }}
        >
          <Typography variant="h6" gutterBottom>
            Danh sách phát<span> · </span> {playlistNumber}
          </Typography>
          <Divider />
          {dataPlaylist &&
            dataPlaylist?.map((el: any, index: any) => {
              if (el.status_series.length > 0) {
                return el.status_series.length < 4 ? (
                  <Box key={el.id}>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 600,
                        marginBottom: '15px',
                        display: '-webkit-box',
                        overflow: 'hidden',
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: 'vertical'
                      }}
                    >
                      {el.title}
                      <span> · </span>
                      {el.media_count}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      gutterBottom
                      sx={{
                        fontWeight: 300,
                        marginBottom: '15px',
                        display: '-webkit-box',
                        overflow: 'hidden',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical'
                      }}
                    >
                      {el.description}
                    </Typography>
                    <Box>
                      <Grid container spacing={3}>
                        {el.status_series?.length > 0 &&
                          el.status_series?.map(series => {
                            return (
                              <Grid item xs={12} sm={6} md={4}>
                                {series.status
                                  ? GroupItem(series, 'watch')
                                  : null}
                              </Grid>
                            );
                          })}
                      </Grid>
                    </Box>
                    <Divider />
                  </Box>
                ) : (
                  <Box sx={{ padding: '5px' }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {el.title}
                      <span> · </span> {el.media_count}
                    </Typography>

                    <CarouselV2
                      component={GroupItem}
                      data={el.status_series}
                      elOfPage={3}
                      typeCarousel="playList"
                    />
                  </Box>
                );
              } else {
                return null;
              }
            })}
        </Box>
      ) : null}

      <CUPost
        type="header-post-page"
        pageInfo={pageInfo}
        group={null}
        newFiles={filesSelected}
        uploadVideo={!!filesSelected}
        openCUPost={openDialog}
        setOpenCUPost={setOpenDialog}
      />
    </Box>
  );
};

export default PageDetailVideo;
