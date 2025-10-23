import * as React from 'react';
import {
  Theme,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import { modalBackdrop } from 'src/constants/styles';
import { makeStyles, createStyles } from '@mui/styles';
import SocialPost from 'src/components/SocialPost';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
    minWidth: '500px',
    overflowY: 'auto',
    '&::-webkit-scrollbar': {
      width: '10px'
    },
    '&::-webkit-scrollbar-track': {
      background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
      borderRadius: '100px'
    }
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        height: '100%',
        overflowY: 'hidden',
        '&:hover': {
          overflowY: 'auto'
        },
        '&:hover&::-webkit-scrollbar': {
          width: '10px'
        },
        '&::-webkit-scrollbar-track': {
          background: '#f1f1f1'
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#bdbdbd',
          borderRadius: 10
        }
      }
    }),
  { index: 1 }
);

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
  back?: () => void;
}

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, back, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {back ? (
        <IconButton
          aria-label="close"
          onClick={back}
          sx={{
            position: 'absolute',
            left: 12,
            top: 12,
            height: 36,
            width: 36,
            color: theme => theme.palette.grey[500],
            backgroundColor: '#e5e5e5'
          }}
        >
          <i
            className="fa-regular fa-arrow-left-long"
            style={{ fontSize: 18 }}
          ></i>
        </IconButton>
      ) : null}
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 12,
            top: 12,
            height: 36,
            width: 36,
            color: theme => theme.palette.grey[500],
            backgroundColor: '#e5e5e5'
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

export default function DialogListPost(props) {
  const classes = useStyles();
  const { title, text, open, styleText, handleClose, listPost, type } = props;

  return (
    <BootstrapDialog
      onClose={() => {
        handleClose();
      }}
      open={open}
      BackdropProps={modalBackdrop}
    >
      <BootstrapDialogTitle
        id="customized-dialog-title"
        onClose={() => {
          handleClose();
        }}
      >
        <Typography
          style={{ fontWeight: 'bold', fontSize: 21 }}
          textAlign={'center'}
        >
          {title}
        </Typography>
      </BootstrapDialogTitle>
      <DialogContent dividers className={classes.root}>
        <Typography
          style={{
            fontSize: 16,
            marginLeft: '8px',
            fontWeight: 'bold',
            ...styleText
          }}
        >
          {text}
        </Typography>
        {listPost &&
          listPost?.length > 0 &&
          listPost.map((el: any) => (
            <SocialPost
              key={el.id}
              post={{
                ...el.status,
                id_scheduled_post: el.id,
                scheduled_at: el.scheduled_at
              }}
              type={type}
              typeAction={'scheduled_action'}
            />
          ))}
      </DialogContent>
    </BootstrapDialog>
  );
}
