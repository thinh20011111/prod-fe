import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import {
  crudBookmarkApi,
  crudBookmarkCollectionApi,
  getDetailBookmarkCollection
} from 'src/apis/socialPost.api';
import CardPost from './CardPost';
import {
  Grid,
  ListItem,
  ListItemText,
  Skeleton,
  Stack,
  Typography,
  useMediaQuery
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Box } from '@mui/system';
import { useDispatch } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import rule from 'src/assets/images/group/rule.svg';
import ButtonCustom from 'src/components/Button/Button';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogUpdateName from 'src/components/Dialog/DialogUpdateName';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { PATHS } from 'src/constants/paths';
import { getListBookmarkCollectionReq } from 'src/store/action/socialPostAction';
import axios from 'axios';
import { lineClamp } from 'src/constants/styles';
const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%'
  },
  wrapContent: {
    margin: '20px 0px'
  },
  text: {
    fontWeight: '700 !important',

    fontSize: '20px !important',
    marginLeft: '8px !important'
  },
  header: {
    width: '100%',
    height: '160px',
    backgroundColor: theme.palette.background.primary,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 90px',
    gap: '16px',
    [theme.breakpoints.down('lg')]: {
      flexDirection: 'column',
      alignItems: 'start'
    }
  },
  wrapNoPostSaved: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '40px'
  },
  wrapSkeleton: {
    borderRadius: '16px',
    padding: '16px',
    gap: '20px',
    backgroundColor: theme.palette.background.primary
  },
  wrapSkeletonUser: {
    display: 'flex',
    alignItems: 'center',
    marginTop: '20px',
    gap: '16px'
  },
  lineClamp: {
    ...(lineClamp(1) as any)
  }
}));

