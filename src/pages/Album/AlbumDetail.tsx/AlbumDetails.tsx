import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  Box,
  Grid,
  IconButton,
  ImageList,
  ImageListItem,
  Menu,
  MenuItem,
  Skeleton,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'react-perfect-scrollbar/dist/css/styles.css';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  deleteAlbum,
  getAlbumGroup,
  getAlbumPage,
  getAlbumUser,
  getMediaAlbum,
  getAlbumDetail
} from 'src/apis/SocialAlbum.api';
import { getPostMediaApi } from 'src/apis/socialPost.api';
import nullMedia from 'src/assets/images/null_states_media.svg';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';
import TextCollapse from 'src/components/TextCollapse/Index';
import { listVisibility } from 'src/constants/common';
import { handleTimeShow } from 'src/helpers/string';
import useWindowDimensions from 'src/hooks/useSizeScreen';
import {
  deleteAlbumSocial,
  getListAlbum
} from 'src/store/action/socialAlbumAction';
import { getGroupDetailReq } from 'src/store/action/socialGroupAction';
import { getPageDetailReq } from 'src/store/action/socialPageAction';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    overflow: 'hidden'
  },

  divLeft: {
    backgroundColor: 'background.custom',
    height: 'calc(100vh - 57px)',
    width: 'calc(100% - 370px)',
    padding: '30px 20px 0px 20px '
  },
  wrapRight: {
    // width: 370,
    height: '94vh',
    padding: '30px 20px 0px 0px'
  },
  wrapRightHeader: {
    height: 60,
    width: '100%',
    borderBottom: '1px solid rgba(0,0,0,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0px 10px'
  },
  wrapContent: {
    padding: '8px 10px 0px 20px'
  },
  title: {
    fontSize: '24px !important',
    fontWeight: '700 !important'
  },
  subTitle: {
    fontSize: '15px !important',
    wordBreak: 'break-all'
  },
  wrapIcon: {
    '&:hover': {
      cursor: 'pointer',
      backgroundColor: theme.palette.background.hover
    },
    width: 32,
    height: 32,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.25s linear',
    backgroundColor: theme.palette.background.custom
  },
  wrapNoMedia: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: ' center',
    flexDirection: 'column',
    width: '100%',
    margin: '20px 0px'
  },
  wrapCreateFooter: {
    height: 60,
    width: 370,
    padding: '0px 10px',
    position: 'fixed',
    bottom: 0,
    borderTop: '1px solid rgba(0,0,0,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapMedia: {
    '&:hover': {
      cursor: 'pointer'
    },
    borderRadius: '10px',
    overflow: 'hidden'
  },
  contentLeft: {
    height: '94%',
    width: '100%',
    position: 'relative',
    display: 'flex',
    borderRadius: '10px',
    padding: '20px',
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#4f4f4f'
  },
  contentRight: {
    width: '100%',
    height: '94%',
    borderRadius: '10px',
    position: 'relative',
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#4f4f4f'
  },
  wrapIconPlay: {
    border: '1px solid #ccc',
    position: 'relative'
  },
  iconPlay: {
    transform: 'translate(-50%,-50%)',
    color: '#f1f1f1',
    fontSize: '68px',
    position: 'absolute',
    top: '50%',
    left: '50%'
  },
  countImage: {
    color: theme.palette.mode === 'light' ? '#65676B' : '#fff',
    fontSize: 15
  },
  time: {
    color: theme.palette.mode === 'light' ? '#65676B' : '#fff',
    fontSize: 12
  },
  privacyIcon: {
    textAlign: 'center',
    color: theme.palette.mode === 'light' ? '#65676B' : '#fff'
  },
  wrapImage: {
    height: 250,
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
    margin: '0px !important',
    wordBreak: 'break-word'
  }
}));

