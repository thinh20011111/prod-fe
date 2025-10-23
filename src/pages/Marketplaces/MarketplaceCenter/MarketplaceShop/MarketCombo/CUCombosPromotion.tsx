import React from 'react';
import {
  Box,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Theme,
  Typography,
  Button as ButtonMUI
} from '@mui/material';
import { makeStyles, styled } from '@mui/styles';
import { useHistory, useRouteMatch } from 'react-router-dom';
import Button from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { FieldArray, FormikProvider, useFormik } from 'formik';
import * as yup from 'yup';
import moment from 'moment';
import DialogAddProductFlashSale from 'src/components/Dialog/DialogAddProductFlashSale';
import { useSelector } from 'react-redux';
import TableProductCombosPromotion from './TableProductCombosPromotion';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import {
  createCombosPromotionApi,
  getDetailCombosPromotionApi,
  updateCombosPromotionApi
} from 'src/apis/socialMarketplace.api';
import EditIcon from '@mui/icons-material/Edit';
import { isEmpty } from 'lodash';
import DateTimePickerComponent from 'src/components/TimeDate/DateTimePickerComponent';
import NumericFormatCustom from 'src/components/Input/CurrencyTextField';

const CustomRadio = styled(Radio)({
  '&.MuiRadio-root.Mui-checked': {
    color: buttonColor.backgroundColor
  }
});

const CustomTextField = styled(TextField)(({ theme }: any) => ({
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: theme.palette.mode === 'dark' ? 'white' : 'none'
    },
    '&.Mui-focused fieldset': {
      borderColor: buttonColor.backgroundColor
    }
  }
}));

const useStyle = makeStyles((theme: Theme) => ({
  basicInformation: {
    padding: '24px',
    marginBottom: '20px',
    borderRadius: '10px',
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526',
    ...boxShadow
  },
  timeFrame: {
    width: '100%',
    paddingRight: '16px !important',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    fontSize: '14px !important'
  },
  buttonAction: {
    padding: '0 0 10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end'
  },
  tableComboType: {
    border: '1px solid #e5e5e5',
    borderRadius: '10px',
    margin: '10px 0'
  },
  headComboType: {
    padding: '20px 30px',
    borderBottom: '1px solid #e5e5e5',
    background: theme.palette.mode === 'dark' ? '#7a7a7a' : '#f6f6f6'
  },
  bodyComboType: {
    margin: '0px 30px !important',
    padding: '20px 0',
    borderTop: '1px solid #e5e5e5'
  },
  textEditFlashSale: {
    color: '#2673dd',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    '&:hover': {
      color: '#0046ab'
    }
  }
}));

type bundleDealType = 'percentage_off' | 'fixed_amount_off' | 'bundle_price';
interface valueType {
  name: string;
  purchase_limit: string | number;
  end_time: string;
  start_time: string;
  bundle_deal_type: bundleDealType;
}

