import { Box } from '@mui/material';
import React from 'react';
import PageDetail from 'src/pages/Pages/PageDetail';

export default function DetailArtist() {
  return (
    <Box sx={{ marginBottom: '100px' }}>
      <PageDetail type="musicSpace" />
    </Box>
  );
}
