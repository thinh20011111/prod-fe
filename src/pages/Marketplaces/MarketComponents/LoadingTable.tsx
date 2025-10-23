import { Box, Grid, Skeleton } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useRouteMatch } from 'react-router-dom';
import React from 'react';

const useStyles = makeStyles(() => ({
  itemFlex: {
    display: 'flex',
    alignItems: 'center'
  }
}));

export default function LoadingTable() {
  const classes = useStyles();
  const match = useRouteMatch();

  return (
    <Box className={classes.itemFlex}>
      <Grid item container xl={1} lg={1} md={1} sm={1}>
        <Skeleton variant="rectangular" width={40} height={40} />
      </Grid>
      <Grid
        item
        container
        xl={11}
        lg={11}
        md={11}
        sm={11}
        sx={{ flexDirection: 'column' }}
      >
        <Skeleton sx={{ marginBottom: '16px', borderRadius: 'unset' }} />
        <Skeleton sx={{ borderRadius: ' unset' }} animation="wave" />
      </Grid>
    </Box>
  );
}
