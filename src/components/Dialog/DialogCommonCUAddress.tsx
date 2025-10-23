import {
  Box,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  Typography,
  styled
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor } from 'src/constants/styles';
import InputTextField from '../Input/SocialInput/InputTextField';
import SocialFieldUpdate from '../SocialFieldUpdate/SocialFieldUpdate';
import Location from '../SocialFieldUpdate/location';
import DialogVerifyPhoneNumber from './DialogVerifyPhoneNumber';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      wrapAddressType: {
        width: '100%',
        gap: '5px',
        borderRadius: '10px'
      },
      wrapLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginTop: '10px'
      },
      optionSelected: {
        padding: '10px 20px',
        borderRadius: '5px',
        border: `1px solid ${buttonColor.backgroundColor}`,
        '&:hover': {
          cursor: 'pointer'
        }
      },
      option: {
        padding: '10px 20px',
        borderRadius: '5px',
        border: theme.palette.border.light,
        '&:hover': {
          cursor: 'pointer'
        }
      },
      label: {
        '&:hover': {
          cursor: 'pointer'
        },
        color: theme.palette.text.primary
      },
      labelSelected: {
        '&:hover': {
          cursor: 'pointer'
        },
        color: `${buttonColor.backgroundColor} !important`
      },
      checkBox: {
        color: 'rgb(0 0 0 / 14%) !important',
        '&.Mui-checked': {
          color: `${buttonColor.backgroundColor} !important`
        }
      },
      wrapLoadingRecaptcha: {
        display: 'flex',
        position: 'absolute',
        top: '30%',
        left: '45%',
        zIndex: '1000 !important'
      },
      saveText: {
        fontWeight: '600 !important',
        fontSize: 15,
        color: '#ffff'
      },
      cancelText: {
        fontWeight: '600 !important',
        fontSize: 15,
        color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000'
      }
    }),
  { index: 1 }
);

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

