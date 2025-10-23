import { Box, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { crudBookmarkApi, getBookmarkPostApi } from 'src/apis/socialPost.api';
import Loading from 'src/components/Loading/Loading';
import { boxShadow } from 'src/constants/styles';
import CardPost from 'src/pages/PageInfomation/PostSaved/CardPost';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: 'calc(100vw - 360px)'
  },
  blockTitle: {
    width: '100%',
    height: 100,
    ...boxShadow,
    border: 0,
    display: 'flex',
    alignItems: 'center',
    paddingLeft: '70px'
  },
  title: {
    fontSize: '24px !important',
    fontWeight: '700 !important'
  },
  wrapContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    marginTop: 20
  },
  wrapListVideo: {
    width: '70%',
    [theme.breakpoints.down('xl')]: {
      width: '85%'
    }
  }
}));

const WatchSaved = () => {
  const classes = useStyles();
  const [listWatchSaved, setListWatchSaved] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [loadingAction, setLoadingAction] = React.useState(false);

  const fetchData = async () => {
    const response = await getBookmarkPostApi({});
    if (response.status === 200) {
      setListWatchSaved(
        response.data?.filter(
          (el: any) =>
            el?.status?.page &&
            el?.status?.media_attachments[0]?.type === 'video'
        )
      );
      setIsLoading(false);
    }
  };

  const handleActionMenu = async data => {
    let response = await crudBookmarkApi('DELETE', null, data, '1', null);
    if (response.status === 200) {
      let indexPost = listWatchSaved.findIndex((el: any) =>
        el?.status
          ? el.status.id === data.bookmark_id
          : el.page.id === data.bookmark_id
      );
      setListWatchSaved(prev => [
        ...prev.slice(0, indexPost),
        ...prev.slice(indexPost + 1)
      ]);
      setLoadingAction(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);
  return (
    <Box className={classes.root}>
      <Box
        className={classes.blockTitle}
        sx={{ backgroundColor: 'background.primary' }}
      >
        <Typography className={classes.title}>Video đã lưu</Typography>
      </Box>

      <div className={classes.wrapContent}>
        {isLoading ? (
          <Loading />
        ) : listWatchSaved.length ? (
          <div className={classes.wrapListVideo}>
            {listWatchSaved?.map((el: any) => (
              <div style={{ marginTop: 20 }} key={el.id}>
                <CardPost
                  type="watchSaved"
                  post={el}
                  handleActionMenu={handleActionMenu}
                  isLoading={loadingAction}
                  setIsLoading={setLoadingAction}
                  isBlocked={
                    !!el?.status?.page?.page_relationship?.block_page ||
                    el?.status?.visibility === 'private'
                  }
                />
              </div>
            ))}
          </div>
        ) : (
          <Typography
            style={{
              margin: 20,
              color: '#65676b',
              fontSize: 20,
              fontWeight: 700,
              textAlign: 'center'
            }}
          >
            Chưa có video nào
          </Typography>
        )}
      </div>
    </Box>
  );
};

export default WatchSaved;
