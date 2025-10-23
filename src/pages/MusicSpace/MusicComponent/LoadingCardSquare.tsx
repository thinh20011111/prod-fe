import { Box, Grid, Skeleton } from '@mui/material';
import React from 'react';

export default function LoadingCardSquare() {
  const [dimensions, setDimensions] = React.useState<any>(0);
  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 1200 && window.innerWidth < 1536) {
        setDimensions(4);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setDimensions(3);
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

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        marginTop: '20px'
      }}
    >
      <Grid container spacing={1}>
        {Array.from(Array(dimensions).keys()).map((el: any, index: any) => (
          <Grid
            item
            key={index}
            xs={6}
            sm={4}
            md={4}
            lg={3}
            xl={2.4}
            //   xs={12} sm={8} md={8} lg={6} xl={4.8}
          >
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
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
