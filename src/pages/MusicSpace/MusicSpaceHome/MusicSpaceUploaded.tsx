import { Box, Typography } from '@mui/material';
// import { makeStyles } from '@mui/styles';
import React from 'react';
// import { useInView } from 'react-hook-inview';
// import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  getCategoriesMusic,
  getListAlbumUploaded,
  getListMusicUploadted
} from 'src/apis/SocialMusic.api';
// import { getListMusic } from 'src/store/action/socialMusicAction';
import MusicTabs from '../MusicComponent/MusicTabs';
interface Props {
  setNoti: React.Dispatch<React.SetStateAction<any>> | any;
  setOpenSnackbar: React.Dispatch<React.SetStateAction<boolean>> | any;
}
// const useStyles = makeStyles(() => ({
//   noItem: {
//     width: '100%',
//     justifyContent: 'center',
//     alignItems: 'center'
//   }
// }));
export default function MusicSpaceUploaded(props: Props) {
  const { setNoti, setOpenSnackbar } = props;
  // const activeMusic = useSelector(
  //   (state: any) => state.musicReducer.activeMusic
  // );
  const [valueTab, setValueTab] = React.useState<string>('song');
  // const [listMusicUploadted, setListMusicUploadted] = React.useState<any>([]);
  const history = useHistory();
  const match: any = useRouteMatch();
  // const [ref, isVisible] = useInView({
  //   threshold: 1
  // });
  // const classes = useStyles();
  // const [page, setPage] = React.useState(1);
  // const [loading, setLoading] = React.useState(false);
  // const [hasData, setHasData] = React.useState(true);
  const [listTabMusic, setListTabMusic] = React.useState<any>([]);
  // const dispatch = useDispatch();

  // React.useEffect(() => {
  //   getMusic(valueTabSong);
  // }, [valueTabSong]);

  //update list music(data redux) when delete music
  // React.useEffect(() => {
  //   if (listMusicUploadted && !activeMusic)
  //     dispatch(
  //       getListMusic({
  //         data: listMusicUploadted,
  //         index: 0,
  //         playAudio: false
  //       })
  //     );
  // }, [listMusicUploadted, activeMusic, dispatch]);
  const listTabs = [
    {
      id: 1,
      value: 'song',
      label: 'BÀI HÁT'
    },
    {
      id: 2,
      value: 'album',
      label: 'ALBUM'
    }
  ];

  // const getMusic = async (value: any) => {
  //   if (listMusicUploadted.length == 0) {
  //     try {
  //       setIsLoading(true);
  //       let res;
  //       if (value === 0) {
  //         res = await getListMusicUploadted({ limit: 10, page });
  //       } else {
  //         const tabSelected = listTabMusic.find((_, index) => index === value);
  //         res = await musicUploadedByCategories({
  //           limit: 10,
  //           page,
  //           music_category_id: tabSelected.id
  //         });
  //       }
  //       setListMusicUploadted(res.data);
  //       setPage(page + 1);
  //       if (res.data?.length < 10) {
  //         setHasData(() => false);
  //       } else {
  //         setHasData(() => true);
  //       }
  //     } catch (error) {
  //       console.log(error);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   } else {
  //     handleLoadMore(value);
  //   }
  // };

  // const handleLoadMore = value => {
  //   if (isVisible && !loading && hasData && valueTab === 'song') {
  //     const fetchData = async value => {
  //       try {
  //         let response;
  //         setLoading(true);
  //         if (value === 'all') {
  //           response = await getListMusicUploadted({
  //             limit: 10,
  //             page
  //           });
  //         } else {
  //           const tabSelected = listTabMusic.find(item => item.code === value);
  //           response = await musicUploadedByCategories({
  //             limit: 10,
  //             page,
  //             music_category_id: tabSelected.id
  //           });
  //         }
  //         setListMusicUploadted(prevData => [...prevData, ...response.data]);
  //         setPage(page + 1);
  //         if (response.data?.length < 10) {
  //           setHasData(() => false);
  //         }
  //       } catch (error) {
  //         console.log('🚀 ~ fetchData ~ error:', error);
  //       } finally {
  //         setLoading(false);
  //       }
  //     };
  //     fetchData(value);
  //   }
  // };

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValueTab(newValue);
    history.push(`/music_space/music/${newValue}`);
  };

  // const handleChangeTabMusic = (
  //   event: React.SyntheticEvent,
  //   newValue: number
  // ) => {
  //   setValueTabSong(newValue);
  //   setListMusicUploadted([]);
  //   setPage(1);
  // };

  // React.useEffect(() => {
  //   switch (match.url) {
  //     case '/music_space/song/uploadted':
  //       setValueTabSong(0);
  //       break;

  //     default:
  //   }
  // }, [match.url]);

  React.useEffect(() => {
    getListTabMusic();
    if (match.params.key) {
      setValueTab(match.params.key);
    }
  }, [match.params.key]);

  const getListTabMusic = async () => {
    try {
      let res: any = await getCategoriesMusic();
      if (res.status === 200) {
        const transformData = [{ value: 0, text: 'Tất cả' }, ...res.data];
        setListTabMusic(transformData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box>
      <Typography
        component="h3"
        variant="h3"
        sx={{ fontSize: '40px', fontWeight: 'bold' }}
      >
        Đã tải lên
      </Typography>
      <MusicTabs
        listTabs={listTabs}
        listTabSong={valueTab === 'song' ? listTabMusic : []}
        apiData={
          valueTab === 'song' ? getListMusicUploadted : getListAlbumUploaded
        }
        typeTab={valueTab === 'song' ? 'song' : 'album'}
        valueTab={valueTab}
        handleChange={handleChange}
        setNoti={setNoti}
        setOpenSnackbar={setOpenSnackbar}
        styleTabPanel={
          valueTab === 'song' && {
            marginBottom: 0
          }
        }
      />
    </Box>
  );
}
