import * as React from 'react';
import CloseIcon from '@mui/icons-material/Close';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { styled } from '@mui/material/styles';
import WatchPlayer from '../VideoPlayer/WatchPlayer';

const useStyles = makeStyles((theme: Theme) => ({
  title: {
    fontSize: '16px !important',
    fontWeight: '500 !important'
  },
  nameCourse: {
    fontSize: '22px !important',
    fontWeight: '700 !important'
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: '20px 16px 0px !important',
    overflow: 'unset !important'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
    justifyContent: 'center'
  },
  '& .MuiPaper-root ': {
    maxWidth: '1200px !important',
    padding: '10px',
    borderRadius: '15px !important',
    overflow: 'unset !important'
  },
  '& .MuiDialogTitle-root': {
    paddingBottom: '0px !important'
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

function BootstrapDialogTitle(props) {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
}

export default function DialogVideo(props: any) {
  const { open, setOpen, file } = props;

  const classes = useStyles();
  const handleClose = () => {
    setOpen(false);
  };
  const type = file?.url?.slice(-5);
  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-video"
      open={open}
      fullWidth
    >
      <BootstrapDialogTitle id="customized-dialog-video" onClose={handleClose}>
        <Typography className={classes.nameCourse}>
          {file?.original_file_name}
        </Typography>
      </BootstrapDialogTitle>
      <DialogContent style={{ height: '470px' }}>
        {file && (file?.type === 'video' || file?.type === 'gifv') ? (
          <WatchPlayer
            type="video"
            video={file}
            typePage="video_course"
            styleVideo={{
              objectFit: 'contain'
            }}
          />
        ) : file && file?.type === 'document' ? (
          <iframe
            src={
              type?.includes('pdf')
                ? `https://docs.google.com/gview?url=${file?.url}&embedded=true`
                : `https://view.officeapps.live.com/op/embed.aspx?src=${file?.url}`
            }
            width="100%"
            height="100%"
            style={{ pointerEvents: 'inherit' }}
            title={file?.original_file_name}
          ></iframe>
        ) : null}
      </DialogContent>
    </BootstrapDialog>
  );
}
