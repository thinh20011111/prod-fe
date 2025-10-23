import CloseIcon from '@mui/icons-material/Close';
import {
  Alert,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Theme,
  Typography
} from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as loginApi from 'src/apis/socialAuth.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import InputTextField from 'src/components/Input/SocialInput/InputTextField';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import * as Yup from 'yup';

import { lightTheme } from 'src/App/AppColor';
import { loginFailed, loginSuccess } from 'src/store/action/login';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 0px 0px 15px',
    backgroundColor: '#fff',
    marginBottom: 10,
    // borderRadius: 10,
    width: '100%',
    border: '1px solid rgba(0,0,0,0.10)',
    boxShadow: '0 1px 2px rgb(0 0 0 / 20%) !important',
    marginTop: 10,
    minWidth: 400
  },
  listItem: {
    '&.MuiListItemButton-root': {
      cursor: 'text',
      '&:hover': {
        backgroundColor: '#fff'
      },
      '&:focus': {
        backgroundColor: '#fff'
      },
      '&.Mui-focusVisible': {
        '&:focus': {
          backgroundColor: '#fff'
        }
      }
    }
  },
  list: {
    '&.MuiListItem-root': {
      display: 'flex !important',
      padding: '0px 12px 4px 12px'
    }
  },
  firstListItem: {
    marginLeft: 10,
    '&.MuiListItemText-root': {
      fontWeight: 'bold'
    }
  }
}));
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialog-paper': {
    maxWidth: 400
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

export default function DialogLogin(props) {
  const {
    open,
    handleClose,
    userSelected,
    setIsRememberPassword,
    setIsForgetPassword
  } = props;

  const [loadingButton, setLoadingButton] = React.useState<any>(false);
  const [checked, setChecked] = React.useState(false);
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const dispatch = useDispatch();
  const isError = useSelector((state: any) => state.loginReducer.isError);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
    setIsRememberPassword(event.target.checked);
  };
  const handleSubmit = async (username, password) => {
    localStorage.setItem('isFastLogin', checked === true ? 'yes' : 'no');
    try {
      let response = await loginApi.socialLoginApi({
        userName: username,
        passWord: password
      });

      if (response.status === 200) {
        localStorage.removeItem('openLogin');
        const data = response.data;

        if (data?.access_token) {
          localStorage.setItem('token', data.access_token);
        } else {
          localStorage.setItem('token', data?.token);
        }

        if (localStorage.getItem('isFastLogin') === null)
          localStorage.setItem('isFastLogin', 'no');
        let isFastLogin: any = localStorage.getItem('isFastLogin');
        let listdataStorage: any = localStorage.getItem('userRememberPassword');
        let listdataUser: any = JSON.parse(listdataStorage) ?? [];

        let index = listdataUser?.findIndex(
          (el: any) => el.id === userSelected?.id
        );
        if (index >= 0) {
          listdataUser = [
            ...listdataUser.slice(0, index),
            {
              id: meInfo?.id,
              isFastLogin: isFastLogin
            },
            ...listdataUser.slice(index + 1)
          ];

          localStorage.setItem('darkThemeUser', meInfo.theme);
          localStorage.setItem(
            'userRememberPassword',
            JSON.stringify(listdataUser)
          );
        }

        dispatch(loginSuccess());
        window.location.href = '/';
        setLoadingButton(false);
      } else {
        localStorage.setItem('isFastLogin', 'no');
        localStorage.setItem('darkThemeUser', 'light');
        setLoadingButton(false);
      }
    } catch (error: any) {
      localStorage.setItem('isFastLogin', 'no');
      localStorage.setItem('darkThemeUser', 'light');
      dispatch(
        loginFailed({
          isError: true
        })
      );
    } finally {
      setLoadingButton(false);
    }
  };

  const validationSchema = Yup.object({
    password: Yup.string()
      .max(50, 'Mật khẩu không quá 50 ký tự!')
      .required('Mật khẩu không được để trống')
  });
  const formik = useFormik({
    initialValues: {
      password: ''
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      dispatch(
        loginFailed({
          isError: false
        })
      );
      handleSubmit(userSelected?.email, values.password);
    }
  });
  React.useEffect(() => {
    dispatch(
      loginFailed({
        isError: false
      })
    );
  }, []);

  return (
    <div>
      <BootstrapDialog
        onClose={() => {
          handleClose();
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
        ></BootstrapDialogTitle>
        <DialogContent sx={{ padding: '0px 0px 4px 0px !important' }}>
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              flexDirection: 'column',
              alignItems: 'center',
              margin: '10px 0px',
              paddingLeft: '10px',
              paddingRight: '10px'
            }}
          >
            <AvatarSocial
              type="feed"
              avatarObj={userSelected}
              style={{ width: 162, height: 162 }}
            ></AvatarSocial>
            <Typography
              variant="caption"
              sx={{ fontSize: 17, fontWeight: 600 }}
            >
              {userSelected?.name}
            </Typography>
            <Grid item sx={{ width: '100%' }}>
              <InputTextField
                formik={formik}
                placeholder="Mật khẩu"
                autoComplete="current-password"
                id="password"
                required
                field="password"
                type="password"
              />
            </Grid>
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'start'
              }}
            >
              <FormGroup>
                <FormControlLabel
                  control={
                    <Checkbox checked={checked} onChange={handleChange} />
                  }
                  label="Nhớ mật khẩu"
                />
              </FormGroup>
            </div>
            {isError ? (
              <Grid item xs={12}>
                <Alert sx={{ width: '100% !important' }} severity="error">
                  <Typography style={{ fontSize: 15, fontStyle: 'italic' }}>
                    Tài khoản hoặc mật khẩu không đúng, vui lòng kiểm tra lại.
                  </Typography>
                </Alert>
              </Grid>
            ) : null}
            <ButtonInherit
              action={() => {
                formik.submitForm();
              }}
              color={buttonColor.backgroundColor}
              label={'Đăng nhập'}
              disabled={!formik.isValid || !formik.dirty}
              loading={loadingButton}
              style={{
                width: '98%',
                height: '40px',
                fontSize: 17,
                marginTop: '10px',
                marginLeft: 1,
                color: '#e7f3ff',
                backgroundColor: buttonColor.backgroundColor
              }}
              styleHover={{
                backgroundColor: '#7d72df'
              }}
            />
            <ButtonInherit
              action={() => {
                setIsForgetPassword(true);
                handleClose();
              }}
              color={lightTheme?.palette?.myTextColor?.primary}
              label={'Quên mật khẩu'}
              style={{
                width: '98%',
                height: '40px',
                fontSize: 17,
                marginTop: '10px',
                marginLeft: 1,
                color: '#0B0B0B',
                backgroundColor: '#E4E6EB'
              }}
              styleHover={{
                backgroundColor: '#d5dadf'
              }}
            />
          </div>
        </DialogContent>
      </BootstrapDialog>
    </div>
  );
}
