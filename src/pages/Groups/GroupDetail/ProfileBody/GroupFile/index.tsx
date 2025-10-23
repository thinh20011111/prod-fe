import React from 'react';import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { boxShadow } from 'src/constants/styles';
import { useSelector } from 'react-redux';
import DetailPhoto from 'src/pages/User/ProfileBody/DetailPhoto/Index';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: '100%',
    ...boxShadow,
    borderTop: 0,
    borderBottom: 0,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 20
  }
}));

const GroupFile = () => {
  const classes = useStyles();
  const groupSelected = useSelector(
    (state: any) => state.groupReducer.groupSelected
  );

  return (
    <div className={classes.root}>
      {groupSelected ? (
        <DetailPhoto groupSelected={groupSelected} type="group" />
      ) : null}
    </div>
  );
};

export default GroupFile;
