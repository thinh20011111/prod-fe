import {
  IconButton,
  Dialog,
  DialogTitle,
  Typography,
  DialogContent,
  Box,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  ListItem,
  CardMedia,
  ListItemText,
  DialogActions
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { createStyles, makeStyles } from '@mui/styles';
import { styled } from '@mui/material/styles';
import { boxShadow, buttonColor, modalBackdrop } from 'src/constants/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import React from 'react';

const useStyles = makeStyles((theme: any) =>
  createStyles({
    title: {
      fontWeight: 'bold !important',
      fontSize: '20px !important'
    },
    wrapContent: {
      width: '100%',
      height: '100%',
      padding: '0 10px'
    },
    wrapFormControl: {
      height: '100%'
    },
    wrapRadioGroup: {
      height: '100%',
      justifyContent: 'space-between'
    },
    wrapIconPayment: {
      width: '46px !important',
      height: '46px !important',
      marginRight: '10px',
      border: '1px solid #d2d2d2',
      borderRadius: '10px',
      backgroundColor: '#fff'
    },
    wrapAction: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'end',
      padding: '10px'
    }
  })
);

const payments = [
  {
    title: 'VNPAY',
    value: 'vnpay',
    url: 'https://web.venusagency.vn/uploads/public/2017/04/27/1493267750016_apps-icon-vnpay.png'
  },
  {
    title: 'VTCPAY',
    value: 'vtcpay',
    url: 'https://downloadlogomienphi.com/sites/default/files/logos/download-logo-vector-vtcpay-mien-phi.jpg'
  }
];

interface changePaymentProps {
  openChangePayment: boolean;
  paymentMethod: string;
  setPaymentMethod: Function;
  handleClose: () => void;
  isLoadingPayment: boolean;
  handleChangePayment: Function;
}

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiPaper-root': {
    width: 700
  }
}));

const BootstrapDialogTitle = (props: DialogTitleProps) => {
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
};

const DialogChangePayment = React.memo(function DialogChangePayment(
  props: changePaymentProps
) {
  const classes = useStyles();
  const {
    openChangePayment,
    paymentMethod,
    setPaymentMethod,
    handleClose,
    isLoadingPayment,
    handleChangePayment
  } = props;

  const handleChangeRadio = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentMethod((event.target as HTMLInputElement).value);
  };

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={openChangePayment}
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle onClose={handleClose} id="change-payment">
          <Typography className={classes.title} textAlign="center">
            Chọn phương thức thanh toán
          </Typography>
        </BootstrapDialogTitle>

        <DialogContent dividers sx={{ height: '165px' }}>
          <Box className={classes.wrapContent}>
            <FormControl className={classes.wrapFormControl}>
              <RadioGroup
                className={classes.wrapRadioGroup}
                aria-labelledby="demo-radio-change-payment"
                name="radio-buttons-payment"
                value={paymentMethod}
                onChange={handleChangeRadio}
              >
                {payments.map((payment: any) => (
                  <FormControlLabel
                    key={payment.title}
                    value={payment.value}
                    control={<Radio />}
                    label={
                      <ListItem>
                        <CardMedia
                          component="img"
                          className={classes.wrapIconPayment}
                          image={payment.url}
                        />
                        <ListItemText primary={payment.title} />
                      </ListItem>
                    }
                  />
                ))}
              </RadioGroup>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions>
          <Box className={classes.wrapAction}>
            <ButtonInherit
              label="Hủy"
              style={{ marginLeft: '30px' }}
              action={handleClose}
            />

            <ButtonInherit
              loading={isLoadingPayment}
              label="Xác nhận"
              color={buttonColor.newBackgroundColor}
              style={{ marginLeft: '5px' }}
              action={() => {
                handleChangePayment();
              }}
            />
          </Box>
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
});

export default DialogChangePayment;
