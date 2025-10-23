import React from 'react';
import { Box, Typography } from '@mui/material';
import { useHistory } from 'react-router-dom';

const ItemRatingProduct = (props: any) => {
  const history = useHistory();
  const dataInput = {
    title:
      'Bạn nhận được 1 đánh giá mới, vui lòng click vào thông báo để xem chi tiết',
    url: `/marketplace/shop/shop_reviews?page_id=${props.data.page_owner.id}&tab=all_reviews&rating_point=all_rating_point`
  };

  return (
    <Box onClick={() => history.push(dataInput.url)}>
      <Typography>{dataInput.title}</Typography>
    </Box>
  );
};

export default ItemRatingProduct;
