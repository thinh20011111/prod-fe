import React, { useState } from 'react';import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Link,
  Typography,
  styled,
  useTheme
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import { createStyles, makeStyles } from '@mui/styles';
import ButtonInherit from '../Button/ButtonInherit';
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiPaper-root': {
    overflow: 'hidden auto'
  }
}));
const useStyles = makeStyles((theme: any) =>
  createStyles({
    image: {
      borderRadius: '8px',
      width: '100%',
      height: '440px'
    },
    dialogContentNext: {
      animation: '$slideNext 300ms cubic-bezier(0.08, 0.52, 0.52, 1)'
    },
    dialogContentBack: {
      animation: '$slideBack 300ms cubic-bezier(0.08, 0.52, 0.52, 1)'
    },
    '@keyframes slideNext': {
      from: {
        transform: 'translateX(100%)'
      },
      to: {
        transform: 'translateX(0)'
      }
    },
    '@keyframes slideBack': {
      from: {
        transform: 'translateX(0)'
      },
      to: {
        transform: 'translateX(100%)'
      }
    }
  })
);
export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
  back?: () => void;
}

const DialogPrivacy = props => {
  const { title, open, handleClose, option } = props;
  const classes = useStyles();
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const [previousStep, setPreviousStep] = useState(0);
  const [showAnimation, setShowAnimation] = useState({
    step1: false,
    step2: false,
    step3: false
  });
  const handleNext = item => {
    setShowAnimation({
      step1: false,
      step2: false,
      step3: false,
      [item.key]: true
    });
    setPreviousStep(activeStep);
    setActiveStep(prevActiveStep => prevActiveStep + 1);
  };
  const handleBack = item => {
    setShowAnimation({
      step1: false,
      step2: false,
      step3: false,
      [item.key]: true
    });
    setPreviousStep(activeStep);
    setActiveStep(prevActiveStep => prevActiveStep - 1);
  };
  const checkAnimation = () => {
    if (showAnimation[option[activeStep].key]) {
      if (activeStep > previousStep) {
        return classes.dialogContentNext;
      } else {
        return classes.dialogContentBack;
      }
    } else {
      return '';
    }
  };
  const BootstrapDialogTitle = (props: DialogTitleProps) => {
    const { children, onClose, back, ...other } = props;

    return (
      <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
        {children}
        {back && activeStep !== 0 ? (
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
  const renderContent = el => {
    return (
      <Box>
        <Typography
          sx={{
            fontSize: '17px',
            fontWeight: 600
          }}
        >
          {el[activeStep].text}
        </Typography>
        <Typography
          sx={{
            fontSize: '15px',
            fontWeight: 400,
            color: theme.palette.mode === 'light' ? '#65676b' : '#b0b3b8'
          }}
        >
          {el[activeStep].description}
          {!!el[activeStep].link && (
            <Link href={el[activeStep].link.url} underline="hover">
              {el[activeStep].link.text}
            </Link>
          )}
        </Typography>
        <Box sx={{ padding: '10px 0' }}>
          <img alt="" src={el[activeStep].image} className={classes.image} />
        </Box>
        <Box
          sx={{
            backgroundColor:
              theme.palette.mode === 'light' ? '#f0f2f5' : ' #515354',
            position: 'relative',
            width: '100%',
            height: '9px',
            marginBottom: '12px',
            borderRadius: '8px'
          }}
        >
          <Box
            sx={{
              backgroundColor: buttonColor.backgroundColor,
              position: 'absolute',
              width:
                activeStep === 0 ? '33%' : activeStep === 1 ? '66%' : '100%',
              height: '9px',
              marginBottom: '12px',
              borderRadius: '8px'
            }}
          ></Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end' }}>
          <ButtonInherit
            style={{
              backgroundColor: buttonColor.backgroundColor,
              color: '#fff',
              minWidth: '110px',
              height: '37px',
              margin: 0
            }}
            action={() => {
              showAnimation.step3
                ? handleClose()
                : handleNext(el[activeStep + 1]);
            }}
            label={showAnimation.step3 ? 'Hoàn tất' : 'Tiếp'}
          />
        </Box>
      </Box>
    );
  };
  return (
    <BootstrapDialog
      onClose={() => {
        handleClose();
      }}
      aria-labelledby="customized-dialog-title"
      scroll={'paper'}
      open={open}
      BackdropProps={modalBackdrop}
      maxWidth={'sm'}
    >
      <Box key={activeStep} className={checkAnimation()}>
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={() => {
            handleClose();
          }}
          back={() => handleBack(option[activeStep - 1])}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            {title}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers sx={{ width: '600px', minHeight: '582px' }}>
          {renderContent(option)}
        </DialogContent>
      </Box>
    </BootstrapDialog>
  );
};
export default DialogPrivacy;
