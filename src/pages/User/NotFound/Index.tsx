import { Typography } from '@material-ui/core';
import React from 'react';

function Index(props) {
  return (
    <div style={{ margin: '200px 400px', textAlign: 'center' }}>
      <i
        className="fad fa-user-alt-slash fa-7x"
        style={{ marginBottom: '20px' }}
      ></i>
      <Typography variant="h6" style={{ fontWeight: 'bold', margin: '5px' }}>
        Không tìm thấy người dùng
      </Typography>
      <Typography variant="body1">
        Người dùng không tồn tại hoặc đã bị xóa. Hãy kiểm tra xem liên kết người
        dùng có chính xác không.
      </Typography>
    </div>
  );
}

export default Index;
