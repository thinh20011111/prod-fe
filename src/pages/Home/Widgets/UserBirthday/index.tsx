import React from 'react';import { Typography, IconButton } from '@mui/material';
import gift from 'src/assets/images/gift.png';

const Index = () => {
  return (
    <div style={{ backgroundColor: '#fff', borderRadius: 10, padding: 10 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 10
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src={gift} width={20} alt="birthday" />
          &nbsp;
          <b>Sinh nhật</b>
        </div>
        <div>
          <IconButton>
            <i className="far fa-times"></i>
          </IconButton>
        </div>
      </div>
      {/* <div>
        <Typography variant="body2">
          Hôm nay là sinh nhật <b>Phan Anh Tuấn</b>
        </Typography>
      </div> */}
    </div>
  );
};

export default Index;
