import { Tooltip } from '@mui/material';import React from 'react';
import VerifiedIcon from '@mui/icons-material/Verified';

const RenderIdentityVerification = () => {
  return (
    <Tooltip
      placement="top-start"
      title="Emso đã xác nhận tài khoản này đã được xác minh danh tính"
      arrow
    >
      <VerifiedIcon
        fontSize="small"
        viewBox="0 -2 24 24"
        sx={{
          color: 'hsla(0, 0%, 50%)',
          fontSize: '14px',
          '&:hover': {
            color: 'hsla(0, 0%, 60%)'
          }
        }}
      />
    </Tooltip>
  );
};

export default RenderIdentityVerification;
