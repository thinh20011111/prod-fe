import { Box, Grid } from '@mui/material';import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';

const useStyles = makeStyles((theme: any) => createStyles({}));

const LiveStreamSells = (props: any) => {
  const { renderVideo, listData } = props;
  const classes = useStyles();

  return (
    <Box sx={{ padding: '0px 26px' }}>
      {listData?.length ? (
        <Grid container spacing={2} sx={{ padding: '0px 20px' }}>
          {listData?.map((item, index) => (
            <Grid key={index} item md={3}>
              {renderVideo(item, '')}
            </Grid>
          ))}
        </Grid>
      ) : null}
    </Box>
  );
};

export default LiveStreamSells;
