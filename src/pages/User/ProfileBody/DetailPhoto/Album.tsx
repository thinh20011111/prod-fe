import { Box, Grid, Skeleton, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { deleteAlbum } from 'src/apis/SocialAlbum.api';
import nullMedia from 'src/assets/images/null_states_media.svg';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import MenuAction from 'src/components/Menu';
import { deleteAlbumSocial } from 'src/store/action/socialAlbumAction';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';

const useStyles = makeStyles((theme: Theme) => ({
  wrapNoMedia: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: ' center',
    width: '100%',
    height: '100%'
  },
  subWrapText: {
    fontSize: '13px !important',
    wordBreak: 'break-word',
    marginTop: '-2px !important'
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
  loadingData: {
    width: '100%',
    height: '100%',
    borderRadius: '10px'
  }
}));

interface Album {
  albumData?: any;
  groupSelected?: any;
  userInfo?: any;
  type?: string;
  funcLoad?: any;
  hasMore?: boolean | any;
  pageInfo?: any;
}

const Album: React.FC<Album> = props => {
  const {
    albumData,
    groupSelected,
    userInfo,
    type,
    funcLoad,
    hasMore,
    pageInfo
  } = props;
  const classes = useStyles();
  const [albumSelected, setAlbumSelected] = React.useState<any>(null);
  const [openDelete, setOpenDelete] = React.useState(false);
  const meInfo = useSelector((state: any) => state?.meReducer?.info);
  const dispatch = useDispatch();
  const groupInfo = useSelector(
    (state: any) => state?.groupReducer.groupRelationShip
  );
  const pageRelationship: RolePreviewEdit = useSelector(
    (state: any) => state.pageReducer.rolePreviewEdit
  );
  const [loadingConfirm, setLoadingConfirm] = React.useState<any>(false);
  const history = useHistory();
  const match: any = useRouteMatch();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const listMenu = [
    {
      key: 'update',
      label: 'Cập nhật album',
      action: () => {
        handleCloseMenu();
        if (type === 'group') {
          history.push(
            `/group/${match?.params?.id}/file/albums/edit_album?group_selected=${groupSelected?.id}&&album_selected=${albumSelected?.id}`
          );
        } else if (type === 'user') {
          history.push(
            `/user/${match?.params?.userId}/file/albums/edit_album?user_selected=${userInfo?.id}&&album_selected=${albumSelected?.id}`
          );
        } else if (type === 'page') {
          history.push(
            `/page/${match?.params?.id}/file/albums/edit_album?page_selected=${pageInfo?.id}&&album_selected=${albumSelected?.id}`
          );
        }
      }
    },
    {
      key: 'delete',
      label: 'Xóa album',
      action: () => {
        setOpenDelete(true);
        handleCloseMenu();
      }
    }
  ];

  const handleDelete = async () => {
    if (albumSelected) {
      let response = await deleteAlbum(albumSelected.id);
      if (response.status === 200) {
        setOpenDelete(false);
        dispatch(deleteAlbumSocial(albumSelected.id));
        setAlbumSelected(null);
        setLoadingConfirm(false);
      }
    }
  };

  const renderLoader = () => {
    return (
      <Grid container spacing={3}>
        {Array.from(new Array(3)).map((el: any, index) => {
          return (
            <Grid key={index + 'detailPhoto'} item md={3} sm={6} xs={12}>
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
    );
  };

  return (
    <div style={{ minHeight: 650 }}>
      <InfiniteScroll
        dataLength={albumData.length}
        next={funcLoad}
        hasMore={hasMore}
        loader={renderLoader()}
        style={{ overflow: 'hidden' }}
        scrollThreshold={0.85}
      >
        <Grid container spacing={2}>
          {groupInfo.admin ||
          groupInfo.moderator ||
          meInfo?.id === userInfo?.id ||
          pageRelationship.role ? (
            <Grid
              onClick={() => {
                setAlbumSelected(null);
                if (type === 'group') {
                  history.push(
                    `/group/${match?.params?.id}/file/albums/create_album?group_selected=${groupSelected?.id}`
                  );
                } else if (type === 'user') {
                  history.push(
                    `/user/${match.params?.userId}/file/albums/create_album?user_selected=${userInfo?.id}`
                  );
                } else if (type === 'page') {
                  history.push(
                    `/page/${match?.params?.id}/file/albums/create_album?page_selected=${pageInfo?.id}`
                  );
                }
              }}
              item
              xs={3}
            >
              <div className={classes.wrapImage}>
                <i
                  className="fa-light fa-plus fa-2x"
                  style={{ color: '#000 !important' }}
                ></i>
              </div>
              <Typography className={classes.wrapText}>Tạo Album</Typography>
            </Grid>
          ) : null}
          {albumData?.map((el: any, index) => {
            return (
              <Grid style={{ position: 'relative' }} key={index} item xs={3}>
                <Box
                  onClick={() => {
                    if (type === 'group') {
                      history.push(
                        `/group/${match?.params?.id}/file/albums/albums_detail?group_selected=${groupSelected?.id}&&album_selected=${el?.id}`
                      );
                    } else if (type === 'user') {
                      history.push(
                        `/user/${match?.params?.userId}/file/albums/albums_detail?user_selected=${userInfo?.id}&&album_selected=${el?.id}`
                      );
                    } else if (type === 'page') {
                      history.push(
                        `/page/${match?.params?.id}/file/albums/albums_detail?page_selected=${pageInfo?.id}&&album_selected=${el?.id}`
                      );
                    } else if (type === 'marketplace') {
                      history.push(
                        `/page/${match?.params?.id}/file/albums/albums_detail?location=marketplace&page_selected=${pageInfo?.id}&&album_selected=${el?.id}`
                      );
                    }
                  }}
                >
                  <div
                    className={classes.wrapImage}
                    style={{
                      background: `url(${
                        el?.media_attachment?.preview_url ?? nullMedia
                      } ) center / cover no-repeat`
                    }}
                  />

                  <Typography className={classes.wrapText}>
                    {el?.title}
                  </Typography>
                  <Typography className={classes.subWrapText}>
                    {el?.media_count} files
                  </Typography>
                </Box>

                {!['avatar', 'banner'].includes(el.category) &&
                (meInfo?.id === userInfo?.id ||
                  groupSelected?.group_relationship?.admin ||
                  groupSelected?.group_relationship?.moderator ||
                  ['admin', 'owner'].includes(pageRelationship.role)) ? (
                  <div
                    onClick={e => {
                      handleClick(e);
                      setAlbumSelected(el);
                    }}
                    className={classes.wrapIcon}
                  >
                    <i
                      style={{ color: '#fff' }}
                      className="fa-regular fa-ellipsis"
                    ></i>
                  </div>
                ) : null}
              </Grid>
            );
          })}
        </Grid>
      </InfiniteScroll>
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
          title={`Xóa album ${albumSelected?.title}`}
          text="Bạn có chắc chắn muốn xóa album này không? Mọi file phương tiện trong album này cũng sẽ biến mất."
          open={openDelete}
          handleClose={() => {
            setOpenDelete(false);
            setLoadingConfirm(false);
          }}
          action={handleDelete}
          loading={loadingConfirm}
          setLoading={setLoadingConfirm}
          labelButton="Xóa"
        />
      )}
    </div>
  );
};

export default Album;
