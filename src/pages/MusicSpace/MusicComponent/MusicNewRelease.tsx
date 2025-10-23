import { Box, Typography } from '@mui/material';
import React from 'react';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  getCategoriesMusic,
  getNewAlbumReleaseApi,
  getNewMusicApi,
  musicByCategories
} from 'src/apis/SocialMusic.api';
import MusicTabs from './MusicTabs';

export default function MusicNewRelease(props) {
  const { setNoti, setOpenSnackbar } = props;

  const [valueTab, setValueTab] = React.useState<string>('song');

  const [valueTabSong, setValueTabSong] = React.useState<string>('all');

  const [valueTabAlbum, setValueTabAlbum] = React.useState<string>('all');

  const [listNewMusic, setListNewMusic] = React.useState<any>([]);

  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const history = useHistory();
  const match = useRouteMatch();

  const [listAlbum, setListAlbum] = React.useState<any>([]);

  const [listTabMusic, setListTabMusic] = React.useState<any>([]);
  const [listTabAlbum, setListTabAlbum] = React.useState<any>([]);

  const [albumParamFilter, setAlbumParamFilter] = React.useState<any>({});

  const listTabs = [
    {
      id: 1,
      value: 'song',
      label: 'Bài Hát'
    },
    {
      id: 2,
      value: 'album',
      label: 'Album'
    }
  ];

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValueTab(newValue);
    history.push(`/music_space/new-release/${newValue}`);
  };

  const handleChangeTabMusic = (
    event: React.SyntheticEvent,
    newValue: string
  ) => {
    if (valueTab === 'song') {
      setValueTabSong(newValue);
    } else {
      const tabSelected = listTabAlbum.find(item => item.code === newValue);
      setAlbumParamFilter({ music_category_id: tabSelected.id });
      setValueTabAlbum(newValue);
    }
  };

  const getListTabMusic = async () => {
    try {
      let res: any = await getCategoriesMusic();
      if (res.status === 200) {
        const transformData = [{ code: 'all', text: 'Tất cả' }, ...res.data];
        setListTabMusic(transformData);
        setListTabAlbum(transformData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getMusic = async (value: string) => {
    try {
      setIsLoading(true);
      let res;
      if (value === 'all') {
        res = await getNewMusicApi({ limit: 50 });
      } else {
        const tabSelected = listTabMusic.find((_, index) => index === value);
        res = await getNewMusicApi({
          limit: 50,
          music_category_id: tabSelected.id
        });
      }
      setListNewMusic(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (match.url.includes('/album')) {
      setValueTab('album');
    }
    getListTabMusic();
  }, [match]);

  React.useEffect(() => {
    if (match.url.includes('/song')) {
      getMusic(valueTabSong);
    }
  }, [valueTabSong, match]);

  return (
    <Box>
      <Typography
        component="h3"
        variant="h3"
        sx={{ fontSize: '40px', fontWeight: 'bold' }}
      >
        Mới Phát Hành
      </Typography>
      <MusicTabs
        listTabs={listTabs}
        listTabSong={valueTab === 'song' ? listTabMusic : listTabAlbum}
        listItem={listNewMusic}
        setListItem={setListNewMusic}
        setListAlbum={setListAlbum}
        apiData={valueTab === 'song' ? getNewMusicApi : getNewAlbumReleaseApi}
        typeTab={valueTab === 'song' ? 'song' : 'album'}
        typeItem={valueTab === 'song' ? valueTabSong : valueTabAlbum}
        valueTab={valueTab}
        valueTabMusic={valueTab === 'song' ? valueTabSong : valueTabAlbum}
        handleChange={handleChange}
        handleChangeTabMusic={handleChangeTabMusic}
        setNoti={setNoti}
        setOpenSnackbar={setOpenSnackbar}
        isLoading={isLoading}
        params={albumParamFilter}
      />
    </Box>
  );
}
