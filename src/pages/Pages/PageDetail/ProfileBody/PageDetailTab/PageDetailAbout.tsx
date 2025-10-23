import React from 'react';
import Intro from '../Intro';
import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  }
}));

const PageDetailAbout = (props: any) => {
  const classes = useStyles();
  const { pageInfo } = props;

  return (
    <div className={classes.root}>
      <Intro pageInfo={pageInfo} />
    </div>
  );
};

export default PageDetailAbout;
