import { DialogActions } from '@material-ui/core';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Checkbox,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  IconButton,
  Radio,
  Typography
} from '@mui/material';
import Divider from '@mui/material/Divider';
import { styled } from '@mui/material/styles';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import * as React from 'react';
import {
  getListDistrictsApi,
  getListProvincesApi,
  getListWardsApi
} from 'src/apis/socialLocation';
import {
  CRUDAddress,
  checkPhoneNumberVerification
} from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import { auth } from 'src/firebase.config';
import { onSignup } from 'src/helpers/verify';
import * as Yup from 'yup';
import InputTextField from '../Input/SocialInput/InputTextField';
import SocialFieldUpdate from '../SocialFieldUpdate/SocialFieldUpdate';
import Location from '../SocialFieldUpdate/location';
import DialogVerifyPhoneNumber from './DialogVerifyPhoneNumber';
const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        display: 'flex',
        alignItems: 'flex-start',
        padding: '10px 0px'
      },
      title: {
        fontWeight: 'bold !important',
        fontSize: '20px !important'
      },
      wrapAction: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'end'
      },
      item: {
        '&:hover': {
          cursor: 'pointer',
          opacity: 0.7
        },
        borderRadius: '10px',
        backgroundColor: theme.palette.mode === 'light' ? '#f0f2f5' : '#4b4b4b',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '10px'
      },
      radioButton: {
        color: `${buttonColor.backgroundColor} !important`,
        '&.Mui-checked': {
          color: `${buttonColor.backgroundColor} !important`
        }
      },
      wrapContent: {
        display: 'flex',
        gap: '20px',
        justifyContent: 'space-between',
        width: '100%',
        paddingTop: '8px'
      },
      wrapInfo: {
        display: 'flex',
        maxWidth: '360px',
        flexDirection: 'column'
      },
      wrapName: { display: 'flex', alignItems: 'center', marginBottom: '5px' },
      textName: { borderRight: '1px solid #bbb', paddingRight: '10px' },
      textPhone: {
        padding: '0px 10px',
        color: theme.palette.text.blur
      },
      textAddress: {
        color: theme.palette.text.blur
      },
      updateButton: {
        color: buttonColor.backgroundColor,
        cursor: 'pointer'
      },
      deleteButton: {
        color: buttonColor.deleteColor,
        cursor: 'pointer'
      },
      deleteButtonDisabled: {
        color: buttonColor.inheritText,
        cursor: 'no-drop'
      },
      divider: {
        borderColor: 'rgba(0,0,0,.09)'
      },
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
  },
  '& .MuiPaper-root': {
    width: 700
  }
}));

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

