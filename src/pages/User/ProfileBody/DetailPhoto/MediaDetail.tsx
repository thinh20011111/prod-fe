import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';
import MenuAction from 'src/components/Menu';
import { durationToTime } from 'src/helpers/common';
import { Box, Grid, Skeleton, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { deleteMediaApi } from 'src/apis/commonSocialApi';
import { deletePlaylistPage } from 'src/apis/socialPages.api';
import { getPostMediaApi } from 'src/apis/socialPost.api';
import imageDefault from 'src/assets/images/group_cover.png';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import DialogDetailPlaylist from './DialogDetailPlaylist';
import DialogPlaylist from './DialogPlaylist';
import { scrollSocial } from 'src/store/action/socialScrollAction';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';
const useStyles = makeStyles((theme: Theme) => ({
  imgGif: {
    borderRadius: 10,
    border: '1px solid rgba(0,0,0,0.1)',
    height: 200,
    backgroundSize: 'cover',
    backgroundPosition: 'center',

    '&:hover': {
      cursor: 'pointer'
    }
  },
  wrapIcon: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    backgroundColor: 'rgba(0,0,0,0.4)',
    position: 'absolute',
    top: 30,
    right: 7,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  gridItem: {
    position: 'relative'
  },
  wrapTextDuration: {
    position: 'absolute',
    bottom: 10,
    right: 7,
    color: '#fff !important'
  },
  wrapImage: {
    height: 200,
    width: '100%',
    backgroundColor: theme.palette.mode === 'dark' ? '#3a3b3c' : '#E4E6EB',
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: ' center',
    border: '1px solid rgba(0,0,0,0.1)',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  wrapText: {
    fontSize: '15px !important',
    fontWeight: '500 !important',
    margin: '5px 0px 0px 0px !important',
    wordBreak: 'break-word'
  },
  wrapNoMedia: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: ' center',
    flexDirection: 'column',
    width: '100%',
    margin: '20px 0px'
  }
}));

interface RouteParams {
  userId: string;
}

interface MediaDetail {
  groupSelected?: any;
  type?: string | any;
  typeMedia?: string | any;
  funcLoad?: any;
  mediaData?: any;
  hasMore?: boolean | any;
  setMediaData?: any;
  pageInfo?: any;
  playList?: any;
  videoData?: any;
  setVideoData?: React.Dispatch<React.SetStateAction<any>> | any;
  setDataPostPlaylist?: React.Dispatch<React.SetStateAction<any>> | any;
  setDataPlaylist?: React.Dispatch<React.SetStateAction<any>> | any;
}

const MediaDetail: React.FC<MediaDetail> = props => {
  const {
    groupSelected,
    type,
    typeMedia,
    funcLoad,
    mediaData,
    hasMore,
    setMediaData,
    pageInfo,
    playList,
    videoData,
    setVideoData,
    setDataPostPlaylist,
    setDataPlaylist
  } = props;
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const [open, setOpen] = React.useState(false);
  const [mediaSelected, setMediaSelected] = React.useState<string>('');
  const [indexMedia, setIndexMedia] = React.useState(0);
  const [postMedia, setPostMedia] = React.useState<any>(null);
  const [dataDetail, setDataDetail] = React.useState<any>(null);
  const [openDelete, setOpenDelete] = React.useState(false);
  const [openDialogPlaylist, setOpenDialogPlaylist] = React.useState(false);
  const [openDialogDetailPlaylist, setOpenDialogDetailPlaylist] =
    React.useState(false);
  const [imageSelected, setImageSelected] = React.useState<any>(null);
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const [loading, setLoading] = React.useState(false);

  const groupRelationship = groupSelected?.group_relationship ?? {};
  const pageRelationship: RolePreviewEdit = useSelector(
    (state: any) => state.pageReducer.rolePreviewEdit
  );

  const {
    params: { userId }
  } = useRouteMatch<RouteParams>();

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const listMenu = [
    {
      key: 'delete',
      label: 'Xóa file phương tiện',
      action: () => {
        setOpenDelete(true);
        handleCloseMenu();
      }
    }
  ];

  const getPostMediaDetail = async () => {
    setLoading(true);
    let res = await getPostMediaApi(mediaSelected);
    if (res.status === 200) {
      setPostMedia(res.data);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    try {
      if (imageSelected && dataDetail.status_id) {
        let response = await deleteMediaApi(imageSelected.id);
        if (response.status === 200) {
          setLoading(false);
          setOpenDelete(false);
          if (type === 'videos') {
            setVideoData(prev => [
              ...prev.slice(0, imageSelected.index),
              ...prev.slice(imageSelected.index + 1)
            ]);
          } else {
            if (setVideoData)
              setVideoData(prev => [
                ...prev.slice(0, imageSelected.index),
                ...prev.slice(imageSelected.index + 1)
              ]);
            else
              setMediaData(prev => [
                ...prev.slice(0, imageSelected.index),
                ...prev.slice(imageSelected.index + 1)
              ]);
          }
        }
      }

      if (dataDetail?.id && !dataDetail.status_id) {
        let response = await deletePlaylistPage(pageInfo.id, dataDetail?.id);
        if (response.status === 200) {
          setDataPlaylist(prev =>
            prev.filter(item => item.id !== dataDetail.id)
          );
          handleCloseMenu();
          setOpenDelete(false);
        }
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: error.response.status,
        message:
          'Không thể xóa file lỗi khi xử lý hình thu nhỏ cho phương tiện đã tải lên.'
      });
      console.log(error);
    }
  };

  React.useEffect(() => {
    if (mediaSelected) {
      setOpen(true);
      getPostMediaDetail();
    }
  }, [mediaSelected]);

  const loadingComponent = () => {
    return (
      <Grid container spacing={3} style={{ paddingTop: '16px' }}>
        {Array.from(new Array(4)).map((item, index) => (
          <Grid key={index} item sm={6} md={3}>
            <Skeleton
              variant="rectangular"
              height={220}
              sx={{ borderRadius: '10px' }}
            />
          </Grid>
        ))}
      </Grid>
    );
  };

  const renderImage = el => {
    if (el.type === 'gif') {
      return <img className={classes.imgGif} src={el.url} alt="gif" />;
    } else if (el.type === 'gifv' || el.type === 'video') {
      if (
        el?.url.includes('.mp4') ||
        el.url.includes('.mov') ||
        el.url.includes('.qt')
      ) {
        return (
          <img
            style={{ width: '100%', objectFit: 'cover' }}
            className={classes.imgGif}
            src={el.preview_url}
            alt="image"
          />
        );
      } else {
        return (
          <img
            style={{ width: '100%', objectFit: 'cover' }}
            className={classes.imgGif}
            src={
              el?.preview_remote_url ||
              el?.preview_url ||
              pageInfo?.banner?.preview_url ||
              imageDefault
            }
            onError={(e: any) =>
              (e.target.src =
                pageInfo.banner !== null
                  ? pageInfo.banner?.preview_url
                  : imageDefault)
            }
            alt="images"
          />
        );
      }
    } else if (playList) {
      return (
        <Box
          onClick={e => {
            if (
              pageInfo?.page_relationship?.role === 'admin' ||
              pageInfo?.page_relationship?.role === 'owner'
            ) {
              e.stopPropagation();
              setDataDetail(el);
              dispatch(scrollSocial('fixed'));
              setOpenDialogDetailPlaylist(true);
            } else {
              history.push(`/watch/watch-show/${el?.id}`);
            }
          }}
        >
          <img
            style={{ width: '100%', objectFit: 'cover' }}
            className={classes.imgGif}
            src={
              el?.banner_url || el?.avatar_url || pageInfo?.banner?.preview_url
            }
            onError={(e: any) =>
              (e.target.src =
                pageInfo.banner !== null
                  ? pageInfo.banner?.preview_url
                  : imageDefault)
            }
            alt="images"
          />
          <Typography
            variant="subtitle1"
            sx={{
              display: '-webkit-box',
              overflow: 'hidden',
              WebkitLineClamp: 1,
              wordBreak: 'break-word',
              WebkitBoxOrient: 'vertical',
              fontSize: '15px !important',
              fontWeight: '500 !important',
              margin: '5px 0px 0px 0px !important'
            }}
          >
            {el.title}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              display: '-webkit-box',
              overflow: 'hidden',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              wordBreak: 'break-word'
            }}
          >
            {el.description}
          </Typography>
        </Box>
      );
    } else {
      return (
        <div
          className={classes.imgGif}
          style={{
            backgroundImage: `url(${
              el?.url ?? el?.preview_url ?? el?.preview_remote_url
            })`
          }}
        />
      );
    }
  };

  return (
    <div style={{ height: 'auto' }}>
      <InfiniteScroll
        dataLength={mediaData?.length}
        next={funcLoad}
        hasMore={hasMore}
        loader={loadingComponent()}
        style={{ overflow: 'hidden' }}
        scrollThreshold={0.8}
      >
        <Grid container spacing={3}>
          {playList &&
          ['admin', 'owner'].includes(pageInfo.page_relationship.role) ? (
            <>
              <Grid
                onClick={() => {
                  setOpenDialogPlaylist(true);
                }}
                item
                xs={12}
                sm={6}
                md={3}
              >
                <div className={classes.wrapImage}>
                  <i
                    className="fa-light fa-plus fa-2x"
                    style={{ color: '#000 !important' }}
                  ></i>
                </div>
                <Typography className={classes.wrapText}>
                  Tạo danh sách phát
                </Typography>
              </Grid>
            </>
          ) : null}
          {mediaData?.map((el: any, index) => {
            const postType = el?.status_media?.post_type;

            const showIcon =
              ![
                'group_banner',
                'account_avatar',
                'account_banner',
                'page_avatar',
                'page_banner'
              ].includes(postType) &&
              (meInfo.username === userId ||
                groupRelationship?.admin ||
                groupRelationship?.moderator ||
                (pageRelationship.role &&
                  ['admin', 'moderator'].includes(pageRelationship.role)));

            return (
              <Grid
                key={index}
                className={classes.gridItem}
                item
                md={3}
                sm={6}
                xs={12}
              >
                <div
                  key={index}
                  onClick={() => {
                    if (
                      el.type === 'video' &&
                      (type === 'page' || type === 'group') &&
                      el?.post_type !== 'moment'
                    ) {
                      if (type === 'page') {
                        history.push(`?v=${el.id}&page=${pageInfo.id}`, {
                          prevPath: history.location.pathname
                        });
                      } else {
                        history.push(`?v=${el.id}$`);
                      }
                    } else {
                      setOpen(true);
                      setMediaSelected(el.id);
                      setIndexMedia(index);
                    }
                  }}
                >
                  {renderImage(el)}
                </div>

                {el.type === 'gifv' || el.type === 'video' ? (
                  <Typography className={classes.wrapTextDuration}>
                    {durationToTime(el?.meta?.original?.duration)}
                  </Typography>
                ) : null}
                {showIcon && (
                  <div
                    onClick={e => {
                      setDataDetail(el);
                      handleClick(e);
                      setImageSelected({
                        id: el.id,
                        index: index
                      });
                    }}
                    className={classes.wrapIcon}
                  >
                    <i
                      style={{ color: '#fff' }}
                      className="fa-solid fa-pen"
                    ></i>
                  </div>
                )}
              </Grid>
            );
          })}
        </Grid>
        {!hasMore && !mediaData?.length && !playList ? (
          <div className={classes.wrapNoMedia}>
            <Typography
              style={{ color: '#65676b', fontSize: 15, fontWeight: 500 }}
            >
              Không tìm thấy file nào
            </Typography>
          </div>
        ) : null}
      </InfiniteScroll>
      {open && mediaSelected && postMedia ? (
        <DialogPreviewMedia
          loading={loading}
          open={open}
          setOpen={setOpen}
          indexMedia={indexMedia}
          post={{
            media_attachments: mediaData
          }}
          setIndexMedia={setIndexMedia}
          setMediaSelected={setMediaSelected}
          postMedia={postMedia}
          setPostMedia={setPostMedia}
          setMediaData={setMediaData}
          listPostMoment={mediaData}
          type={typeMedia ? typeMedia : 'media_detail'}
        />
      ) : null}
      {anchorEl && (
        <MenuAction
          listMenu={listMenu}
          anchorEl={anchorEl}
          openPopper={openPopper}
          setOpenPopper={setOpenPopper}
          handleCloseMenu={handleCloseMenu}
        />
      )}
      {openDelete && (
        <DialogConfirm
          title="Xóa file"
          text="Bạn có chắc chắn muốn xóa file này không? Hành động này sẽ không thể hoàn tác."
          open={openDelete}
          handleClose={() => {
            setOpenDelete(false);
            setLoading(false);
          }}
          setLoading={setLoading}
          loading={loading}
          action={() => {
            handleDelete();
            setLoading(true);
          }}
          labelButton="Xóa"
        />
      )}

      {openDialogDetailPlaylist && (
        <DialogDetailPlaylist
          setOpenDialogDetailPlaylist={setOpenDialogDetailPlaylist}
          openDialogDetailPlaylist={openDialogDetailPlaylist}
          dataDetail={dataDetail}
          setDataDetail={setDataDetail}
          pageInfo={pageInfo}
          videoData={videoData}
          setVideoData={setVideoData}
          setDataPlaylist={setDataPlaylist}
          setDataPostPlaylist={setDataPostPlaylist}
        />
      )}
      {openDialogPlaylist && (
        <DialogPlaylist
          setOpenDialogPlaylist={setOpenDialogPlaylist}
          openDialogPlaylist={openDialogPlaylist}
          pageInfo={pageInfo}
          setDataPlaylist={setDataPlaylist}
          videoData={videoData}
          mediaData={mediaData}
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
    </div>
  );
};

export default MediaDetail;
