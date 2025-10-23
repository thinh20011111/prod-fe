import React from 'react';
import { Box, Typography } from '@mui/material';
import { useHistory } from 'react-router-dom';
import contentOrderStatus from './contentOrderStatus';
import { DataReturnOrderStatus } from './interface';

const ItemOrderStatus = (props: any) => {
  const history = useHistory();
  const dataInput: DataReturnOrderStatus | undefined = contentOrderStatus(
    props.data
  );

  if (dataInput)
    return (
      <Box onClick={() => history.push(dataInput.url || '')}>
        <Typography>{dataInput.title}</Typography>
        <Typography>{dataInput.description}</Typography>
        <Typography>{dataInput.time}</Typography>
      </Box>
    );
  else return <Typography>Lỗi dữ liệu</Typography>;
};

export default ItemOrderStatus;
