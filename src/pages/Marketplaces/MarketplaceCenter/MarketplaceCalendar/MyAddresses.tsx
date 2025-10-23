import {
  Box,
  Grid,
  Typography,
  Tooltip,
  Menu,
  MenuItem,
  CircularProgress
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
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
import DialogCommonCUAddress from 'src/components/Dialog/DialogCommonCUAddress';
import { buttonColor } from 'src/constants/styles';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { onSignup } from 'src/helpers/verify';
import { auth } from 'src/firebase.config';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import emptyAddress from 'src/assets/images/marketPlace/emptyAddressVector.png';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
type Location = {
  lat: Number;
  lng: Number;
};

type Address = {
  id: String;
  name: String;
  phone_number?: String;
  addresses?: String;
  detail_addresses?: String;
  address_type: String;
  address_default: boolean;
  location: Location;
  verify: boolean;
  province_id: Number;
  district_id: Number;
  ward_id: Number;
  ward: {
    ward_name: string;
  };
  district: {
    district_name: string;
  };
  province: {
    province_name: string;
  };
};

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%',
    position: 'relative'
  },
  wrapTitleContainer: {
    backgroundColor: theme.palette.mode === 'dark' ? '#424242' : '#ffffff',
    width: '100%',
    padding: '10px 20px',
    borderRadius: '5px',
    marginTop: '20px'
  },
  titleText: {
    color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000'
  },
  addAddressIcon: {
    fontSize: '14px',
    marginRight: '10px',
    color: '#ffff'
  },
  addAddressText: {
    fontWeight: '600 !important',
    fontSize: 15,
    color: '#ffff'
  },
  wrapContentContainer: {
    backgroundColor: theme.palette.mode === 'dark' ? '#424242' : '#ffffff',
    marginTop: '20px',
    width: '100%',
    padding: '20px',
    borderRadius: '5px'
  },
  wrapContentItem: {
    margin: '10px 0 !important',
    border:
      theme.palette.mode === 'dark' ? '1px solid #2a2a2a' : '1px solid #e7e7e7',
    borderRadius: '5px',
    padding: '10px 20px',
    boxShadow:
      theme.palette.mode === 'dark'
        ? '2px 3px 5px 0px #1f1f1f'
        : '2px 3px 5px 0px #b4b4b4'
  },
  defaultTypeText: {
    border: `1px solid ${buttonColor.newCheckboxColor}`,
    color: buttonColor.newCheckboxColor,
    width: 'fit-content',
    fontSize: '13px !important',
    padding: '0 10px',
    borderRadius: '5px'
  },
  unverifiedTypeText: {
    border: `1px solid #9f9f9f`,
    color: '#a2a1a1',
    width: 'fit-content',
    fontSize: '13px !important',
    padding: '0 10px',
    borderRadius: '5px'
  },
  wrapType: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: '10px'
  },
  wrapAction: {
    cursor: 'pointer'
  },
  wrapLoadingAction: {
    display: 'flex',
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)'
  },
  wrapEmptyAddress: {
    display: 'flex',
    gap: '20px',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    padding: '100px 0px'
  },
  emptyAddressText: {
    color: theme.palette.mode === 'dark' ? '#c5c4c4' : '#999898'
  }
}));

