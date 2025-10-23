import React from 'react';
import PageCreateUpdate from 'src/pages/Pages/PageCreateUpdate/PageCreateUpdate';
import { Typography, Theme, Divider } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { boxShadowCardEdit } from 'src/constants/styles';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 20,
    padding: '10px 10px 0px 10px'
  },
  wrapHeader: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: 30,
    ...boxShadowCardEdit
  }
}));

const PageDetailService = (props: any) => {
  const classes = useStyles();
  const { pageInfo } = props;

  return (
    <div className={classes.root}>
      <div
        className={classes.wrapHeader}
        style={{ ...boxShadowCardEdit }}
      >
        service
      </div>
    </div>
  );
};

export default PageDetailService;
