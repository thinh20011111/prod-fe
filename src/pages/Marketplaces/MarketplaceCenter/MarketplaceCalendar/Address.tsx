import {
  Box,
  Breadcrumbs,
  CardMedia,
  Checkbox,
  CircularProgress,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Link,
  Radio,
  RadioGroup,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  getListDistrictsApi,
  getListProvincesApi,
  getListWardsApi
} from 'src/apis/socialLocation';
import {
  CRUDAddress,
  checkPhoneNumberVerification
} from 'src/apis/socialMarketplace.api';
import LogoMKP from 'src/assets/images/marketPlace/LogoMKP.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogVerifyPhoneNumber from 'src/components/Dialog/DialogVerifyPhoneNumber';
import InputTextField from 'src/components/Input/SocialInput/InputTextField';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialFieldUpdate from 'src/components/SocialFieldUpdate/SocialFieldUpdate';
import Location from 'src/components/SocialFieldUpdate/location';
import { boxShadow, breadcrumbsStyle, buttonColor } from 'src/constants/styles';
import { auth } from 'src/firebase.config';
import { onSignup } from 'src/helpers/verify';
import * as Yup from 'yup';

const useStyles = makeStyles((theme: any) => ({
  wrapPage: {
    padding: '10px 18px !important',
    borderBottom: '1px solid #ccc'
  },
  checkBox: {
    color:
      theme.palette.mode === 'light'
        ? 'rgb(0 0 0 / 14%) !important'
        : 'rgb(255 255 255 / 14%) !important',
    '&.Mui-checked': {
      color: `${buttonColor.newCheckboxColor} !important`
    }
  },
  rootDiv: {
    width: '100%',
    height: '100%'
  },
  wrapBox: {
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    height: '100%',
    padding: '15px 0',
    ...boxShadow,
    borderRadius: '10px'
  },
  wrapForm: { padding: '0 10px' },

  linkBread: {
    '&:hover': {
      cursor: 'pointer'
    }
  },
  iconMarket: {
    width: '45px !important',
    height: 'auto !important',
    userDrag: 'none',
    userSelect: 'none'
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
  label: {
    '&:hover': {
      cursor: 'pointer'
    },
    color: theme.palette.text.primary
  },
  wrapLoadingRecaptcha: {
    display: 'flex',
    position: 'absolute',
    top: '40%',
    left: '50%',
    zIndex: '1000 !important'
  }
}));

export default function Address(props: any) {
  const { listAddress, chooseAddress } = props;

  const classes = useStyles();
  const theme: any = useTheme();
  const dispatch = useDispatch();
  const history = useHistory();

  const detailCart = useSelector(
    (state: any) => state.productReducer?.detailCart
  );
  const [addressSelected, setAddressSelected] = React.useState<any>(null);
  const [provinceOptions, setProvinceOptions] = React.useState<any>([]);
  const [districtOptions, setDistrictOptions] = React.useState<any>([]);
  const [wardOptions, setWardOptions] = React.useState<any>([]);
  const [chooseAddressCurrent, setChooseAddressCurrent] =
    React.useState<any>(null);
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 400,
    message: ''
  });
  const [isLoadingRecaptcha, setIsLoadingRecaptcha] =
    React.useState<boolean>(false);

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required('Tên không được bỏ trống')
      .max(30, 'Tên chỉ được tối đa 60 ký tự'),
    phone_number: Yup.string()
      .matches(/^[0-9]{10}$/, 'Số điện thoại không hợp lệ')
      .required('Số điện thoại không được bỏ trống'),
    addresses: Yup.string()
      .required('Địa chỉ không được bỏ trống')
      .max(100, 'Địa chỉ được tối đa 100 ky tự'),
    detail_addresses: Yup.string()
      .required('Địa chỉ cụ thể không được bỏ trống')
      .max(100, 'Địa chỉ cụ thể được tối đa 100 ký tự'),
    province: Yup.object()
      .nullable()
      .required('Tỉnh/Thành phố không được bỏ trống'),
    district: Yup.object()
      .nullable()
      .required('Quận/Huyện không được bỏ trống'),
    ward: Yup.object().nullable().required('Phường/Xã không được bỏ trống')
  });

  const breadcrumbs = [
    <Link
      underline="hover"
      key="1"
      color={breadcrumbsStyle.color}
      onClick={() => history.push('/marketplace/home')}
      fontSize={13}
      className={classes.linkBread}
    >
      Market Space
    </Link>,
    <Link
      key="2"
      underline="none"
      color={
        theme.palette.mode === 'dark'
          ? breadcrumbsStyle.whiteColor
          : breadcrumbsStyle.blackColor
      }
      fontSize={13}
    >
      Thêm địa chỉ
    </Link>
  ];
  React.useEffect(() => {
    getProvinces();
  }, []);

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

  const redirectToCheckout = () => {
    history.push(`/products/checkout`);
  };

  const handleCRUDAddress = async (data: any, idToken) => {
    setIsLoadingRecaptcha(true);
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
        redirectToCheckout();
      } else {
        setIsLoadingRecaptcha(false);
        setNoti({
          code: 400,
          message: 'Tạo mới địa chỉ thất bại'
        });
        setOpenSnackbar(true);
      }
    } catch (error: any) {
      setIsLoadingRecaptcha(false);
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Tạo mới địa chỉ thất bại'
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
    setIsLoadingRecaptcha(true);
    try {
      const res = await checkPhoneNumberVerification({
        phone_number: values.phone_number
      });
      if (res.status === 200) {
        // if (res.data.verify) {
        //   setIsLoadingRecaptcha(false);
        handleCRUDAddress(values, null);
        // } else {
        //   onSignup(
        //     auth,
        //     formatPhoneNumber,
        //     'recaptcha-container-page',
        //     handleActionVerify
        //   );
        // }
      }
    } catch (error) {
      setIsLoadingRecaptcha(false);
    }
  };
  const formatPhoneNumber =
    formik.values.phone_number?.length > 0
      ? '+84' + formik.values.phone_number.substring(1)
      : formik.values.phone_number;

  const [user, setUser] = React.useState<any>(null);
  const [isOpenDialogVerify, setIsOpenDialogVerify] = React.useState(false);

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

  return (
    <>
      <div className={classes.rootDiv}>
        <div id="recaptcha-container-page"></div>
        <div style={{ margin: '10px 0' }}>
          <Breadcrumbs
            separator={
              <i
                className="fa-solid fa-chevron-right"
                style={{ fontSize: '10px', marginTop: '5px' }}
              ></i>
            }
            aria-label="breadcrumb"
          >
            {breadcrumbs}
          </Breadcrumbs>
        </div>
        <Grid container spacing={1} direction="row" justifyContent="center">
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
          <Grid item md={6} xs={12}>
            <Box className={classes.wrapBox}>
              <Typography
                sx={{ fontWeight: 700, fontSize: 20, margin: '8px 18px' }}
              >
                Thêm địa chỉ
              </Typography>
              <Divider sx={{ margin: '20px 0' }} />
              <Box className={classes.wrapForm}>
                <Grid container xs={12} spacing={1} justifyContent="center">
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
                      placeholder="Địa chỉ"
                      required
                      label="Địa chỉ"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <InputTextField
                      formik={formik}
                      field="detail_addresses"
                      required
                      placeholder="Địa chỉ cụ thể"
                      label="Địa chỉ cụ thể"
                    />
                  </Grid>
                  <Grid item container direction="row" spacing={2} xs={12}>
                    <Grid item xs={9}>
                      <Location formik={formik} />
                    </Grid>
                    <Grid item xs={3}>
                      <Box className={classes.wrapAddressType}>
                        <Box className={classes.wrapLabel}>
                          <FormControl>
                            <FormLabel id="demo-radio-buttons-group-label">
                              Loại địa chỉ
                            </FormLabel>
                            <RadioGroup
                              aria-labelledby="demo-radio-buttons-group-label"
                              defaultValue={formik.values?.address_type}
                              name="radio-buttons-group"
                              value={formik.values?.address_type}
                              onChange={event =>
                                formik.setFieldValue(
                                  'address_type',
                                  event.target.value
                                )
                              }
                            >
                              <FormControlLabel
                                value="home"
                                control={
                                  <Radio
                                    sx={{
                                      '&.Mui-checked': {
                                        color: buttonColor.newBackgroundColor
                                      }
                                    }}
                                  />
                                }
                                label="Nhà riêng"
                              />
                              <FormControlLabel
                                value="office"
                                control={
                                  <Radio
                                    sx={{
                                      '&.Mui-checked': {
                                        color: buttonColor.newBackgroundColor
                                      }
                                    }}
                                  />
                                }
                                label="Văn phòng"
                              />
                            </RadioGroup>
                          </FormControl>
                        </Box>
                      </Box>
                    </Grid>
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
              </Box>
            </Box>
          </Grid>
          <Grid item md={6} xs={12}>
            <Box className={classes.wrapBox}>
              <Typography
                sx={{ fontWeight: 700, fontSize: 20, margin: '8px 18px' }}
              >
                Hoàn thành thông tin đặt hàng
              </Typography>
              <Divider sx={{ margin: '20px 0' }} />
              <Grid
                container
                direction="column"
                alignItems="center"
                spacing={3}
                sx={{ padding: '0 30px', marginTop: '30px' }}
              >
                <Grid item>
                  <CardMedia
                    alt="Logo market"
                    image={LogoMKP}
                    component="img"
                    className={classes.iconMarket}
                  />
                </Grid>
                <Grid item>
                  <ButtonInherit
                    label={
                      <Typography style={{ fontWeight: 500 }}>
                        Tiếp tục bước đặt hàng
                      </Typography>
                    }
                    style={{
                      height: '48px',
                      backgroundColor: `${buttonColor.newBackgroundColor} !important`,
                      color: '#fff'
                    }}
                    action={() => {
                      formik.handleSubmit();
                    }}
                  />
                </Grid>
                <Grid item>
                  <Typography sx={{ fontSize: '13px' }} align="center">
                    Mọi thông tin liên hệ của bạn sẽ được chúng tôi áp dụng bảo
                    mật tuyệt đối. Chân thành cảm ơn các bạn vì đã tin dùng nền
                    tảng và cùng chúng tôi chung tay xây dựng một nền tảng
                    Thương mại điện tử vì người Việt.
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </div>
      {isOpenDialogVerify && (
        <DialogVerifyPhoneNumber
          open={isOpenDialogVerify}
          action={idToken => handleCRUDAddress(formik.values, idToken)}
          phoneNumber={formik.values?.phone_number}
          setOpen={setIsOpenDialogVerify}
          setUser={setUser}
          resendOTP={handleSignup}
          user={user}
        />
      )}
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
    </>
  );
}
