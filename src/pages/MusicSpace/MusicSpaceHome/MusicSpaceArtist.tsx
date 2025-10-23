import { Box, Skeleton, Typography } from '@mui/material';
import React from 'react';
import { useHistory } from 'react-router-dom';
import { useTheme } from '@mui/styles';
import { getArtistApi } from 'src/apis/SocialMusic.api';
import ArtistComponent from '../MusicComponent/ArtistComponent';
import SocialInfinityScrollV2 from 'src/components/SocialInfinityScroll/InfinityScrollv2';
export default function MusicSpaceArtist() {
  const theme: any = useTheme();
  const history = useHistory();
  const [dimensions, setDimensions] = React.useState<any>(0);
  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 1200 && window.innerWidth < 1536) {
        setDimensions(4);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setDimensions(4);
      } else if (window.innerWidth > 600 && window.innerWidth < 900) {
        setDimensions(3);
      } else if (window.innerWidth < 600) {
        setDimensions(2);
      } else {
        setDimensions(5);
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const loadingArtist = () => {
    return (
      <Box
        sx={{
          border: '1px solid rgba(0,0,0,0.1)',
          padding: '10px 5px 30px 5px',
          borderRadius: '8px',
          boxShadow: 'rgba(0, 0, 0, 0.1) 1px 0px 5px 0.4px',
          marginTop: '20px'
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
              borderRadius: '50%',
              width: '120px',
              height: '120px'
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
    <Box sx={{ marginBottom: '120px' }}>
      <Box sx={{ paddingTop: 1 }}>
        <Typography
          variant="h6"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            textTransform: 'capitalize'
          }}
          noWrap
        >
          Nghệ sĩ
        </Typography>
      </Box>
      <SocialInfinityScrollV2
        renderItem={(artist: any) => (
          <ArtistComponent
            type=""
            artist={artist}
            theme={theme}
            history={history}
          />
        )}
        typeLoadMore="page"
        apiGetData={getArtistApi}
        limit={10}
        loaderLength={dimensions}
        xs={12}
        sm={6}
        md={4}
        lg={4}
        xl={3}
        styleRoot={{ boxSizing: 'border-box' }}
        loader={loadingArtist()}
        scrollThreshold={0.4}
        pageInit={1}
      />
    </Box>
  );
}
