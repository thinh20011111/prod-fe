import React from 'react';import { Typography, Link } from '@mui/material';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles(() => ({
  divWrapper: {
    display: 'flex',
    alignItems: 'center',
    padding: '7px',
    borderRadius: 7,
    marginRight: 10,
    '&:hover': {
      cursor: 'pointer',
      backgroundColor: '#DADDE1'
    }
  }
}));

const AdCard = ({ adItem }) => {
  const classes = useStyles();
  return (
    // <Link underline="none" target="_blank" href={adItem.website}>
    <div className={classes.divWrapper}>
      <img
        src={adItem.img}
        alt={adItem.label}
        width={120}
        height={120}
        style={{ borderRadius: 10 }}
      />
      <div style={{ marginLeft: 10 }}>
        <Typography
          variant="body1"
          sx={{ fontSize: 18, color: 'rgba(0,0,0,0.7)' }}
        >
          <b> {adItem.label}</b>
        </Typography>
        <Link
          href={adItem.website}
          underline="none"
          sx={{ color: 'rgba(0,0,0,0.7)' }}
        >
          {adItem.website}
        </Link>
      </div>
    </div>
    // </Link>
  );
};

export default AdCard;
