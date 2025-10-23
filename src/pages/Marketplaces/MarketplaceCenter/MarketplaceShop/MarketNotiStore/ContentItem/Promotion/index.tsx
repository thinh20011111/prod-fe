import React from 'react';
import { Box, Typography } from '@mui/material';
import contentPromotion from './contentPromotion';
import { DataPromotion } from './interface';

const ItemPromotion = (props: any) => {
  const dataInput: DataPromotion | undefined = contentPromotion(props.data);

  if (dataInput)
    return (
      <Box
        onClick={e => {
          if (props.data.type === 'notification_template') {
            window.open(props.data.data_template?.url, '_blank');
            e.preventDefault();
          }
        }}
      >
        <Typography>{dataInput.title}</Typography>
        <Typography>{dataInput.description}</Typography>
        <Typography>{dataInput.time}</Typography>
      </Box>
    );
  else return <Typography>Lỗi dữ liệu</Typography>;
};

export default ItemPromotion;
