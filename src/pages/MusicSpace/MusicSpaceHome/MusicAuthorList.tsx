import { Typography } from '@mui/material';
import React from 'react';
import { getMusicAuthorList } from 'src/apis/SocialMusic.api';
import LoadingTable from '../MusicComponent/LoadingTable';
import MusicTable from '../MusicComponent/MusicTable';
import { useInView } from 'react-hook-inview';
interface MusicAuthorListProps {
  setNoti: any;
  setOpenSnackbar: any;
}

const MusicAuthorList: React.FC<MusicAuthorListProps> = ({
  setNoti,
  setOpenSnackbar
}) => {
  const [data, setData] = React.useState<any>([]);
  const [loading, setLoading] = React.useState(false);
  const [ref, isVisible, inView] = useInView({
    threshold: 1
  });
  const [page, setPage] = React.useState(1);
  const [total, setTotal] = React.useState(1);

  React.useEffect(() => {
    if (isVisible && !loading && data?.length < total) {
      const fetchData = async () => {
        try {
          setLoading(true);
          const res = await getMusicAuthorList({
            limit: 10,
            page
          });
          setData(prevData => [...prevData, ...res.data?.data]);
          setPage(prevPage => prevPage + 1);
          setTotal(() => res.data?.meta?.total);
        } catch (error) {
          console.log('🚀 ~ fetchData ~ error:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [inView, loading]);
  return (
    <div>
      <Typography
        component="h3"
        variant="h3"
        sx={{ fontSize: '40px', fontWeight: 'bold' }}
      >
        Tác phẩm của tôi
      </Typography>
      <div style={{ padding: '10px 0 50px 0' }}>
        <MusicTable
          category={''}
          item={data}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          setNewDataAfterDelete={setData}
        />
        {loading && <LoadingTable number={10} />}
        <div ref={ref}></div>
      </div>
    </div>
  );
};

export default MusicAuthorList;
