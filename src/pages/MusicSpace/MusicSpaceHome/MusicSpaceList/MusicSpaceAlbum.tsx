import { Box, Skeleton, Typography } from '@mui/material';

import React from 'react';
import MediaCard from '../../MusicComponent/MediaCard';
import { getMyAlbumApi } from 'src/apis/SocialMusic.api';
import { makeStyles } from '@mui/styles';
import SocialInfinityScrollV2 from 'src/components/SocialInfinityScroll/InfinityScrollv2';
const useStyles = makeStyles((theme: any) => ({
  notItem: {
    width: '100%',
    height: 'auto',
    backgroundColor: theme.palette.mode === 'dark' ? '#121212' : '#ebebeb',
    margin: '25px 0px',
    padding: '30px 10px',
    border: '1px solid #ccc',
    borderRadius: '6px'
  },
  titleItem: {
    fontSize: '16px !important',
    fontWeight: 'bold !important',
    color: theme.palette.mode === 'dark' ? '#fff ' : '#050505'
  },
  itemText: {
    fontSize: '12px !important',
    opacity: '0.8'
  }
}));

export default function MusicSpaceAlbum(props) {
  const { setNoti, setOpenSnackbar } = props;
  const classes = useStyles();
  const renderLoadingItem = () => {
    return (
      <Box
        sx={{
          border: '1px solid rgba(0,0,0,0.1)',
          padding: '10px 5px 30px 5px',
          borderRadius: '8px',
          boxShadow: 'rgba(0, 0, 0, 0.1) 1px 0px 5px 0.4px'
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            width: '100%'
          }}
        >
          <Skeleton
            variant="rectangular"
            sx={{
              width: '100%',
              height: '170px'
            }}
          />
        </Box>
        <Box sx={{ marginTop: '10px' }}>
          <Skeleton />
          <Skeleton width="70%" />
        </Box>
      </Box>
    );
  };
  return (
    <Box sx={{ marginBottom: '100px' }}>
      <SocialInfinityScrollV2
        renderItem={(album: any) => (
          <MediaCard
            items={album}
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
            typeItem="album_me"
          />
        )}
        typeLoadMore="page"
        apiGetData={getMyAlbumApi}
        params={{}}
        limit={15}
        loaderLength={10}
        xs={6}
        sm={4}
        md={4}
        lg={3}
        xl={2.4}
        styleRoot={{ boxSizing: 'border-box' }}
        loader={renderLoadingItem()}
        scrollThreshold={0.85}
        pageInit={1}
        noData={
          <Box className={classes.notItem}>
            <Typography className={classes.titleItem}>
              Chưa có album mới nào được tải lên từ trang của bạn
            </Typography>
            <Typography className={classes.itemText}>
              Khi bạn tạo album của bạn sẽ hiển thị tại đây.
            </Typography>
          </Box>
        }
      />
    </Box>
  );
}
