import * as React from 'react';
import { SxProps, styled } from '@mui/material/styles';
import {
  Typography,
  DialogActions,
  DialogContent,
  DialogTitle,
  Dialog,
  Box,
  StepLabel,
  Step,
  Stepper,
  Grid,
  FormControlLabel,
  Checkbox,
  CardMedia,
  Theme,
  ListItemText,
  Autocomplete,
  TextField,
  InputAdornment,
  Divider,
  Popper,
  Fade,
  FormControl,
  RadioGroup,
  Radio
} from '@mui/material';
import { buttonColor, lineClamp } from 'src/constants/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { createStyles, makeStyles } from '@mui/styles';
import { handlePrice } from 'src/helpers/string';
import UploadMultipleFiles from '../SocialFieldUpdate/UploadMultipleFiles';
import { useFormik } from 'formik';
import * as yup from 'yup';
import moment from 'moment';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import DateTimePickerComponent from '../TimeDate/DateTimePickerComponent';
import {
  CRUDAddress,
  getComplainReasonsApi
} from 'src/apis/socialMarketplace.api';
import { uploadMediaSaga } from 'src/store/saga/socialPostSaga';
import { createRefundPaymentApi } from 'src/apis/socialPayment.api';
import NumericFormatCustom from '../Input/CurrencyTextField';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .css-1u4zpwo-MuiSvgIcon-root-MuiStepIcon-root': {
    color: `${buttonColor.newCheckboxColor} !important`
  }
}));

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      quantity: {
        borderRadius: '5px',
        margin: '0px 15px',
        display: 'flex',
        justifyContent: 'center'
      },
      wrapMediaOrder: {
        display: 'flex',
        width: '100%'
      },
      mediaContainer: { width: '80px', height: '80px' },
      mediaProduct: {
        width: '80px !important',
        borderRadius: '5px',
        height: '80px !important',
        '&:hover': { cursor: 'pointer' }
      },
      centerBox: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        margin: '5px 0px'
      },
      listItemText: {
        margin: '0px !important'
      },
      wrapReason: {
        cursor: 'pointer',
        padding: '20px 10px !important',
        borderRadius: '5px',
        margin: '10px 0 !important'
      },
      reasonDescription: {
        color: '#9b9a9a',
        marginTop: '10px'
      },
      checkBox: {
        color: `${buttonColor.newCheckboxColor} !important`,
        '&.Mui-checked': {
          color: `${buttonColor.newCheckboxColor} !important`
        }
      },
      wrapGridRow: {
        minWidth: '80px !important'
      },
      buttonAction: { display: 'flex', flexDirection: 'row', pt: 2 },
      wrapBoxStep: { width: '100%', padding: '0 30px' },
      wrapBoxContent: {
        width: '100%',
        padding: '10px 0'
      },
      dividerExpress: {
        margin: '10px 0 !important'
      },
      chooseItemtext: {
        fontSize: '13px !important',
        color: buttonColor.newCheckboxColor,
        cursor: 'pointer'
      },
      wrapExpressBox: {
        padding: '15px 30px',
        borderRadius: '10px'
      },
      addressPopper: {
        zIndex: '9999 !important'
      }
    }),
  { index: 1 }
);

const options = [
  {
    id: 'return_and_refund',
    title:
      'Tôi đã nhận hàng và hàng có vấn đề(bể vỡ, sai mẫu, lỗi, khác mô tả,...)',
    description:
      ' Lưu ý: Trường hợp yêu cầu trả hàng/hoàn tiền của bạn được chấp nhận, voucher có thể sẽ không được hoàn lại.',
    icon: (
      <i
        className="fal fa-truck-loading"
        style={{ color: buttonColor.newBackgroundColor, fontSize: '26px' }}
      ></i>
    )
  },
  {
    id: 'refund',
    title: 'Tôi chưa nhận được hàng/thiếu hàng',
    description:
      ' Lưu ý: Trường hợp yêu cầu hoàn tiền của bạn được chấp nhận, voucher có thể sẽ không được hoàn lại.',
    icon: (
      <i
        className="fal fa-donate"
        style={{ color: buttonColor.newBackgroundColor, fontSize: '26px' }}
      ></i>
    )
  }
];

