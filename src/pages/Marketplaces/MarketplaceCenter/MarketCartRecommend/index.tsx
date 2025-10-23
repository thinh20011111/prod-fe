import { Box, Container, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';

const useStyles = makeStyles((theme: Theme) => ({}));

const MarketCartRecommend = () => {
  const classes = useStyles();

  return (
    <>
      <Container component="section" id="market_you_may_also_like">
        <Box py={4}>
          <Typography textAlign="center" fontWeight={500} fontSize={22}>
            Có Thể Bạn Cũng Thích
          </Typography>
        </Box>

        {/* Đợi ghép Api */}
      </Container>
    </>
  );
};

export default MarketCartRecommend;