const DialogCommonCUAddress = props => {
  const {
    open,
    setOpen,
    listAddresses,
    setProvinceOptions,
    setDistrictOptions,
    setWardOptions,
    provinceOptions,
    districtOptions,
    wardOptions,
    formik,
    handleCRUDAddress,
    handleSignup,
    isLoadingRecaptcha,
    setIsOpenDialogVerify,
    isOpenDialogVerify,
    addressSelected,
    handleClose
  } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const [user, setUser] = React.useState(null);

  let fieldUpdate: any = [
    {
      field_type: 'autocomplete',
      name: 'province',
      options: provinceOptions,
      multiple: false,
      setOptions: setProvinceOptions,
      placeholder: 'Tỉnh/Thành phố *',
      style: {
        '& .MuiFilledInput-root': {
          width: 'calc(100%+8px) !important',
          border:
            formik.touched['province'] && formik.errors['province']
              ? '1px solid #f44336'
              : theme.palette.mode === 'dark'
              ? ' 1px solid rgba(255, 255, 255, 0.23)'
              : '1px solid rgba(0,0,0,0.23)',
          overflow: 'hidden',
          backgroundColor:
            theme.palette.mode === 'light' ? '#ffffff' : '#383838',
          transition: theme.transitions.create([
            'border-color',
            'background-color'
            // 'box-shadow'
          ]),
          '&:hover': {
            backgroundColor: 'transparent',
            border:
              formik.touched['province'] && formik.errors['province']
                ? '1px solid #f44336'
                : theme.palette.mode === 'dark'
                ? ' 1px solid rgb(255, 254, 254)'
                : '1px solid rgb(0, 0, 0)'
          },
          '&.Mui-focused': {
            backgroundColor: 'transparent',
            // boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 2px`,
            borderColor: theme.palette.primary.main,
            border: `2px solid ${theme.palette.primary.main}`
          }
        }
      },
      span: 4
    },
    {
      field_type: 'autocomplete',
      name: 'district',
      options: districtOptions,
      multiple: false,
      setOptions: setDistrictOptions,
      placeholder: 'Quận/Huyện *',
      disabled: districtOptions.length === 0,
      style: {
        '& .MuiFilledInput-root': {
          width: 'calc(100%+8px) !important',
          border:
            formik.touched['district'] && formik.errors['district']
              ? '1px solid #f44336'
              : theme.palette.mode === 'dark'
              ? ' 1px solid rgba(255, 255, 255, 0.23)'
              : '1px solid rgba(0,0,0,0.23)',
          overflow: 'hidden',
          backgroundColor:
            theme.palette.mode === 'light' ? '#ffffff' : '#383838',
          transition: theme.transitions.create([
            'border-color',
            'background-color'
            // 'box-shadow'
          ]),
          '&:hover': {
            backgroundColor: 'transparent',
            border:
              formik.touched['district'] && formik.errors['district']
                ? '1px solid #f44336'
                : theme.palette.mode === 'dark'
                ? ' 1px solid rgb(255, 254, 254)'
                : '1px solid rgb(0, 0, 0)'
          },
          '&.Mui-focused': {
            backgroundColor: 'transparent',
            // boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 2px`,
            borderColor: theme.palette.primary.main,
            border: `2px solid ${theme.palette.primary.main}`
          },
          '&.Mui-disabled': {
            backgroundColor: 'transparent',
            cursor: 'no-drop'
          }
        }
      },
      span: 4
    },
    {
      field_type: 'autocomplete',
      name: 'ward',
      options: wardOptions,
      multiple: false,
      disabled: wardOptions.length === 0,
      setOptions: setWardOptions,
      placeholder: 'Phường/Xã *',
      style: {
        '& .MuiFilledInput-root': {
          width: 'calc(100% + 8px) !important',
          border:
            formik.touched['ward'] && formik.errors['ward']
              ? '1px solid #f44336'
              : theme.palette.mode === 'dark'
              ? ' 1px solid rgba(255, 255, 255, 0.23)'
              : '1px solid rgba(0,0,0,0.23)',
          overflow: 'hidden',
          backgroundColor:
            theme.palette.mode === 'light' ? '#ffffff' : '#383838',
          transition: theme.transitions.create([
            'border-color',
            'background-color'
            // 'box-shadow'
          ]),
          '&:hover': {
            backgroundColor: 'transparent',
            border:
              formik.touched['ward'] && formik.errors['ward']
                ? '1px solid #f44336'
                : theme.palette.mode === 'dark'
                ? ' 1px solid rgb(255, 254, 254)'
                : '1px solid rgb(0, 0, 0)'
          },
          '&.Mui-focused': {
            backgroundColor: 'transparent',
            // boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 2px`,
            borderColor: theme.palette.primary.main,
            border: `2px solid ${theme.palette.primary.main}`
          },
          '&.Mui-disabled': {
            backgroundColor: 'transparent',
            cursor: 'no-drop'
          }
        }
      },
      span: 4
    }
  ];

  return (
    <>
      <div id="recaptcha-container"></div>
      <BootstrapDialog aria-labelledby="customized-dialog-title" open={open}>
        <DialogTitle
          sx={{ m: 0, p: 2, textAlign: 'center' }}
          id="customized-dialog-title"
        >
          {addressSelected ? 'Cập nhật địa chỉ' : 'Thêm địa chỉ'}
        </DialogTitle>
        <DialogContent dividers>
          {isLoadingRecaptcha ? (
            <Box className={classes.wrapLoadingRecaptcha}>
              <CircularProgress
                sx={{
                  color: `${buttonColor.newCheckboxColor} !important`
                }}
                size={50}
              />
            </Box>
          ) : null}
          <Grid container xs={12} spacing={1}>
            <Grid container item xs={12} spacing={1}>
              <Grid item xs={6}>
                <InputTextField
                  formik={formik}
                  field="name"
                  required
                  placeholder="Họ và tên"
                  label="Họ và tên"
                />
              </Grid>
              <Grid item xs={6}>
                <InputTextField
                  formik={formik}
                  required
                  field="phone_number"
                  placeholder="Số điện thoại"
                  label="Số điện thoại"
                />
              </Grid>
            </Grid>
            <Grid container item xs={12}>
              <SocialFieldUpdate
                formik={formik}
                fieldUpdate={fieldUpdate}
                spacing={1}
                styleContainer={{ marginTop: '-36px' }}
              />
            </Grid>
            <Grid item xs={12}>
              <InputTextField
                formik={formik}
                required
                field="detail_addresses"
                placeholder="Địa chỉ cụ thể"
                label="Địa chỉ cụ thể"
              />
            </Grid>
            <Grid item xs={12}>
              <Location formik={formik} />
            </Grid>
            <Grid item xs={12}>
              <Box className={classes.wrapAddressType}>
                <Typography>Loại địa chỉ:</Typography>
                <Box className={classes.wrapLabel}>
                  <Box
                    className={
                      formik.values?.address_type === 'home'
                        ? classes.optionSelected
                        : classes.option
                    }
                    onClick={() => {
                      formik.setFieldValue('address_type', 'home');
                    }}
                  >
                    <Typography
                      className={
                        formik.values?.address_type === 'home'
                          ? classes.labelSelected
                          : classes.label
                      }
                    >
                      Nhà riêng
                    </Typography>
                  </Box>
                  <Box
                    className={
                      formik.values?.address_type === 'office'
                        ? classes.optionSelected
                        : classes.option
                    }
                    onClick={() => {
                      formik.setFieldValue('address_type', 'office');
                    }}
                  >
                    <Typography
                      className={
                        formik.values?.address_type === 'office'
                          ? classes.labelSelected
                          : classes.label
                      }
                    >
                      Văn phòng
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    disabled={!listAddresses?.length}
                    className={classes.checkBox}
                    checked={formik.values.address_default}
                    onChange={() => {
                      if (!formik.values.address_default) {
                        formik.setFieldValue('address_default', true);
                      } else {
                        formik.setFieldValue('address_default', false);
                      }
                    }}
                  />
                }
                label="Đặt địa chỉ này làm mặc định"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            label={<Typography className={classes.cancelText}>Hủy</Typography>}
            action={handleClose}
          />
          <ButtonInherit
            style={{
              backgroundColor: buttonColor.newBackgroundColor
            }}
            label={
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Typography className={classes.saveText}>Lưu</Typography>
              </Box>
            }
            disabled={!formik.isValid || !formik.dirty}
            action={() => formik.handleSubmit()}
          />
        </DialogActions>
      </BootstrapDialog>
      {isOpenDialogVerify && (
        <DialogVerifyPhoneNumber
          open={isOpenDialogVerify}
          phoneNumber={formik.values?.phone_number}
          setOpen={setIsOpenDialogVerify}
          setUser={setUser}
          user={user}
          resendOTP={handleSignup}
          action={idToken => handleCRUDAddress(formik.values, idToken)}
        />
      )}
    </>
  );
};

export default DialogCommonCUAddress;
