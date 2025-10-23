import { Box } from '@mui/material';import { makeStyles } from '@mui/styles';
import React from 'react';
import AlbumCreateUpdate from './AlbumDetail.tsx/AlbumCreateUpdate';
import { useRouteMatch } from 'react-router-dom';
import { PATHS } from 'src/constants/paths';
import AlbumDeltails from './AlbumDetail.tsx/AlbumDetails';

const useStyle = makeStyles((theme: any) => ({
  root: {
    width: '100%'
  }
}));

const AlbumCenter = (props: any) => {
  const classes = useStyle();
  const match: any = useRouteMatch();

  const renderBody = () => {
    switch (match.path) {
      case PATHS.ALBUM_DETAIL:
        return <AlbumDeltails />;

      default:
        return <AlbumCreateUpdate />;
    }
  };
  return <Box className={classes.root}>{renderBody()}</Box>;
};

export default AlbumCenter;
