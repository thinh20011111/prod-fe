import { Box, Skeleton } from '@mui/material';
import React from 'react';

export default function LoadingMPH({ type }) {
  return (
    <Box
      sx={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',

        marginBottom: type === 'emsoChart' ? '8px' : 'unset'
      }}
    >
      <Skeleton
        animation="wave"
        sx={{
          backgroundColor:
            type === 'emsoChart'
              ? 'rgba(255,255,255,0.3)'
              : 'rgba(5, 5, 5, 0.11) '
        }}
        width={type === 'emsoChart' ? 90 : 60}
        height={type === 'emsoChart' ? 110 : 90}
      />

      <Box sx={{ width: '100%', paddingLeft: '8px' }}>
        <Skeleton
          animation="wave"
          height={15}
          width="80%"
          sx={{
            backgroundColor:
              type === 'emsoChart'
                ? 'rgba(255,255,255,0.3)'
                : 'rgba(5, 5, 5, 0.11)'
          }}
        />
        <Skeleton
          animation="wave"
          height={15}
          width="60%"
          sx={{
            backgroundColor:
              type === 'emsoChart'
                ? 'rgba(255,255,255,0.3)'
                : 'rgba(5, 5, 5, 0.11)'
          }}
        />
        <Skeleton
          animation="wave"
          height={15}
          width="40%"
          sx={{
            backgroundColor:
              type === 'emsoChart'
                ? 'rgba(255,255,255,0.3)'
                : 'rgba(5, 5, 5, 0.11) '
          }}
        />
      </Box>
    </Box>
  );
}
