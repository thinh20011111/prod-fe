import {
  Box,
  CardMedia,
  MenuItem,
  Stack,
  TextField,
  FormHelperText,
  Typography
} from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useFormik } from 'formik';
import * as React from 'react';
import { useRouteMatch } from 'react-router-dom';
import {
  createOrderComplaintApi,
  getComplainReasonsApi
} from 'src/apis/socialMarketplace.api';
import logoEmso from 'src/assets/images/logoEmso/logoEmso.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogCropAndRotaionImage from 'src/components/Dialog/DialogCropAndRotaionImage';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import UploadMultipleFiles from 'src/components/SocialFieldUpdate/UploadMultipleFiles';
import { buttonColor } from 'src/constants/styles';
import { uploadMediaSaga } from 'src/store/saga/socialPostSaga';
import * as yup from 'yup';

interface DialogComplainProps {
  order: any;
  open: boolean;
  setOpen: (open) => void;
  complainType:
    | 'shipping_units_process'
    | 'seller_complain'
    | 'buyer_rejected'
    | 'shop_rejected'
    | 'second_shop_rejected';
  idRefund?: any;
  handleRejectRefundRequest?: any;
  textRefundType?: string;
}

const DialogComplain: React.FC<DialogComplainProps> = ({
  order,
  open,
  setOpen,
  complainType,
  idRefund,
  handleRejectRefundRequest,
  textRefundType
}) => {
  const match = useRouteMatch();
  const { key }: any = match.params ?? {};

  const [openEditImage, setOpenEditImage] = React.useState<boolean>(false);
  const [openDialogSuccess, setOpenDialogSuccess] = React.useState(false);
  const [indexImageSelected, setIndexImageSelected] = React.useState<number>(0);
  const [errorMedia, setErrorMedia] = React.useState<any>(null);
  const [isLoadingSubmit, setIsLoadingSubmit] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [complainReasons, setComplainReasons] = React.useState<any>([]);

  const validationSchema = yup.object().shape({
    reason: yup.string().required('Vui lòng chọn lý do'),
    description: yup
      .string()
      .min(5, 'Tối thiểu 5 kí tự')
      .max(250, 'Không quá 250 kí tự')
      .required('Mô tả không được để trống!'),
    images: yup
      .array()
      .required('Tối thiểu phải tải lên 1 ảnh')
      .min(1, `Tối thiểu phải tải lên 1 ảnh`)
      .max(5, `Chỉ có thể tải lên 5 ảnh trong một lần`)
  });

  const formik = useFormik({
    initialValues: {
      reason: '1',
      description: '',
      images: [],
      video: null
    },
    validationSchema,
    onSubmit: values => {
      handleSubmitComplain(values);
    }
  });

  const getComplainReasons = async () => {
    try {
      // let res
      // if (order?.status === 'delivery_failed') {
      //   return 'Đợi Api'
      // }

      const res = await getComplainReasonsApi({
        complain_type: complainType === 'seller_complain' ? 'seller' : 'buyer'
      });

      if (res.status === 200) {
        setComplainReasons(res.data);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmitComplain = async values => {
    try {
      setIsLoadingSubmit(true);

      const imagesPromise = !!values.images?.length
        ? uploadMediaSaga(values.images, 'moment', 'market')
        : [];

      const videoPromise = !!values.video
        ? uploadMediaSaga([values.video], 'moment', 'market')
        : Promise.resolve([]);

      const [listIdImages, idVideo] = await Promise.all([
        imagesPromise,
        videoPromise
      ]);

      if (complainType === 'seller_complain') {
        const data = {
          order_id: order?.id,
          complain_reason_id: values?.reason,
          complain_type: complainType,
          description: values?.description,
          media_ids: [...listIdImages, ...idVideo]
        };

        const res = await createOrderComplaintApi(data);
        if (res?.status === 200) {
          setOpenDialogSuccess(true);
        }
      } else if (
        complainType === 'shop_rejected' ||
        complainType === 'buyer_rejected' ||
        complainType === 'second_shop_rejected'
      ) {
        handleRejectRefundRequest(idRefund, complainType, {
          description: values?.description,
          media_ids: [...listIdImages, ...idVideo]
        });
      }
    } catch (error: any) {
      console.log('🚀 - error:', error);
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Gửi khiếu nại thất bại'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoadingSubmit(false);
    }
  };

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
          {errorMedia}
        </Typography>
      );
    }
  };

  React.useEffect(() => {
    getComplainReasons();
  }, []);

  return (
    <React.Fragment>
      <Dialog fullWidth={true} maxWidth="sm" open={open} onClose={handleClose}>
        <DialogTitle>Khiếu nại đơn hàng</DialogTitle>
        <DialogContent
          sx={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          dividers
        >
          {key !== 'return_for_refund' && (
            <Box>
              <Typography gutterBottom>
                Lý do <span style={{ color: 'red' }}>*</span>
              </Typography>
              <TextField
                id="reason"
                name="reason"
                fullWidth
                select
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.reason}
                defaultValue={formik.values.reason}
                helperText={formik.touched.reason && formik.errors.reason}
                error={!!formik.errors.reason && formik.touched.reason}
              >
                {complainReasons?.map(option => (
                  <MenuItem key={option?.id} value={option?.id}>
                    {option?.text}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          )}
          <Box>
            <Typography gutterBottom>Mô tả</Typography>
            <TextField
              id="description"
              name="description"
              fullWidth
              placeholder="Vui lòng nhập mô tả của bạn..."
              value={formik.values.description}
              multiline
              rows={5}
              onChange={event => {
                const { value } = event.target;
                const formattedValue = value.replace(/^\s+/, '');
                formik.setFieldValue('description', formattedValue);
              }}
              onBlur={formik.handleBlur}
              error={
                formik.touched.description && Boolean(formik.errors.description)
              }
            />
            {formik.touched.description && formik.errors.description ? (
              <FormHelperText error>{formik.errors.description}</FormHelperText>
            ) : null}
          </Box>

          <Box>
            <Typography gutterBottom>
              {' '}
              Bằng chứng hình ảnh <span style={{ color: 'red' }}>*</span>
            </Typography>
            <UploadMultipleFiles
              heightBoxWrap="100px"
              widthBoxWrap="100px"
              paddingBoxWrap="10px"
              showIconEdit="none"
              optionIcon={2}
              handleIcon={{
                edit: index => {
                  setOpenEditImage(true);
                  setIndexImageSelected(index);
                }
              }}
              validationSchema={validationSchema}
              setErrorMedia={setErrorMedia}
              formik={formik}
              type="file_image"
              action={file => {
                formik.setFieldValue('images', file);
              }}
              field="images"
              maxImage={5}
            />
            {renderError(formik, 'images')}
          </Box>

          <Box>
            <Typography gutterBottom>Bằng chứng video</Typography>
            <UploadMultipleFiles
              heightBoxWrap="100px"
              widthBoxWrap="100px"
              formik={formik}
              type="file_video"
              action={file => {
                formik.setFieldValue('video', file[0]);
              }}
              field="video"
              showRenderTextDescription={false}
              setErrorMedia={setErrorMedia}
            />
            {renderError(formik, 'video')}
          </Box>
        </DialogContent>
        <DialogActions>
          <ButtonInherit label="Huỷ" action={handleClose} />
          <ButtonInherit
            disabled={!formik.isValid || !formik.dirty}
            label="Gửi"
            action={() => formik.handleSubmit()}
            color={buttonColor.backgroundColor}
            loading={isLoadingSubmit}
          />
        </DialogActions>
      </Dialog>

      {openEditImage && (
        <DialogCropAndRotaionImage
          open={openEditImage}
          handleClose={() => setOpenEditImage(false)}
          files={formik.values.images}
          formik={formik}
          field="images"
          indexEditImage={indexImageSelected}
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

      {openDialogSuccess && (
        <DialogConfirmDelete
          title="Gửi khiếu nại thành công"
          contentDialog={
            <Stack direction="row" alignItems="center" gap="24px">
              <CardMedia
                component="img"
                src={logoEmso}
                sx={{ width: '80px' }}
                height={80}
              />
              <Typography flex={1}>
                EMSO sẽ tiếp nhận thông tin khiếu nại của bạn và xử lý trong
                thời gian sớm nhất. <br />
                Kết quả sẽ được gửi tới bạn trong thời gian tối đa 3 ngày.
              </Typography>
            </Stack>
          }
          action={handleClose}
          labelButton="Đóng"
          notCancel={true}
          open={openDialogSuccess}
        />
      )}
    </React.Fragment>
  );
};
export default DialogComplain;
