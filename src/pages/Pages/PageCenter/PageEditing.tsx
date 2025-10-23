import React from 'react';

import { Box, Divider, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';

import { boxShadowCardEdit } from 'src/constants/styles';

import PageCreateUpdate from 'src/pages/Pages/PageCreateUpdate/PageCreateUpdate';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapHeader: {
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: 30,
    ...boxShadowCardEdit
  }
}));

interface PageInfo {
  pageInfo: any;
}

const PageEditing: React.FC<PageInfo> = props => {
  const classes = useStyles();
  const { pageInfo } = props;

  return (
    <Box className={classes.root}>
      <Box
        className={classes.wrapHeader}
        sx={{ ...boxShadowCardEdit, backgroundColor: 'background.primary' }}
      >
        <Box
          style={{
            width: '100%',
            marginTop: '10px'
          }}
        >
          <Typography
            variant="h6"
            sx={{
              margin: '20px 0px 10px',
              width: '100%',
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <b>Chỉnh sửa thông tin trang</b>
          </Typography>
          <Divider />
        </Box>
        <Box style={{ marginTop: '0px', marginBottom: '20px' }}>
          <PageCreateUpdate pageInfoBasic={pageInfo} />
        </Box>
      </Box>
    </Box>
  );
};

export default PageEditing;
