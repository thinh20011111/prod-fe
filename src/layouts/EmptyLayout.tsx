import { makeStyles } from '@mui/styles';
import React, { ReactNode } from 'react';

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    height: '100%',
    overflow: 'hidden'
  }
}));
interface Props {
  children: ReactNode;
}

export default function MainLayout(props: Props) {
  const { children } = props;
  const classes = useStyles();

  return <div className={classes.root}>{children}</div>;
}
