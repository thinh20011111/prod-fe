import React, { useState } from 'react';
import { Box, Dialog, DialogContent, DialogTitle, Slide, Typography } from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
import OTPInput, { ResendOTP } from 'otp-input-react';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor } from 'src/constants/styles';
import { confirmPhoneNumber } from 'src/apis/socialMarketplace.api';
import { makeStyles } from '@mui/styles';

const useStyles = params =>
  makeStyles((theme: any) => ({
    resendContainer: {
      '& button': {
        padding: '3px 5px !important',
        backgroundColor: 'transparent',
        color: params?.timeComplete ? buttonColor.newCheckboxColor : '#868686',
        cursor: params?.timeComplete ? 'pointer' : 'default'
      }
    }
  }))();

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const DialogVerifyPhoneNumber = props => {
  const { open, setOpen, user, setUser, action, resendOTP } = props;
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [timeComplete, setTimeComplete] = useState(false);

  const classes = useStyles({ timeComplete });

  const handleClose = () => {
    setOpen(false);
  };

  const confirmOTP = async params => {
    try {
      const token = params?._tokenResponse?.idToken;
      const res = await confirmPhoneNumber({ idToken: token });
      if (res.status === 200) {
        setUser(params.user);
        handleClose();
        setLoading(false);
        setHasError(false);
        action(token);
      }
    } catch (error) {
      setLoading(false);
      setHasError(true);
    }
  };

  function onOTPVerify() {
    setLoading(true);
    window.confirmationResult
      .confirm(otp)
      .then(async res => {
        confirmOTP(res);
      })
      .catch(err => {
        setLoading(false);
        setHasError(true);
      });
  }

  const handleResendOTP = () => {
    setTimeComplete(false);
    resendOTP();
  };

  const handleTimeComplete = () => {
    setTimeComplete(true);
  };

  return (
    <div>
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle>{'Nhập mã OTP'}</DialogTitle>
        <DialogContent>
          <div>
            <OTPInput
              value={otp}
              onChange={setOtp}
              autoFocus
              OTPLength={6}
              otpType="number"
              disabled={false}
              className="opt-container"
            />
            <Box sx={{ margin: '10px 0' }}>
              <ResendOTP
                maxTime={60}
                className={classes.resendContainer}
                onTimerComplete={handleTimeComplete}
                onResendClick={handleResendOTP}
              />
            </Box>
            {hasError && (
              <Typography style={{ marginTop: '5px', color: 'red' }}>
                Mã OTP không chính xác, vui lòng nhập lại!
              </Typography>
            )}
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: '5px',
                marginTop: '20px'
              }}
            >
              <ButtonInherit
                label="Hủy"
                loading={loading}
                // color={buttonColor.backgroundColor}
                action={handleClose}
              />

              <ButtonInherit
                label="Xác thực mã OTP"
                loading={loading}
                color={buttonColor.newCheckboxColor}
                disabled={otp.length < 6 ? true : false}
                style={{ marginRight: 0 }}
                fullWidth
                action={onOTPVerify}
              />
            </div>
          </div>
        </DialogContent>
        {/* <DialogActions>
          <Button onClick={handleClose}>Disagree</Button>
          <Button onClick={handleClose}>Agree</Button>
        </DialogActions> */}
      </Dialog>
    </div>
  );
};

export default DialogVerifyPhoneNumber;