export default function AlbumDeltails() {
  const listMoreAction = [
    {
      id: 'update',
      label: 'Cập nhật',
      action: () => {
        if (groupSelected) {
          history.push(
            `/group/${match.params?.id}/file/albums/edit_album?group_selected=${groupSelected}&&album_selected=${albumDetail?.id}`
          );
        } else if (userReducer) {
          history.push(
            `/user/${match?.params?.id}/file/albums/edit_album?user_selected=${userReducer}&&album_selected=${albumDetail?.id}`
          );
        } else if (pageSelected) {
          history.push(
            `/page/${match?.params?.id}/file/albums/edit_album?page_selected=${pageSelected}&&album_selected=${albumDetail?.id}`
          );
        }
      }
    },
    {
      id: 'delete',
      label: 'Xóa',

      action: () => {
        setOpenDelete(true);
      }
    }
  ];
  const [albumMedia, setAlbumMedia] = React.useState<any>([]);
  const [openPreview, setOpenPreview] = React.useState<any>(false);
  const [mediaSelected, setMediaSelected] = React.useState<any>(null);
  const [indexMedia, setIndexMedia] = React.useState(0);
  const [postMedia, setPostMedia] = React.useState<any>(null);
  const [hasMore, setHasMore] = React.useState(true);
  const [openDelete, setOpenDelete] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const groupInfo: any = useSelector(
    (state: any) => state.groupReducer.groupSelected
  );
  const albumData = useSelector(
    (state: any) => state.socialAlbumReducer.listAlbum
  );
  const groupRelationShip = useSelector(
    (state: any) => state?.groupReducer.groupRelationShip
  );
  const meInfo = useSelector((state: any) => state?.meReducer?.info);
  const pageInfo = useSelector((state: any) => state?.pageReducer.info);
  const dispatch = useDispatch();
  const history = useHistory();
  const match: any = useRouteMatch();
  const { width } = useWindowDimensions();
  const classes = useStyles();

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();
  const groupSelected = query.get('group_selected');
  const userReducer = query.get('user_selected');
  const pageSelected = query.get('page_selected');
  const location = query.get('location');
  const album_selected = Number(query.get('album_selected'));
  const [albumDetail, setAlbumDetail] = React.useState({}) as any;

  const newAlbum = {
    id: 'create_album',
    title: 'Thêm vào album',
    icon: 'fa-light fa-plus fa-2x'
  };

  const newAlbumMedia = [newAlbum, ...albumMedia];

  const handleDelete = async () => {
    if (albumDetail) {
      let response = await deleteAlbum(albumDetail.id);
      if (response.status === 200) {
        setOpenDelete(false);
        dispatch(deleteAlbumSocial(albumDetail.id));
        if (groupSelected && Object.keys(groupInfo).length === 0) {
          dispatch(getGroupDetailReq(groupSelected, ''));
        }
        history.goBack();
      }
    }
  };
  async function getAlbumsUser(maxId = null) {
    let response;
    try {
      if (groupSelected) {
        response = await getAlbumGroup(groupSelected, {
          max_id: maxId
        });
      } else if (userReducer) {
        response = await getAlbumUser(userReducer, {
          max_id: maxId
        });
      } else if (pageSelected) {
        response = await getAlbumPage(pageSelected, {
          max_id: maxId
        });
      }
      if (response.status === 200) {
        dispatch(getListAlbum([...albumData, ...response.data]));
      }
    } catch (err) {
      console.log(err);
    }
  }

  const handleClose = () => {
    if (albumMedia && albumMedia.length) {
      setAlbumMedia([]);
    }

    if (groupSelected && Object.keys(groupInfo).length === 0) {
      dispatch(getGroupDetailReq(groupSelected, ''));
    }
    if (userReducer) {
      history.push(`/user/${match.params.id}/file_albums/albums`);
    } else if (pageSelected) {
      if (location == 'marketplace') {
        history.push(
          `/marketplace/shop/home/file?page_id=${pageSelected}&tab=albums`
        );
      } else {
        history.push(`/page/${match.params.id}/file/albums`);
      }
    } else {
      history.push(`/group/${match.params.id}/file/albums`);
    }
  };

  const getPostMediaDetail = async () => {
    let res = await getPostMediaApi(mediaSelected);

    if (res.status === 200) {
      setPostMedia(res.data);
    }
  };

  async function fetchMediaAlbum(maxId = null) {
    const LIMIT = 25;
    let response: any = await getMediaAlbum(album_selected, {
      limit: LIMIT,
      max_id: maxId
    });
    if (response.status === 200) {
      if (response.data.length) {
        setAlbumMedia(prev => [...prev, ...response.data]);
        if (response.data.length < LIMIT) {
          setHasMore(false);
        }
      } else {
        setHasMore(false);
      }
    }
  }

  const funcLoad = () => {
    let mediaLast = [...albumMedia].pop();
    let maxId = mediaLast?.id;

    if (albumMedia.length) {
      fetchMediaAlbum(maxId);
    }
  };

  const renderVisibilityIcon = () => {
    let icons = listVisibility?.find(
      (el: any) => el.key === albumDetail?.visibility
    )?.icon;

    return <i className={icons}></i>;
  };

  const renderColumn = () => {
    if (width > 3010) {
      return 7;
    } else if (width > 1930) {
      return 6;
    } else if (width > 1580) {
      return 5;
    } else if (width > 1400) {
      return 4;
    } else if (width > 1025) {
      return 3;
    } else if (width > 750) {
      return 2;
    } else {
      return 1;
    }
  };

  const fetAlbumDetail = async () => {
    const res = await getAlbumDetail(album_selected);
    if (res.status === 200) {
      setAlbumDetail(res.data);
    }
  };
  React.useEffect(() => {
    fetAlbumDetail();
  }, [album_selected]);

  React.useEffect(() => {
    if (!albumMedia.length && albumDetail?.id) {
      fetchMediaAlbum();
    }
  }, [albumMedia.length, albumDetail]);

  React.useEffect(() => {
    if (!albumData.length) {
      getAlbumsUser();
    }
  }, [albumData.length]);

  React.useEffect(() => {
    if (mediaSelected) {
      getPostMediaDetail();
    }
  }, [JSON.stringify(mediaSelected)]);

  const hasPermissionUpdate = album => {
    if (album.group) {
      return (
        album.group.group_relationship?.admin ||
        album.group.group_relationship?.moderator
      );
    } else if (album.page) {
      return (
        album.page.page_relationship?.owner ||
        album.page.page_relationship?.admin ||
        album.page.page_relationship?.moderator
      );
    } else {
      return album.account_id === meInfo?.id;
    }
  };

  const handleClickMore = (event: any) => {
    setAnchorEl(event.currentTarget);
    return;
  };
  return (
    <div>
      {albumDetail?.id && (
        <Box>
          <div className={classes.root}>
            <div className={classes.divLeft}>
              <div className={classes.contentLeft}>
                <PerfectScrollbar
                  id={'scrollableDivAlbum'}
                  options={{ suppressScrollX: true }}
                  style={{
                    width: 'calc(100vw - 370px)',
                    height: '100%'
                  }}
                >
                  <InfiniteScroll
                    dataLength={albumMedia.length}
                    next={funcLoad}
                    hasMore={hasMore}
                    loader={
                      <Grid container spacing={1} sx={{ marginTop: '10px' }}>
                        {Array.from(Array(8).keys())?.map((el, index) => (
                          <Grid item key={index} xs={12} sm={6} md={3}>
                            <Skeleton
                              animation="wave"
                              variant="rectangular"
                              sx={{ width: '100%', height: '400px' }}
                            />
                          </Grid>
                        ))}
                      </Grid>
                    }
                    style={{ overflow: 'hidden', marginRight: 10 }}
                    scrollableTarget="scrollableDivAlbum"
                    scrollThreshold={1}
                  >
                    {albumMedia?.length ? (
                      <ImageList cols={renderColumn()} gap={8}>
                        {(meInfo?.id === userReducer ||
                        groupInfo?.group_relationship?.admin ||
                        groupInfo?.group_relationship?.moderator ||
                        ['admin', 'owner'].includes(
                          pageInfo?.page_relationship?.role
                        )
                          ? newAlbumMedia
                          : albumMedia
                        ).map((item, index) => (
                          <div>
                            <ImageListItem
                              className={classes.wrapMedia}
                              key={item.id}
                              onClick={() => {
                                setOpenPreview(true);
                                setMediaSelected(item.id);
                                setIndexMedia(index);
                              }}
                            >
                              {item.type === 'image' ||
                              item.type === 'image/jpeg' ? (
                                <img
                                  style={{
                                    height: '250px',
                                    width: '100%',
                                    objectFit: 'cover'
                                  }}
                                  src={
                                    item.type === 'image'
                                      ? `${item.url}`
                                      : `${item.preview}`
                                  }
                                  srcSet={
                                    item.type === 'image'
                                      ? `${item.url}`
                                      : `${item.preview}`
                                  }
                                  alt={item.title}
                                  loading="lazy"
                                />
                              ) : item.icon ? (
                                <div
                                  className={classes.wrapImage}
                                  onClick={() => {
                                    if (groupSelected) {
                                      history.push(
                                        `/group/${groupSelected}/file/albums/edit_album?group_selected=${groupSelected}&&album_selected=${albumDetail?.id}`
                                      );
                                    } else if (userReducer) {
                                      history.push(
                                        `/user/${userReducer}/file/albums/edit_album?user_selected=${userReducer}&&album_selected=${albumDetail?.id}`
                                      );
                                    } else if (pageSelected) {
                                      history.push(
                                        `/page/${pageSelected}/file/albums/edit_album?page_selected=${pageSelected}&&album_selected=${albumDetail?.id}`
                                      );
                                    }
                                  }}
                                >
                                  <i
                                    className={item.icon}
                                    style={{
                                      color: '#000 !important',
                                      fontSize: '20px',
                                      marginRight: '10px'
                                    }}
                                  ></i>
                                  <Typography className={classes.wrapText}>
                                    {item.title}
                                  </Typography>
                                </div>
                              ) : (
                                <Box className={classes.wrapIconPlay}>
                                  <img
                                    style={{
                                      height: '250px',
                                      width: '100%',
                                      objectFit: 'cover'
                                    }}
                                    src={`${item?.preview_url ?? nullMedia}`}
                                    alt={item?.description}
                                  />
                                  <i
                                    className={`fa-light fa-circle-play ${classes.iconPlay}`}
                                  ></i>
                                </Box>
                              )}
                            </ImageListItem>
                          </div>
                        ))}
                      </ImageList>
                    ) : !hasMore && !albumMedia.length ? (
                      <div className={classes.wrapNoMedia}>
                        <Typography
                          style={{
                            color: '#65676b',
                            fontSize: 15,
                            fontWeight: 500
                          }}
                        >
                          Không tìm thấy file nào
                        </Typography>
                      </div>
                    ) : null}
                  </InfiniteScroll>
                </PerfectScrollbar>
              </div>
            </div>

            <div className={classes.wrapRight}>
              <div className={classes.contentRight}>
                <PerfectScrollbar
                  options={{ suppressScrollX: true }}
                  style={{
                    width: 370,
                    height: 'calc(100vh - 60px)',
                    overflow: 'auto',
                    maxHeight: 'calc(80vh - 60px)'
                  }}
                >
                  <div className={classes.wrapContent}>
                    <Box
                      sx={{ display: 'flex', justifyContent: 'space-between' }}
                    >
                      <Typography className={classes.title}>
                        {albumDetail?.title}
                      </Typography>
                      {!['banner', 'avatar'].includes(albumDetail?.category) &&
                        hasPermissionUpdate(albumDetail) && (
                          <IconButton
                            onClick={handleClickMore}
                            aria-label="more options"
                            sx={{ backgroundColor: 'rgba(0, 0, 0, 0.04)' }}
                          >
                            <MoreHorizIcon />
                          </IconButton>
                        )}
                    </Box>

                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <div className={classes.time}>
                        {handleTimeShow(albumDetail?.created_at)}
                        &nbsp;
                      </div>
                      <span className={classes.privacyIcon}>
                        {renderVisibilityIcon()}
                      </span>
                    </div>

                    <span className={classes.countImage}>
                      {albumDetail?.media_count} ảnh và video
                    </span>

                    <Typography
                      style={{
                        margin: '10px 0px',
                        overflow: 'hidden',
                        maxHeight: '100%'
                      }}
                      className={classes.subTitle}
                    >
                      <TextCollapse data={albumDetail?.description} />
                    </Typography>
                    <ButtonInherit
                      label={
                        <Typography style={{ fontWeight: '600' }}>
                          {'Quay lại trang quản lý album'}
                        </Typography>
                      }
                      action={handleClose}
                      fullWidth={true}
                    />
                  </div>
                </PerfectScrollbar>
              </div>
            </div>
          </div>
        </Box>
      )}
      <Menu
        // classes={{ paper: classes.paperMenu }}
        id="simple-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={() => {
          setAnchorEl(null);
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        {listMoreAction?.map((item: any) => (
          <MenuItem
            key={item.id}
            onClick={() => {
              item.action();
            }}
          >
            <Typography sx={{ fontWeight: 500, fontSize: '14px' }}>
              {item.label}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
      {openPreview && mediaSelected && postMedia && (
        <DialogPreviewMedia
          open={openPreview}
          setOpen={setOpenPreview}
          indexMedia={indexMedia}
          post={{
            media_attachments: albumMedia
          }}
          setIndexMedia={setIndexMedia}
          setMediaSelected={setMediaSelected}
          postMedia={postMedia}
          setPostMedia={setPostMedia}
          userSelected={userReducer}
          groupSelected={groupSelected}
          pageSelected={pageSelected}
          albumSelected={albumDetail}
          type="album"
        />
      )}
      {openDelete && (
        <DialogConfirm
          title={`Xóa album ${albumDetail?.title}`}
          text="Bạn có chắc chắn muốn xóa album này không? Mọi file phương tiện trong album này cũng sẽ biến mất."
          open={openDelete}
          handleClose={() => setOpenDelete(false)}
          action={handleDelete}
        />
      )}
    </div>
  );
}
