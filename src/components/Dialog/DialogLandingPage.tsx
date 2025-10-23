import { Box, Dialog, styled } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));
const useStyles = makeStyles((theme: any) => ({
  wrapDialogContent: {
    width: '100%',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: '40px'
  },
  imageContent: {
    width: '100%',
    margin: 0,
    borderRadius: '20px',
    maxWidth: '500px',
    cursor: 'pointer'
  },
  wrapCloseButton: {
    position: 'absolute',
    top: 0,
    right: 0
  }
}));

const DialogLandingPage = props => {
  const { open, setOpen, landingPage } = props;
  const classes = useStyles();

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <BootstrapDialog
      aria-labelledby="customized-dialog-title"
      open={open}
      onClose={handleClose}
      id="landingPageDialog"
    >
      <Box className={classes.wrapDialogContent}>
        <a href={landingPage?.link_url} target="_blank" rel="noreferrer">
          <img
            src={landingPage?.banner?.url}
            alt="ladingPage"
            className={classes.imageContent}
          />
        </a>
        {landingPage?.link_url && (
          <Box className={classes.wrapCloseButton}>
            <i
              className="fas fa-times-circle"
              style={{
                fontSize: '30px',
                color: 'white',
                cursor: 'pointer'
              }}
              onClick={handleClose}
            ></i>
          </Box>
        )}
      </Box>
    </BootstrapDialog>
  );
};

export default DialogLandingPage;