const PostSaved = () => {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const history = useHistory();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = React.useState(false);
  const [bookmarks, setBookmarks] = React.useState<any>([]);
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [hasMore, setHasMore] = React.useState<any>(true);
  const [openUpdateName, setOpenUpdateName] = React.useState<any>(false);
  const [loadingUpdate, setLoadingUpdate] = React.useState(false);
  const [openDialogDelete, setOpenDialogDelete] = React.useState(false);
  const [checkEmptyBookMark, setCheckEmptyBookMark] =
    React.useState<boolean>(false);
  const [name, setName] = React.useState<any>('');
  const matches = useMediaQuery('(max-width:1000px)');

  const handleUnbookmark = async (data: any) => {
    let res = await crudBookmarkApi(
      'DELETE',
      null,
      data,
      data.bookmark_id,
      null
    );
    if (res.status === 200) {
      let indexPost = bookmarks.findIndex(
        (el: any) => el.id === data.bookmark_id
      );
      setBookmarks(prev => [
        ...prev.slice(0, indexPost),
        ...prev.slice(indexPost + 1)
      ]);
      if (bookmarks.length === 1) {
        setCheckEmptyBookMark(true);
      }
      setOpenSnackbar(true);
      setIsLoading(false);
      setNoti({
        code: 200,
        message: 'Đã bỏ lưu'
      });
    }
  };
  React.useEffect(() => {
    if (match.params.id) {
      setCheckEmptyBookMark(false);
    }
  }, [match.params.id]);
  const handleGetBookmarkPost = async (params, source) => {
    let res = await crudBookmarkApi('GET', params, null, null, source);
    if (res.status === 200) {
      if (res.data.length) {
        if (params.max_id) setBookmarks(prev => [...prev, ...res.data]);
        else setBookmarks(res.data);
      } else if (res.data.length < 10) {
        setHasMore(false);
      }
    }
  };

  const handleGetCollection = async id => {
    let res: any = await getDetailBookmarkCollection(id);
    if (res.status === 200) {
      setName(() => res.data.name);
    }
  };

  const handleUpdateCollection = async name => {
    try {
      let data = {
        name: name
      };
      let res = await crudBookmarkCollectionApi('PATCH', match.params.id, data);
      if (res.status === 200) {
        setLoadingUpdate(false);
        setOpenUpdateName(false);
        setName(res.data.name);
        handleGetBookmarkPost(
          {
            bookmark_collection_id: match.params.id,
            limit: 10
          },
          null
        );
        dispatch(getListBookmarkCollectionReq());
      }
    } catch (error: any) {
      const message =
        error?.response?.data?.error === 'Có các lỗi sau: Name đã có'
          ? 'Tên bộ sưu tập đã tồn tại, vui lòng đổi lại tên mới.'
          : 'Có lỗi khi đổi tên bộ sưu tập';
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: message
      });
      setLoadingUpdate(false);
    }
  };

  const handleDeleteCollection = async () => {
    let res = await crudBookmarkCollectionApi('DELETE', match.params.id, null);
    if (res.status === 200) {
      setLoadingUpdate(false);
      setOpenDialogDelete(false);
      history.push(PATHS.PAGE_SAVED);
    }
  };

  const funcLoad = () => {
    if (bookmarks.length) {
      let postLast = [...bookmarks].pop();
      let maxId = postLast?.id;
      if (match.path === PATHS.PAGE_SAVED) {
        handleGetBookmarkPost(
          {
            max_id: maxId,
            limit: 10
          },
          null
        );
      } else {
        handleGetBookmarkPost(
          {
            bookmark_collection_id: match.params.id,
            max_id: maxId,
            limit: 10
          },
          null
        );
      }
    }
  };

  const renderHeader = () => {
    return (
      <Box className={classes.header}>
        <ListItemText
          primary={
            <Typography
              fontSize={28}
              fontWeight={600}
              className={classes.lineClamp}
            >
              {name ? name : null}
            </Typography>
          }
          secondary={
            <Typography>
              <i className="fas fa-lock"></i> Chỉ mình tôi
            </Typography>
          }
        />
        <Stack direction="row" spacing={2}>
          <ButtonCustom
            icon={<i className="fa-light fa-pen"></i>}
            label="Đổi tên bộ sưu tập"
            style={{
              width: '200px',
              height: '36px',
              borderRadius: '18px',
              padding: '0px 12px'
            }}
            action={() => {
              setOpenUpdateName(true);
            }}
          />
          <ButtonCustom
            icon={<i className="fa-light fa-trash-can"></i>}
            label="Xóa bộ sưu tập"
            style={{
              width: '200px',
              height: '36px',
              borderRadius: '18px',
              padding: '0px 12px'
            }}
            action={() => {
              setOpenDialogDelete(true);
            }}
          />
        </Stack>
      </Box>
    );
  };

  React.useEffect(() => {
    setBookmarks([]);
    setHasMore(true);
    const CancelToken = axios.CancelToken;
    const source = CancelToken.source();
    if (match.path === PATHS.PAGE_SAVED_DETAIL) {
      let id = match.params.id;
      if (id) {
        handleGetBookmarkPost(
          {
            bookmark_collection_id: id,
            limit: 10
          },
          source
        );
        handleGetCollection(id);
      }
    } else {
      handleGetBookmarkPost({ limit: 10 }, source);
    }
    return () => source.cancel('Operation canceled by the user.');
  }, [match.params.id]);

  const renderSkeleton = () => (
    <Grid container className={classes.wrapSkeleton}>
      <Skeleton
        variant="rectangular"
        width={150}
        height={150}
        sx={{ borderRadius: 2 }}
      />
      <Grid container display="flex" direction="column" flex={1}>
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="100%" />
        <Box className={classes.wrapSkeletonUser}>
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton variant="text" width="60%" />
        </Box>
        <Skeleton variant="text" width={80} height={60} sx={{ ml: 'auto' }} />
      </Grid>
    </Grid>
  );

  return (
    <div className={classes.root}>
      {!!match.params.id ? renderHeader() : null}
      <div
        className={classes.wrapContent}
        style={{ width: matches ? '95%' : '65%' }}
      >
        <ListItem>
          <Typography className={classes.text}>Tất cả</Typography>
        </ListItem>
        <div>
          <InfiniteScroll
            dataLength={bookmarks.length}
            next={funcLoad}
            hasMore={hasMore}
            loader={checkEmptyBookMark ? null : renderSkeleton()}
            style={{ overflow: 'hidden' }}
            scrollThreshold={0.8}
          >
            {bookmarks.length
              ? bookmarks?.map((el: any, index) => (
                  <CardPost
                    key={index}
                    post={el}
                    handleActionMenu={handleUnbookmark}
                    isLoading={isLoading}
                    setIsLoading={setIsLoading}
                    postType="moment"
                    isBlocked={
                      !!el?.status?.page?.page_relationship?.block_page ||
                      el?.status?.visibility === 'private' ||
                      (!el?.status?.group?.group_relationship?.follow &&
                        el?.status?.group?.is_private) ||
                      el?.status?.account_relationships?.blocking
                    }
                  />
                ))
              : null}
          </InfiniteScroll>
          {(!bookmarks.length && !hasMore) || checkEmptyBookMark ? (
            <div className={classes.wrapNoPostSaved}>
              <img
                src={rule}
                alt="question"
                style={{ width: '112px', height: ' 112px' }}
              />
              <p
                style={{
                  margin: 20,
                  color: '#65676b',
                  fontSize: 20,
                  fontWeight: 700
                }}
              >
                Bạn chưa có bài viết nào đã lưu
              </p>
            </div>
          ) : null}
        </div>
      </div>

      {openUpdateName && (
        <DialogUpdateName
          open={openUpdateName}
          handleClose={() => {
            setOpenUpdateName(false);
          }}
          titleDialog="Đổi tên bộ sưu tập"
          label="Nhập tên mới cho bộ sưu tập này"
          placeholder="Đặt tên cho bộ sưu tập của bạn..."
          handleUpdate={handleUpdateCollection}
          setIsLoading={setLoadingUpdate}
          isLoading={loadingUpdate}
          name={name}
        />
      )}
      {openDialogDelete && (
        <DialogConfirmDelete
          title="Xóa bộ sưu tập"
          text="Bạn có chắc chắn muốn xóa bộ sưu tập này không?"
          open={openDialogDelete}
          handleClose={() => setOpenDialogDelete(false)}
          loading={loadingUpdate}
          action={() => {
            setLoadingUpdate(true);
            handleDeleteCollection();
          }}
          labelButton="Xóa"
        />
      )}
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </div>
  );
};

export default PostSaved;