const MyAddresses = () => {
  const classes = useStyles();
  const theme: any = useTheme();
  const [listAddresses, setListAddresses] = React.useState<Address[]>([]);
  const [addressSelected, setAddressSelected] = React.useState<Address | null>(
    null
  );
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openCUAddressDialog, setOpenCUAddressDialog] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [openDialogConfirmDelete, setOpenDialogConfirmDelete] =
    React.useState(false);
  const [provinceOptions, setProvinceOptions] = React.useState<any>([]);
  const [districtOptions, setDistrictOptions] = React.useState<any>([]);
  const [wardOptions, setWardOptions] = React.useState<any>([]);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [isLoadingRecaptcha, setIsLoadingRecaptcha] =
    React.useState<boolean>(false);
  const [isLoadingAction, setIsLoadingAction] = React.useState<boolean>(false);
  const [isOpenDialogVerify, setIsOpenDialogVerify] = React.useState(false);
  const [updateType, setUpdateType] = React.useState<any>(null);
  const open = Boolean(anchorEl);

  const handleOpenActionOptions = (
    event: React.MouseEvent<HTMLElement>,
    address
  ) => {
    setAddressSelected(address);
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setOpenCUAddressDialog(false);
    formik.resetForm();
    setAnchorEl(null);
    setAddressSelected(null);
    setUpdateType(null);
  };

  const fetchAddresses = async () => {
    try {
      let res = await CRUDAddress('get', null, null, null);
      if (res.status === 200) {
        setListAddresses(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    fetchAddresses();
  }, []);

  const handleOpenCUAddressDialog = () => {
    setOpenCUAddressDialog(true);
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required('Tên không được bỏ trống')
      .max(30, 'Tên chỉ được tối đa 30 ký tự'),
    phone_number: Yup.string()
      .matches(/^[0-9]{10,11}$/, 'Số điện thoại không hợp lệ')
      .required('Số điện thoại không được bỏ trống'),
    // addresses: Yup.string()
    //   .required('Địa chỉ không được bỏ trống')
    //   .max(100, 'Địa chỉ được tối đa 100 ký tự'),
    detail_addresses: Yup.string()
      .required('Địa chỉ cụ thể không được bỏ trống')
      .max(100, 'Địa chỉ cụ thể chỉ được tối đa 100 ký tự'),
    province: Yup.object()
      .nullable()
      .required('Tỉnh/Thành phố không được bỏ trống'),
    district: Yup.object()
      .nullable()
      .required('Quận/Huyện không được bỏ trống'),
    ward: Yup.object().nullable().required('Phường/Xã không được bỏ trống')
  });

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
      address_default: !listAddresses?.length ? true : false,
      province: null as any,
      district: null as any,
      ward: null as any
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      if (Object.keys(formik.errors).length !== 0) {
        return;
      }
      // if (updateType === 'set_default') {
      //   handleCRUDAddress(values, null);
      // } else {
      // Xác thực mã OPT
      //   handleCheckPhoneNumberVerification(values);
      // }
      handleCRUDAddress(values, null);
    }
  });

  const handleActionVerify = () => {
    setIsLoadingRecaptcha(false);
    setIsOpenDialogVerify(true);
  };

  const getProvinces = async () => {
    try {
      let response = await getListProvincesApi();
      if (response.status === 200) {
        setProvinceOptions(response.data);
      }
    } catch (error) {}
  };

  const getDistricts = async id => {
    try {
      let response = await getListDistrictsApi(id);
      if (response.status === 200) {
        setDistrictOptions(response.data);
      }
    } catch (error) {}
  };

  const getWards = async id => {
    let response = await getListWardsApi(id);
    if (response.status === 200) {
      setWardOptions(response.data);
    }
  };
  React.useEffect(() => {
    getProvinces();
  }, []);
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

  const formatPhoneNumber =
    formik.values.phone_number?.length > 0
      ? '+84' + formik.values.phone_number.substring(1)
      : formik.values.phone_number;

  const handleSignup = () => {
    onSignup(
      auth,
      formatPhoneNumber,
      'recaptcha-container',
      handleActionVerify
    );
  };

  const handleCRUDAddress = async (data: any, idToken) => {
    try {
      let _data;
      if (updateType === 'set_default') {
        _data = { address_default: true };
      } else {
        _data = {
          ...data,
          province_id: data.province.id,
          district_id: data.district.id,
          ward_id: data.ward.id,
          idToken: idToken
        };
      }
      let response = await CRUDAddress(
        !addressSelected ? 'post' : 'patch',
        !addressSelected ? null : addressSelected?.id,
        null,
        _data
      );
      if (response.status === 200) {
        fetchAddresses();
        setOpenCUAddressDialog(false);
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Cập nhật địa chỉ thất bại'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoadingRecaptcha(false);
      formik.resetForm();
      handleClose();
    }
  };

  const handleDeleteAddress = async item => {
    setIsLoadingAction(true);
    try {
      const res = await CRUDAddress('delete', item.id, null, null);
      if (res.status === 200) {
        setAnchorEl(null);
        fetchAddresses();
        setNoti({
          code: 200,
          message: 'Xóa địa chỉ thành công'
        });
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Xóa địa chỉ thất bại'
      });
    } finally {
      setOpenSnackbar(true);
      setOpenDialogConfirmDelete(false);
      setIsLoadingAction(false);
      handleClose();
    }
  };

  //Xác thực mã OPT
  const handleCheckPhoneNumberVerification = async values => {
    setIsLoadingRecaptcha(true);
    try {
      const res = await checkPhoneNumberVerification({
        phone_number: values.phone_number
      });
      if (res.status === 200) {
        if (res.data.verify) {
          handleCRUDAddress(values, null);
        } else {
          onSignup(
            auth,
            formatPhoneNumber,
            'recaptcha-container',
            handleActionVerify
          );
        }
      }
    } catch (error) {}
  };

  const handleRedirectUpdate = async (item, type) => {
    setIsLoadingAction(true);
    try {
      setAddressSelected(item);
      const districtRes = await getListDistrictsApi(item?.province_id);
      const wardRes = await getListWardsApi(item?.district_id);

      if (
        provinceOptions &&
        districtRes.status === 200 &&
        wardRes.status === 200
      ) {
        const data = {
          ...formik.values,
          ...item,
          province: provinceOptions?.find(el => el.id === item?.province_id),
          district: districtRes?.data?.find(el => el.id === item?.district_id),
          ward: wardRes?.data?.find(el => el.id === item?.ward_id)
        };
        if (type === 'update') {
          formik.setValues(data);
          setOpenCUAddressDialog(true);
        } else {
          formik.setValues({ ...data, address_default: true });
          formik.submitForm();
        }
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
    } finally {
      setIsLoadingAction(false);
    }
  };

  return (
    <>
      <Box className={classes.root}>
        {isLoadingAction ? (
          <Box className={classes.wrapLoadingAction}>
            <CircularProgress sx={{ color: buttonColor.newBackgroundColor }} />
          </Box>
        ) : null}
        <Box className={classes.wrapTitleContainer}>
          <Grid
            container
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Grid item>
              <Typography
                fontWeight={600}
                fontSize={22}
                className={classes.titleText}
              >
                Địa chỉ của tôi
              </Typography>
            </Grid>
            <Grid item>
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
                    <i className={`far fa-plus ${classes.addAddressIcon}`}></i>
                    <Typography className={classes.addAddressText}>
                      Thêm địa chỉ
                    </Typography>
                  </Box>
                }
                action={handleOpenCUAddressDialog}
              />
            </Grid>
          </Grid>
        </Box>
        <Box className={classes.wrapContentContainer}>
          {listAddresses?.length > 0 ? (
            <Grid
              container
              direction="column"
              alignItems="center"
              justifyContent="start"
            >
              {listAddresses?.map((address, index) => (
                <Grid
                  item
                  container
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  className={classes.wrapContentItem}
                  key={index}
                >
                  <Grid item xs={10}>
                    <Box
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        marginTop: '5px'
                      }}
                    >
                      <Tooltip title={address.name}>
                        <Typography noWrap>{address.name} </Typography>
                      </Tooltip>
                      <Tooltip title={address.phone_number || ''}>
                        <Typography noWrap>
                          {' | '}
                          {address.phone_number}
                        </Typography>
                      </Tooltip>
                    </Box>
                    <Box sx={{ marginTop: '5px' }}>
                      <Typography noWrap>{address.detail_addresses}</Typography>
                      <Typography noWrap>
                        {[
                          address.ward?.ward_name,
                          address.district?.district_name,
                          address.province?.province_name
                        ]
                          .filter(Boolean)
                          .join(', ')}
                      </Typography>
                    </Box>
                    <Box className={classes.wrapType} sx={{ marginTop: '5px' }}>
                      {address.address_default ? (
                        <Box>
                          <Typography className={classes.defaultTypeText}>
                            Mặc định
                          </Typography>
                        </Box>
                      ) : null}
                      {/* Bỏ xác thực OTP
                      {!address.verify ? (
                        <Box>
                          <Typography className={classes.unverifiedTypeText}>
                            Yêu cầu xác thực địa chỉ
                          </Typography>
                        </Box>
                      ) : null} */}
                    </Box>
                  </Grid>
                  <Grid
                    item
                    container
                    alignItems="center"
                    justifyContent="end"
                    xs={1}
                  >
                    <Box
                      onClick={e => handleOpenActionOptions(e, address)}
                      className={classes.wrapAction}
                    >
                      <i className="far fa-ellipsis-h"></i>
                    </Box>
                  </Grid>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box className={classes.wrapEmptyAddress}>
              <img src={emptyAddress} alt="empty_address" />
              <Typography className={classes.emptyAddressText} fontSize={16}>
                Bạn chưa có địa chỉ.
              </Typography>
            </Box>
          )}
        </Box>
        <Menu
          id="action-menu"
          MenuListProps={{
            'aria-labelledby': 'long-button'
          }}
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
        >
          <MenuItem
            onClick={() => {
              setUpdateType('set_default');
              handleRedirectUpdate(addressSelected, 'set_default');
            }}
            disabled={
              addressSelected?.address_default || !addressSelected?.verify
            }
          >
            Đặt làm mặc định
          </MenuItem>
          <MenuItem
            onClick={() => handleRedirectUpdate(addressSelected, 'update')}
          >
            Cập nhật
          </MenuItem>
          <MenuItem
            onClick={() => setOpenDialogConfirmDelete(true)}
            disabled={addressSelected?.address_default}
          >
            Xóa địa chỉ
          </MenuItem>
        </Menu>
      </Box>

      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
      {openCUAddressDialog && (
        <DialogCommonCUAddress
          open={openCUAddressDialog}
          setOpen={setOpenCUAddressDialog}
          listAddresses={listAddresses}
          setProvinceOptions={setProvinceOptions}
          setDistrictOptions={setDistrictOptions}
          setWardOptions={setWardOptions}
          provinceOptions={provinceOptions}
          districtOptions={districtOptions}
          wardOptions={wardOptions}
          formik={formik}
          handleCRUDAddress={handleCRUDAddress}
          handleSignup={handleSignup}
          isLoadingRecaptcha={isLoadingRecaptcha}
          setIsOpenDialogVerify={setIsOpenDialogVerify}
          isOpenDialogVerify={isOpenDialogVerify}
          addressSelected={addressSelected}
          handleClose={handleClose}
        />
      )}
      {openDialogConfirmDelete && (
        <DialogConfirmDelete
          open={openDialogConfirmDelete}
          handleClose={() => setOpenDialogConfirmDelete(false)}
          action={() => {
            handleDeleteAddress(addressSelected);
          }}
          title="Xóa địa chỉ"
          text={`Bạn chắc chắn muốn xóa địa chỉ này không?`}
          labelButton="Xóa"
          loading={isLoadingAction}
        />
      )}
    </>
  );
};

export default MyAddresses;
