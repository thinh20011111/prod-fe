import {
  Box,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListSubheader,
  Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useHistory } from 'react-router-dom';
import { groupBy } from 'lodash';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { SkeletonHistory } from 'src/components/Skeleton/skeletonHistory';
import { deleteHistoryPost, getHistoryPosts } from 'src/apis/socialUser';
import { formatDateTimeToDate } from '../../../../common/string';
import MenuAction from 'src/components/Menu';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

export default function FolderList(props) {
  const { meInfo } = props;
  const history = useHistory();
  const [historyPosts, setHistoryPosts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [idDelete, setIdDelete] = React.useState<number>();
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const handleGetHistoryPosts = async () => {
    const res = await getHistoryPosts({ page: 1, limit: 15 });
    setHistoryPosts(res?.data);
  };

  const funcLoad = async () => {
    const nextPage = page + 1;
    const newPosts = await getHistoryPosts({ page: nextPage, limit: 15 });
    if (newPosts?.length === 0) {
      setHasMore(false);
    } else {
      setHistoryPosts(prevPosts => [...prevPosts, ...newPosts?.data]);
      setPage(nextPage);
      setHasMore(newPosts?.data?.length === 15);
    }
  };

  const groupHistoryPostsByDate = post => {
    if (!post) return [];
    const groups = Object.entries(
      groupBy(post, function (item) {
        return formatDateTimeToDate(item['created_at']);
      })
    )?.map((item: any, index) => ({
      id: index,
      title: item[0],
      data: item[1]
    }));
    return groups;
  };

  const handleDelete = async () => {
    try {
      let res = await deleteHistoryPost(idDelete);
      if (res.status === 200) {
        setHistoryPosts(historyPosts.filter(item => item.id !== idDelete));
        setAnchorEl(null);
        setOpenPopper(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Xóa thành công'
        });
      }
    } catch (e: any) {
      setOpenSnackbar(true);
      setNoti({
        code: e?.response?.status ?? 500,
        message: 'Xảy ra lỗi trong quá trình xóa.Vui lòng thử lại sau!'
      });
    }
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleClickMenu = (event: any, id: number) => {
    setIdDelete(id);
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  useEffect(() => {
    handleGetHistoryPosts();
  }, []);

  const renderItem = (el: any) => {
    return (
      <ListItem
        button
        onClick={() =>
          history.push(
            `/${
              el?.status?.page?.username ??
              el?.status?.page?.id ??
              el?.status?.group?.username ??
              el?.status?.group?.id ??
              el?.status?.account?.username ??
              el?.status?.account?.id
            }/posts/${el?.status?.id}`
          )
        }
      >
        <AvatarSocial
          type="feed"
          src={el?.status?.media_attachments[0]?.preview_url}
          style={{ width: 60, height: 60, marginRight: '15px' }}
        ></AvatarSocial>
        <ListItemText
          primary={
            <>
              <Typography style={{ fontWeight: '400' }}>
                {
                  <span style={{ fontWeight: '550' }}>
                    {meInfo.display_name}
                  </span>
                }{' '}
                đã xem một{' '}
                {
                  <span style={{ fontWeight: '550' }}>
                    {el?.status?.post_type === 'watch' ||
                    el?.status?.post_type === 'moment'
                      ? 'video'
                      : 'bài viết'}
                  </span>
                }
              </Typography>

              <Typography style={{ fontSize: 13, fontWeight: '400' }}>
                {new Date(el.created_at).getHours() < 10
                  ? `0${new Date(el.created_at).getHours()}`
                  : new Date(el.created_at).getHours()}
                :
                {new Date(el.created_at).getMinutes() < 10
                  ? `0${new Date(el.created_at).getMinutes()}`
                  : new Date(el.created_at).getMinutes()}
              </Typography>
            </>
          }
        />
      </ListItem>
    );
  };

  return (
    <>
      <List sx={{ width: '100%' }}>
        <InfiniteScroll
          dataLength={historyPosts?.length}
          next={funcLoad}
          hasMore={hasMore}
          loader={<SkeletonHistory />}
          scrollableTarget="scrollAllFriend"
          scrollThreshold={'50%'}
        >
          {groupHistoryPostsByDate(historyPosts).map(item => (
            <List
              sx={{
                width: '100%',
                maxWidth: '100%',
                bgcolor: 'background.primary',
                marginBottom: '2px',
                padding: '10px'
              }}
              style={{ borderRadius: '5px' }}
              component="nav"
              aria-labelledby="nested-list-subheader"
              subheader={
                <ListSubheader
                  disableSticky
                  component="div"
                  id="nested-list-subheader"
                  sx={{ paddingTop: '1px' }}
                >
                  <Typography
                    style={{
                      fontSize: 17,
                      fontWeight: 600
                    }}
                  >
                    {item?.title}
                  </Typography>
                </ListSubheader>
              }
            >
              {item?.data?.map((el: any, index) => {
                return (
                  <React.Fragment key={index}>
                    {index > 0 ? <Divider /> : null}
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        paddingRight: '15px'
                      }}
                    >
                      {renderItem(el)}
                      <IconButton
                        onClick={e => {
                          handleClickMenu(e, el.id);
                        }}
                        style={{ margin: 'auto 0px' }}
                      >
                        <i className="far fa-ellipsis-h"></i>
                      </IconButton>
                    </Box>
                  </React.Fragment>
                );
              })}
            </List>
          ))}
        </InfiniteScroll>
      </List>
      <MenuAction
        anchorEl={anchorEl}
        openPopper={openPopper}
        setOpenPopper={setOpenPopper}
        handleCloseMenu={handleCloseMenu}
        listMenu={[
          {
            key: 'delete',
            icon: 'fa-light fa-trash-can',
            label: 'Xóa',
            action: () => {
              handleDelete();
              handleCloseMenu();
            }
          }
        ]}
      />
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti.code}
        message={noti.message}
      />
    </>
  );
}
