import React from 'react';import { Typography, Grid } from '@mui/material';
import AdCard from './AdCard';

const Index = () => {
  const listAds = [
    {
      id: 1,
      img: 'https://laptoptcc.com/wp-content/uploads/2021/08/AZZ05294-DELL-INSPIRON-5515-LAPTOPTCC-1-1.jpg',
      label: 'Macbook air 13 M1 256G',
      website: 'https://fptshop.com.vn/'
    },
    {
      id: 2,
      img: 'https://khodem.vn/wp-content/uploads/2019/03/dem-cao-su-tong-hop-jadetone-11.jpg',
      label: 'Nệm Hybrid havas hàng đầu Việt Nam',
      website: 'https://shopee.vn/'
    }
  ];
  return (
    <>
      <Typography variant="body1" sx={{ fontSize: 18, color: '#65676B' }}>
        <b>Có thể bạn quan tâm</b>
      </Typography>
      <div>
        <Grid container spacing={1}>
          {listAds?.map((item: any) => (
            <Grid key={item.id} item xs={12}>
              <AdCard adItem={item} />
            </Grid>
          ))}
        </Grid>
      </div>
    </>
  );
};

export default Index;