export default function CUCombosPromotion(props) {
  const { setOpenSnackbar, setNoti } = props;
  const classes = useStyle();
  const history = useHistory();
  const match: any = useRouteMatch();
  const [canEdit, setCanEdit] = React.useState<any>(false);
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const [openDialogAddProduct, setOpenDialogAddProduct] = React.useState(false);
  const [listProductsSelected, setListProductsSelected] = React.useState<any>(
    []
  );
  const [isOpenDialogSubmit, setIsOpenDialogSubmit] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isLoadingCUCombo, setIsLoadingCUCombo] = React.useState(false);
  const [currentListProductsSelected, setCurrentListProductsSelected] =
    React.useState<any>([]);

  const [status, setStatus] = React.useState<any>(null);
  const now = new Date();
  const minDateTime = now.toISOString().slice(0, 16);

  const validationSchema = yup.object({
    name: yup
      .string()
      .required('Không được để trống ô')
      .max(25, 'Tối đa 25 ký tự'),
    purchase_limit: yup
      .number()
      .min(1, 'Vui lòng nhập số lớn hơn 0')
      .max(99999999, 'Vui lòng nhập số bé hơn 100,000,000')
      .required('Vui lòng nhập giới hạn số lần mua'),
    start_time: yup
      .date()
      .test(
        'is-after-current',
        'Vui lòng nhập thời gian bắt đầu sau ít nhất 1 giờ so với thời gian hiện tại.',
        function (value) {
          return moment(value).isAfter(moment().add(1, 'hour'));
        }
      )
      .required('Ngày bắt đầu là trường bắt buộc'),
    end_time: yup
      .date()
      .test(
        'is-after-start',
        'Chương trình phải kéo dài ít nhất là 1h kể từ khi bắt đầu',
        function (_, { from }: any) {
          //dùng moment tính số giờ của end_time trừ start_time
          const hourDifference = moment(from[0].value?.end_time).diff(
            moment(from[0].value?.start_time),
            'hours'
          );
          return hourDifference >= 1;
        }
      )
      .required('Ngày kết thúc là trường bắt buộc')
  });

  const validationSchemaPreferential = yup.object({
    preferential: yup.array().of(
      yup.object().shape({
        quantityProduct: yup
          .number()
          .required('Vui lòng nhập giá giảm')
          .min(2, 'Vui lòng nhập số lớn hơn (>=2)')
          .test(
            'quantityProduct',
            'Mức ưu đãi cao cần mua tối thiểu nhiều hơn mức ưu đãi thấp',
            (value, { path, from }: any) => {
              const index = parseInt(path?.match(/\d+/)[0]);

              if (index === 0) {
                return true;
              } else {
                if (
                  !value ||
                  value <=
                    from?.[1]?.value?.preferential?.[index - 1].quantityProduct
                ) {
                  return false;
                }
                return true;
              }
            }
          ),
        quantityDiscountPercentage: yup
          .number()
          .required('Vui lòng nhập % giảm giá')
          .min(1, 'Vui lòng nhập % giảm giá lớn hơn 0 và nhỏ hơn 100')
          .max(99, 'Vui lòng nhập % giảm giá lớn hơn 0 và nhỏ hơn 100')
          .test(
            'quantityDiscountPercentage',
            'Vui lòng nhập mức giảm giá lớn hơn',
            (value, { path, from }: any) => {
              const index = parseInt(path?.match(/\d+/)[0]);
              if (index === 0) {
                return true;
              } else {
                if (
                  !value ||
                  value <=
                    from?.[1]?.value?.preferential?.[index - 1]
                      .quantityDiscountPercentage
                ) {
                  return false;
                }
                return true;
              }
            }
          ),
        quantityDiscountAmount: yup
          .number()
          .required('Giá trị phải ít nhất 1.000')
          .min(1001, 'Giá trị phải ít nhất 1.000')
          .max(99999999, 'Giá đã vượt quá giá trị tối đa 100.000.000')
          .test(
            'quantityDiscountAmount',
            'Vui lòng nhập mức giảm giá lớn hơn',
            (value, { path, from }: any) => {
              const index = parseInt(path?.match(/\d+/)[0]);
              if (index === 0) {
                return true;
              } else {
                if (
                  !value ||
                  value <=
                    from?.[1]?.value?.preferential?.[index - 1]
                      .quantityDiscountAmount
                ) {
                  return false;
                }
                return true;
              }
            }
          ),
        quantitySpecialDiscount: yup
          .number()
          .required('Giá trị phải ít nhất 1.000')
          .min(1001, 'Giá trị phải ít nhất 1.000')
          .max(99999999, 'Giá đã vượt quá giá trị tối đa 100.000.000')
          .test(
            'quantitySpecialDiscount',
            'Vui lòng nhập mức giảm giá lớn hơn',
            (value, { path, from }: any) => {
              const index = parseInt(path?.match(/\d+/)[0]);
              if (index === 0) {
                return true;
              } else {
                if (
                  !value ||
                  value <=
                    from?.[1]?.value?.preferential?.[index - 1]
                      .quantitySpecialDiscount
                ) {
                  return false;
                }
                return true;
              }
            }
          )
      })
    )
  });

  const formik = useFormik<valueType>({
    initialValues: {
      name: '',
      purchase_limit: '',
      start_time: moment().add(2, 'hours').format('YYYY-MM-DDTHH:mm'),
      end_time: moment().add(3, 'hours').format('YYYY-MM-DDTHH:mm'),
      bundle_deal_type: 'percentage_off'
    },
    validationSchema: validationSchema,
    onSubmit: values => {}
  });

  const formikPreferential = useFormik<{ preferential: any }>({
    initialValues: {
      preferential: [
        {
          quantityProduct: '',
          quantityDiscountPercentage: '',
          quantityDiscountAmount: '',
          quantitySpecialDiscount: ''
        }
      ]
    },
    validationSchema: validationSchemaPreferential,
    onSubmit: () => {}
  });
  const preferentialErrors = formikPreferential?.errors?.preferential as any;

  const hasErrors = React.useMemo(() => {
    if (!formikPreferential.values.preferential?.[0]?.quantityProduct) {
      return true;
    }
    if (preferentialErrors && preferentialErrors.length > 0) {
      return !!preferentialErrors.find(item => {
        if (item.quantityProduct) {
          return true;
        }
        if (
          formik.values.bundle_deal_type === 'percentage_off' &&
          item.quantityDiscountPercentage
        ) {
          return true;
        } else if (
          formik.values.bundle_deal_type === 'fixed_amount_off' &&
          item.quantityDiscountAmount
        ) {
          return true;
        } else if (
          formik.values.bundle_deal_type === 'bundle_price' &&
          item.quantitySpecialDiscount
        ) {
          return true;
        }
        return false;
      });
    }
    return false;
  }, [preferentialErrors, formik.values.bundle_deal_type]);

  const handleKeyPress = event => {
    const charCode = event.which || event.keyCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  };
  const handlePaste = e => {
    e.preventDefault();
  };
  const handleSubmit = async (isSwitchAll = false) => {
    try {
      setIsLoadingCUCombo(true);
      const data = {
        page_id: productOwner.page_owner_id,
        name: formik.values.name,
        bundle_deal_type: formik.values.bundle_deal_type,
        purchase_limit: Number(formik.values.purchase_limit),
        start_time: moment(formik.values.start_time).format(
          'DD-MM-YYYY HH:mm:ss'
        ),
        end_time: moment(formik.values.end_time).format('DD-MM-YYYY HH:mm:ss'),
        tier_1: [
          formikPreferential.values.preferential[0].quantityProduct,
          formik.values.bundle_deal_type === 'percentage_off'
            ? formikPreferential.values.preferential[0]
                .quantityDiscountPercentage
            : formik.values.bundle_deal_type === 'fixed_amount_off'
            ? formikPreferential.values.preferential[0].quantityDiscountAmount
            : formikPreferential.values.preferential[0].quantitySpecialDiscount
        ],
        tier_2:
          formikPreferential.values.preferential.length > 1
            ? [
                formikPreferential.values.preferential[1].quantityProduct,
                formik.values.bundle_deal_type === 'percentage_off'
                  ? formikPreferential.values.preferential[1]
                      .quantityDiscountPercentage
                  : formik.values.bundle_deal_type === 'fixed_amount_off'
                  ? formikPreferential.values.preferential[1]
                      .quantityDiscountAmount
                  : formikPreferential.values.preferential[1]
                      .quantitySpecialDiscount
              ]
            : [],
        tier_3:
          formikPreferential.values.preferential.length > 2
            ? [
                formikPreferential.values.preferential[2].quantityProduct,
                formik.values.bundle_deal_type === 'percentage_off'
                  ? formikPreferential.values.preferential[2]
                      .quantityDiscountPercentage
                  : formik.values.bundle_deal_type === 'fixed_amount_off'
                  ? formikPreferential.values.preferential[2]
                      .quantityDiscountAmount
                  : formikPreferential.values.preferential[2]
                      .quantitySpecialDiscount
              ]
            : [],
        product_ids: isSwitchAll
          ? currentListProductsSelected.map(product => Number(product.id))
          : currentListProductsSelected
              .filter(currProduct => currProduct.isSwitch)
              .map(product => Number(product.id))
      };
      let res;
      if (match.params.id === 'create') {
        res = await createCombosPromotionApi(data);
      } else {
        res = await updateCombosPromotionApi(match.params.id, data);
      }

      if (res.status === 200) {
        setNoti({
          code: 200,
          message: 'Tạo combo khuyến mãi thành công'
        });
        history.push(
          `/marketplace/shop/combos_promotion?page_id=${productOwner.page_owner_id}&page=1&limit=5&status=all`
        );
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error.response?.data?.error || 'Tạo combo khuyến mãi thất bại'
      });
    } finally {
      setIsLoadingCUCombo(false);
      setOpenSnackbar(true);
    }
  };

  const fetchDetailCombo = async id => {
    try {
      setIsLoading(true);
      const res = await getDetailCombosPromotionApi(id);
      if (res.status === 200) {
        setStatus(() => res.data.status);
        setCurrentListProductsSelected(() =>
          res.data?.products.map(product => ({
            ...product,
            isSwitch: true
          }))
        );
        setListProductsSelected(() => res.data?.products);
        formik.setFieldValue('purchase_limit', res.data?.purchase_limit);
        formik.setFieldValue('name', res.data?.name);
        formik.setFieldValue('bundle_deal_type', res.data?.bundle_deal_type);
        formik.setFieldValue(
          'start_time',
          moment(res.data?.start_time).format('YYYY-MM-DDTHH:mm')
        );
        formik.setFieldValue(
          'end_time',
          moment(res.data?.end_time).format('YYYY-MM-DDTHH:mm')
        );
        //apply mức ưu đãi vào giá trị của formikPreferential
        for (let i = 1; i <= 3; i++) {
          if (res.data?.[`tier_${i}`]?.length > 0) {
            formikPreferential.setFieldValue(
              `preferential[${i - 1}].quantityProduct`,
              res.data?.[`tier_${i}`]?.[0]
            );
            formikPreferential.setFieldValue(
              `preferential[${i - 1}].[${
                res.data?.bundle_deal_type === 'percentage_off'
                  ? 'quantityDiscountPercentage'
                  : res.data?.bundle_deal_type === 'fixed_amount_off'
                  ? 'quantityDiscountAmount'
                  : 'quantitySpecialDiscount'
              }]`,
              res.data?.[`tier_${i}`]?.[1]
            );
          }
        }
      }
    } catch (error: any) {
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (listProductsSelected?.length > currentListProductsSelected.length) {
      setCurrentListProductsSelected(prevList =>
        listProductsSelected.map(product => ({
          ...product,
          isSwitch: true
        }))
      );
    }
  }, [listProductsSelected, currentListProductsSelected.length]);

  const renderTableCreateComboType = type => {
    return (
      <FormikProvider value={formikPreferential}>
        <FieldArray
          name="preferential"
          render={arrayHelpers => (
            <Grid container className={classes.tableComboType}>
              <Grid item container sm={12} className={classes.headComboType}>
                <Grid item sm={3}>
                  Mức ưu đãi
                </Grid>
                <Grid item sm={6}></Grid>
                <Grid item sm={3} textAlign={'center'}>
                  Thao tác
                </Grid>
              </Grid>
              {formikPreferential.values.preferential.map((_, index) => (
                <Grid
                  item
                  container
                  sm={12}
                  spacing={1}
                  display={'flex'}
                  alignItems={'center'}
                  className={classes.bodyComboType}
                  sx={{
                    borderTop: index === 0 ? 'none' : '1px solid #e5e5e5'
                  }}
                  key={index}
                >
                  <Grid item sm={1} textAlign={'center'}>
                    {index + 1}
                  </Grid>
                  <Grid item sm={1} textAlign={'center'}>
                    Mua
                  </Grid>
                  <Grid item sm={1} textAlign={'center'}>
                    <CustomTextField
                      id={`preferential[${index}].quantityProduct`}
                      name={`preferential[${index}].quantityProduct`}
                      value={
                        formikPreferential.values.preferential[index]
                          .quantityProduct
                      }
                      onChange={formikPreferential.handleChange}
                      onBlur={formikPreferential.handleBlur}
                      disabled={!canEdit}
                      onKeyPress={handleKeyPress}
                      onPaste={handlePaste}
                      size="small"
                      error={
                        formikPreferential.touched.preferential?.[index]
                          ?.quantityProduct &&
                        Boolean(
                          formikPreferential.errors.preferential?.[index]
                            ?.quantityProduct
                        )
                      }
                    />
                  </Grid>
                  <Grid item sm={3} textAlign={'center'}>
                    {`sản phẩm ${
                      type === 'bundle_price' ? 'chỉ với giá' : 'để được giảm'
                    }`}
                  </Grid>

                  <Grid item sm={3} textAlign={'center'}>
                    <CustomTextField
                      id={
                        type === 'percentage_off'
                          ? `preferential[${index}].quantityDiscountPercentage`
                          : type === 'fixed_amount_off'
                          ? `preferential[${index}].quantityDiscountAmount`
                          : `preferential[${index}].quantitySpecialDiscount`
                      }
                      name={
                        type === 'percentage_off'
                          ? `preferential[${index}].quantityDiscountPercentage`
                          : type === 'fixed_amount_off'
                          ? `preferential[${index}].quantityDiscountAmount`
                          : `preferential[${index}].quantitySpecialDiscount`
                      }
                      value={
                        formikPreferential.values.preferential[index]?.[
                          type === 'percentage_off'
                            ? 'quantityDiscountPercentage'
                            : type === 'fixed_amount_off'
                            ? 'quantityDiscountAmount'
                            : 'quantitySpecialDiscount'
                        ]
                      }
                      InputProps={
                        type === 'percentage_off'
                          ? {
                              endAdornment: (
                                <InputAdornment position="start">
                                  <Typography
                                    style={{
                                      borderLeft: '1px solid #ccc',
                                      paddingLeft: '6px',
                                      fontSize: '10px'
                                    }}
                                  >
                                    % GIẢM
                                  </Typography>
                                </InputAdornment>
                              )
                            }
                          : {
                              startAdornment: (
                                <InputAdornment position="start">
                                  <Typography
                                    style={{
                                      borderRight: '1px solid #ccc',
                                      paddingRight: '6px',
                                      fontSize: '10px'
                                    }}
                                  >
                                    đ
                                  </Typography>
                                </InputAdornment>
                              ),
                              inputComponent: NumericFormatCustom as any
                            }
                      }
                      size="small"
                      onChange={formikPreferential.handleChange}
                      onBlur={formikPreferential.handleBlur}
                      onKeyPress={handleKeyPress}
                      onPaste={handlePaste}
                      disabled={!canEdit}
                      error={
                        formikPreferential.touched.preferential?.[index]?.[
                          type === 'percentage_off'
                            ? 'quantityDiscountPercentage'
                            : type === 'fixed_amount_off'
                            ? 'quantityDiscountAmount'
                            : 'quantitySpecialDiscount'
                        ] &&
                        Boolean(
                          formikPreferential.errors.preferential?.[index]?.[
                            type === 'percentage_off'
                              ? 'quantityDiscountPercentage'
                              : type === 'fixed_amount_off'
                              ? 'quantityDiscountAmount'
                              : 'quantitySpecialDiscount'
                          ]
                        )
                      }
                    />
                  </Grid>
                  <Grid item sm={3} textAlign={'center'}>
                    <IconButton
                      aria-label="delete"
                      disabled={!canEdit}
                      onClick={() => arrayHelpers.remove(index)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Grid>
                  <Grid item sm={1}></Grid>
                  <Grid item sm={5}>
                    <FormHelperText
                      id={`preferential[${index}].quantityProduct-error`}
                      error={
                        formikPreferential.touched.preferential?.[index]
                          ?.quantityProduct &&
                        Boolean(
                          formikPreferential.errors.preferential?.[index]
                            ?.quantityProduct
                        )
                      }
                    >
                      {formikPreferential.touched.preferential?.[index]
                        ?.quantityProduct &&
                        formikPreferential.errors.preferential?.[index]
                          ?.quantityProduct}
                    </FormHelperText>
                  </Grid>
                  <Grid item sm={5}>
                    <FormHelperText
                      id={
                        type === 'percentage_off'
                          ? `preferential[${index}].quantityDiscountPercentage-error`
                          : type === 'fixed_amount_off'
                          ? `preferential[${index}].quantityDiscountAmount-error`
                          : `preferential[${index}].quantitySpecialDiscount-error`
                      }
                      error={
                        formikPreferential.touched.preferential?.[index]?.[
                          type === 'percentage_off'
                            ? 'quantityDiscountPercentage'
                            : type === 'fixed_amount_off'
                            ? 'quantityDiscountAmount'
                            : 'quantitySpecialDiscount'
                        ] &&
                        Boolean(
                          formikPreferential.errors.preferential?.[index]?.[
                            type === 'percentage_off'
                              ? 'quantityDiscountPercentage'
                              : type === 'fixed_amount_off'
                              ? 'quantityDiscountAmount'
                              : 'quantitySpecialDiscount'
                          ]
                        )
                      }
                      sx={{ textAlign: 'left' }}
                    >
                      {formikPreferential.touched.preferential?.[index]?.[
                        type === 'percentage_off'
                          ? 'quantityDiscountPercentage'
                          : type === 'fixed_amount_off'
                          ? 'quantityDiscountAmount'
                          : 'quantitySpecialDiscount'
                      ] &&
                        formikPreferential.errors.preferential?.[index]?.[
                          type === 'percentage_off'
                            ? 'quantityDiscountPercentage'
                            : type === 'fixed_amount_off'
                            ? 'quantityDiscountAmount'
                            : 'quantitySpecialDiscount'
                        ]}
                    </FormHelperText>
                  </Grid>
                </Grid>
              ))}
              <Grid item sm={12} className={classes.bodyComboType}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '150px',
                    cursor:
                      formikPreferential.values.preferential?.length < 3 &&
                      !!canEdit
                        ? 'pointer'
                        : 'no-drop'
                  }}
                  onClick={() => {
                    if (
                      formikPreferential.values.preferential?.length < 3 &&
                      !!canEdit
                    ) {
                      arrayHelpers.push({
                        quantityDiscountPercentage: '',
                        quantityProduct: '',
                        quantityDiscountAmount: '',
                        quantitySpecialDiscount: ''
                      });
                    }
                  }}
                >
                  <AddIcon fontSize="small" />
                  <Typography
                    sx={{
                      color:
                        formikPreferential.values.preferential?.length < 3 &&
                        !!canEdit
                          ? buttonColor.backgroundColor
                          : '#ccc'
                    }}
                  >
                    Thêm mức ưu đãi
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          )}
        />
      </FormikProvider>
    );
  };

  React.useEffect(() => {
    if (match.params.id !== 'create') {
      fetchDetailCombo(match.params.id);
      setCanEdit(false);
    } else {
      setCanEdit(true);
    }
  }, [match.params.id]);

  React.useEffect(() => {
    formik.setFieldTouched('end_time', true);
  }, []);

  return (
    <>
      {isLoading ? (
        <Box
          display={'flex'}
          alignItems={'center'}
          justifyContent={'center'}
          marginTop={'30px'}
        >
          <CircularProgress color="inherit" />
        </Box>
      ) : (
        <Box>
          <Typography fontSize={22} fontWeight={500} sx={{ padding: '20px 0' }}>
            <Box
              display={'flex'}
              alignItems={'center'}
              justifyContent={'space-between'}
            >
              <Box display={'flex'} alignItems={'center'}>
                {match.params.id === 'create'
                  ? ' Tạo Combo Khuyến Mãi mới'
                  : ' Chi tiết Combo Khuyến Mãi'}
                {status ? (
                  <Chip
                    label={
                      status === 'upcoming'
                        ? 'Sắp diễn ra'
                        : status === 'now'
                        ? 'Đang diễn ra'
                        : status === 'past'
                        ? 'Đã kết thúc'
                        : null
                    }
                    size="small"
                    color={
                      status === 'upcoming'
                        ? 'primary'
                        : status === 'now'
                        ? 'warning'
                        : 'error'
                    }
                    sx={{ marginLeft: 2, paddingY: 1 }}
                  />
                ) : null}
              </Box>
              <Box>
                {status === 'upcoming' && !canEdit && (
                  <Typography
                    fontSize="14px"
                    fontWeight={500}
                    className={classes.textEditFlashSale}
                    onClick={() => setCanEdit(true)}
                  >
                    <EditIcon fontSize="small" />
                    Chỉnh sửa Combo khuyến mãi
                  </Typography>
                )}
              </Box>
            </Box>
          </Typography>
          <Box className={classes.basicInformation}>
            <Typography fontSize="18px" fontWeight={500}>
              Thông tin cơ bản
            </Typography>
            <Grid container marginTop={'24px'} spacing={5}>
              <Grid
                item
                container
                sm={12}
                display={'flex'}
                alignItems={'center'}
              >
                <Grid item sm={2}>
                  <Typography className={classes.timeFrame}>
                    Tên Combo Khuyến Mãi
                  </Typography>
                </Grid>
                <Grid item sm={10}>
                  <CustomTextField
                    id="name"
                    name="name"
                    size="small"
                    type=""
                    fullWidth
                    disabled={!canEdit}
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                  />
                </Grid>
                <Grid item sm={2}></Grid>
                <Grid item sm={10}>
                  <FormHelperText id="name-error-1">
                    Tên của Combo Khuyến Mãi này sẽ không được hiển thị cho
                    người mua
                  </FormHelperText>
                  <FormHelperText
                    id="name-error-2"
                    error={formik.touched.name && Boolean(formik.errors.name)}
                  >
                    {formik.touched.name && formik.errors.name}
                  </FormHelperText>
                </Grid>
              </Grid>
              <Grid
                item
                container
                sm={12}
                display={'flex'}
                alignItems={'center'}
              >
                <Grid item sm={2}>
                  <Typography className={classes.timeFrame}>
                    Thời gian chạy Combo
                  </Typography>
                </Grid>
                <Grid item sm={3}>
                  <DateTimePickerComponent
                    dateTime={formik.values.start_time}
                    error={!!formik.errors.start_time}
                    field="start_time"
                    formik={formik}
                    disabled={!canEdit}
                  />
                </Grid>
                <Grid item sm={2} textAlign={'center'}>
                  <i className="fa-solid fa-dash"></i>
                </Grid>
                <Grid item sm={3}>
                  <DateTimePickerComponent
                    dateTime={formik.values.end_time}
                    error={!!formik.errors.end_time}
                    field="end_time"
                    formik={formik}
                    disabled={!canEdit}
                  />
                </Grid>
                <Grid item sm={2}></Grid>
                <Grid item sm={2}></Grid>
                <Grid item sm={5}>
                  <FormHelperText
                    id="start_time-error"
                    error={Boolean(formik.errors.start_time)}
                  >
                    {formik.errors.start_time}
                  </FormHelperText>
                </Grid>
                <Grid item sm={5}>
                  <FormHelperText
                    id="end_time-error"
                    error={Boolean(formik.errors.end_time)}
                  >
                    {formik.errors.end_time}
                  </FormHelperText>
                </Grid>
              </Grid>
              <Grid
                item
                container
                sm={12}
                display={'flex'}
                alignItems={'flex-start'}
              >
                <Grid item sm={2} marginTop={'8px'}>
                  <Typography className={classes.timeFrame}>
                    Loại Combo
                  </Typography>
                </Grid>
                <Grid item sm={10}>
                  <FormControl fullWidth>
                    <RadioGroup
                      name="bundle_deal_type"
                      value={formik.values.bundle_deal_type}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    >
                      {[
                        'percentage_off',
                        'fixed_amount_off',
                        'bundle_price'
                      ].map(item => (
                        <>
                          <FormControlLabel
                            disabled={!canEdit}
                            value={item}
                            control={<CustomRadio />}
                            label={
                              item === 'percentage_off'
                                ? 'Giảm giá theo %'
                                : item === 'fixed_amount_off'
                                ? 'Giảm giá theo số tiền'
                                : 'Giảm giá đặc biệt'
                            }
                          />
                          {formik.values.bundle_deal_type === item &&
                            renderTableCreateComboType(item)}
                        </>
                      ))}
                    </RadioGroup>
                  </FormControl>
                </Grid>
              </Grid>
              <Grid
                item
                container
                sm={12}
                display={'flex'}
                alignItems={'center'}
              >
                <Grid item sm={2}>
                  <Typography className={classes.timeFrame}>
                    Giới hạn đặt hàng
                  </Typography>
                </Grid>
                <Grid item sm={10}>
                  <CustomTextField
                    id="purchase_limit"
                    name="purchase_limit"
                    size="small"
                    fullWidth
                    value={formik.values.purchase_limit}
                    onChange={formik.handleChange}
                    onKeyPress={handleKeyPress}
                    onPaste={handlePaste}
                    onBlur={formik.handleBlur}
                    disabled={!canEdit}
                    error={
                      formik.touched.purchase_limit &&
                      Boolean(formik.errors.purchase_limit)
                    }
                    placeholder="Nhập giới hạn đặt hàng"
                  />
                </Grid>
                <Grid item sm={2}></Grid>
                <Grid item sm={10}>
                  <FormHelperText id="purchase_limit-error-1">
                    Số lượng Combo Khuyến Mãi tối đa mà một người mua có thể đặt
                  </FormHelperText>
                  <FormHelperText
                    error={
                      formik.touched.purchase_limit &&
                      Boolean(formik.errors.purchase_limit)
                    }
                    id="purchase_limit-error-2"
                  >
                    {formik.touched.purchase_limit &&
                      formik.errors.purchase_limit}
                  </FormHelperText>
                </Grid>
              </Grid>
            </Grid>
          </Box>

          <Box className={classes.basicInformation}>
            <Typography fontSize={18} fontWeight={500}>
              Sản phẩm của Combo Khuyến Mãi
            </Typography>
            {listProductsSelected.length > 0 ? (
              <>
                <Typography fontSize={16} color="#999" m={'8px 0'}>
                  Các sản phẩm trong Combo Khuyến Mãi cần có cùng một kênh vận
                  chuyển
                </Typography>
                <Typography fontSize={16} color="#999" m={'8px 0'}>
                  Có tất cả {listProductsSelected?.length} sản phẩm
                </Typography>
              </>
            ) : (
              <Typography fontSize={14} color="#999" m={'8px 0'}>
                Vui lòng thêm sản phẩm vào Combo Khuyến Mãi.
              </Typography>
            )}
            {!!canEdit && (
              <Button
                icon={<i className="fa-light fa-plus"></i>}
                label={
                  <Typography fontSize="14px" fontWeight={500}>
                    Thêm sản phẩm
                  </Typography>
                }
                style={{
                  width: '150px',
                  height: '40px',
                  color: 'button.custom.color'
                }}
                action={() => {
                  setOpenDialogAddProduct(true);
                }}
              />
            )}

            {listProductsSelected.length > 0 ? (
              <TableProductCombosPromotion
                listProductsSelected={listProductsSelected}
                setListProductsSelected={setListProductsSelected}
                currentListProductsSelected={currentListProductsSelected}
                setCurrentListProductsSelected={setCurrentListProductsSelected}
                canEdit={canEdit}
              />
            ) : null}
          </Box>
          {!!canEdit && (
            <Box className={classes.buttonAction}>
              <Stack direction="row" spacing={2}>
                <ButtonInherit
                  action={() =>
                    history.push(
                      `/marketplace/shop/combos_promotion?page_id=${productOwner.page_owner_id}&page=1&limit=5&status=all`
                    )
                  }
                  style={{
                    width: '80px',
                    height: '40px'
                  }}
                  label="Huỷ"
                />
                <ButtonInherit
                  action={() => {
                    if (
                      currentListProductsSelected.every(item => !item.isSwitch)
                    ) {
                      setIsOpenDialogSubmit(true);
                      return;
                    } else {
                      handleSubmit();
                    }
                  }}
                  disabled={
                    listProductsSelected.length === 0 || //kiểm tra đã chọn sản phẩm chưa
                    !isEmpty(formik.errors) || //kiểm tra formik có lỗi không
                    hasErrors ||
                    !canEdit
                  }
                  style={{
                    width: '120px',
                    height: '40px'
                  }}
                  color={buttonColor.backgroundColor}
                  label={match.params.id === 'create' ? 'Xác nhận' : 'Cập nhật'}
                  loading={isLoadingCUCombo}
                />
              </Stack>
            </Box>
          )}
          {openDialogAddProduct && (
            <DialogAddProductFlashSale
              open={openDialogAddProduct}
              handleClose={() => {
                setOpenDialogAddProduct(false);
              }}
              listProductsSelected={listProductsSelected}
              setListProductsSelected={setListProductsSelected}
              maxQuantity={20}
              paramProps={{
                start_date: moment(formik.values?.start_time).format(
                  'HH:mm DD-MM-YYYY'
                ),
                due_date: moment(formik.values?.end_time).format(
                  'HH:mm DD-MM-YYYY'
                ),
                except_products: true
              }}
            />
          )}
          {isOpenDialogSubmit && (
            <Dialog
              open={isOpenDialogSubmit}
              onClose={() => setIsOpenDialogSubmit(false)}
            >
              <DialogTitle>Bạn chưa kích hoạt sản phẩm nào</DialogTitle>
              <DialogContent>
                <Typography style={{ fontSize: 15 }}>
                  Bạn có muốn tiếp tục tạo combo khi chưa kích hoạt sản phẩm nào
                  không?
                </Typography>
              </DialogContent>
              <DialogActions>
                <ButtonMUI
                  onClick={() => setIsOpenDialogSubmit(false)}
                  style={{
                    textTransform: 'none',
                    color: buttonColor.backgroundColor
                  }}
                >
                  Hủy
                </ButtonMUI>
                <ButtonInherit
                  action={() => {
                    setIsOpenDialogSubmit(false);
                    handleSubmit(true);
                  }}
                  color={buttonColor.backgroundColor}
                  style={{ fontSize: '14px' }}
                  label={'Tiếp tục'}
                />
                <ButtonInherit
                  action={() => {
                    setIsOpenDialogSubmit(false);
                    handleSubmit();
                  }}
                  color={buttonColor.backgroundColor}
                  style={{ fontSize: '14px' }}
                  label={'Kích hoạt tất cả'}
                />
              </DialogActions>
            </Dialog>
          )}
        </Box>
      )}
    </>
  );
}
