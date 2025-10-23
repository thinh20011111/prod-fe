import { Tooltip } from '@mui/material';import React from 'react';
import VerifiedIcon from '@mui/icons-material/Verified';
import { buttonColor } from 'src/constants/styles';

const RenderVerifiedUser = () => {
  return (
    <Tooltip
      placement="top-start"
      title="Emso đã xác nhận tài khoản này đã được xác minh danh tính và có tác động tích cực đến cộng đồng"
      arrow
      sx={{
        '& .MuiTooltip-tooltip': {
          fontSize: '14px',
          padding: '10px'
        }
      }}
    >
      <VerifiedIcon
        // titleAccess="Tài khoản đã xác minh"
        fontSize="small"
        sx={{
          color: buttonColor.backgroundColor,
          '&:hover': {
            color: buttonColor.backgroundColor
          }
        }}
      />
    </Tooltip>
  );
};

export default RenderVerifiedUser;
