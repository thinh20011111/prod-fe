import React from 'react';
import {
  Button,
  Box,
  TextField,
  Dialog,
  DialogActions,
  DialogTitle,
  InputBase,
  Theme,
  Typography,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Radio,
  FormHelperText,
  Select,
  MenuItem,
  InputLabel,
  Grid
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { LoadingButton } from '@mui/lab';
import { styled } from '@mui/material/styles';
import { buttonColor } from 'src/constants/styles';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { createRefundPaymentApi } from 'src/apis/socialPayment.api';
import { listOrders } from 'src/apis/socialMarketplace.api';
import { uploadMediaSaga } from 'src/store/saga/socialPostSaga';
import UploadMultipleFiles from 'src/components/SocialFieldUpdate/UploadMultipleFiles';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      dialogAddVideo: {
        '& .MuiPaper-root': {
          maxWidth: '850px'
        }
      },
      search: {
        '& .MuiOutlinedInput-input': {}
      },
      save: {
        '&:hover': {
          backgroundColor: `${buttonColor.backgroundColor} !important`
        },
        '& .MuiLoadingButton-loadingIndicator': {
          color: '#fff'
        }
      },
      title: {
        fontSize: '25px !important',
        fontWeight: '500 !important'
      },
      textError: {
        marginTop: '5px !important'
      }
    }),
  { index: 1 }
);

const validationSchema = yup.object({
  order_id: yup.string().required('Vui lòng chọn mã đơn hàng').nullable(),
  buyer_description: yup
    .string()
    .required('Vui lòng nhập nội dung yêu cầu thanh toán'),
  product_images: yup
    .array()
    .required('Tối thiểu phải tải lên 1 ảnh')
    .min(1, `Tối thiểu phải tải lên 1 ảnh`)
    .max(10, `Chỉ có thể tải lên 10 ảnh trong một lần`)
    .nullable()
});

