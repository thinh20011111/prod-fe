import { Typography } from '@mui/material';
import React from 'react';
import { getTopMusicApi } from 'src/apis/SocialMusic.api';
import MusicTabs from './MusicTabs';

interface MusicRankProps {
  setNoti: any;
  setOpenSnackbar: any;
}

const MusicNewChart: React.FC<MusicRankProps> = ({
  setNoti,
  setOpenSnackbar
}) => {
  const [valueTabSong, setValueTabSong] = React.useState<string>('vn');
  const [listNewMusic, setListNewMusic] = React.useState<any>([]);

  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [listAlbum, setListAlbum] = React.useState<any>([]);

  const getTopMusic = async () => {
    try {
      const res = await getTopMusicApi({ limit: 100 });
      if (res.status === 200) {
        setListNewMusic(res.data);
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (valueTabSong === 'vn') {
      getTopMusic();
    }
  }, [valueTabSong]);

  return (
    <div>
      <Typography
        component="h3"
        variant="h3"
        sx={{ fontSize: '40px', fontWeight: 'bold' }}
      >
        Bảng xếp hạng nhạc mới
      </Typography>

      <MusicTabs
        listItem={listNewMusic}
        setListItem={setListNewMusic}
        setListAlbum={setListAlbum}
        apiData={getTopMusicApi}
        typeTab={'song'}
        typeItem={valueTabSong}
        valueTab={'song'}
        valueTabMusic={valueTabSong}
        setNoti={setNoti}
        setOpenSnackbar={setOpenSnackbar}
        isLoading={isLoading}
      />
    </div>
  );
};

export default MusicNewChart;
