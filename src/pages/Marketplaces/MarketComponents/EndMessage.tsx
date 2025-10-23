import { Box, Typography } from '@mui/material';
import React from 'react';
import offersBackground from 'src/assets/images/offers_background.png';

const EndMessage = () => {
  return (
    <Box
      sx={{
        backgroundColor: 'background.primary',
        borderRadius: 10,
        width: '100%',
        padding: '10px',
        margin: '20px 0px 10px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <div style={{ marginRight: '20px' }}>
        <Typography fontSize={20}>
          <b>{'Không có chương trình nào'}</b>
        </Typography>
      </div>
      <img
        alt="no data"
        src={offersBackground}
        style={{ width: '50px' }}
      ></img>
    </Box>
  );
};

export default EndMessage;
