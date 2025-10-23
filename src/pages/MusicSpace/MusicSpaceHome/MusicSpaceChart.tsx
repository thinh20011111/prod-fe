import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import React, { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { musicByCategories, getMusicChartApi } from 'src/apis/SocialMusic.api';
import noData from 'src/assets/images/no-data.png';
import { resetMusicData } from 'src/store/action/socialMusicAction';
import Chart from '../MusicComponent/Chart';
import LoadingTable from '../MusicComponent/LoadingTable';
import MusicTable from '../MusicComponent/MusicTable';
const useStyles = makeStyles((theme: any) => ({
  root: {
    '& tbody tr:hover': {
      backgroundColor: theme.palette.mode === 'dark' ? '#575758' : '#eee'
    }
  },
  chartBox: {
    paddingTop: 30
  },
  table: {
    marginTop: 30,
    '& .MuiPaper-root': {
      backgroundColor: 'unset !important'
    }
  },
  btnMore: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    margin: '20px 0px',
    '& .MuiButton-root': {
      backgroundColor: 'unset !important'
    }
  }
}));

export default function MusicSpaceChart(props) {
  const { setNoti, setOpenSnackbar } = props;
  const history = useHistory();
  const [hiddenBtn, setHiddenBtn] = useState(false);
  const [loadingGetMusicChart, setLoadingGetMusicChart] =
    useState<boolean>(false);
  const [isLoadingTopMusicViet, setIsLoadingTopMusicViet] =
    useState<boolean>(false);
  const [isLoadingTopMusicUs, setIsLoadingTopMusicUs] =
    useState<boolean>(false);
  const [topMusicViet, setTopMusicViet] = React.useState<any>([]);
  const [topMusicUs, setTopMusicUs] = React.useState<any>([]);
  const [dataChart, setDataChart] = React.useState<any>([]);
  const [watchTop100, setWatchTop100] = React.useState<any>([]);
  const classes = useStyles();
  const theme: any = useTheme();
  const dispatch = useDispatch();
  const musicData = useSelector((state: any) => state.musicReducer);

  const getMusicChart = async params => {
    setLoadingGetMusicChart(true);
    try {
      let res: any = await getMusicChartApi(params);
      if (res.status === 200) {
        setDataChart(res.data?.charts);
        setWatchTop100(res.data.musics);
        setLoadingGetMusicChart(true);
      }
    } catch (error) {
      setLoadingGetMusicChart(false);
    } finally {
      setLoadingGetMusicChart(false);
    }
  };
  const getTopMusicByCategories = async () => {
    setIsLoadingTopMusicUs(true);
    setIsLoadingTopMusicViet(true);
    try {
      let res = await musicByCategories({ limit: 5, code: 'vpop' });
      let respone = await musicByCategories({ limit: 5, code: 'pop' });
      if (res.status === 200) {
        setTopMusicViet(res.data);
        setIsLoadingTopMusicViet(false);
      }
      if (respone.status === 200) {
        setTopMusicUs(respone.data);
        setIsLoadingTopMusicUs(false);
      }
    } catch (error) {
      setIsLoadingTopMusicUs(false);
      setIsLoadingTopMusicViet(false);
    }
  };

  React.useEffect(() => {
    if (dataChart?.length === 0) {
      // getTopMusic({ limit: 10 });
      getMusicChart({ limit: 10 });
    }
  }, [dataChart.length]);

  React.useEffect(() => {
    getTopMusicByCategories();
  }, []);

  React.useEffect(() => {
    return () => {
      dispatch(resetMusicData());
    };
  }, []);

  return (
    <Box className={classes.chartBox}>
      <Typography
        component={'h3'}
        variant="h3"
        sx={{
          background:
            'radial-gradient(50% 124.93% at 95.86% -10%,#3efad9 0,hsla(0,0%,100%,0) 100%),linear-gradient(91.56deg,#ff9357 1.54%,#9100ff 98.71%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          display: 'inline',
          // fontSize: 25,
          fontWeight: 700
        }}
      >
        #emso chart
      </Typography>
      {dataChart?.length > 0 ? (
        <div>
          <Chart data={dataChart} />
        </div>
      ) : (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <img src={noData} alt="noData" height={200} />
        </Box>
      )}
      <Box>
        {loadingGetMusicChart ? (
          <LoadingTable number={10} />
        ) : (
          <Box className={classes.table}>
            <MusicTable
              category={''}
              item={
                watchTop100?.length > 0 ? watchTop100 : musicData.musicChart
              }
              setNoti={setNoti}
              setOpenSnackbar={setOpenSnackbar}
              setNewDataAfterDelete={setDataChart}
            />

            <Box className={classes.btnMore}>
              {hiddenBtn ? (
                ''
              ) : (
                <Button
                  variant="text"
                  sx={{
                    fontSize: '14px',
                    border:
                      theme.palette.mode === 'dark'
                        ? '1px solid #fff'
                        : '1px solid #8d22c3',
                    borderRadius: '20px',
                    fontWeight: 500,
                    padding: '5px 20px',
                    margin: ' 20px 0px 30px 0px',
                    color: theme.palette.mode === 'dark' ? '#fff' : '#8d22c3'
                  }}
                  onClick={() => {
                    getMusicChart({ limit: 100 });
                    setHiddenBtn(true);
                  }}
                >
                  Xem top 100
                </Button>
              )}
            </Box>
          </Box>
        )}
      </Box>

      <Box
        sx={{
          marginBottom: '100px',
          position: 'relative'
        }}
        boxShadow={3}
      >
        <Box
          sx={{
            background:
              'url(https://zjs.zmdcdn.me/zmp3-desktop/releases/v1.9.34/static/media/week-chart-bg.edf332e5.jpg) top/cover no-repeat',
            position: 'absolute',
            width: '100%',
            height: '100%',
            filter: 'grayscale(1)',
            top: 0
          }}
        ></Box>
        <Box
          sx={{
            background:
              theme.palette.mode === 'dark'
                ? 'rgba(30,30,30,0.9)'
                : 'hsla(0,0%,100%,0.9)',
            position: 'absolute',
            width: '100%',
            height: '100%',

            top: 0
          }}
        ></Box>
        <Box sx={{ position: 'relative' }}>
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              color: theme.palette.mode === 'dark' ? '#fff' : '#8D22C3',
              fontWeight: 'bold',
              zIndex: 10,
              padding: '10px 0px 0px 15px'
            }}
          >
            Bảng Xếp Hạng Tuần
          </Typography>
        </Box>
        <Grid container spacing={3}>
          <Grid item xs={12} xl={6}>
            {isLoadingTopMusicViet ? (
              <LoadingTable number={5} />
            ) : (
              <MusicTable
                category={'Việt Nam'}
                item={topMusicViet}
                setNoti={setNoti}
                setOpenSnackbar={setOpenSnackbar}
                setNewDataAfterDelete={setTopMusicViet}
                action={() => {
                  history.push('/music_space/rank?type=vn');
                }}
              />
            )}
          </Grid>
          <Grid item xs={12} xl={6}>
            {isLoadingTopMusicUs ? (
              <LoadingTable number={5} />
            ) : (
              <MusicTable
                category={'POP'}
                item={topMusicUs}
                setNewDataAfterDelete={setTopMusicUs}
                action={() => {
                  history.push('/music_space/rank?type=pop');
                }}
              />
            )}
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
