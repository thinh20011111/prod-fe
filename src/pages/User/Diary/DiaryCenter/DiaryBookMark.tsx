import { Box, IconButton, Snackbar, Theme, Typography } from '@mui/material';import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import CloseIcon from '@mui/icons-material/Close';

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    titleTags: {
      fontSize: '20px !important',
      fontWeight: 'bold !important'
    },

    content: {
      paddingTop: 0,
      paddingLeft: 6,
      color: ' #e4e6eb'
    },
    notiTitle: {
      display: 'flex',
      alignItems: 'center',
      maxWidth: '337px',
      minHeight: '97px',
      zIndex: 1200,
      border: '1px solid #0000001a',
      borderRadius: '8px',
      boxShadow: '0 4px 10px rgba(68, 73, 80, 0.35)',
      backgroundColor: '#000',
      opacity: '85% !important',
      marginLeft: '36px',
      padding: '14px',
      textAlign: 'justify'
    },
    iconClose: {
      color: '#fff !important',
      backgroundColor: '#666666 !important',
      marginLeft: '15px !important'
    }
  })
);

export default function DiaryBookMark(props: any) {
  const { meInfo } = props;
  const classes = useStyles();
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [openSnackbar, setOpenSnackbar] = React.useState(false);

  return (
    <div>
      <Typography className={classes.titleTags}>
        Bộ sưu tập và mục đã lưu
      </Typography>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={18000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Box className={classes.notiTitle}>
          <div className={classes.content}>
            <Typography sx={{ fontSize: '15px' }}>{noti.message}</Typography>
          </div>
          <IconButton
            aria-label="close"
            onClick={() => setOpenSnackbar(false)}
            className={classes.iconClose}
          >
            <CloseIcon style={{ fontSize: 10 }} />
          </IconButton>
        </Box>
      </Snackbar>
    </div>
  );
}
