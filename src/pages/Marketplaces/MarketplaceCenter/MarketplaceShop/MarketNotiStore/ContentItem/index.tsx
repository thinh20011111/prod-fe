import React from 'react';
import { Typography } from '@mui/material';

import ItemOrderStatus from './OrderStatus';
import ItemRatingProduct from './RatingProduct';
import ItemProductStatus from './ProductStatus';
import ItemPromotion from './Promotion';

interface Props {
  type: string;
  element: any;
}

const ShowContent = (props: Props) => {
  const { type, element } = props;
  switch (type) {
    case 'update_order_status':
      return <ItemOrderStatus data={element} />;
    case 'rating_product':
      return <ItemRatingProduct data={element} />;
    case 'product_status':
      return <ItemProductStatus data={element} />;
    case 'promotion':
      return <ItemPromotion data={element} />;
    default:
      return <Typography>Không có dữ liệu phù hợp</Typography>;
  }
};

export default ShowContent;
