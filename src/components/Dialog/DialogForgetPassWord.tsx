import React from 'react';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

import {
  changePasswordApi,
  requestResetPasswordApi,
  requestVerifyOtpPasswordApi
} from 'src/apis/user.api';

import { useFormik } from 'formik';
import * as Yup from 'yup';

import CloseIcon from '@mui/icons-material/Close';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import {
  Alert,
  Box,
  Dialog,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import OTPInput, { ResendOTP } from 'otp-input-react';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import InputTextField from '../Input/SocialInput/InputTextField';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialog-paper': {
    maxWidth: 550
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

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
            right: 13,
            top: 13,
            color: '#606770',
            backgroundColor: '#e4e6eb',
            padding: '5px'
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

const DialogForgetPassWord = props => {
  const { open, handleClose, meInfo } = props;
  const [isNextStep, setIsNextStep] = React.useState('1');
  const [isError, setIsError] = React.useState(false);
  const [isLoadingSubmit, setIsLoadingSubmit] = React.useState(false);
  const [OTP, setOTP] = React.useState('');
  const [token, setToken] = React.useState<any>('');
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [resendTimes, setResendTimes] = React.useState(0);

  const handleCheckEmail = async () => {
    try {
      setIsError(false);
      setIsLoadingSubmit(true);
      setResendTimes(prev => prev + 1);
      let response: any = await requestResetPasswordApi({
        email: formik.values.email
      });
      if (response.status === 200) {
        setIsNextStep('2');
      }
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoadingSubmit(false);
    }
  };

  const handleResendOTP = () => {
    handleCheckEmail();
  };

  const validationSchema = Yup.object({
    email: Yup.string().required('Email không được để trống'),
    password: Yup.string()
      .matches(/^\S*$/, 'Không được chứa khoảng trắng')
      .min(9, 'Mật khẩu phải tối thiểu 9 kí tự.')
      .required('Mật khẩu không được để trống'),
    password_confirmation: Yup.string()
      .oneOf([Yup.ref('password')], 'Mật khẩu xác nhận phải giống mật khẩu')
      .matches(/^\S*$/, 'Không được chứa khoảng trắng')
      .min(9, 'Mật khẩu phải tối thiểu 9 kí tự.')
      .required('Mật khẩu không được để trống')
  });

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      password_confirmation: ''
    },
    validationSchema: validationSchema,
    onSubmit: values => {}
  });

  React.useEffect(() => {
    formik.setFieldValue('email', meInfo.email);
  }, []);

  const renderButton = buttonProps => {
    return (
      <ButtonInherit
        {...buttonProps}
        style={{
          cursor: buttonProps?.remainingTime === 0 ? 'pointer' : 'default',
          opacity: buttonProps?.remainingTime === 0 ? 1 : 0.5,
          margin: '0 10px'
        }}
        color={buttonColor.backgroundColor}
        label={
          buttonProps.remainingTime !== 0
            ? `Gửi lại (${buttonProps.remainingTime
                .toString()
                .padStart(2, '0')})`
            : 'Gửi lại'
        }
        action={handleResendOTP}
      ></ButtonInherit>
    );
  };

  const renderTime = () => React.Fragment;

  const handleVerifyOtp = async () => {
    try {
      setIsLoadingSubmit(true);
      const res = await requestVerifyOtpPasswordApi({
        otp_code: OTP,
        email: formik.values.email
      });

      if (res.status === 200) {
        setToken(res.data);
        setIsNextStep('3');
      }
    } catch (error: any) {
      setIsError(true);
      setNoti({
        code: 400,
        message: error?.response?.data?.error ?? 'Xác nhận thất bại'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoadingSubmit(false);
    }
  };

  const handleChangePassword = async () => {
    try {
      if (!token) return;
      setIsLoadingSubmit(true);

      const res = await changePasswordApi({
        reset_password_token: token?.token,
        new_password: formik.values.password,
        new_password_confirmation: formik.values.password_confirmation
      });

      if (res.status === 200) {
        setNoti({
          code: 200,
          message: 'Đổi mật khẩu thành công!'
        });
        handleClose();
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error ?? 'Xác nhận thất bại.'
      });
    } finally {
      setOpenSnackbar(true);
      setIsLoadingSubmit(false);
    }
  };

  const StepOne = () => {
    return (
      <Grid container spacing={2} style={{ paddingLeft: 20, paddingRight: 20 }}>
        <Grid item xs={12}></Grid>
        <Grid item xs={12}>
          <Typography
            style={{ fontSize: 15, fontWeight: 500, color: '#65676b' }}
          >
            Xác nhận địa chỉ email gửi mã xác thực:
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            id="outlined-read-only-input"
            label="Địa chỉ email"
            defaultValue={meInfo.email}
            InputProps={{
              readOnly: true
            }}
            sx={{ width: '100%' }}
          />
        </Grid>

        {isError && (
          <Grid item xs={12}>
            <Alert sx={{ width: '100% !important' }} severity="error">
              <Typography style={{ fontSize: 15, fontStyle: 'italic' }}>
                Không tìm thấy tài khoản, vui lòng kiểm tra lại địa chỉ email đã
                nhập.
              </Typography>
            </Alert>
          </Grid>
        )}

        <Grid item xs={12}>
          <Stack
            direction="row"
            gap={1}
            sx={{ p: 1, backgroundColor: '#e7f3ff', borderRadius: '8px' }}
          >
            <ErrorOutlineIcon fontSize="medium" color="primary" />
            <Typography fontSize={14} fontStyle="italic" color="#666">
              Bằng cách nhấn vào Tiếp tục, chúng tôi sẽ gửi vào email của bạn
              một tin nhắn xác nhận. Vui lòng đọc kĩ tin nhắn và thực hiện các
              bước tiếp theo theo hướng dẫn.
            </Typography>
          </Stack>
        </Grid>

        <Grid item display="flex" justifyContent="flex-end" xs={12}>
          <ButtonInherit
            action={handleCheckEmail}
            style={{ marginBottom: '12px' }}
            color={buttonColor.backgroundColor}
            label="Tiếp tục"
            loading={isLoadingSubmit}
          />
        </Grid>
      </Grid>
    );
  };

  const StepTwo = () => {
    return (
      <Box p={2}>
        {/* <Typography
          onClick={() => setIsNextStep('1')}
          className={classes.textBack}
        >
          <ArrowBackIosIcon fontSize="small" /> Quay lại
        </Typography>

        <Divider sx={{ my: '6px' }} /> */}
        <Typography mb="10px">Nhập mã OTP:</Typography>
        <OTPInput
          value={OTP}
          onChange={e => {
            setIsError(false);
            setOTP(e);
          }}
          autoFocus
          OTPLength={6}
          otpType="number"
          disabled={false}
          inputStyles={{
            borderRadius: '5px',
            border: `2px solid`,
            borderColor: isError ? '#ec0b0b' : 'rgb(186, 185, 185)',
            height: '45px',
            margin: '0',
            width: '45px'
          }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '20px '
          }}
        />

        <Stack
          direction="row"
          my="20px"
          gap={1}
          sx={{ p: 1, backgroundColor: '#e7f3ff', borderRadius: '8px' }}
        >
          <ErrorOutlineIcon fontSize="medium" color="primary" />
          <Typography fontSize={14} fontStyle="italic" color="#666">
            Bạn cần lấy thông tin mã xác nhận từ email đăng ký tài khoản và điền
            mã theo yêu cầu để nhập mật khẩu mới. Nếu chưa nhận được mã xác
            thực, vui lòng chọn Gửi lại.
          </Typography>
        </Stack>

        <Stack direction="row" justifyContent="end" alignItems="center">
          <ResendOTP
            style={{ alignItems: 'center' }}
            maxTime={60}
            renderButton={renderButton}
            renderTime={renderTime}
            key={resendTimes}
          />

          <ButtonInherit
            label="Xác nhận"
            loading={isLoadingSubmit}
            color={buttonColor.backgroundColor}
            disabled={OTP.length < 6 ? true : false}
            style={{ marginRight: 0 }}
            action={handleVerifyOtp}
          />
        </Stack>
      </Box>
    );
  };

  const StepThree = () => {
    return (
      <Box p={2}>
        {/* <Typography
          onClick={() => setIsNextStep('2')}
          className={classes.textBack}
        >
          <ArrowBackIosIcon fontSize="small" /> Quay lại
        </Typography>

        <Divider sx={{ my: '6px' }} /> */}

        <Stack mb="20px" mt="10px" spacing={2}>
          <Box>
            <Typography gutterBottom>Nhập mật khẩu mới</Typography>
            <InputTextField
              formik={formik}
              id="password"
              placeholder="Mật khẩu"
              size="small"
              required
              field="password"
              type="password"
              autoComplete="new-password"
            />
          </Box>
          <Box>
            <Typography gutterBottom>Nhập lại mật khẩu mới</Typography>
            <InputTextField
              formik={formik}
              id="password_confirmation"
              placeholder="Xác nhận mật khẩu"
              size="small"
              required
              field="password_confirmation"
              type="password"
            />
          </Box>
        </Stack>

        <Stack
          direction="row"
          alignItems="center"
          gap={1}
          sx={{ p: 1, backgroundColor: '#e7f3ff', borderRadius: '8px' }}
        >
          <ErrorOutlineIcon fontSize="medium" color="primary" />
          <Typography fontSize={14} fontStyle="italic" color="#666">
            Bạn cần hoàn thành bước cuối cùng xác nhận mật khẩu mới.
          </Typography>
        </Stack>

        <Box mt="16px" display="flex">
          <ButtonInherit
            label="Hoàn thành"
            loading={isLoadingSubmit}
            color={buttonColor.backgroundColor}
            disabled={
              !!formik.errors.password || !!formik.errors.password_confirmation
            }
            style={{ marginRight: 0, marginLeft: 'auto' }}
            action={handleChangePassword}
          />
        </Box>
      </Box>
    );
  };

  const renderStepResetPassword = () => {
    switch (isNextStep) {
      case '1':
        return StepOne();

      case '2':
        return StepTwo();

      case '3':
        return StepThree();

      default:
        return StepOne();
    }
  };

  return (
    <div>
      <BootstrapDialog
        onClose={() => {
          // handleClose();
        }}
        open={open}
        fullWidth
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={() => {
            // handleChangePassword(dataPassword, true);
            handleClose();
          }}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            Quên mật khẩu
          </Typography>
        </BootstrapDialogTitle>
        <Divider />
        {renderStepResetPassword()}

        <Divider />
      </BootstrapDialog>

      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </div>
  );
};

export default DialogForgetPassWord;
