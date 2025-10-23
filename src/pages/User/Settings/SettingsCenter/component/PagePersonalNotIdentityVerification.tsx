import { Grid, Typography } from '@mui/material';
import * as React from 'react';

import ButtonInherit from 'src/components/Button/ButtonInherit';

const PagePersonalNotIdentityVerification = ({ notifi, action }) => {
  return (
    <Grid
      maxWidth={'650px'}
      minHeight={'126px'}
      padding={'10px 60px'}
      border={'1px solid'}
      borderColor={'#e4e6eb'}
      borderRadius={'6px'}
      sx={{ margin: '30px auto 0', boxShadow: '5px 5px 4px #e4e6eb' }}
    >
      <Typography textAlign={'center'}>{notifi}</Typography>
      <Grid
        display={'flex'}
        justifyContent={'center'}
        sx={{
          margin: '20px auto 0'
        }}
      >
        {action && (
          <ButtonInherit
            label="Tới trang xác minh danh tính"
            color="#7165E0"
            action={() => {
              action();
            }}
          />
        )}
      </Grid>
    </Grid>
  );
};
export default PagePersonalNotIdentityVerification;
