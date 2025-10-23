import { Box, Grid, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  getAlbumCategoryApi,
  getCategoriesMusic,
  musicByCategories
} from 'src/apis/SocialMusic.api';
import emptyAlbum from 'src/assets/images/Music/empty-album.png';
import episodeEmpty from 'src/assets/images/Music/episode-empty.png';
import InfinityScrollv2 from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import CardMusic from './MusicComponent/CardMusic';
import MediaCard from './MusicComponent/MediaCard';
import MenuOption from './MusicComponent/MenuOption';

const useStyles = makeStyles(() => ({
  boxSearch: {
    minHeight: '300px',
    position: 'relative',
    width: '100%'
  },
  boxItem: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    textAlign: 'center',
    transform: 'translate(-50%,-50%)'
  },
  noData: {
    width: '120px',
    height: '120px',
    backgroundSize: 'cover'
  },
  title: {
    '&.MuiTypography-root': {
      fontSize: '25px',
      margin: '10px 0px',
      fontWeight: 600
    }
  }
}));

export default function SearchDetail(props) {
  const { setNoti, setOpenSnackbar } = props;
  const { id } = useParams() as any;
  const theme: any = useTheme();
  const [listMusic, setListMusic] = useState<any>([]);
  const [idMusic, setIdMusic] = React.useState<any>(null);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [dataMusic, setDataMusic] = React.useState<null>(null);
  const [flag, setflag] = React.useState(false);
  const open = Boolean(anchorEl);
  const classes = useStyles();

  const nodata = () => {
    return (
      <Box className={classes.boxSearch}>
        <Box className={classes.boxItem}>
          <Box
            className={classes.noData}
            sx={{
              backgroundImage:
                theme.palette.mode === 'dark'
                  ? `url(${episodeEmpty})`
                  : `url(${emptyAlbum})`
            }}
          ></Box>
          Không có dữ liệu.
        </Box>
      </Box>
    );
  };
  const getListMusic = async (id: string) => {
    try {
      const res = await getCategoriesMusic();
      const categoryItem = res.data?.find(
        item => item?.id.toString() === id.toString()
      );

      if (!!categoryItem) {
        const resMusic = await musicByCategories({
          code: categoryItem.code,
          limit: 6
        });
        setListMusic(() => resMusic.data);
      }
    } catch (error) {}
  };
  React.useEffect(() => {
    if (!!id) {
      getListMusic(id);
    }
  }, [id]);
  return (
    <Box sx={{ paddingBottom: '75px' }}>
      <div style={{ overflow: 'hidden' }}>
        <Typography className={classes.title}>Bài hát</Typography>
        <Box
          style={{
            borderRadius: '10px',
            background: theme.palette.mode === 'dark' ? '#242526' : '#fff',
            padding: '10px'
          }}
        >
          <Grid container>
            {listMusic?.length > 0
              ? listMusic.map((item, index) => (
                  <Grid item xs={12} sm={6} lg={4} key={index}>
                    <CardMusic
                      el={item}
                      index={index}
                      arr={listMusic}
                      setAnchorEl={setAnchorEl}
                      open={Boolean(anchorEl) && item.id === idMusic}
                      setDataMusic={setDataMusic}
                      setIdMusic={setIdMusic}
                      flag={flag}
                      setflag={setflag}
                    />
                  </Grid>
                ))
              : nodata()}
          </Grid>
        </Box>
      </div>
      <div>
        <Typography className={classes.title}>Playlist/Album</Typography>
        <InfinityScrollv2
          noData={nodata()}
          renderItem={(album: any) => <MediaCard items={album} />}
          typeLoadMore="page"
          limit={10}
          pageInit={1}
          infoRequest={id}
          apiGetData={getAlbumCategoryApi}
          sm={6}
          lg={4}
          xl={3}
          md={4}
          styleRoot={{ boxSizing: 'border-box' }}
        />
      </div>
      {open && (
        <MenuOption
          setAnchorEl={setAnchorEl}
          anchorEl={anchorEl}
          open={open}
          type="home"
          dataMusic={dataMusic}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          idMusic={idMusic}
        />
      )}
    </Box>
  );
}
