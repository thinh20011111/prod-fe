import { Box, Grid } from '@mui/material';import React from 'react';

const LiveStreamFollow = (props: any) => {
  const { renderVideo, listData } = props;

  return (
    <Box sx={{ padding: '0px 26px' }}>
      {listData?.length ? (
        <Grid container spacing={2} sx={{ padding: '0px 20px' }}>
          {listData?.map((item, index) => (
            <Grid key={index} item md={3} key={index}>
              {renderVideo(item, '')}
            </Grid>
          ))}
        </Grid>
      ) : null}
    </Box>
  );
};

export default LiveStreamFollow;
