import { TabContext, TabList, TabPanel } from '@mui/lab';
import { Box, Grid, Tab, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useHistory, useLocation, useParams } from 'react-router-dom';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { getPageDetailReq } from 'src/store/action/socialPageAction';
import MediaCard from '../MusicComponent/MediaCard';
import {
  getArtistsAlbumApi,
  getMusicOfArtistApi,
  likeFanApi
} from 'src/apis/SocialMusic.api';
import ArtistComponent from '../MusicComponent/ArtistComponent';
import LoadingTable from '../MusicComponent/LoadingTable';
import MusicTable from '../MusicComponent/MusicTable';

import noData from 'src/assets/images/no-data.png';

const useStyles = makeStyles({
  textBold: {
    fontSize: '20px !important',
    fontWeight: '600 !important',
    margin: '24px 0px 10px !important'
  },
  tab: {
    '& .MuiTabs-indicator': {
      backgroundColor: 'unset'
    },
    '& .MuiButtonBase-root': {
      border: '1px solid #E5E5E5',
      borderRadius: '50px',
      height: '30px',
      minHeight: 'unset',
      padding: '0px 20px',
      margin: '0px 10px'
    },
    '& .MuiButtonBase-root.Mui-selected': {
      background: '#9900EF',
      border: '1px solid #9900EF',
      color: '#fff'
    }
  },
  songImg: {
    display: 'flex',
    alignItems: 'center'
  },
  textEmpty: {
    textAlign: 'center'
  }
});
export default function DetailArtistOfPage({ idPage }) {
  const dispatch = useDispatch();
  const theme: any = useTheme();
  const history = useHistory();
  const classes = useStyles();

  const { id } = useParams<any>();
  let query = new URLSearchParams(useLocation().search);
  let page_id: any = query.get('page_id');

  const [value, setValue] = useState('1');
  const [dataFanLike, setDataFanLike] = useState<any>([]);
  const [listAlbumArtist, setListAlbumArtist] = useState<any>([]);
  const [listMusic, setListMusic] = useState<any>([]);
  const [loadingGetListMusic, setLoadingGetListMusic] =
    useState<boolean>(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [noti, setNoti] = useState<any>({
    code: 200,
    message: ''
  });

  const idPageMusic = id === 'music' ? page_id : idPage;

  const getMusicArtist = async () => {
    setLoadingGetListMusic(true);
    try {
      let res = await getMusicOfArtistApi({ limit: 20 }, idPageMusic);
      if (res.status === 200) {
        setLoadingGetListMusic(false);
        setListMusic(res.data);
      }
    } catch (error) {
      setLoadingGetListMusic(false);
    }
  };

  const getApiFanLike = async () => {
    try {
      let res = await likeFanApi(idPageMusic, { limit: 10 });

      if (res.status === 200) {
        setDataFanLike(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getArtistsAlbum = async () => {
    try {
      let res = await getArtistsAlbumApi(idPageMusic, { limit: 10 });
      if (res.status === 200) {
        setListAlbumArtist(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (idPageMusic) {
      dispatch(getPageDetailReq(page_id ?? id));
      getMusicArtist();
      getApiFanLike();
      getArtistsAlbum();
    }
  }, [idPageMusic]);

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  const showContentMusic = () => {
    if (loadingGetListMusic) {
      return <LoadingTable number={1} />;
    } else {
      return listMusic.length > 0 ? (
        <MusicTable
          category={''}
          item={listMusic}
          setNewDataAfterDelete={setListMusic}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
        />
      ) : (
        <Box textAlign={'center'}>
          <img src={noData} alt="noData" height={200} />
        </Box>
      );
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ margin: '20px 0px' }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            paddingBottom: '20px'
          }}
        >
          {' '}
          Phổ biến nhất
        </Typography>
        {showContentMusic()}
      </Box>
      {listAlbumArtist.length > 0 && (
        <Box>
          <Typography
            variant="h5"
            gutterBottom
            className={classes.textBold}
            sx={{
              padding: '40px 0px 10px 0px',
              width: '100%',
              maxWidth: '1320px !imortant'
            }}
          >
            Danh sách đĩa nhạc
          </Typography>
          <Box sx={{ width: '100%', typography: 'body1' }}>
            <TabContext value={value}>
              <Box
                sx={{
                  borderBottom: 1,
                  borderColor: 'divider',
                  display: 'flex',
                  width: '100%',
                  justifyContent: 'space-between',
                  alignItems: 'top'
                }}
              >
                <TabList
                  onChange={handleChange}
                  aria-label="lab API tabs example"
                  className={classes.tab}
                >
                  <Tab label="Tất cả" value="1" />
                  {/* <Tab label="Việt Nam" value="2" />
                <Tab label="Quốc tế" value="3" /> */}
                </TabList>
                {/* <Button
                  sx={{
                    height: '30px',
                    textTransform: 'none',

                    color: '#666666',
                    '&:hover': {
                      background: 'unset',
                      color: '#9900EF'
                    }
                  }}
                >
                  TẤT CẢ
                  <i
                    className="fa-solid fa-chevron-right"
                    style={{ paddingLeft: '5px' }}
                  ></i>
                </Button> */}
              </Box>
              <TabPanel value="1" sx={{ padding: '24px 0px' }}>
                <Grid container spacing={2}>
                  {listAlbumArtist.map((e, index) => {
                    return (
                      <Grid item xs={6} sm={4} md={4} lg={3} xl={3} key={index}>
                        <MediaCard items={e} />
                      </Grid>
                    );
                  })}
                </Grid>
              </TabPanel>
              {/* <TabPanel value="2">{1}</TabPanel>
            <TabPanel value="3">{1}</TabPanel> */}
            </TabContext>
          </Box>
        </Box>
      )}

      {dataFanLike?.length > 0 && (
        <Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              margin: '15px 0px'
            }}
          >
            <Typography variant="h5" gutterBottom className={classes.textBold}>
              Fan cũng thích
            </Typography>
          </Box>
          <Box>
            <Grid container spacing={2}>
              {dataFanLike?.length ? (
                dataFanLike.map((e, index) => {
                  return (
                    <Grid item xs={6} sm={4} md={4} lg={3} xl={2.4} key={index}>
                      <ArtistComponent
                        artist={e}
                        type="artist_page"
                        history={history}
                        theme={theme}
                      />
                    </Grid>
                  );
                })
              ) : (
                <LoadingTable number={3} />
              )}
            </Grid>
          </Box>
        </Box>
      )}
      {openSnackbar && (
        <SnackbarNotification
          style={{ marginLeft: '30px', marginBottom: '70px' }}
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
    </Box>
  );
}