export default function DialogRefund(props) {
  const { open, setOpen, order, getCountOrder, handleChangeKeyTab } = props;
  const classes = useStyles();

  const priceProducts = order.order_items?.reduce(
    (acc, item) => acc + Number(item.price * item?.quantity),
    0
  );
  const [activeStep, setActiveStep] = React.useState<number>(0);
  const [skipped, setSkipped] = React.useState(new Set<number>());
  const [errorMedia, setErrorMedia] = React.useState<any>(null);
  const [listAddress, setListAddress] = React.useState<any>([]);
  const [openAddressOption, setOpenAddressOption] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [addressSelected, setAddressSelected] = React.useState<any>(null);
  const [addressChoosed, setAddressChoosed] = React.useState<any>(null);
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [productSelected, setProductSelected] = React.useState<any>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 400,
    message: ''
  });

  const steps = ['Lý do', 'Chọn sản phẩm', 'Yêu cầu', 'Hình thức vận chuyển'];

  const isStepSkipped = (step: number) => {
    return skipped.has(step);
  };

  const handleSelectType = (type: string): void => {
    formik.setFieldValue('refund_type', type);
  };

  const getAddress = async () => {
    try {
      const res = await CRUDAddress('get', null, null, null);
      if (res.status === 200) {
        const data = res?.data;
        if (data?.length > 0) {
          setListAddress(data);
        }
      }
    } catch (error) {}
  };

  React.useEffect(() => {
    getAddress();
  }, []);

  React.useEffect(() => {
    if (listAddress?.length > 0) {
      const addressDefault = listAddress.find(el => el.address_default);
      setAddressSelected(addressDefault);
      setAddressChoosed(addressDefault.id);
      formik.setFieldValue('delivery_address_id', addressDefault.id);
    }
  }, [JSON.stringify(listAddress)]);

  const handleOpenAddressOption = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpenAddressOption(previousOpen => !previousOpen);
  };

  const handleChangeAddress = event => {
    setAddressChoosed((event.target as HTMLInputElement).value);
  };

  const handleSaveAddress = () => {
    const address = listAddress?.find(el => el.id === addressChoosed);
    setAddressSelected(address);
    formik.setFieldValue('delivery_address_id', address.id);
    setOpenAddressOption(false);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep(prevActiveStep => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1);
  };

  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
  };

  const validationSchema = yup.object().shape({
    complain_reason_id: yup.string().required('Vui lòng chọn lý do'),
    total_amount: yup
      .number()
      .required('Vui lòng không để trống')
      .max(priceProducts, 'Số tiền không được vượt quá tổng Thành tiền '),
    buyer_description: yup.string().max(250, 'Tối đa 250 ký tự.'),
    images: yup
      .array()
      .max(6, `Chỉ có thể tải lên 6 ảnh trong một lần`)
      .min(1, 'Bắt buộc có it nhất 1 ảnh'),
    video: yup.mixed().required('Video là bắt buộc')
  });

  const formik = useFormik({
    initialValues: {
      order_id: order.id,
      total_amount: priceProducts,
      buyer_description: '',
      complain_reason_id: 1,
      order_item_ids: productSelected?.map(el => Number(el.id)) || [],
      images: [],
      video: null,
      refund_type: options[0]?.id,
      return_method: 'delivery_address',
      delivery_address_id: addressSelected?.id,
      return_date: moment().format('YYYY-MM-DD')
    },
    validationSchema,
    onSubmit: values => {
      handleCreateRefundRequest(values);
    }
  });
  const { values, errors } = formik;

  const renderError = (formik, field: any) => {
    if (
      (field === 'images' && formik.errors.images) ||
      (formik.touched?.[field] && formik.errors[field])
    ) {
      return (
        <Typography fontSize={13} mt="8px" color="red">
          {formik.errors[field]}
        </Typography>
      );
    } else if (field === 'video') {
      return (
        <Typography mt="8px" fontSize={13} color="red">
          {errorMedia || formik.errors.video}
        </Typography>
      );
    }
  };

  const handleCreateRefundRequest = async values => {
    setLoading(true);
    try {
      const imagesPromise = !!values.images?.length
        ? uploadMediaSaga(values.images, 'moment', 'market')
        : [];

      const videoPromise = !!values.video
        ? uploadMediaSaga(values.video, 'moment', 'market')
        : Promise.resolve([]);

      const [listIdImages, idVideo] = await Promise.all([
        imagesPromise,
        videoPromise
      ]);

      const data = {
        order_id: values.order_id,
        total_amount: values.total_amount,
        buyer_description: values.buyer_description,
        complain_reason_id: values.complain_reason_id,
        order_item_ids: values.order_item_ids,
        refund_type: values.refund_type,
        return_method: values.return_method,
        delivery_address_id:
          values.return_method === 'delivery_address'
            ? values?.delivery_address_id
            : null,
        return_date:
          values.return_method === 'delivery_address'
            ? values?.return_date
            : null,
        media_ids: [...listIdImages, ...idVideo]
      };
      const res = await createRefundPaymentApi(data);
      if (res.status === 200) {
        getCountOrder();
        handleChangeKeyTab('return');
        handleClose();
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Yêu cầu hoàn hàng thất bại'
      });
      setOpenSnackbar(true);
    } finally {
      setLoading(false);
    }
  };

  const [reasons, setReasons] = React.useState<any>([]);

  const getReasons = async () => {
    try {
      const res = await getComplainReasonsApi({ complain_type: 'buyer' });
      if (res.status === 200) {
        const data = res.data;
        const newData = data?.map(el => ({ ...el, label: el.text }));
        setReasons(newData);

        formik.setFieldValue('complain_reason_id', data[0]?.id);
      }
    } catch (error) {}
  };

  React.useEffect(() => {
    getReasons();
  }, []);

  React.useEffect(() => {
    formik.setFieldValue(
      'order_item_ids',
      productSelected?.map(el => Number(el.id)) || []
    );
  }, [JSON.stringify(productSelected)]);

  const handleChangeProduct = (e, value) => {
    if (e.target.checked) {
      setProductSelected([...productSelected, value]);
    } else {
      const array = [...productSelected];
      const index = array.findIndex(el => el.id === value.id);
      if (index !== -1) {
        array.splice(index, 1);
      }
      setProductSelected(array);
    }
  };

  const handleChangeCheckBoxAll = e => {
    if (e.target.checked) {
      setProductSelected(order?.order_items);
    } else {
      setProductSelected([]);
    }
  };

  const stepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <Box sx={{ width: '100%' }}>
            <Grid container direction="column">
              {options.map(el => (
                <Grid
                  item
                  key={el.id}
                  container
                  xs={6}
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  className={classes.wrapReason}
                  sx={{
                    border:
                      el.id === formik.values?.refund_type
                        ? '2px solid #feab04'
                        : '2px solid #cdcaca'
                  }}
                  onClick={() => handleSelectType(el.id)}
                >
                  <Grid item xs={1} container justifyContent="center">
                    {el.icon}
                  </Grid>
                  <Grid item xs={9}>
                    <Box>
                      <Typography fontWeight={600} fontSize={16}>
                        {el.title}
                      </Typography>
                      <Typography
                        fontSize={12}
                        fontWeight={400}
                        className={classes.reasonDescription}
                      >
                        {el.description}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={1} container justifyContent="end">
                    <i
                      className="far fa-chevron-right"
                      style={{ color: 'gray', fontSize: '24px' }}
                    ></i>
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </Box>
        );
      case 1:
        return (
          <Box className={classes.wrapBoxStep}>
            <Grid container justifyContent="center">
              <Grid
                item
                container
                direction="row"
                spacing={1}
                alignItems="center"
                justifyContent="start"
              >
                <Grid item>
                  <i
                    className="fa-solid fa-file-circle-check"
                    style={{ color: buttonColor.newBackgroundColor }}
                  ></i>
                </Grid>
                <Grid item>
                  <Typography>
                    Bạn có thể chọn 1 hoặc nhiều sản phẩm để yêu cầu thanh
                    toán/hoàn tiền
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
            <Grid
              container
              direction="column"
              alignItems="start"
              sx={{ marginTop: '20px' }}
            >
              <Grid item>
                <FormControlLabel
                  control={
                    <Checkbox
                      className={classes.checkBox}
                      onChange={handleChangeCheckBoxAll}
                      indeterminate={
                        productSelected?.length > 0 &&
                        productSelected?.length < order?.order_items?.length
                      }
                      checked={
                        productSelected?.length === order?.order_items?.length
                      }
                    />
                  }
                  label="Chọn tất cả"
                />
              </Grid>
              <Grid
                item
                container
                direction="column"
                alignItems="start"
                sx={{ marginTop: '20px' }}
              >
                {order?.order_items?.map(el => (
                  <Grid item key={el.id} sx={{ mb: '10px' }}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          className={classes.checkBox}
                          value={el}
                          onChange={e => handleChangeProduct(e, el)}
                          checked={productSelected?.some(
                            itemSelect => itemSelect.id === el?.id
                          )}
                        />
                      }
                      label={
                        <Box key={el?.id} className={classes.centerBox}>
                          <Box className={classes.wrapMediaOrder}>
                            <Box className={classes.mediaContainer}>
                              <CardMedia
                                component="img"
                                src={
                                  el?.product_variant?.image?.preview_url ??
                                  el?.product_variant?.image?.url
                                }
                                className={classes.mediaProduct}
                              />
                            </Box>
                            <Box
                              sx={{
                                width: '100%',
                                marginLeft: '10px'
                              }}
                            >
                              <ListItemText
                                primary={el?.product_variant?.title}
                                primaryTypographyProps={{
                                  sx: {
                                    ...lineClamp(2),
                                    wordBreak: 'break-word'
                                  } as SxProps<Theme>
                                }}
                                secondary={
                                  el?.product_variant?.option1
                                    ? `Phân loại hàng: ${
                                        el?.product_variant?.option1
                                      }${
                                        el?.product_variant?.option2
                                          ? ', ' + el?.product_variant?.option2
                                          : ''
                                      }`
                                    : ''
                                }
                                className={classes.listItemText}
                              />
                              <Box
                                sx={{
                                  display: 'flex',
                                  flexDirection: 'column'
                                }}
                              >
                                <Typography fontSize={13}>
                                  Số lượng: {el?.quantity}
                                </Typography>
                                <Typography fontSize={13}>
                                  Thành tiền:{' '}
                                  {handlePrice(
                                    el?.product_variant?.price * el?.quantity
                                  )}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        </Box>
                      }
                    />
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Box>
        );
      case 2:
        return (
          <Box className={classes.wrapBoxStep}>
            <Grid container direction="column" alignItems="start">
              <Grid item container direction="column" alignItems="start">
                <Typography>Kiện hàng:</Typography>
                {productSelected?.map(el => (
                  <Grid item key={el.id} sx={{ marginBottom: '10px' }}>
                    <Box key={el?.id} className={classes.centerBox}>
                      <Box className={classes.wrapMediaOrder}>
                        <Box className={classes.mediaContainer}>
                          <CardMedia
                            component="img"
                            src={
                              el?.product_variant?.image?.preview_url ??
                              el?.product_variant?.image?.url
                            }
                            className={classes.mediaProduct}
                          />
                        </Box>
                        <Box
                          sx={{
                            width: '100%',
                            marginLeft: '10px'
                          }}
                        >
                          <ListItemText
                            primary={el?.product_variant?.title}
                            primaryTypographyProps={{
                              sx: {
                                ...lineClamp(2),
                                wordBreak: 'break-word'
                              } as SxProps<Theme>
                            }}
                            secondary={
                              el?.product_variant?.option1
                                ? `Phân loại hàng: ${
                                    el?.product_variant?.option1
                                  }${
                                    el?.product_variant?.option2
                                      ? ', ' + el?.product_variant?.option2
                                      : ''
                                  }`
                                : ''
                            }
                            className={classes.listItemText}
                          />
                          <Box>
                            <Typography fontSize={13}>
                              Số lượng: {el?.quantity}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography fontSize={13}>
                              Thành tiền:{' '}
                              {handlePrice(
                                el?.product_variant?.price * el?.quantity
                              )}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
              <Grid item sx={{ marginTop: '10px' }}>
                <Typography>Phương án: Hoàn tiền vào ví EMSO</Typography>
              </Grid>
              <Grid
                item
                sx={{ marginTop: '10px' }}
                container
                direction="row"
                alignItems="center"
                spacing={2}
              >
                <Grid item className={classes.wrapGridRow}>
                  <Typography>Lý do:</Typography>
                </Grid>
                <Grid item>
                  <Autocomplete
                    // disablePortal
                    disableClearable
                    id="reason"
                    options={reasons}
                    onChange={(el, value) => {
                      formik.setFieldValue('complain_reason_id', value.id);
                    }}
                    value={reasons.find(
                      el => el.id === formik.values?.complain_reason_id
                    )}
                    size="small"
                    sx={{ width: 600 }}
                    renderInput={params => <TextField {...params} />}
                  />
                </Grid>
              </Grid>
              <Grid item sx={{ marginTop: '10px' }}>
                {' '}
                <Grid
                  item
                  container
                  direction="row"
                  alignItems="center"
                  spacing={2}
                >
                  <Grid item className={classes.wrapGridRow}>
                    <Typography>Hoàn lại:</Typography>
                  </Grid>
                  <Grid item>
                    <TextField
                      id="payBack"
                      name="total_amount"
                      onChange={formik.handleChange}
                      defaultValue={formik.values?.total_amount}
                      size="small"
                      sx={{ width: 300 }}
                      InputProps={{
                        inputProps: { min: 0, max: priceProducts },
                        endAdornment: (
                          <InputAdornment position="start">đ</InputAdornment>
                        ),
                        inputComponent: NumericFormatCustom as any
                      }}
                      error={!!formik.errors.total_amount}
                      helperText={formik.errors.total_amount}
                      InputLabelProps={{
                        shrink: true
                      }}
                    />
                  </Grid>
                </Grid>
                <Typography fontSize={12} sx={{ color: 'gray' }}>
                  Mặc định là 100% giá trị các sản phẩm, tuy nhiên bạn có thể
                  nhập giá trị yêu cầu là 1 phần giá trị của sản phẩm.
                </Typography>
              </Grid>
              <Grid item sx={{ marginTop: '10px' }}>
                {' '}
                <Grid
                  item
                  container
                  direction="row"
                  alignItems="center"
                  spacing={2}
                >
                  <Grid item className={classes.wrapGridRow}>
                    <Typography>Mô tả:</Typography>
                  </Grid>
                  <Grid item>
                    <TextField
                      placeholder="Nhập mô tả của bạn..."
                      name="buyer_description"
                      fullWidth
                      multiline
                      value={formik.values.buyer_description}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      helperText={
                        !!formik.errors.buyer_description &&
                        formik.errors.buyer_description
                      }
                      error={
                        !!formik.touched.buyer_description &&
                        !!formik.errors.buyer_description
                      }
                      rows={3}
                      maxRows={4}
                      sx={{ width: 300 }}
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item sx={{ marginTop: '10px' }}>
                <UploadMultipleFiles
                  type="file_image"
                  field="images"
                  formik={formik}
                  setErrorMedia={setErrorMedia}
                  action={file => {
                    formik.setFieldValue('images', file);
                  }}
                  validationSchema={validationSchema}
                  maxImage={6}
                />
                {renderError(formik, 'images')}
              </Grid>
              <Grid item sx={{ marginTop: '10px' }}>
                <UploadMultipleFiles
                  type="file_video"
                  field="video"
                  formik={formik}
                  setErrorMedia={setErrorMedia}
                  action={file => {
                    formik.setFieldValue('video', file);
                  }}
                  validationSchema={validationSchema}
                  maxImage={1}
                  fileUpload={formik.values?.video}
                />
                {renderError(formik, 'video')}
              </Grid>
            </Grid>
          </Box>
        );
      case 3:
        return (
          <Box className={classes.wrapBoxStep}>
            <Grid container direction="column">
              <Grid item>
                <Box
                  sx={{
                    border:
                      formik.values.return_method === 'delivery_address'
                        ? '2px solid orange'
                        : '2px solid #c7c7c7',
                    cursor:
                      formik.values.return_method === 'delivery_address'
                        ? 'default'
                        : 'pointer'
                  }}
                  onClick={() => {
                    if (formik.values.return_method !== 'delivery_address') {
                      formik.setFieldValue('return_method', 'delivery_address');
                    }
                  }}
                  className={classes.wrapExpressBox}
                >
                  <Box>
                    <Typography fontSize={20} fontWeight={600}>
                      Lấy hàng tại địa chỉ yêu cầu
                    </Typography>
                    <Typography fontSize={12} sx={{ color: 'gray' }}>
                      Đơn vị vận chuyển sẽ đến lấy đơn hàng hoàn trả theo thông
                      tin bạn chọn bên dưới
                    </Typography>
                  </Box>
                  <Divider className={classes.dividerExpress} />
                  <Grid
                    container
                    justifyContent="space-between"
                    alignItems="start"
                    spacing={2}
                  >
                    <Grid item xs={11}>
                      <Box>
                        <Typography fontSize={13}>Địa chỉ lấy hàng</Typography>
                      </Box>
                      <Box sx={{ width: '100%' }}>
                        <Typography
                          fontSize={16}
                          fontWeight={600}
                          sx={{ width: '100%' }}
                          className="max-2-line-text"
                        >
                          {addressSelected?.addresses} ,{' '}
                          {addressSelected?.detail_addresses}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={1}>
                      <Typography
                        className={classes.chooseItemtext}
                        onClick={handleOpenAddressOption}
                      >
                        Chọn
                      </Typography>
                    </Grid>
                  </Grid>
                  <Divider className={classes.dividerExpress} />
                  <Grid
                    container
                    justifyContent="space-between"
                    alignItems="start"
                    spacing={2}
                  >
                    <Grid item xs={11}>
                      <Box>
                        <Typography fontSize={13}>Đơn vị vận chuyển</Typography>
                      </Box>
                      <Box>
                        <Typography fontSize={16} fontWeight={600}>
                          Giao hàng nhanh
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={1}>
                      <Typography className={classes.chooseItemtext}>
                        Chọn
                      </Typography>
                    </Grid>
                  </Grid>
                  <Divider className={classes.dividerExpress} />
                  <Grid
                    container
                    justifyContent="space-between"
                    alignItems="start"
                    spacing={1}
                  >
                    <Grid item>
                      <Box>
                        <Typography fontSize={13}>Ngày lấy hàng</Typography>
                      </Box>
                      <Box sx={{ marginTop: '5px' }}>
                        <DateTimePickerComponent
                          dateTime={formik.values.return_date}
                          error={!!formik.errors.return_date}
                          field="return_date"
                          formik={formik}
                          styleButton={{
                            '&.MuiButton-outlinedError': {
                              borderColor: 'red'
                            }
                          }}
                        />
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
              <Grid item sx={{ marginTop: '20px' }}>
                <Box
                  sx={{
                    border:
                      formik.values.return_method === 'send_post_office'
                        ? '2px solid orange'
                        : '2px solid #c7c7c7',
                    cursor:
                      formik.values.return_method === 'send_post_office'
                        ? 'default'
                        : 'pointer'
                  }}
                  onClick={() => {
                    if (formik.values.return_method !== 'send_post_office') {
                      formik.setFieldValue('return_method', 'send_post_office');
                    }
                  }}
                  className={classes.wrapExpressBox}
                >
                  <Box>
                    <Typography fontSize={20} fontWeight={600}>
                      Gửi hàng tại bưu cục
                    </Typography>
                    <Typography fontSize={12} sx={{ color: 'gray' }}>
                      Vui lòng lựa chọn bưu cục gần bạn nhất thuộc 1 trong các
                      đơn vị vận chuyển dưới đây và mang hàng ra gửi trả. Lưu ý
                      gửi trước thời gian hết hạn trả hàng và giữ lại phiếu xác
                      nhận đã gửi trả hàng
                    </Typography>
                  </Box>
                  <Divider className={classes.dividerExpress} />
                  <Grid
                    container
                    justifyContent="space-between"
                    alignItems="start"
                    spacing={1}
                  >
                    <Grid item xs={11}>
                      <Box>
                        <Typography fontSize={13}>Đơn vị vận chuyển</Typography>
                      </Box>
                      <Box>
                        <Typography fontSize={16} fontWeight={600}>
                          Giao hàng nhanh
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={1}>
                      <Typography className={classes.chooseItemtext}>
                        Chọn
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </Box>
        );
      default:
        return <div>Finish</div>;
    }
  };

  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        fullWidth
        maxWidth="md"
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label, index) => {
              const stepProps: { completed?: boolean } = {};
              const labelProps: {
                optional?: React.ReactNode;
              } = {};
              if (isStepSkipped(index)) {
                stepProps.completed = false;
              }
              return (
                <Step key={label} {...stepProps}>
                  <StepLabel {...labelProps}>{label}</StepLabel>
                </Step>
              );
            })}
          </Stepper>
        </DialogTitle>
        <DialogContent dividers className="boxScrollStyle">
          <Box className={classes.wrapBoxContent}>{stepContent()}</Box>
        </DialogContent>
        <DialogActions>
          <Box className={classes.buttonAction}>
            {activeStep !== 0 && (
              <ButtonInherit label="Quay lại" action={handleBack} />
            )}

            <Box sx={{ flex: '1 1 auto' }} />
            <ButtonInherit
              loading={loading}
              label={activeStep === steps.length - 1 ? 'Gửi' : 'Tiếp tục'}
              style={{
                height: '35px',
                backgroundColor: buttonColor.newBackgroundColor,
                color: 'white'
              }}
              disabled={
                (activeStep === 1 && productSelected.length === 0) ||
                (activeStep === 2 &&
                  (!!errors.total_amount ||
                    !!errors.buyer_description ||
                    !!errors.images ||
                    !!errors.video)) ||
                !!errorMedia
              }
              action={() => {
                activeStep === steps.length - 1
                  ? formik.submitForm()
                  : handleNext();
              }}
            />
          </Box>
        </DialogActions>
      </BootstrapDialog>
      <Popper
        id={'popper'}
        open={openAddressOption}
        anchorEl={anchorEl}
        className={classes.addressPopper}
        transition
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={350}>
            <Box
              sx={{
                minWidth: '350px',
                backgroundColor: 'white',
                border: '2px solid #e1e1e1',
                padding: '10px',
                borderRadius: '10px'
              }}
            >
              <FormControl
                className="boxScrollStyle"
                sx={{ maxHeight: '170px', overflow: 'auto', width: '100%' }}
              >
                <RadioGroup
                  aria-labelledby="demo-controlled-radio-buttons-group"
                  name="controlled-radio-buttons-group"
                  onChange={handleChangeAddress}
                  defaultValue={
                    listAddress?.find(el => el.id === addressSelected.id)?.id
                  }
                >
                  <Grid container direction="column" sx={{ width: '100%' }}>
                    {listAddress?.map(address => (
                      <FormControlLabel
                        value={address.id}
                        control={<Radio />}
                        sx={{ margin: '10px 0' }}
                        label={
                          <Grid
                            item
                            container
                            direction="column"
                            key={address.id}
                            alignItems="start"
                          >
                            <Grid
                              item
                              container
                              direction="row"
                              spacing={2}
                              alignItems="center"
                            >
                              <Grid item>
                                <Typography fontWeight={600}>
                                  {address.name}
                                </Typography>
                              </Grid>
                              <Grid item>
                                <Typography>|</Typography>
                              </Grid>
                              <Grid item>
                                <Typography fontWeight={600}>
                                  {address.phone_number}
                                </Typography>
                              </Grid>
                            </Grid>
                            <Grid item>
                              <Typography fontSize={13}>
                                {address.addresses}
                              </Typography>
                            </Grid>
                            <Grid item>
                              <Typography fontSize={13}>
                                {address.detail_addresses}
                              </Typography>
                            </Grid>
                          </Grid>
                        }
                      />
                    ))}
                  </Grid>
                </RadioGroup>
              </FormControl>
              <Grid container justifyContent="end" sx={{ marginTop: '20px' }}>
                <Grid item>
                  <ButtonInherit
                    label="Lưu"
                    style={{
                      height: '30px',
                      backgroundColor: buttonColor.newBackgroundColor,
                      color: 'white'
                    }}
                    action={handleSaveAddress}
                  />
                </Grid>
              </Grid>
            </Box>
          </Fade>
        )}
      </Popper>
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
