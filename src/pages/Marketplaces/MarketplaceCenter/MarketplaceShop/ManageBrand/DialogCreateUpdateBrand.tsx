import CloseIcon from '@mui/icons-material/Close';
import {
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { makeStyles, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import * as React from 'react';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  createSellerBrandApi,
  updateSellerBrandApi
} from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import UploadMultipleFiles from 'src/components/SocialFieldUpdate/UploadMultipleFiles';
import { buttonColor } from 'src/constants/styles';
import { notiSharePost } from 'src/store/action/socialPostAction';
import { uploadMediaSaga } from 'src/store/saga/socialPostSaga';
import * as Yup from 'yup';
import Categories from './Categories';

const useStyles = makeStyles((theme: Theme) => ({
  boxIndustry: {
    width: '100%',
    height: '100%',
    minHeight: '100px',
    maxHeight: '200px',
    overflow: 'auto',
    padding: '28px 20px 10px',
    // background: theme.palette.background.primary,
    borderRadius: '8px',
    display: 'flex',
    gap: '10px',
    alignItems: 'start',
    flexWrap: 'wrap',
    border: '1px solid #c4c4c4'
  },
  addCategories: {
    position: 'absolute',
    zIndex: 10,
    right: 0
  },
  textChipCategory: {
    fontSize: '12px !important',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  }
}));

const Obligatory = () => {
  return <span style={{ color: 'red' }}>*</span>;
};

const TooltipDesc = type => {
  return (
    <Tooltip title="Tên thương hiệu mà bạn muốn tạo ">
      <i className="fa-light fa-circle-question"></i>
    </Tooltip>
  );
};

interface BrandFormValues {
  name_brand: string;
  product_categories: string[];
  images_product: File[];
  logo: File | null;
  website: string;
  description: string;
}

interface DialogCreateUpdateBrandProps {
  open: boolean;
  handleClose: () => void;
  brandSelected: any;
  setBrandList: any;
  setTotalBrandList: Dispatch<SetStateAction<number>>;
}

const DialogCreateUpdateBrand: React.FC<DialogCreateUpdateBrandProps> = ({
  open,
  handleClose,
  brandSelected,
  setBrandList,
  setTotalBrandList
}) => {
  const classes = useStyles();
  const theme: any = useTheme();
  const dispatch = useDispatch();

  const isBrandApproved = brandSelected?.status === 'approved';

  const pageId =
    useSelector((state: any) => state?.productReducer.productOwner.id) || {};

  const [isLoadingSubmit, setIsLoadingSubmit] = useState<boolean>(false);

  const isShowDesc = !brandSelected?.id || brandSelected?.status !== 'approved';

  useEffect(() => {
    if (brandSelected?.id) {
      const dataFormik: any = {
        name_brand: brandSelected?.name,
        product_categories: brandSelected?.product_categories.map(item =>
          item?.id.toString()
        ),
        images_product: brandSelected?.sample_products,
        logo: [brandSelected?.logo],
        website: brandSelected?.website_url,
        description: brandSelected?.description
      };

      setValues(dataFormik);
    }

    return () => {
      handleReset(null);
    };
  }, [brandSelected?.id]);

  const validationSchema = Yup.object().shape<BrandFormValues>({
    name_brand: Yup.string()
      .required('Tên thương hiệu là bắt buộc')
      .min(2, 'Tên thương hiệu phải có ít nhất 2 ký tự')
      .max(63, 'Tên thương hiệu tối đa 63 ký tự'),
    product_categories: Yup.array()
      .of(Yup.string())
      .min(1, 'Phải chọn ít nhất một lĩnh vực')
      .required('Lĩnh vực là bắt buộc'),
    images_product: Yup.array()
      .min(10, 'Phải có ít nhất 10 hình ảnh')
      .max(10, 'Tối đa 10 hình ảnh')
      .required('Hình ảnh là bắt buộc'),
    logo: Yup.array().max(1, 'Tối đa 1 hình ảnh').required('Logo là bắt buộc'),
    website: Yup.string()
      .matches(
        /^(https?:\/\/)?(localhost(:\d{1,5})?|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})(\/[^\s]*)?$/,
        'URL không hợp lệ'
      )
      .required('Vui lòng nhập website')
      .max(254, 'Tối đa 254 ký tự'),
    description: Yup.string().max(254, 'Tối đa 254 ký tự')
  });

  const formik = useFormik({
    initialValues: {
      name_brand: '',
      product_categories: [],
      images_product: [],
      logo: [],
      website: '',
      description: ''
    },
    validationSchema,
    onSubmit: values => {
      handleCreateOrUpdateBrand(values);
    }
  });

  const {
    values,
    errors,
    setValues,
    handleReset,
    touched,
    setFieldValue,
    handleSubmit
  } = formik;

  const notValueInFormik =
    Object.values(values).filter(item => !!item && item?.length).length <= 0;

  const handleCreateOrUpdateBrand = async dataFormik => {
    let noti;

    try {
      setIsLoadingSubmit(true);

      const { images_product, logo } = dataFormik ?? {};

      const listImgNotId = images_product?.filter(el => !el?.id)?.length
        ? await uploadMediaSaga(
            images_product?.filter(el => !el?.id),
            'moment',
            'market'
          )
        : [];

      const listImgCurrentId = images_product
        ?.map(el => el?.id)
        .filter(el => el);

      const listImgId = listImgCurrentId.concat(listImgNotId);

      const idNewLogo =
        !logo?.[0]?.id && (await uploadMediaSaga(logo, 'moment', 'market'));

      const idLogo = logo?.[0]?.id
        ? logo[0].id
        : logo?.length
        ? idNewLogo[0]
        : null;

      const data = {
        name: values.name_brand,
        logo_id: idLogo,
        page_id: pageId,
        website_url: values.website,
        description: values.description,
        product_category_ids: values.product_categories,
        sample_product_ids: listImgId
      };

      let res;
      if (brandSelected?.id) {
        res = await updateSellerBrandApi(pageId, brandSelected.id, data);
      } else {
        res = await createSellerBrandApi(pageId, data);
      }

      if (res.status === 200) {
        const { data } = res ?? {};

        if (!brandSelected?.id) setTotalBrandList(prev => prev + 1);
        setBrandList(prev => {
          if (brandSelected?.id) {
            return prev.map(item => (item?.id === data?.id ? data : item));
          } else {
            return [data, ...prev];
          }
        });
        noti = {
          code: 200,
          msg: `${
            brandSelected?.id
              ? 'Cập nhật thương hiệu thành công'
              : 'Tạo thương hiệu thành công'
          }`
        };
        handleClose();
      }
    } catch (error: any) {
      noti = {
        code: 400,
        msg:
          error?.response?.data?.error || 'Có lỗi xảy ra vui lòng thử lại sau.'
      };
    } finally {
      setIsLoadingSubmit(false);
      dispatch(notiSharePost(noti));
    }
  };

  const handleNameBrandChange = event => {
    const { value } = event.target;
    const formattedValue = value.replace(/^\s+/, '').replace(/\s{2,}/g, ' ');
    formik.setFieldValue('name_brand', formattedValue);
  };
  const handleUrlChange = event => {
    const { value } = event.target;
    const formattedValue = value.replace(/\s+/g, '');
    formik.setFieldValue('website', formattedValue);
  };
  return (
    <React.Fragment>
      <Dialog
        open={open}
        // onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth={'md'}
      >
        <DialogTitle id="alert-dialog-title">
          <Typography fontWeight={500} fontSize={20}>
            {brandSelected?.id
              ? `${
                  brandSelected?.status === 'approved' ? 'Chi tiết' : 'Cập nhật'
                } thương hiệu`
              : `Thêm thương hiệu mới`}
          </Typography>
          {isShowDesc && (
            <Typography
              fontSize={14}
              fontStyle="initial"
              color={theme.palette.text.secondary}
            >
              Vui lòng điền thông tin bắt buộc để thêm thương hiệu của shop vào
              cơ sở dữ liệu, để shop có thể sử dụng thương hiệu vào thông tin
              sản phẩm của mình.
            </Typography>
          )}
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12} container spacing={2}>
              <Grid item xs={4} textAlign="right">
                <Typography>
                  <Obligatory /> Tên thương hiệu <TooltipDesc />
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <TextField
                  size="small"
                  id="name_brand"
                  name="name_brand"
                  placeholder="Nhập tên thương hiệu của bạn..."
                  variant="outlined"
                  onChange={handleNameBrandChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.name_brand}
                  error={!!touched.name_brand && !!errors.name_brand}
                  helperText={!!touched.name_brand && errors.name_brand}
                  fullWidth
                  disabled={isBrandApproved || isLoadingSubmit}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment
                        sx={{ borderLeft: '1px solid #ccc' }}
                        position="start"
                      >
                        <Typography
                          pl={1}
                          borderLeft="1px solid #ccc"
                        >{`${values.name_brand?.length}/63`}</Typography>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
            </Grid>
            <Grid item xs={12} container spacing={2}>
              <Grid item xs={4} textAlign="right">
                <Typography>
                  <Obligatory /> Ngành hàng <TooltipDesc />
                </Typography>
              </Grid>
              <Grid item xs={8} position="relative">
                <Categories
                  formik={formik}
                  brandSelected={brandSelected}
                  isLoadingSubmit={isLoadingSubmit}
                />
              </Grid>
            </Grid>
            <Grid item xs={12} container spacing={2}>
              <Grid item xs={4} textAlign="right">
                <Typography>
                  <Obligatory /> Hình ảnh sản phẩm mẫu <TooltipDesc />
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <UploadMultipleFiles
                  paddingBoxWrap="10px"
                  showIconDelete={!isBrandApproved && !isLoadingSubmit}
                  formik={formik}
                  type="file_image"
                  action={file => {
                    setFieldValue('images_product', file);
                  }}
                  field="images_product"
                  maxImage={10}
                />
                {!!touched.images_product && !!errors.images_product && (
                  <FormHelperText
                    error={touched.images_product && !!errors.images_product}
                    sx={{ fontSize: 13, color: 'red' }}
                  >
                    {touched.images_product && errors.images_product}
                  </FormHelperText>
                )}
              </Grid>
            </Grid>
            <Grid item xs={12} container spacing={2}>
              <Grid item xs={4} textAlign="right">
                <Typography>
                  <Obligatory /> Logo thương hiệu <TooltipDesc />
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <UploadMultipleFiles
                  paddingBoxWrap="10px"
                  showIconDelete={!isBrandApproved && !isLoadingSubmit}
                  formik={formik}
                  type="file_image"
                  action={file => {
                    setFieldValue('logo', file);
                  }}
                  field="logo"
                  maxImage={1}
                />
                {!!touched.logo && !!errors.logo && (
                  <FormHelperText
                    error={touched.logo && !!errors.logo}
                    sx={{ fontSize: 13, color: 'red' }}
                  >
                    {touched.logo && errors.logo}
                  </FormHelperText>
                )}
              </Grid>
            </Grid>
            <Grid item xs={12} container spacing={2}>
              <Grid item xs={4} textAlign="right">
                <Typography>
                  <Obligatory /> Website thương hiệu <TooltipDesc />
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <TextField
                  size="small"
                  id="website"
                  name="website"
                  placeholder="Cung cấp đường dẫn website thương hiệu của shop."
                  variant="outlined"
                  onChange={handleUrlChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.website}
                  error={!!touched.website && !!errors.website}
                  helperText={!!touched.website && errors.website}
                  fullWidth
                  disabled={isBrandApproved || isLoadingSubmit}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment
                        sx={{ borderLeft: '1px solid #ccc' }}
                        position="start"
                      >
                        <Typography
                          pl={1}
                          borderLeft="1px solid #ccc"
                        >{`${values.website?.length}/254`}</Typography>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
            </Grid>
            <Grid item xs={12} container spacing={2}>
              <Grid item xs={4} textAlign="right">
                <Typography>Thông tin thêm</Typography>
              </Grid>
              <Grid item xs={8}>
                <TextField
                  size="small"
                  id="description"
                  name="description"
                  placeholder="Cung cấp bất kỳ thông tin nào khác về thương hiệu của shop, có thể dùng để tham khảo."
                  variant="outlined"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.description}
                  error={!!touched.description && !!errors.description}
                  helperText={!!touched.description && errors.description}
                  fullWidth
                  multiline
                  disabled={isBrandApproved || isLoadingSubmit}
                  rows={5}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment
                        sx={{ borderLeft: '1px solid #ccc' }}
                        position="start"
                      >
                        <Typography
                          pl={1}
                          borderLeft="1px solid #ccc"
                        >{`${values.description?.length}/254`}</Typography>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          {!isBrandApproved && (
            <>
              <ButtonInherit label="Huỷ" action={handleClose} />
              <ButtonInherit
                label={brandSelected ? 'Cập nhật' : 'Gửi'}
                action={handleSubmit}
                color={buttonColor.backgroundColor}
                disabled={
                  isLoadingSubmit ||
                  Object.values(formik.errors).length > 0 ||
                  !formik.isValid ||
                  !formik.dirty ||
                  notValueInFormik
                }
                loading={isLoadingSubmit}
              />
            </>
          )}
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
};

export default DialogCreateUpdateBrand;
