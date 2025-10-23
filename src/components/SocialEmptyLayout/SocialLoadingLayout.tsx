import { Box, CircularProgress } from '@mui/material';import React from 'react';

function SocialLoadingLayout(props) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '90vh',
        width: '100%',
        zIndex: 200,
        backgroundColor: 'background.default'
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          maxWidth: '500px',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <CircularProgress sx={{ color: '#828282' }} size={58} />
      </div>
    </Box>
  );
}

export default SocialLoadingLayout;
