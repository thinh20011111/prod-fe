import React from 'react';
import { Typography } from '@mui/material';

function Index(props) {
  return (
    <div style={{ margin: '200px 400px', textAlign: 'center' }}>
      <i
        className="fad fa-file-search fa-7x"
        style={{ marginBottom: '20px' }}
      ></i>
      <Typography variant="h6" style={{ fontWeight: 'bold', margin: '5px' }}>
        Bạn hiện không xem được nội dung này
      </Typography>
      <Typography variant="body1">
        Lỗi này thường do chủ sở hữu chỉ chia sẻ nội dung với một nhóm nhỏ, thay
        đổi người được xem hoặc đã xóa nội dung.
      </Typography>
    </div>
  );
}

export default Index;
