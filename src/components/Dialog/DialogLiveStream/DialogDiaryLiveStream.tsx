import * as React from 'react';import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import { makeStyles, createStyles } from '@mui/styles';
import { Box, Theme } from '@mui/material';
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      textTitleDialog: {
        fontSize: '20px',
        color: theme.palette.mode === 'light' ? '#050505' : '#fff',
        fontWeight: 'bold',
        textAlign: 'center'
      },
      contentBoxDialog: {
        width: '500px',
        padding: '20px'
      },
      textEmptyBottom: {
        textAlign: 'center',
        color: '#65676B',
        fontWeight: 'bold'
      }
    }),
  { index: 1 }
);
export default function DialogDiaryLiveStream(props) {
  const { handleClose, open } = props;
  const classes = useStyles();
  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <DialogTitle
          className={classes.textTitleDialog}
          id="customized-dialog-title"
        >
          Nhật ký sự kiện
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <Box className={classes.contentBoxDialog}>
            <img style={{ height: '112px' }} />
            <Typography gutterBottom className={classes.textEmptyBottom}>
              Không có sự kiện nào
            </Typography>
          </Box>
        </DialogContent>
      </BootstrapDialog>
    </div>
  );
}
