import React from 'react';
import { makeStyles } from '@mui/styles';
import { Theme } from '@mui/material';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    height: '100%',
    width: 310,
    backgroundColor: '#fff',
    position: 'fixed',
    padding: '5px 10px 40px 10px'
  }
}));

const PostSavedFilter = () => {
  const classes = useStyles();
  return <div className={classes.root}></div>;
};

export default PostSavedFilter;