export default function ScrollDialog(props) {
  const classes = useStyles();
  const {
    open,
    handleClose,
    setOpen,
    listAddress,
    chooseAddress,
    setChooseAddress,
    getListAddress
  } = props;
  const theme: any = useTheme();
  const [addressSelected, setAddressSelected] = React.useState<any>(null);
  const [provinceOptions, setProvinceOptions] = React.useState<any>([]);
  const [districtOptions, setDistrictOptions] = React.useState<any>([]);
  const [wardOptions, setWardOptions] = React.useState<any>([]);
  const [isOpenDialogVerify, setIsOpenDialogVerify] = React.useState(false);
  const [user, setUser] = React.useState(null);
  const [isLoadingRecaptcha, setIsLoadingRecaptcha] =
    React.useState<boolean>(false);
  const [chooseAddressCurrent, setChooseAddressCurrent] =
    React.useState<any>(null);
  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required('Tên không được bỏ trống')
      .trim()
      .min(5, 'Tối thiểu 5 kí tự')
      .max(30, 'Tên chỉ được tối đa 30 ký tự'),
    phone_number: Yup.string()
      .matches(phoneRegExp, 'Số điện thoại không hợp lệ')
      .max(10, 'Số điện thoại không được dài hơn 10 ký tự.')
      .min(10, 'Số điện thoại phải có ít nhất 10 ký tự.')
      .required('Số điện thoại không được bỏ trống'),
    addresses: Yup.string()
      .required('Địa chỉ không được bỏ trống')
      .min(5, 'Tối thiểu 5 kí tự')
      .max(100, 'Địa chỉ được tối đa 100 ký tự'),
    detail_addresses: Yup.string()
      .required('Địa chỉ cụ thể không được bỏ trống')
      .min(5, 'Tối thiểu 5 kí tự')
      .max(100, 'Địa chỉ cụ thể chỉ được tối đa 100 ký tự'),
    province: Yup.object()
      .nullable()
      .required('Tỉnh/Thành phố không được bỏ trống'),
    district: Yup.object()
      .nullable()
      .required('Quận/Huyện không được bỏ trống'),
    ward: Yup.object().nullable().required('Phường/Xã không được bỏ trống')
  });
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 400,
    message: ''
  });
  const getProvinces = async () => {
    let response = await getListProvincesApi();
    if (response.status === 200) {
      setProvinceOptions(response.data);
    }
  };

  const getDistricts = async id => {
    let response = await getListDistrictsApi(id);
    if (response.status === 200) {
      setDistrictOptions(response.data);
    }
  };

  const getWards = async id => {
    let response = await getListWardsApi(id);
    if (response.status === 200) {
      setWardOptions(response.data);
    }
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      phone_number: '',
      addresses: '',
      detail_addresses: '',
      location: {
        lat: 22.2872717,
        lng: 105.6157884
      },
      address_type: 'home',
      address_default: !listAddress?.length ? true : false,
      province: null as any,
      district: null as any,
      ward: null as any
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      if (Object.keys(formik.errors).length !== 0) {
        return;
      }
      handleCheckPhoneNumberVerification(values);
    }
  });

  const handleRedirectUpdate = async item => {
    try {
      setAddressSelected(item);
      const districtRes = await getListDistrictsApi(item?.province_id);
      const wardRes = await getListWardsApi(item?.district_id);

      if (
        provinceOptions &&
        districtRes.status === 200 &&
        wardRes.status === 200
      ) {
        formik.setValues({
          ...formik.values,
          ...item,
          province: provinceOptions?.find(el => el.id === item?.province_id),
          district: districtRes?.data?.find(el => el.id === item?.district_id),
          ward: wardRes?.data?.find(el => el.id === item?.ward_id)
        });
        setOpen(() => 2);
      } else {
        setNoti({
          code: 400,
          message: 'Lấy thông tin địa chỉ thất bại'
        });
        setOpenSnackbar(true);
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Lấy thông tin địa chỉ thất bại'
      });
      setOpenSnackbar(true);
    }
  };

  const handleDeleteAddress = async item => {
    try {
      const res = await CRUDAddress('delete', item.id, null, null);
      if (res.status === 200) {
        getListAddress();
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Xóa địa chỉ thất bại'
      });
      setOpenSnackbar(true);
    }
  };
  const handleActionVerify = () => {
    setIsLoadingRecaptcha(false);
    setIsOpenDialogVerify(true);
  };
  const handleSignup = () => {
    onSignup(
      auth,
      formatPhoneNumber,
      'recaptcha-container',
      handleActionVerify
    );
  };
  const handleCheckPhoneNumberVerification = async values => {
    // setIsLoadingRecaptcha(true);
    try {
      const res = await checkPhoneNumberVerification({
        phone_number: values.phone_number
      });
      if (res.status === 200) {
        // if (res.data.verify) {
        handleCRUDAddress(values, null);
        // } else {
        //   onSignup(
        //     auth,
        //     formatPhoneNumber,
        //     'recaptcha-container',
        //     handleActionVerify
        //   );
        // }
      }
    } catch (error) {}
  };

  const formatPhoneNumber =
    formik.values.phone_number?.length > 0
      ? '+84' + formik.values.phone_number.substring(1)
      : formik.values.phone_number;

  React.useEffect(() => {
    getProvinces();
  }, []);

  React.useEffect(() => {
    setChooseAddressCurrent(chooseAddress);
  }, [chooseAddress]);

  React.useEffect(() => {
    if (formik.values.province) {
      getDistricts(formik.values.province.id);
    }
  }, [formik.values.province]);

  React.useEffect(() => {
    if (formik.values.district) {
      getWards(formik.values.district.id);
    }
  }, [formik.values.district]);

  const handleCRUDAddress = async (data: any, idToken) => {
    try {
      let _data = {
        ...data,
        province_id: data.province.id,
        district_id: data.district.id,
        ward_id: data.ward.id,
        idToken: idToken
      };
      let response = await CRUDAddress(
        !addressSelected ? 'post' : 'patch',
        !addressSelected ? null : addressSelected?.id,
        null,
        _data
      );
      if (response.status === 200) {
        setOpen(() => 1);
        getListAddress();
      }
      setIsLoadingRecaptcha(false);
    } catch (error: any) {
      setIsLoadingRecaptcha(false);
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Cập nhật địa chỉ thất bại'
      });
      setOpenSnackbar(true);
    }
  };

  const handleChange = item => {
    setChooseAddressCurrent(item);
  };

  const controlProps = (item: any) => ({
    checked: chooseAddressCurrent?.id === item?.id,
    disabled: !item.verify,
    onChange: () => handleChange(item),
    value: item?.id,
    name: 'radio-button',
    inputProps: { 'aria-label': item?.id }
  });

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
    <div>
      <BootstrapDialog
        open={open}
        // onClose={handleClose}
        scroll={'paper'}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
        BackdropProps={modalBackdrop}
      >
        <div id="recaptcha-container"></div>
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
          back={open === 2 || open === 3 ? () => setOpen(1) : undefined}
        >
          <Typography className={classes.title} textAlign={'center'}>
            {open === 1
              ? 'Địa chỉ của tôi'
              : !addressSelected
              ? 'Thêm địa chỉ'
              : 'Cập nhật địa chỉ'}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers sx={{ minHeight: '200px', maxHeight: '500px' }}>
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
          {open === 1 ? (
            <Box>
              {listAddress?.length
                ? listAddress?.map((item, index) => (
                    <Box key={item?.id}>
                      <Box className={classes.root}>
                        <Radio
                          {...controlProps(item)}
                          className={classes.radioButton}
                        />
                        <Box className={classes.wrapContent}>
                          <Box className={classes.wrapInfo}>
                            <Box className={classes.wrapName}>
                              <Typography className={classes.textName}>
                                {item?.name}
                              </Typography>
                              <Typography className={classes.textPhone}>
                                {item?.phone_number}
                              </Typography>
                            </Box>
                            <Typography className={classes.textAddress}>
                              {item?.detail_addresses}
                            </Typography>
                            <Typography className={classes.textAddress}>
                              {item?.addresses}
                            </Typography>
                            {item?.address_default ? (
                              <Chip
                                label="Mặc định"
                                variant="outlined"
                                color="warning"
                                size="small"
                                sx={{
                                  width: '90px',
                                  marginTop: '3px',
                                  '& .MuiChip-root': {
                                    backgroundColor:
                                      buttonColor.backgroundColor,
                                    color: buttonColor.backgroundColor
                                  }
                                }}
                              />
                            ) : null}
                          </Box>
                          <Box
                            sx={{
                              display: 'flex',
                              gap: '20px',
                              flexDirection: 'row'
                            }}
                          >
                            <Box>
                              <Typography
                                className={classes.updateButton}
                                onClick={() => handleRedirectUpdate(item)}
                              >
                                Cập nhật
                              </Typography>
                            </Box>

                            {!item?.address_default ? (
                              <Box>
                                <Typography
                                  className={classes.deleteButton}
                                  onClick={() => handleDeleteAddress(item)}
                                >
                                  Xóa
                                </Typography>
                              </Box>
                            ) : (
                              <Box>
                                <Typography
                                  className={classes.deleteButtonDisabled}
                                >
                                  Xóa
                                </Typography>
                              </Box>
                            )}
                          </Box>
                        </Box>
                      </Box>

                      {index === listAddress?.length - 1 ? null : (
                        <Divider className={classes.divider} />
                      )}
                    </Box>
                  ))
                : null}
              <Box
                className={classes.item}
                onClick={() => {
                  setAddressSelected(null);
                  formik.setValues(formik.initialValues);
                  setOpen(2);
                }}
              >
                <AddIcon />
                <Typography fontWeight={600} fontSize={17}>
                  Thêm địa chỉ mới
                </Typography>
              </Box>
            </Box>
          ) : (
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
                  field="addresses"
                  formik={formik}
                  required
                  placeholder="Địa chỉ"
                  label="Địa chỉ"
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
                      disabled={!listAddress?.length}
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
          )}
        </DialogContent>
        <DialogActions>
          <Box className={classes.wrapAction}>
            {open === 1 ? (
              <>
                <ButtonInherit
                  label="Hủy"
                  style={{ marginRight: 0, marginLeft: 5 }}
                  action={handleClose}
                />
                <ButtonInherit
                  label="Lưu"
                  color={buttonColor.backgroundColor}
                  style={{
                    backgroundColor: buttonColor.newCheckboxColor,
                    color: '#fff',
                    marginRight: 0,
                    marginLeft: '10px'
                  }}
                  action={() => {
                    setChooseAddress(chooseAddressCurrent);
                    handleClose();
                  }}
                />
              </>
            ) : (
              <>
                <ButtonInherit
                  label="Hủy"
                  style={{ marginRight: 0, marginLeft: 5 }}
                  action={() => setOpen(() => 1)}
                />
                <ButtonInherit
                  label="Lưu"
                  style={{
                    backgroundColor: buttonColor.newCheckboxColor,
                    color: '#fff',
                    marginRight: 0,
                    marginLeft: 5
                  }}
                  disabled={Object.keys(formik.errors).length > 0}
                  action={() => {
                    formik.handleSubmit();
                  }}
                />
              </>
            )}
          </Box>
        </DialogActions>
      </BootstrapDialog>
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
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
    </div>
  );
}