const RefundPayment = props => {
  const {
    open,
    setOpen,
    title,
    setOpenSnackbar,
    setNoti,
    setParamsFilter,
    paramsFilter
  } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const handleClose = () => {
    setOpen(false);
  };
  const [errorMedia, setErrorMedia] = React.useState<any>(null);
  const [listOrder, setListOrder] = React.useState<any>([]);
  const [isLoading, setIsloading] = React.useState(false);
  const createPayment = async params => {
    try {
      setIsloading(true);
      const listIdImages =
        params.product_images?.length > 0
          ? await uploadMediaSaga(params.product_images, 'moment')
          : [];
      let idVideo: any = !params.product_video
        ? null
        : await uploadMediaSaga([params.product_video], 'moment');
      const data = {
        order_id: params?.order_id,
        buyer_description: params?.buyer_description,
        media_id: idVideo?.[0] || null,
        image_1_id: listIdImages?.[0] || null,
        image_2_id: listIdImages?.[1] || null,
        image_3_id: listIdImages?.[2] || null
      };
      const res = await createRefundPaymentApi(data);
      if (res.status === 200) {
        setNoti({
          code: 200,
          message: 'Tạo yêu cầu hoàn tiền thành công'
        });
        setParamsFilter({
          ...paramsFilter,
          isUpdate: !paramsFilter.isUpdate
        });
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Tạo yêu cầu hoàn tiền thất bại'
      });
    } finally {
      setIsloading(false);
      setOpenSnackbar(true);
      handleClose();
    }
  };

  const formik = useFormik({
    initialValues: {
      order_id: null as any,
      buyer_description: '' as any,
      product_images: [] as any,
      product_video: null as any
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      createPayment(values);
    }
  });

  const fetchListOrder = async () => {
    try {
      const res = await listOrders({
        status: 'delivered',
        only_current_user: true
      });
      if (res.status === 200) {
        setListOrder(res.data);
      }
    } catch (error) {}
  };
  React.useEffect(() => {
    if (!open) {
      formik.resetForm();
    } else {
      fetchListOrder();
    }
  }, [open]);

  const renderError = (formik, field: any) => {
    if (
      (field === 'product_images' && formik.errors.product_images) ||
      (formik.touched?.[field] && formik.errors[field])
    ) {
      return (
        <Typography fontSize={13} color="red" className={classes.textError}>
          {formik.errors[field]}
        </Typography>
      );
    } else if (field === 'product_video') {
      return (
        <Typography fontSize={13} color="red" className={classes.textError}>
          {errorMedia}
        </Typography>
      );
    }
  };

  const renderRow = (title, content, field) => {
    return (
      <>
        <Grid item xs={2}>
          <Typography textAlign="right" sx={{ marginTop: '5px' }}>
            {title}
          </Typography>
        </Grid>
        <Grid item xs={10}>
          {content}
          {field === 'product_images' || field === 'product_video'
            ? renderError(formik, field)
            : null}
        </Grid>
      </>
    );
  };
  return (
    <Dialog
      className={classes.dialogAddVideo}
      open={open}
      onClose={handleClose}
    >
      <DialogTitle sx={{ padding: '15px' }}>
        <Typography className={classes.title}>{title}</Typography>
      </DialogTitle>

      <Box sx={{ padding: '0px 15px 15px 15px' }}>
        <form onSubmit={formik.handleSubmit}>
          <Grid item container spacing={2} marginTop={'20px'}>
            {renderRow(
              <>Hình ảnh sản phẩm</>,
              <UploadMultipleFiles
                setErrorMedia={setErrorMedia}
                formik={formik}
                type="file_image"
                action={file => {
                  if (file?.length) {
                    formik.setFieldValue('product_images', file);
                  }
                }}
                field="product_images"
                maxImage={3}
              />,
              'product_images'
            )}
            {renderRow(
              <>Video</>,
              <UploadMultipleFiles
                setErrorMedia={setErrorMedia}
                formik={formik}
                type="file_video"
                action={file => {
                  if (file?.length) {
                    formik.setFieldValue('product_video', file[0]);
                  }
                }}
                validationSchema={validationSchema}
                field="product_video"
              />,
              'product_video'
            )}
          </Grid>
          <Box sx={{ width: '100%', minHeight: '100px', marginBottom: '10px' }}>
            <FormControl
              component="fieldset"
              style={{ marginTop: 20, width: '100%' }}
            >
              <InputLabel
                id="demo-simple-select-label"
                error={
                  formik.touched.order_id && Boolean(formik.errors.order_id)
                }
              >
                Mã đơn hàng
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="order_id"
                name="order_id"
                fullWidth
                value={formik.values.order_id}
                label="Mã đơn hàng"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.order_id && Boolean(formik.errors.order_id)
                }
              >
                {listOrder.map(item => (
                  <MenuItem value={item?.id}>
                    {`Mã đơn hàng: #${item?.id}`}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText error>
                {formik.touched.order_id && formik.errors.order_id
                  ? formik.errors.order_id
                  : null}
              </FormHelperText>
            </FormControl>
          </Box>

          <Box sx={{ width: '100%', minHeight: '165px' }}>
            <TextField
              fullWidth
              id="buyer_description"
              name="buyer_description"
              label="Nội dung"
              multiline
              rows={4}
              value={formik.values.buyer_description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.buyer_description &&
                Boolean(formik.errors.buyer_description)
              }
              helperText={
                formik.touched.buyer_description &&
                formik.errors.buyer_description
              }
              variant="outlined"
              className={classes.search}
            />
          </Box>
          <Box display={'flex'} justifyContent={'flex-end'}>
            <Button
              onClick={handleClose}
              disabled={isLoading}
              sx={{
                border: '1px solid #dfe2e4',
                color: 'unset',
                marginRight: '20px'
              }}
            >
              Huỷ
            </Button>
            <LoadingButton
              type="submit"
              loading={isLoading}
              disabled={isLoading}
              autoFocus
              className={classes.save}
              sx={{ background: buttonColor.backgroundColor, color: '#fff' }}
            >
              Gửi yêu cầu
            </LoadingButton>
          </Box>
        </form>
      </Box>
    </Dialog>
  );
};

export default RefundPayment;
