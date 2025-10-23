import {
  Box,
  CardMedia,
  Checkbox,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  Stack,
  Switch,
  TextField,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { CSSProperties, makeStyles, styled } from '@mui/styles';
import React from 'react';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DeleteIcon from '@mui/icons-material/Delete';
import { buttonColor, lineClamp, boxShadow } from 'src/constants/styles';
import { handlePrice } from 'src/helpers/string';
import * as yup from 'yup';
import Button from 'src/components/Button/Button';
import DialogAddProductFlashSale from 'src/components/Dialog/DialogAddProductFlashSale';
import {
  FieldArray,
  FormikProvider,
  useFormik,
  setNestedObjectValues
} from 'formik';
import { useTheme } from '@mui/material/styles';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import { useHistory } from 'react-router-dom';
import {
  createShopProgramApi,
  updateShopProgramApi
} from 'src/apis/socialMarketplace.api';
import moment from 'moment';
import NumericFormatCustom from 'src/components/Input/CurrencyTextField';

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
const useStyles = makeStyles((theme: Theme) => ({
  basicInformation: {
    padding: '24px',
    marginBottom: '20px',
    borderRadius: '10px',
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526',
    ...boxShadow
  },
  detailBatch: {
    margin: '16px auto',
    padding: '16px',
    background: ' #f6f6f6',
    border: '1px solid #e5e5e5',
    borderRadius: '10px'
  },
  flexCenter: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  wideColum: {
    width: '120px',
    padding: '2px !important'
  },
  lineClamp: {
    ...(lineClamp(2) as any)
  },
  textHeadCell: {
    color: theme.palette.mode === 'dark' ? '#fff' : '#666',
    fontSize: '14px !important',
    fontWeight: '500 !important'
  },
  subTextHeadCell: {
    color: theme.palette.mode === 'dark' ? '#eaeaea' : '#999',
    fontSize: '12px !important',
    fontWeight: '500 !important'
  },
  buttonAction: {
    padding: '0 0 10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end'
  }
}));
interface HeadCell {
  id: number;
  title: string;
  sm: number;
  xs: number;
  align?: 'center' | 'left' | 'right';
  display?: 'block' | 'none' | 'flex';
}
const TableProductShopProgram = props => {
  const classes = useStyles();
  const theme = useTheme();
  const history = useHistory();
  const ArrayHelperRef: any = React.useRef();
  const {
    listProductsSelected,
    setListProductsSelected,
    formik,
    productOwner,
    setOpenSnackbar,
    setNoti,
    match,
    canEdit
  } = props;
  const [openDialogAddProduct, setOpenDialogAddProduct] = React.useState(false);
  const [productsSelected, setProductSelected] = React.useState<any>([]);
  const [openDialogConfirmDeleteSelected, setOpenDialogConfirmDeleteSelected] =
    React.useState<any>(false);
  const [isLoadingSubmit, setIsLoadingSubmit] = React.useState(false);
  const validationSchemaProduct = yup.object({
    products: yup.array().of(
      yup.object({
        purchase_limit: yup
          .number()
          .test(
            'invalidPurchaseLimit',
            'Giới hạn đặt hàng không hợp lệ',
            function (purchase_limit: number | undefined | null) {
              if (!purchase_limit) return true;
              if (purchase_limit < 1 || purchase_limit > 10000000)
                return this.createError({
                  message: `Giới hạn đặt hàng phải lớn hơn 1 và nhỏ hơn 10000000 sản phẩm.`
                });

              const { product_variants } = this.parent;
              if (
                !Array.isArray(product_variants) ||
                product_variants.length === 0
              ) {
                return true;
              }

              const minPromotionalQuantity = product_variants.reduce(
                (min, variant) =>
                  typeof variant.promotionalProductQuantity === 'number'
                    ? Math.min(min, variant.promotionalProductQuantity)
                    : min,
                Infinity
              );

              if (purchase_limit > minPromotionalQuantity) {
                return this.createError({
                  message: `Giới hạn tối đa ${minPromotionalQuantity} sản phẩm.`
                });
              }
              return true;
            }
          )
          .nullable(),

        product_variants: yup.array().of(
          yup.object({
            discount: yup
              .number()
              .required('Không được để trống ô')
              .min(1000, 'Giá thấp nhất nên là 1000đ')
              .test(
                'invalidDiscount',
                'Giá không hợp lệ',
                function (discount: number | undefined, context) {
                  if (discount === undefined) return false;
                  const { price } = context.parent;
                  return discount < price;
                }
              ),
            promotionalProductQuantity: yup
              .number()
              .required('Không được để trống ô')
              .min(
                1,
                'Vui lòng cài đặt số lượng sản phẩm khuyến mãi lớn hơn 0.'
              )
              .test(
                'invalidPromotionalProductQuantity',
                'Số lượng sản phẩm khuyến mãi phải nhỏ hơn tồn kho hiện tại.',
                function (
                  promotionalProductQuantity: number | undefined,
                  context
                ) {
                  if (promotionalProductQuantity === undefined) return false;
                  const { inventory_quantity } = context.parent;
                  return promotionalProductQuantity <= inventory_quantity;
                }
              ),
            promotion: yup
              .number()
              .required('Không được để trống!')
              .min(1, 'Giá trị phải lớn hơn hoặc bằng 1')
              .max(95, 'Giá trị phải nhỏ hơn hoặc bằng 95')
              .nullable()
          })
        )
      })
    )
  });
  const validationSchemaAll = yup.object().shape({
    valuePromotion: yup
      .number()
      .min(1, 'Giá trị phải lớn hơn hoặc bằng 1')
      .max(95, 'Giá trị phải nhỏ hơn hoặc bằng 95')
      .nullable(),
    valuePromotionalProductQuantity: yup
      .number()
      .min(1, 'Vui lòng nhập vào giá trị giữa 1 và 100000')
      .max(10000000, 'Vui lòng nhập vào giá trị giữa 1 và 1000')
      .nullable(),
    valueOrderLimit: yup
      .number()
      .min(1, 'Vui lòng nhập vào giá trị giữa 1 và 100000')
      .max(100000, 'Vui lòng nhập vào giá trị giữa 1 và 100000')
      .nullable()
  });
  const formikAll = useFormik({
    initialValues: {
      valuePromotion: '',
      valuePromotionalProductQuantity: '',
      valueOrderLimit: ''
    },
    validationSchema: validationSchemaAll,
    onSubmit: () => {
      handleUpdateAll();
    }
  });
  const formikProduct = useFormik<{ products: any }>({
    initialValues: {
      products: [] as any
    },
    validationSchema: validationSchemaProduct,
    onSubmit: values => {}
  });

  const headCell: readonly HeadCell[] = [
    {
      id: 1,
      title: 'Tên sản phẩm',
      sm: !canEdit ? 18 : 10,
      xs: 10
    },
    {
      id: 2,
      title: 'Giá gốc',
      sm: 10,
      xs: 10,
      align: 'center'
    },
    {
      id: 3,
      title: 'Giá sau giảm',
      sm: 17,
      xs: 10,
      align: 'center'
    },
    {
      id: 4,
      title: 'Giảm giá',
      sm: 10,
      xs: 10,
      align: 'center'
    },

    {
      id: 5,
      title: 'Số lượng sản phẩm khuyến mãi',
      sm: 11,
      xs: 10,
      align: 'center'
    },
    {
      id: 6,
      title: 'Kho hàng',
      sm: 10,
      xs: 10,
      align: 'center'
    },
    {
      id: 7,
      title: 'Giới hạn đặt hàng',
      sm: 15,
      xs: 10,
      align: 'center'
    },
    {
      id: 8,
      title: 'Bật/Tắt',
      sm: 5,
      xs: 10,
      align: 'center'
    },
    {
      id: 9,
      title: 'Thao tác',
      sm: 8,
      xs: 10,
      align: 'center',
      display: !canEdit ? 'none' : 'block'
    }
  ];

  const handleCheckProduct = (event, id) => {
    if (event.target.checked) {
      setProductSelected(() => [...productsSelected, id]);
      return;
    }
    setProductSelected(() =>
      productsSelected.filter(product => product !== id)
    );
  };

  const handleChangeAll = event => {
    if (event.target.checked) {
      setProductSelected(() => listProductsSelected.map(product => product.id));
      return;
    }
    setProductSelected(() => []);
  };
  const handleUpdateAll = () => {
    const updatedListProduct = formikProduct.values.products.map(el => {
      if (
        productsSelected.length === 0 || // kiểm tra khi không có product nào được chọn hoặc
        (productsSelected.length > 0 && // có product được chọn và id product có trong mảng mới thực hiện update
          productsSelected.find(product => product === el.id))
      ) {
        return {
          ...el,
          purchase_limit: formikAll.values?.valueOrderLimit
            ? formikAll.values?.valueOrderLimit
            : el?.purchase_limit,
          product_variants: el.product_variants?.map(variant => {
            if (!variant.isSwitch) {
              // khi chưa switch mới cập nhật được
              const newPromotion =
                formikAll.values.valuePromotion || variant?.promotion;
              const newDiscount = formikAll.values.valuePromotion
                ? ((100 - Number(newPromotion)) * Number(variant?.price)) / 100
                : variant?.discount;
              const newPromotionalProductQuantity =
                formikAll.values?.valuePromotionalProductQuantity ||
                variant?.promotionalProductQuantity;
              if (
                formikAll.values.valuePromotion &&
                formikAll.values?.valuePromotionalProductQuantity
              ) {
                return {
                  ...variant,
                  promotionalProductQuantity: newPromotionalProductQuantity,
                  promotion: newPromotion,
                  discount: newDiscount
                };
              } else if (formikAll.values.valuePromotion) {
                return {
                  ...variant,
                  promotion: newPromotion,
                  discount: newDiscount
                };
              } else if (formikAll.values?.valuePromotionalProductQuantity) {
                return {
                  ...variant,
                  promotionalProductQuantity: newPromotionalProductQuantity
                };
              } else {
                return variant;
              }
            }
            return variant;
          })
        };
      } else {
        return el;
      }
    });

    formikProduct.setValues({
      products: updatedListProduct
    });
    //set Touched cho những giá trị được cập nhật
    formikProduct.setTouched(
      setNestedObjectValues(
        {
          products: updatedListProduct
        },
        true
      )
    );
  };

  const handleDeteteProductSelected = () => {
    let tg = 0;
    formikProduct.values?.products?.forEach((el, index) => {
      if (!!productsSelected.find(id => id === el.id)) {
        ArrayHelperRef.current.remove(index - tg);
        tg++;
      }
    });
    setListProductsSelected(() =>
      listProductsSelected.filter(
        product => !productsSelected.find(id => id === product.id)
      )
    );
    setProductSelected([]);
    setOpenDialogConfirmDeleteSelected(false);
  };
  const createShopProgram = async () => {
    try {
      setIsLoadingSubmit(true);
      const data = {
        campaign: {
          title: formik.values?.title,
          page_id: productOwner.page_owner_id,
          start_date: moment(formik.values?.start_date).format(
            'HH:mm DD/MM/YYYY'
          ),
          due_date: moment(formik.values?.due_date).format('HH:mm DD/MM/YYYY')
        },
        campaign_product_variants_attributes: formikProduct.values?.products
          ?.flatMap(product => product.product_variants)
          ?.map(variant => ({
            product_variant_id: Number(variant.id),
            campaign_price: Number(variant.discount),
            campaign_quantity: Number(variant.promotionalProductQuantity),
            active: !variant.isSwitch
          })),
        campaign_products_attributes: formikProduct.values?.products?.map(
          product => ({
            product_id: Number(product.id),
            purchase_limit: product.purchase_limit
              ? Number(product.purchase_limit)
              : null
          })
        )
      };
      let res;
      if (match.params.id === 'create') {
        res = await createShopProgramApi(data);
      } else {
        res = await updateShopProgramApi(match.params.id, data);
      }
      if (res.status === 200) {
        setNoti({
          code: 200,
          message:
            match.params.id === 'create'
              ? 'Tạo chương trình của shop thành công'
              : 'Cập nhật chương trình của shop thành công'
        });
        history.push(
          `/marketplace/shop/shop_program?page_id=${productOwner.page_owner_id}&page=1&limit=5&status=all`
        );
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message:
          match.params.id === 'create'
            ? error.response?.data?.error ||
              'Tạo chương trình của shop thất bại'
            : error.response?.data?.error ||
              'Cập nhật chương trình của shop thất bại'
      });
    } finally {
      setIsLoadingSubmit(false);
      setOpenSnackbar(true);
    }
  };
  const handleSubmit = async () => {
    if (Object.keys(formik.errors).length > 0) {
      formik.handleSubmit();
    }
    if (isErrorFormikProduct) {
      const validationErrors = await formikProduct.validateForm();
      if (Object.keys(validationErrors).length > 0) {
        formikProduct.setTouched(setNestedObjectValues(validationErrors, true));
        return;
      }
    }
    if (!isErrorFormikProduct && Object.keys(formik.errors).length === 0) {
      createShopProgram();
    }
  };
  const isErrorFormikProduct = React.useMemo(() => {
    let isError = false;
    formikProduct.values.products?.forEach((product, index) => {
      if (formikProduct.errors?.products?.[index]?.purchase_limit) {
        isError = true;
        return;
      }
      product?.product_variants?.forEach((variant, indexVariant) => {
        if (!variant.isSwitch) {
          if (
            formikProduct.errors?.products?.[index]?.product_variants?.[
              indexVariant
            ]?.discount
          ) {
            isError = true;
            return;
          }
          if (
            formikProduct.errors?.products?.[index]?.product_variants?.[
              indexVariant
            ]?.promotionalProductQuantity
          ) {
            isError = true;
            return;
          }
        }
      });
    });
    return isError;
  }, [
    JSON.stringify(formikProduct.errors.products),
    JSON.stringify(formikProduct.values.products)
  ]);

  const handleKeyPress = event => {
    const charCode = event.which || event.keyCode;
    // Kiểm tra xem phím được nhấn có phải là số không
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  };
  const handlePaste = e => {
    e.preventDefault(); // Ngăn chặn hành động dán mặc định
  };
  const renderTable = () => (
    <Box>
      {!!canEdit && listProductsSelected.length > 0 && (
        <Grid
          container
          style={{
            border: '1px solid #e5e5e5',
            borderRadius: '10px',
            padding: '15px 5px 15px 30px',
            margin: '10px 0px',
            backgroundColor:
              theme.palette.mode === 'dark' ? '#6d6d6d' : '#f6f6f6'
          }}
          spacing={1}
        >
          <Grid container item spacing={1} columns={100} sm={100}>
            <Grid item sm={20}>
              <Typography className={classes.textHeadCell}>
                Thiết lập hàng loạt
              </Typography>
              <Typography className={classes.subTextHeadCell}>
                {productsSelected.length} sản phẩm đã chọn
              </Typography>
            </Grid>
            <Grid sm={5}></Grid>
            <Grid item sm={15}>
              <Typography className={classes.textHeadCell} textAlign={'left'}>
                Khuyến Mãi
              </Typography>
            </Grid>
            <Grid item sm={15}>
              <Typography className={classes.textHeadCell} textAlign={'left'}>
                Số lượng sản phẩm khuyến mãi
              </Typography>
            </Grid>
            <Grid item sm={15}>
              <Typography className={classes.textHeadCell} textAlign={'left'}>
                Giới hạn đặt hàng
              </Typography>
            </Grid>
          </Grid>
          <Grid container item spacing={1} columns={100} sm={100}>
            <Grid item sm={25}></Grid>
            <Grid item sm={15}>
              <CustomTextField
                id="valuePromotion"
                name="valuePromotion"
                size="small"
                value={formikAll.values.valuePromotion}
                onChange={formikAll.handleChange}
                onBlur={formikAll.handleBlur}
                onKeyPress={handleKeyPress}
                onPaste={handlePaste}
                error={
                  formikAll.touched.valuePromotion &&
                  Boolean(formikAll.errors.valuePromotion)
                }
                InputProps={{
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
                }}
              />
            </Grid>
            <Grid item sm={15}>
              <CustomTextField
                size="small"
                id="valuePromotionalProductQuantity"
                name="valuePromotionalProductQuantity"
                value={formikAll.values.valuePromotionalProductQuantity}
                onChange={formikAll.handleChange}
                onBlur={formikAll.handleBlur}
                onKeyPress={handleKeyPress}
                onPaste={handlePaste}
                error={
                  formikAll.touched.valuePromotionalProductQuantity &&
                  Boolean(formikAll.errors.valuePromotionalProductQuantity)
                }
              />
            </Grid>
            <Grid item sm={15}>
              <CustomTextField
                size="small"
                id="valueOrderLimit"
                name="valueOrderLimit"
                value={formikAll.values.valueOrderLimit}
                onChange={formikAll.handleChange}
                onBlur={formikAll.handleBlur}
                onKeyPress={handleKeyPress}
                onPaste={handlePaste}
                error={
                  formikAll.touched.valueOrderLimit &&
                  Boolean(formikAll.errors.valueOrderLimit)
                }
              />
            </Grid>
            <Grid item sm={15}>
              <ButtonInherit
                label={
                  productsSelected.length > 0
                    ? 'Cập nhật được chọn'
                    : 'Cập nhật hàng loạt'
                }
                style={{
                  fontSize: '12px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#666'
                }}
                action={formikAll.handleSubmit}
              />
            </Grid>
            <Grid item sm={10}>
              <ButtonInherit
                label="Xóa"
                action={() => setOpenDialogConfirmDeleteSelected(true)}
                disabled={productsSelected.length === 0}
                style={{
                  fontSize: '12px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#666'
                }}
              />
            </Grid>
            <Grid item sm={25}></Grid>
            <Grid item sm={15}>
              <FormHelperText
                error={
                  formikAll.touched.valuePromotion &&
                  Boolean(formikAll.errors.valuePromotion)
                }
                style={{
                  fontSize: '12px',
                  fontWeight: '500'
                }}
              >
                {formikAll.touched.valuePromotion &&
                  formikAll.errors.valuePromotion}
              </FormHelperText>
            </Grid>
            <Grid item sm={15}>
              <FormHelperText
                error={
                  formikAll.touched.valuePromotionalProductQuantity &&
                  Boolean(formikAll.errors.valuePromotionalProductQuantity)
                }
                style={{
                  fontSize: '12px',
                  fontWeight: '500'
                }}
              >
                {formikAll.touched.valuePromotionalProductQuantity &&
                  formikAll.errors.valuePromotionalProductQuantity}
              </FormHelperText>
            </Grid>
            <Grid item sm={15}>
              <FormHelperText
                error={
                  formikAll.touched.valueOrderLimit &&
                  Boolean(formikAll.errors.valueOrderLimit)
                }
                style={{
                  fontSize: '12px',
                  fontWeight: '500'
                }}
              >
                {formikAll.touched.valueOrderLimit &&
                  formikAll.errors.valueOrderLimit}
              </FormHelperText>
            </Grid>
          </Grid>
        </Grid>
      )}
      {listProductsSelected.length > 0 && (
        <Grid
          container
          style={{
            border: '1px solid #e5e5e5',
            borderRadius: '10px',
            padding: '10px 5px',
            margin: '10px 0px',
            backgroundColor:
              theme.palette.mode === 'dark' ? '#6d6d6d' : '#f6f6f6',
            display: 'flex',
            alignItems: 'center'
          }}
          columns={100}
        >
          {!!canEdit ? (
            <Grid item sm={4}>
              <Checkbox
                checked={
                  productsSelected.length > 0 &&
                  productsSelected.length === listProductsSelected.length
                }
                onChange={e => handleChangeAll(e)}
              />
            </Grid>
          ) : (
            <Grid item sm={1}></Grid>
          )}

          {headCell.map(item => (
            <Grid
              key={item.id}
              item
              sm={item.sm}
              xs={item.xs}
              display={item?.display}
            >
              <Typography
                className={classes.textHeadCell}
                textAlign={item.align ? item.align : 'left'}
              >
                {item.title}
              </Typography>
            </Grid>
          ))}
        </Grid>
      )}
      <FormikProvider value={formikProduct}>
        <FieldArray
          name="products"
          render={arrayHelpers => {
            ArrayHelperRef.current = arrayHelpers;
            return (
              <>
                {formikProduct.values?.products?.map((product, index) => (
                  <Grid
                    container
                    style={{
                      border: '1px solid #e5e5e5',
                      borderRadius: '10px',

                      margin: '10px 0px'
                    }}
                    key={index}
                  >
                    <Grid
                      item
                      container
                      sm={100}
                      columns={100}
                      style={{
                        backgroundColor:
                          theme.palette.mode === 'dark' ? '#6d6d6d' : '#fafafa',
                        padding: '10px 5px',
                        borderTopRightRadius: '10px',
                        borderTopLeftRadius: '10px',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      {!!canEdit ? (
                        <Grid item sm={4}>
                          <Checkbox
                            checked={
                              !!productsSelected.find(
                                item => product.id === item
                              )
                            }
                            onChange={e => handleCheckProduct(e, product.id)}
                          />
                        </Grid>
                      ) : (
                        <Grid item sm={1}></Grid>
                      )}

                      <Grid item sm={!canEdit ? 34 : 26}>
                        <Stack direction="row" alignItems="center" gap="4px">
                          <CardMedia
                            sx={{
                              width: '32px',
                              objectFit: 'contain'
                            }}
                            component="img"
                            src={
                              product?.product_image_attachments?.[0]
                                ?.attachment?.preview_url
                            }
                            alt={product?.title || 'img_product'}
                          />
                          <Tooltip title={product.title}>
                            <Typography
                              className={classes.lineClamp}
                              fontSize={14}
                            >
                              {product.title}
                            </Typography>
                          </Tooltip>
                        </Stack>
                      </Grid>
                      <Grid item sm={42}></Grid>
                      <Grid item sm={15}>
                        <CustomTextField
                          size="small"
                          id={`products.[${index}].purchase_limit`}
                          name={`products.[${index}].purchase_limit`}
                          value={
                            formikProduct.values.products?.[index]
                              ?.purchase_limit || ''
                          }
                          onChange={formikProduct.handleChange}
                          onBlur={formikProduct.handleBlur}
                          error={
                            formikProduct.touched.products?.[index]
                              ?.purchase_limit &&
                            Boolean(
                              formikProduct.errors.products?.[index]
                                ?.purchase_limit
                            )
                          }
                          helperText={
                            formikProduct.touched.products?.[index]
                              ?.purchase_limit &&
                            formikProduct.errors.products?.[index]
                              ?.purchase_limit
                          }
                          disabled={!canEdit}
                          placeholder="Không giới hạn"
                          onKeyPress={handleKeyPress}
                          onPaste={handlePaste}
                        />
                      </Grid>
                      <Grid item sm={5}></Grid>
                      <Grid item sm={8} display={!canEdit ? 'none' : 'block'}>
                        <IconButton
                          aria-label="delete"
                          onClick={() => {
                            arrayHelpers.remove(index);
                            setListProductsSelected(
                              listProductsSelected.filter(
                                item => item.id !== product.id
                              )
                            );
                            setProductSelected(() =>
                              productsSelected.filter(id => id !== product.id)
                            );
                          }}
                          disabled={!canEdit}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Grid>
                    </Grid>
                    <FieldArray
                      name={'product_variants'}
                      render={renderVariant => {
                        return (
                          <>
                            {product.product_variants?.map(
                              (variant, indexVariant) => {
                                const startIndexProductTitle =
                                  variant.title.indexOf(product.title) +
                                  product.title.length;
                                let extractedSubstringItemTitle =
                                  variant.title.substring(
                                    startIndexProductTitle
                                  );
                                if (extractedSubstringItemTitle.trim() === '') {
                                  extractedSubstringItemTitle = product.title;
                                }
                                return (
                                  <Grid
                                    container
                                    sm={100}
                                    columns={100}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      padding: '10px 5px'
                                    }}
                                    spacing={1}
                                    key={indexVariant}
                                  >
                                    <Grid item sm={!!canEdit ? 4 : 1}></Grid>
                                    <Grid item sm={!canEdit ? 18 : 10}>
                                      <Tooltip title={variant.title}>
                                        <Typography
                                          className={classes.textHeadCell}
                                          style={{
                                            ...(lineClamp(1) as CSSProperties)
                                          }}
                                        >
                                          {extractedSubstringItemTitle}
                                        </Typography>
                                      </Tooltip>
                                    </Grid>
                                    <Grid item sm={10}>
                                      <Typography
                                        className={classes.textHeadCell}
                                        textAlign={'center'}
                                      >
                                        {handlePrice(variant.price)}
                                      </Typography>
                                    </Grid>
                                    <Grid item sm={18}>
                                      <CustomTextField
                                        size="small"
                                        id={`products.[${index}].product_variants.[${indexVariant}].discount`}
                                        name={`products.[${index}].product_variants.[${indexVariant}].discount`}
                                        value={
                                          formikProduct.values.products?.[index]
                                            ?.product_variants?.[indexVariant]
                                            ?.discount || ''
                                        }
                                        onChange={e => {
                                          formikProduct.handleChange(e);
                                          if (e.target.value) {
                                            const newValue = Number(
                                              e.target.value
                                            );
                                            const currentPrice = Number(
                                              formikProduct.values?.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.price
                                            );
                                            const newPromotion = Math.round(
                                              ((currentPrice - newValue) *
                                                100) /
                                                currentPrice
                                            );

                                            formikProduct.setFieldValue(
                                              `products.[${index}].product_variants.[${indexVariant}].promotion`,
                                              newPromotion > 0
                                                ? newPromotion
                                                : 100
                                            );
                                          } else {
                                            formikProduct.setFieldValue(
                                              `products.[${index}].product_variants.[${indexVariant}].promotion`,
                                              ''
                                            );
                                          }
                                        }}
                                        onBlur={formikProduct.handleBlur}
                                        error={
                                          formikProduct.touched.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.discount &&
                                          Boolean(
                                            formikProduct.errors.products?.[
                                              index
                                            ]?.product_variants?.[indexVariant]
                                              ?.discount
                                          )
                                        }
                                        // disabled={item.isSwitch || !canEdit}
                                        disabled={
                                          !!formikProduct.values.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.isSwitch || !canEdit
                                        }
                                        onKeyPress={handleKeyPress}
                                        onPaste={handlePaste}
                                        InputProps={{
                                          startAdornment: (
                                            <InputAdornment position="start">
                                              <Typography
                                                style={{
                                                  borderRight: '1px solid #ccc',
                                                  paddingRight: '6px'
                                                }}
                                              >
                                                đ
                                              </Typography>
                                            </InputAdornment>
                                          ),
                                          inputComponent:
                                            NumericFormatCustom as any
                                        }}
                                      />
                                    </Grid>
                                    <Grid item sm={10}>
                                      <CustomTextField
                                        size="small"
                                        id={`products.[${index}].product_variants.[${indexVariant}].promotion`}
                                        name={`products.[${index}].product_variants.[${indexVariant}].promotion`}
                                        value={
                                          formikProduct.values.products?.[index]
                                            ?.product_variants?.[indexVariant]
                                            ?.promotion || ''
                                        }
                                        onChange={e => {
                                          formikProduct.handleChange(e);
                                          if (e.target.value) {
                                            const newValue = Number(
                                              e.target.value
                                            );
                                            const currentPrice = Number(
                                              formikProduct.values?.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.price
                                            );
                                            const newDiscount = Math.ceil(
                                              ((100 - newValue) *
                                                currentPrice) /
                                                100
                                            );
                                            formikProduct.setFieldValue(
                                              `products.[${index}].product_variants.[${indexVariant}].discount`,
                                              newValue > 100
                                                ? currentPrice
                                                : newDiscount
                                            );
                                          } else {
                                            formikProduct.setFieldValue(
                                              `products.[${index}].product_variants.[${indexVariant}].discount`,
                                              ''
                                            );
                                          }
                                          formikProduct.setFieldTouched(
                                            `products.[${index}].product_variants.[${indexVariant}].discount`,
                                            true
                                          );
                                        }}
                                        onBlur={formikProduct.handleBlur}
                                        error={
                                          formikProduct.touched.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.discount &&
                                          Boolean(
                                            formikProduct.errors.products?.[
                                              index
                                            ]?.product_variants?.[indexVariant]
                                              ?.discount
                                          )
                                        }
                                        disabled={
                                          !!formikProduct.values.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.isSwitch || !canEdit
                                        }
                                        onKeyPress={handleKeyPress}
                                        onPaste={handlePaste}
                                        InputProps={{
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
                                        }}
                                      />
                                    </Grid>

                                    <Grid item sm={10}>
                                      <CustomTextField
                                        size="small"
                                        id={`products.[${index}].product_variants.[${indexVariant}].promotionalProductQuantity`}
                                        name={`products.[${index}].product_variants.[${indexVariant}].promotionalProductQuantity`}
                                        value={
                                          formikProduct.values.products?.[index]
                                            ?.product_variants?.[indexVariant]
                                            ?.promotionalProductQuantity || ''
                                        }
                                        onChange={formikProduct.handleChange}
                                        onBlur={formikProduct.handleBlur}
                                        error={
                                          formikProduct.touched.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.promotionalProductQuantity &&
                                          Boolean(
                                            formikProduct.errors.products?.[
                                              index
                                            ]?.product_variants?.[indexVariant]
                                              ?.promotionalProductQuantity
                                          )
                                        }
                                        disabled={
                                          !!formikProduct.values.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.isSwitch || !canEdit
                                        }
                                        onKeyPress={handleKeyPress}
                                        onPaste={handlePaste}
                                      />
                                    </Grid>
                                    <Grid item sm={10}>
                                      <Typography
                                        className={classes.textHeadCell}
                                        textAlign={'center'}
                                      >
                                        {variant?.inventory_quantity}
                                      </Typography>
                                    </Grid>
                                    <Grid item sm={15}></Grid>
                                    {!canEdit ? (
                                      <Grid item sm={5}>
                                        <Typography>
                                          {!formikProduct.values.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.isSwitch
                                            ? 'Bật'
                                            : 'Tắt'}
                                        </Typography>
                                      </Grid>
                                    ) : (
                                      <Grid item sm={13}>
                                        <Switch
                                          id={`products.[${index}].product_variants.[${indexVariant}].isSwitch`}
                                          name={`products.[${index}].product_variants.[${indexVariant}].isSwitch`}
                                          checked={
                                            !formikProduct.values.products?.[
                                              index
                                            ]?.product_variants?.[indexVariant]
                                              ?.isSwitch
                                          }
                                          onChange={event => {
                                            const newValue =
                                              !event.target.checked;
                                            formikProduct.setFieldValue(
                                              `products[${index}].product_variants[${indexVariant}].isSwitch`,
                                              newValue
                                            );
                                          }}
                                          disabled={!canEdit}
                                          style={{
                                            color: buttonColor.backgroundColor
                                          }}
                                        />
                                      </Grid>
                                    )}

                                    <Grid item sm={24}></Grid>
                                    <Grid item sm={18}>
                                      <FormHelperText
                                        error={
                                          formikProduct.touched.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.discount &&
                                          Boolean(
                                            formikProduct.errors.products?.[
                                              index
                                            ]?.product_variants?.[indexVariant]
                                              ?.discount
                                          )
                                        }
                                      >
                                        {!formikProduct.values.products?.[index]
                                          ?.product_variants?.[indexVariant]
                                          ?.isSwitch &&
                                          formikProduct.touched.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.discount &&
                                          formikProduct.errors.products?.[index]
                                            ?.product_variants?.[indexVariant]
                                            ?.discount}
                                      </FormHelperText>
                                    </Grid>
                                    <Grid item sm={10}>
                                      <FormHelperText
                                        error={
                                          formikProduct.touched.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.promotion &&
                                          Boolean(
                                            formikProduct.errors.products?.[
                                              index
                                            ]?.product_variants?.[indexVariant]
                                              ?.promotion
                                          )
                                        }
                                      >
                                        {!formikProduct.values.products?.[index]
                                          ?.product_variants?.[indexVariant]
                                          ?.isSwitch &&
                                          formikProduct.touched.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.promotion &&
                                          formikProduct.errors.products?.[index]
                                            ?.product_variants?.[indexVariant]
                                            ?.promotion}
                                      </FormHelperText>
                                    </Grid>
                                    <Grid item sm={24}>
                                      <FormHelperText
                                        error={
                                          formikProduct.touched.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.promotionalProductQuantity &&
                                          Boolean(
                                            formikProduct.errors.products?.[
                                              index
                                            ]?.product_variants?.[indexVariant]
                                              ?.promotionalProductQuantity
                                          )
                                        }
                                      >
                                        {!formikProduct.values.products?.[index]
                                          ?.product_variants?.[indexVariant]
                                          ?.isSwitch &&
                                          formikProduct.touched.products?.[
                                            index
                                          ]?.product_variants?.[indexVariant]
                                            ?.promotionalProductQuantity &&
                                          formikProduct.errors.products?.[index]
                                            ?.product_variants?.[indexVariant]
                                            ?.promotionalProductQuantity}
                                      </FormHelperText>
                                    </Grid>
                                  </Grid>
                                );
                              }
                            )}
                          </>
                        );
                      }}
                    />
                  </Grid>
                ))}
              </>
            );
          }}
        />
      </FormikProvider>
    </Box>
  );
  React.useEffect(() => {
    if (
      listProductsSelected.length > 0 &&
      listProductsSelected.length !== formikProduct.values?.products?.length
    ) {
      const { push } = ArrayHelperRef.current;
      listProductsSelected
        .filter(
          product =>
            !formikProduct.values?.products?.find(
              item => item.id === product.id
            )
        )
        .forEach(product => {
          push(product);
        });
    }
  }, [listProductsSelected]);

  return (
    <>
      <Box className={classes.basicInformation}>
        <Typography fontSize={18} fontWeight={500}>
          Sản phẩm khuyến mãi
        </Typography>
        {listProductsSelected.length > 0 ? (
          <Typography fontSize={16} color="#999" m={'8px 0'}>
            tổng cộng {listProductsSelected.length} sản phẩm
          </Typography>
        ) : (
          <Typography fontSize={14} color="#999" m={'8px 0'}>
            Thêm sản phẩm vào chương trình khuyến mãi và thiết lập giá khuyến
            mãi.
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
              height: '40px'
            }}
            action={() => {
              setOpenDialogAddProduct(true);
            }}
          />
        )}

        {renderTable()}
      </Box>
      {!!canEdit && (
        <Box className={classes.buttonAction}>
          <Stack direction="row" spacing={2}>
            <ButtonInherit
              action={() =>
                history.push(
                  `/marketplace/shop/shop_program?page_id=${productOwner.page_owner_id}&page=1&limit=5&status=all`
                )
              }
              style={{
                width: '80px',
                height: '40px'
              }}
              label="Huỷ"
            />
            <ButtonInherit
              action={handleSubmit}
              style={{
                width: '120px',
                height: '40px'
              }}
              color={buttonColor.backgroundColor}
              label="Xác nhận"
              loading={isLoadingSubmit}
              disabled={!formikProduct.isValid || !formikProduct.dirty}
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
          paramProps={{
            start_date: moment(formik.values?.start_date).format(
              'HH:mm DD-MM-YYYY'
            ),
            due_date: moment(formik.values?.due_date).format(
              'HH:mm DD-MM-YYYY'
            ),
            except_products: true
          }}
        />
      )}
      {openDialogConfirmDeleteSelected && (
        <DialogConfirmDelete
          open={openDialogConfirmDeleteSelected}
          handleClose={() => setOpenDialogConfirmDeleteSelected(false)}
          action={() => {
            handleDeteteProductSelected();
          }}
          title="Xóa sản phẩm"
          text={`Bạn có chắc chắn muốn xóa sản phẩm này?`}
          labelButton="Xóa"
        />
      )}
    </>
  );
};

export default TableProductShopProgram;
