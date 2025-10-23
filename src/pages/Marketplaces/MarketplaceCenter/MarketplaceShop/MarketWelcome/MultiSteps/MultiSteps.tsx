import React from 'react';import './multiSteps.css';
import { Theme, Typography, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme: Theme) => ({
  textCondition: {
    zIndex: 100,
    fontWeight: '500 !important'
  },
  progress: {
    '&::before,&::after': {
      backgroundColor: '#ffa023d7 !important'
    }
  }
}));

const MultiSteps = () => {
  const classes = useStyles();
  return (
    <Box className="wrap">
      <Box className={`progress ${classes.progress} `}>
        <Typography className={classes.textCondition}>
          1.Xác minh năng lực
        </Typography>
      </Box>
      <Box className="progress">
        <Typography className={classes.textCondition}>
          2.Cài đặt cửa hàng
        </Typography>
      </Box>
      <Box className="progress">
        <Typography className={classes.textCondition}>
          3.Nhận đơn hàng đầu tiên
        </Typography>
      </Box>
    </Box>
  );
};

export default MultiSteps;
