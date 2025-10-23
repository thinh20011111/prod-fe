import React from 'react';
import PageCreateUpdate from 'src/pages/Pages/PageCreateUpdate/PageCreateUpdate';
import { Typography, Theme, Divider, Stack, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { boxShadow } from 'src/constants/styles';
import { useMatchMedia } from 'src/common/useMatchMedia';
import { CLOSE_BOX_CREATE } from 'src/constants/store/socialChat';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'space-between',
    margin: '20px 0px'
  },
  wrapHeader: {
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    marginBottom: '20px',
    ...boxShadow
  }
}));

const PageDetailCommunity = (props: any) => {
  const classes = useStyles();
  const { pageInfo } = props;
  const isDesktopResolution = useMatchMedia('(min-width:1500px)', true);

  return (
    <Box
      className={classes.root}
      sx={{
        flexDirection: isDesktopResolution ? 'row' : 'column'
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          margin: isDesktopResolution ? '0px 20px' : '0px 0px 20px'
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            padding: '15px 15px',
            borderRadius: '10px',
            ...boxShadow,
            backgroundColor: 'background.primary'
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <i
              className="fa-solid fa-thumbs-up"
              style={{ fontSize: 20, color: '#8d8d8d' }}
            ></i>
            <Typography
              sx={{ fontSize: 20, fontWeight: '600', marginBottom: '10px' }}
            >
              Tổng cộng {pageInfo.like_count} lượt thích
            </Typography>
          </Stack>
          <Divider sx={{ margin: '15px' }} />
          <Stack direction="row" spacing={2} alignItems="center">
            <i
              className="fa-solid fa-calendar-check"
              style={{ fontSize: 20, color: '#8d8d8d' }}
            ></i>
            <Typography
              sx={{ fontSize: 20, fontWeight: '600', marginBottom: '10px' }}
            >
              Tổng cộng {pageInfo.follow_count} lượt theo dõi
            </Typography>
          </Stack>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            padding: '15px 15px',
            borderRadius: '10px',
            backgroundColor: 'background.primary',
            ...boxShadow,
            marginTop: '15px'
          }}
        >
          <Typography
            sx={{ fontSize: 20, fontWeight: '600', marginBottom: '10px' }}
          >
            Nhóm
          </Typography>
        </Box>
      </Box>
      <Box
        className={classes.wrapHeader}
        sx={{ maxHeight: '100px', backgroundColor: 'background.primary' }}
      >
        <Typography
          sx={{
            marginBottom: 20,
            fontSize: 20,
            fontWeight: 700,
            textAlign: 'center',
            width: '100%'
          }}
        >
          Bạn bè và Trang
        </Typography>
      </Box>
    </Box>
  );
};

export default PageDetailCommunity;
