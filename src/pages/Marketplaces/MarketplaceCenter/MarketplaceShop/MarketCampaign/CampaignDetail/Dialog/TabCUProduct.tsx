import DeleteIcon from '@mui/icons-material/Delete';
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
import { useTheme } from '@mui/material/styles';
import { CSSProperties, makeStyles, styled } from '@mui/styles';
import {
  FieldArray,
  FormikProvider,
  setNestedObjectValues,
  useFormik
} from 'formik';
import React from 'react';
import { useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { ChildCampaignPromotion } from 'src/@types/marketplace';
import { getDetailFlashSaleApi } from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogAddProductFlashSale from 'src/components/Dialog/DialogAddProductFlashSale';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import NumericFormatCustom from 'src/components/Input/CurrencyTextField';
import Loading from 'src/components/Loading/Loading';
import { boxShadow, buttonColor, lineClamp } from 'src/constants/styles';
import { handlePrice } from 'src/helpers/string';
import * as yup from 'yup';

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

const CustomCheckbox = styled(Checkbox)({
  '&.MuiCheckbox-root.Mui-checked, &.MuiCheckbox-root.MuiCheckbox-indeterminate':
    {
      color: buttonColor.backgroundColor
    }
});

const useStyles = makeStyles((theme: Theme) => ({
  basicInformation: {
    padding: '24px',
    marginBottom: '20px',
    borderRadius: '10px',
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526',
    ...boxShadow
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
    justifyContent: 'flex-end',
    marginTop: 15
  },
  pleaseChooseProduct: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '50px',
    background: theme.palette.background.secondary,
    borderRadius: '10px'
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

interface TabCUProductProps {
  listProductsSelected?: any;
  setListProductsSelected?: any;
  setOpenSnackbar?: any;
  setNoti?: any;
  handleCloseDialogCUProductCamp?: any;
  selectedChildCampPro?: ChildCampaignPromotion | null;
  listSaleProductVariants?: any;
  getListSaleProductVariants?: any;
  productVariantSelected?: any;
  setProductVariantSelected?: any;
  registerProductCampFlashSaleEmso: any;
  setValueTab?: any;
  setHasValueNotSave: any;
}

const TabCUProduct = (props: TabCUProductProps) => {
  const {
    listProductsSelected,
    setListProductsSelected,
    handleCloseDialogCUProductCamp,
    productVariantSelected,
    registerProductCampFlashSaleEmso,
    setValueTab,
    setHasValueNotSave
  } = props;

  const canEdit = true;

  const classes = useStyles();
  const theme: any = useTheme();
  const match: any = useRouteMatch();

  const ArrayHelperRef: any = React.useRef();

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
              .min(1000, 'Gía thấp nhất nên là 1000đ')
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
              )
          })
        )
      })
    )
  });

  const validationSchemaAll = yup.object().shape({
    valuePromotion: yup
      .number()
      .min(1, 'Giá trị phải lớn hơn hoặc bằng 1')
      .max(100, 'Giá trị phải nhỏ hơn hoặc bằng 100')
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

  React.useEffect(() => {
    const hasChanged =
      JSON.stringify(formikProduct.values) !==
      JSON.stringify(formikProduct.initialValues);
    setHasValueNotSave(hasChanged);
  }, [formikProduct.values, formikProduct.initialValues]);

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
      title: ['create_flash_shop'].includes(match.params.key) ? 'Bật/Tắt' : '',
      sm: 5,
      xs: 10,
      align: 'center'
    },
    {
      id: 9,
      title: 'Thao tác',
      sm: 8,
      xs: 10,
      align: 'center'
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

  const handleSubmit = async () => {
    if (isErrorFormikProduct) {
      const validationErrors = await formikProduct.validateForm();
      if (Object.keys(validationErrors).length > 0) {
        formikProduct.setTouched(setNestedObjectValues(validationErrors, true));
        return;
      }
    }
    if (!isErrorFormikProduct) {
      registerProductCampFlashSaleEmso(formikProduct, setIsLoadingSubmit);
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
      {!productVariantSelected && (
        <Grid
          container
          style={{
            border: '1px solid #e5e5e5',
            borderRadius: '10px',
            padding: '15px 5px 15px 30px',
            margin: '10px 0px',
            backgroundColor: theme.palette.background.secondary,
            width: '100%'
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
            <Grid item sm={20}></Grid>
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
            <Grid item sm={20}>
              <ButtonInherit
                disabled={productsSelected.length === 0}
                label="Cập nhật"
                style={{
                  fontSize: '12px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#666',
                  marginLeft: '50px',
                  width: '140px'
                }}
                action={formikAll.handleSubmit}
              />
            </Grid>
            <Grid item sm={15}>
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
            <Grid item sm={20}></Grid>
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

      {listProductsSelected?.length <= 0 && !productVariantSelected && (
        <Box className={classes.pleaseChooseProduct}>
          <ButtonInherit
            label="Vui lòng chọn sản phẩm"
            color={buttonColor.backgroundColor}
            action={() => setValueTab('choose_product')}
          />
        </Box>
      )}

      {listProductsSelected?.length <= 0 && !!productVariantSelected && (
        <Loading style={{ my: 12 }} />
      )}

      {listProductsSelected?.length > 0 && (
        <>
          <Grid
            container
            style={{
              border: '1px solid #e5e5e5',
              borderRadius: '10px',
              padding: '10px 5px',
              margin: '10px 0px',
              backgroundColor: theme.palette.background.secondary,
              display: 'flex',
              alignItems: 'center'
            }}
            columns={100}
          >
            <Grid item sm={4}>
              <CustomCheckbox
                checked={
                  productsSelected.length > 0 &&
                  productsSelected.length === listProductsSelected.length
                }
                onChange={e => handleChangeAll(e)}
              />
            </Grid>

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
                            backgroundColor: theme.palette.background.secondary,
                            padding: '10px 5px',
                            borderTopRightRadius: '10px',
                            borderTopLeftRadius: '10px',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          <Grid item sm={4}>
                            <CustomCheckbox
                              checked={
                                !!productsSelected.find(
                                  item => product.id === item
                                )
                              }
                              onChange={e => handleCheckProduct(e, product.id)}
                            />
                          </Grid>

                          <Grid item sm={!canEdit ? 34 : 26}>
                            <Stack
                              direction="row"
                              alignItems="center"
                              gap="4px"
                            >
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
                          <Grid item sm={8}>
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
                                  productsSelected.filter(
                                    id => id !== product.id
                                  )
                                );
                              }}
                              disabled={!!productVariantSelected}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Grid>
                        </Grid>
                        <FieldArray
                          name={'product_variants'}
                          render={renderVariant => {
                            const productVariants =
                              product.product_variants?.filter(
                                item => item?.inventory_quantity > 0
                              );

                            return (
                              <>
                                {productVariants?.map(
                                  (variant, indexVariant) => {
                                    const startIndexProductTitle =
                                      variant.title.indexOf(product.title) +
                                      product.title.length;
                                    let extractedSubstringItemTitle =
                                      variant.title.substring(
                                        startIndexProductTitle
                                      );
                                    if (
                                      extractedSubstringItemTitle.trim() === ''
                                    ) {
                                      extractedSubstringItemTitle =
                                        product.title;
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
                                        <Grid
                                          item
                                          sm={!!canEdit ? 4 : 1}
                                        ></Grid>
                                        <Grid item sm={!canEdit ? 18 : 10}>
                                          <Tooltip title={variant.title}>
                                            <Typography
                                              className={classes.textHeadCell}
                                              style={{
                                                ...(lineClamp(
                                                  1
                                                ) as CSSProperties)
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
                                              formikProduct.values.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.discount || ''
                                            }
                                            onChange={e => {
                                              formikProduct.handleChange(e);
                                              if (e.target.value) {
                                                const newValue = Number(
                                                  e.target.value
                                                );
                                                const currentPrice = Number(
                                                  formikProduct.values
                                                    ?.products?.[index]
                                                    ?.product_variants?.[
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
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.discount &&
                                              Boolean(
                                                formikProduct.errors.products?.[
                                                  index
                                                ]?.product_variants?.[
                                                  indexVariant
                                                ]?.discount
                                              )
                                            }
                                            disabled={
                                              !!formikProduct.values.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.isSwitch
                                            }
                                            onKeyPress={handleKeyPress}
                                            onPaste={handlePaste}
                                            InputProps={{
                                              startAdornment: (
                                                <InputAdornment position="start">
                                                  <Typography
                                                    style={{
                                                      borderRight:
                                                        '1px solid #ccc',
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
                                              formikProduct.values.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.promotion || ''
                                            }
                                            onChange={e => {
                                              formikProduct.handleChange(e);
                                              if (e.target.value) {
                                                const newValue = Number(
                                                  e.target.value
                                                );
                                                const currentPrice = Number(
                                                  formikProduct.values
                                                    ?.products?.[index]
                                                    ?.product_variants?.[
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
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.discount &&
                                              Boolean(
                                                formikProduct.errors.products?.[
                                                  index
                                                ]?.product_variants?.[
                                                  indexVariant
                                                ]?.discount
                                              )
                                            }
                                            disabled={
                                              !!formikProduct.values.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.isSwitch
                                            }
                                            onKeyPress={handleKeyPress}
                                            onPaste={handlePaste}
                                            InputProps={{
                                              endAdornment: (
                                                <InputAdornment position="start">
                                                  <Typography
                                                    style={{
                                                      borderLeft:
                                                        '1px solid #ccc',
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
                                              formikProduct.values.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.promotionalProductQuantity ||
                                              ''
                                            }
                                            onChange={
                                              formikProduct.handleChange
                                            }
                                            onBlur={formikProduct.handleBlur}
                                            error={
                                              formikProduct.touched.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.promotionalProductQuantity &&
                                              Boolean(
                                                formikProduct.errors.products?.[
                                                  index
                                                ]?.product_variants?.[
                                                  indexVariant
                                                ]?.promotionalProductQuantity
                                              )
                                            }
                                            disabled={
                                              !!formikProduct.values.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.isSwitch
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

                                        {['create_flash_shop'].includes(
                                          match.params.key
                                        ) && (
                                          <Grid item sm={13}>
                                            <Switch
                                              id={`products.[${index}].product_variants.[${indexVariant}].isSwitch`}
                                              name={`products.[${index}].product_variants.[${indexVariant}].isSwitch`}
                                              checked={
                                                !formikProduct.values
                                                  .products?.[index]
                                                  ?.product_variants?.[
                                                  indexVariant
                                                ]?.isSwitch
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
                                                color:
                                                  buttonColor.backgroundColor
                                              }}
                                            />
                                          </Grid>
                                        )}
                                        {/* )} */}

                                        <Grid item sm={24}></Grid>
                                        <Grid item sm={28}>
                                          <FormHelperText
                                            error={
                                              formikProduct.touched.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.discount &&
                                              Boolean(
                                                formikProduct.errors.products?.[
                                                  index
                                                ]?.product_variants?.[
                                                  indexVariant
                                                ]?.discount
                                              )
                                            }
                                          >
                                            {!formikProduct.values.products?.[
                                              index
                                            ]?.product_variants?.[indexVariant]
                                              ?.isSwitch &&
                                              formikProduct.touched.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.discount &&
                                              formikProduct.errors.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.discount}
                                          </FormHelperText>
                                        </Grid>
                                        <Grid item sm={20}>
                                          <FormHelperText
                                            error={
                                              formikProduct.touched.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.promotionalProductQuantity &&
                                              Boolean(
                                                formikProduct.errors.products?.[
                                                  index
                                                ]?.product_variants?.[
                                                  indexVariant
                                                ]?.promotionalProductQuantity
                                              )
                                            }
                                          >
                                            {!formikProduct.values.products?.[
                                              index
                                            ]?.product_variants?.[indexVariant]
                                              ?.isSwitch &&
                                              formikProduct.touched.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.promotionalProductQuantity &&
                                              formikProduct.errors.products?.[
                                                index
                                              ]?.product_variants?.[
                                                indexVariant
                                              ]?.promotionalProductQuantity}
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
        </>
      )}
    </Box>
  );

  // setDetailFlashSale xong ko xài => comment tạm
  // const getDetailFlashSale = async idFlashSale => {
  //   try {
  //     const res = await getDetailFlashSaleApi(idFlashSale);
  //     if (res.status === 200) {
  //       setDetailFlashSale(res.data);
  //     }
  //   } catch (error) {
  //     console.log('🚀 - error:', error);
  //   }
  // };

  // React.useEffect(() => {
  //   if (idFlashSale) {
  //     getDetailFlashSale(idFlashSale);
  //   }
  // }, [idFlashSale]);

  React.useEffect(() => {
    if (
      listProductsSelected?.length > 0 &&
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
      <Box
        sx={{
          width: '100%',
          overflowX: 'auto',
          maxHeight: 600,
          '&::-webkit-scrollbar': {
            width: '10px'
          },
          '&::-webkit-scrollbar-track': {
            background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
          },
          '&::-webkit-scrollbar-thumb': {
            background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
            borderRadius: '100px'
          },
          '&::-webkit-scrollbar-thumb:hover': {
            backgroundImage: 'linear-gradient(to bottom,#ffa400,#00aefd)'
          }
        }}
      >
        <Box className={classes.basicInformation}>
          <Typography fontSize={18} fontWeight={500}>
            Sản phẩm khuyến mãi
          </Typography>
          {listProductsSelected?.length > 0 ? (
            <Typography fontSize={16} color="#999" m={'8px 0'}>
              tổng cộng {listProductsSelected.length} sản phẩm
            </Typography>
          ) : (
            <Typography fontSize={14} color="#999" m={'8px 0'}>
              Thêm sản phẩm vào chương trình khuyến mãi và thiết lập giá khuyến
              mãi.
            </Typography>
          )}
          {productVariantSelected?.note && (
            <Typography fontSize={16} color="#999" m={'8px 0'}>
              Sản phẩm bị từ chối với lý do:{' '}
              <Typography component="span" sx={{ color: 'red' }}>
                {productVariantSelected.note}
              </Typography>
            </Typography>
          )}
          {renderTable()}
        </Box>
      </Box>
      <Box className={classes.buttonAction}>
        <Stack direction="row" spacing={1}>
          <ButtonInherit
            action={() => handleCloseDialogCUProductCamp()}
            style={{ fontSize: '14px' }}
            label="Huỷ"
          />

          {productVariantSelected?.status !== 'rejected' && (
            <ButtonInherit
              action={handleSubmit}
              style={{ fontSize: '14px' }}
              styleHover={{
                background: buttonColor.backgroundColor,
                opacity: 0.6
              }}
              color={buttonColor.backgroundColor}
              label="Xác nhận"
              loading={isLoadingSubmit}
            />
          )}
        </Stack>
      </Box>

      {openDialogAddProduct && (
        <DialogAddProductFlashSale
          open={openDialogAddProduct}
          handleClose={() => {
            setOpenDialogAddProduct(false);
          }}
          listProductsSelected={listProductsSelected}
          setListProductsSelected={setListProductsSelected}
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

export default TabCUProduct;
