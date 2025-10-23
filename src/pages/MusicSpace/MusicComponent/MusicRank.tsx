import { Typography } from '@mui/material';
import React from 'react';
import { musicByCategories } from 'src/apis/SocialMusic.api';
import { useHistory, useLocation } from 'react-router-dom';
import MusicTabsRanking from './MusicTabsRanking';

interface MusicRankProps {
  setNoti: any;
  setOpenSnackbar: any;
}

const MusicRank: React.FC<MusicRankProps> = ({ setNoti, setOpenSnackbar }) => {
  const history = useHistory();
  const query = useQuery();
  const params = query.get('type');
  const [valueTabSong, setValueTabSong] = React.useState<string>(
    params || 'vn'
  );
  const [listNewMusic, setListNewMusic] = React.useState<any>([]);

  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const listTabMusic = [
    {
      id: 1,
      value: 'vn',
      text: 'VIỆT NAM'
    },
    {
      id: 2,
      value: 'pop',
      text: 'POP'
    }
  ];

  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const handleChangeTabMusic = (
    event: React.SyntheticEvent,
    newValue: string
  ) => {
    setValueTabSong(newValue);
    history.push(`/music_space/rank?type=${newValue}`);
  };

  const getMusic = async (value: 'vn' | 'pop') => {
    try {
      setIsLoading(true);
      const res = await musicByCategories({
        limit: 50,
        code: value === 'vn' ? 'vpop' : 'pop'
      });
      setListNewMusic(res.data);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (valueTabSong === 'vn' || valueTabSong === 'pop') {
      getMusic(valueTabSong);
    } else {
      history.replace(`/music_space/rank?type=vn`);
      setValueTabSong('vn');
    }
  }, [valueTabSong]);

  return (
    <div>
      <Typography
        component="h3"
        variant="h3"
        sx={{ fontSize: '40px', fontWeight: 'bold' }}
      >
        Bảng xếp hạng tuần
      </Typography>

      <MusicTabsRanking
        listTabs={[]}
        listTabSong={listTabMusic}
        listItem={listNewMusic}
        setListItem={setListNewMusic}
        typeTab={'song'}
        typeItem={valueTabSong === 'vn' ? 'vn' : 'pop'}
        valueTab={'song'}
        valueTabMusic={valueTabSong}
        handleChange={() => {}}
        handleChangeTabMusic={handleChangeTabMusic}
        setNoti={setNoti}
        setOpenSnackbar={setOpenSnackbar}
        isLoading={isLoading}
      />
    </div>
  );
};

export default MusicRank;
