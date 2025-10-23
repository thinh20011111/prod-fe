import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Grid,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { makeStyles, styled, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import InputText from 'src/components/Input/SocialInput/InputText';
import SocialInputField from 'src/components/Input/SocialInput/SocialInputField';
import { tableHeader } from 'src/constants/styles';
import {
  productPreview,
  resetProduct
} from 'src/store/action/socialProductAction';
import * as Yup from 'yup';
import RowVariant from '../RowVariant';
import SocialFieldUpdate from 'src/components/SocialFieldUpdate/SocialFieldUpdate';
const useStyles = makeStyles((theme: any) => ({
  wrapDragDrop: {
    marginTop: '10px',
    borderRadius: '8px',
    backgroundColor: theme.palette.background.primary,
    padding: '20px'
  },
  wrapInfoCreate: {
    // height: '63vh',
    // overflowY: 'auto'
  },
  wrapTable: {
    display: 'flex',
    marginTop: '10px'
  },
  divFlexCenter: {
    display: 'flex'
  },
  wrapClassifyInput: {
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: '10px',
    width: '100%'
  },
  labelInput: {
    width: '150px',
    marginTop: '8px !important'
  },

  inputCreateProduct: {
    background: theme.palette.background.primary,
    color: theme.palette.text.primary,
    width: '100%',
    borderRadius: '10px'
  },
  wrapApplyToAll: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
    marginBottom: '18px'
  },
  wrapStartAdornment: {
    padding: '0px 10px',
    borderRight: '1px solid #ced0d4'
  },
  wrapEndAdornment: {
    padding: '0px 10px',
    borderLeft: '1px solid #ced0d4'
  },
  required: {
    color: 'red'
  },
  inputPrice: {
    borderRadius: 10,
    width: '100%'
  }
}));

const TableCellHeader = styled(TableCell)(({ theme }: any) => ({
  '&.MuiTableCell-root': {
    borderBottom: '1px solid rgb(224, 224, 224)',
    background: theme.palette.background.primary
  },
  width: '100px',
  ...tableHeader
}));

const SaleInformation = props => {
  const {
    CUProduct,
    productInfo,
    setDataForm,
    categories,
    infoUpdate,
    setErrorSaleInfo,
    setValidateCUPProduct,
    disabled
  } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const dispatch = useDispatch();
  const infoPreview = useSelector(
    (state: any) => state.productReducer.infoPreview
  );
  const [classify, setClassify] = React.useState([
    {
      position: 0,
      open: false
    },
    {
      position: 1,
      open: false
    },
    {
      position: 2,
      open: false
    }
  ]);
  const [loading, setLoading] = React.useState<any>('');
  const [verify, setVerify] = React.useState<any>(false);
  let fieldUpdateProductPrice: any = [
    {
      field_type: 'current_value',
      name: 'productPrice',
      placeholder: 'Nhập giá sản phẩm ...',
      onChange: true,
      nameHandle: 'priceProduct',
      maxRows: 1,
      disabled: !!disabled
    }
  ];
  const [objectSelected, setObjectSelected] = React.useState<any>([]);
  const [applyToAll, setApplyToAll] = React.useState<any>({
    priceAll: '',
    inventoryQuantityAll: '',
    oldInventoryQuantityAll: '',
    skuAll: ''
  });

  const validationSchema = Yup.object().shape({
    product_options_attributes: Yup.array()
      .of(
        Yup.object().shape({
          name: Yup.string().required('Tên không được để trống'),
          values: Yup.array()
            .transform(field => field.slice(0, -1))
            .of(Yup.string().required('Value is required'))
            .min(1, 'At least one value is required')
            .required('Values is required')
        })
      )
      .required(),
    product_variants_attributes: Yup.array().of(
      Yup.object().shape({
        price: Yup.string()
          .matches(/^\d+(,\d{3})*(\.\d+)?$/, 'Số tiền không hợp lệ')
          .typeError('Giá tiền phải là số,không chứa ký tự đặc biệt')
          .test('maxPrice', 'Giá không được quá 120 triệu VNĐ', value => {
            if (!value) return true; // nếu giá trị rỗng thì trả về true
            const price = parseInt(value, 10);
            return price <= 120000000;
          })
          .test('minPrice', 'Giá trị phải ít nhất 1000', value => {
            if (!value) return true; // nếu giá trị rỗng thì trả về true
            const price = parseFloat(value.replace(/,/g, ''));
            return price >= 1000;
          })
          // .positive('Số tiền phải lớn hơn 0')
          .required('Vui lòng nhập số tiền'),
        inventory_quantity: Yup.number()
          .integer(
            'Số lượng trong kho hàng phải là số,không chứa ký tự đặc biệt'
          )
          .max(9999, 'Tối đa tồn kho 9999 sản phẩm')
          .min(0, 'Số lượng không được âm')
          // .positive('Số lượng trong kho hàng phải lớn hơn 0')
          .typeError(
            'Số lượng trong kho hàng nhập không hợp lệ.Vui lòng nhập lại!!'
          )
          .required('Vui lòng nhập số lượng trong kho hàng'),
        sku: Yup.string().max(60, 'Chỉ được nhập tối đa 60 ký tự').nullable(),
        media_attachment: Yup.mixed().test(
          'requiredImage',
          'Không được để trống',
          (value, { parent }) => {
            const hasOptions = parent.product_options_attributes?.length > 0;
            if (hasOptions && !value) {
              return false;
            }
            return true;
          }
        )
      })
    )
  });

  const formikSale: any = useFormik<any>({
    initialValues: {
      product_options_attributes: [],
      product_variants_attributes: []
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      setDataForm(prev => ({
        ...prev,
        ...values
      }));
      setValidateCUPProduct(prev => ({ ...prev, saleInfo: true }));
    }
  });

  const option1 = React.useMemo(() => {
    return formikSale.values?.product_options_attributes?.[0]?.values?.filter(
      value => value
    );
  }, [formikSale.values?.product_options_attributes]);

  const option2 = React.useMemo(() => {
    return formikSale.values?.product_options_attributes?.[1]?.values?.filter(
      value => value
    );
  }, [formikSale.values?.product_options_attributes]);
  React.useEffect(() => {
    if (!productInfo?.id) {
      formikSale.handleReset();
    }
  }, [productInfo?.id]);

  React.useEffect(() => {
    let options = formikSale.values?.product_options_attributes;
    let variants = formikSale.values?.product_variants_attributes;
    if (
      options?.[0]?.values?.filter(item => item)?.length &&
      options?.[1]?.values?.filter(op => op)?.length
    ) {
      let items = [] as any;
      options?.[0]?.values
        ?.filter(item => item)
        .map((value: any) =>
          options?.[1]?.values
            ?.filter(op => op)
            .map((el: any) =>
              items.push({
                ...variants[
                  variants?.indexOf(
                    variants?.find(
                      val => val?.option1 === value && val?.option2 === el
                    )
                  )
                ],
                option1: value,
                option2: el,
                title: null,
                position: 1,
                compare_at_price: null,
                weight: 0.25,
                weight_unit: 'kg',
                requires_shipping: true
              })
            )
        );

      formikSale.setFieldValue('product_variants_attributes', items);
    } else if (
      options?.[0]?.values?.filter(item => item)?.length &&
      !options?.[1]?.values?.filter(op => op)?.length
    ) {
      let items = [] as any;
      options?.[0]?.values
        ?.filter(item => item)
        .map((value: any) =>
          items.push({
            ...variants[
              variants?.indexOf(variants?.find(val => val?.option1 === value))
            ],
            media_attachment: null,
            option1: value,
            option2: null,
            title: null,
            position: 1,
            compare_at_price: null,
            weight: 0.25,
            weight_unit: 'kg',
            requires_shipping: true
          })
        );
      formikSale.setFieldValue('product_variants_attributes', items);
    } else if (
      !options?.[0]?.values?.filter(item => item)?.length &&
      !options?.[1]?.values?.filter(op => op)?.length
    ) {
      const items = [
        {
          ...variants?.[0],
          option1: null,
          option2: null,
          title: null,
          position: 1,
          compare_at_price: null,
          weight: 0.25,
          weight_unit: 'kg',
          requires_shipping: true
        }
      ];
      formikSale.setFieldValue('product_variants_attributes', items);
    }
  }, [
    formikSale.values?.product_options_attributes?.[0]?.values?.length,
    formikSale.values?.product_options_attributes?.[1]?.values?.length
  ]);

  React.useEffect(() => {
    dispatch(productPreview({ ...infoPreview, sale: formikSale.errors }));
  }, [Object.keys(formikSale.errors)?.length]);

  React.useEffect(() => {
    if (!!productInfo?.id) {
      //sắp xếp lại option theo postion
      const newProductOptions = [...productInfo?.product_options]?.sort(
        (a, b) => {
          return Number(a.position) - Number(b.position);
        }
      );

      let tempData = {
        product_options_attributes: newProductOptions,
        product_variants_attributes: productInfo?.product_variants.map(
          item => ({ ...item, media_attachment: item?.image })
        )
      };
      formikSale.setValues(tempData);
      return () => {
        dispatch(resetProduct());
      };
    }
  }, [productInfo?.id]);

  React.useEffect(() => {
    if (!classify[1].open && !classify[2].open) {
      setClassify(prev =>
        prev.map(el =>
          el.position === 0
            ? {
                ...el,
                open: false
              }
            : el
        )
      );
    }
  }, [JSON.stringify(classify)]);

  React.useEffect(() => {
    if (productInfo?.id) {
      if (productInfo?.product_options?.length) {
        if (productInfo?.product_options?.length === 1) {
          setClassify(prev =>
            prev.map(el =>
              el.position === 0 || el.position === 1
                ? {
                    ...el,
                    open: true
                  }
                : el
            )
          );
        } else {
          setClassify(prev =>
            prev.map(el => ({
              ...el,
              open: true
            }))
          );
        }
      }
    }
  }, [productInfo?.id]);

  React.useEffect(() => {
    setErrorSaleInfo(
      Object.keys(formikSale.errors).length > 0 ? { ...formikSale.errors } : {}
    );
  }, [formikSale.errors]);

  React.useLayoutEffect(() => {
    if (!!CUProduct) {
      formikSale.submitForm();
    }
  }, [!!CUProduct]);

  const renderInputClassify = (
    label: any,
    placeholder1: any,
    placeholder2: any,
    position: any
  ) => {
    const { product_options_attributes, product_variants_attributes } =
      formikSale?.values;
    const options = product_options_attributes;
    const variants = product_variants_attributes;

    return (
      <Box className={classes.wrapClassifyInput}>
        <Box className={classes.divFlexCenter}>
          <Typography className={classes.labelInput}>{label}</Typography>
          <Grid container spacing={1} sx={{ width: 'calc(100% - 150px)' }}>
            <Grid item xs={6}>
              <SocialInputField
                disabled={!!CUProduct || !!disabled}
                formik={formikSale}
                field={`product_options_attributes[${position - 1}]?.name`}
                defaultValue={options[position - 1]?.name}
                required
                placeholder={placeholder1}
                className={classes.inputCreateProduct}
                action={text => {
                  formikSale.setFieldValue(
                    `product_options_attributes[${position - 1}].name`,
                    text
                  );
                }}
                error={
                  formikSale.touched.product_options_attributes?.[position - 1]
                    ?.name && !options?.[position - 1]?.name
                }
                helperText={
                  !options?.[position - 1]?.name &&
                  formikSale.touched.product_options_attributes?.[position - 1]
                    ?.name &&
                  'Không được để trống'
                }
                inputProps={{
                  inputProps: {
                    maxLength: 14
                  },
                  endAdornment: (
                    <Box className={classes.wrapEndAdornment}>
                      <Typography color="#999">{`${
                        options[position - 1]?.name?.length
                      }/14`}</Typography>
                    </Box>
                  )
                }}
              />
            </Grid>
          </Grid>
        </Box>
        <Box className={classes.divFlexCenter}>
          <Typography className={classes.labelInput}>Phân loại hàng</Typography>
          <Grid container spacing={1} sx={{ width: 'calc(100% - 150px)' }}>
            {options?.[position - 1]?.values?.length
              ? options?.[position - 1]?.values?.map(
                  (item: any, index: any) => (
                    <Grid item key={index} xs={6}>
                      <SocialInputField
                        disabled={!!CUProduct || !!disabled}
                        formik={formikSale}
                        field={`product_options_attributes[${
                          position - 1
                        }]?.values[${index}]`}
                        required
                        inputProps={{
                          inputProps: {
                            maxLength: 20
                          },
                          endAdornment: (
                            <Box className={classes.wrapEndAdornment}>
                              <Typography color="#999">{`${item?.length}/20`}</Typography>
                            </Box>
                          )
                        }}
                        placeholder={placeholder2}
                        defaultValue={item ?? ''}
                        className={classes.inputCreateProduct}
                        action={value => {
                          const currentOptions = [...options];
                          const currentVariants = [...variants];

                          const optionLength =
                            options?.[1]?.values?.filter(op => op)?.length || 1;

                          const setVariantFieldValue = (
                            index,
                            position,
                            value
                          ) => {
                            if (currentVariants && currentVariants[index]) {
                              currentVariants[index][`option${position}`] =
                                value;
                            }
                          };

                          if (
                            !!value &&
                            index ===
                              (options?.[position - 1]?.values?.length || 0) - 1
                          ) {
                            currentOptions[position - 1].values = [
                              ...currentOptions[position - 1].values,
                              ''
                            ];
                          }
                          // update values trong options
                          // => chạy useEffect để update lại variant
                          currentOptions[position - 1].values[index] = value;

                          // Đoạn này có thể có vấn đề do cập nhật variant trong useEffect
                          //
                          if (position === 1) {
                            const startIndex = index * optionLength;
                            const endIndex = (index + 1) * optionLength - 1;

                            for (let i = startIndex; i <= endIndex; i++) {
                              setVariantFieldValue(i, position, value);
                            }
                          } else {
                            for (
                              let i = index;
                              i < currentVariants.length;
                              i += optionLength
                            ) {
                              setVariantFieldValue(i, position, value);
                            }
                          }
                          //

                          formikSale.setValues({
                            ...formikSale.values,
                            product_options_attributes: currentOptions,
                            product_variants_attributes: currentVariants
                          });
                        }}
                        error={
                          index < options?.[position - 1]?.values?.length - 1 &&
                          !options?.[position - 1]?.values[index] &&
                          formikSale.touched.product_options_attributes?.[
                            position - 1
                          ]?.values?.[index]
                        }
                        helperText={
                          index < options?.[position - 1]?.values?.length - 1 &&
                          !options?.[position - 1]?.values[index] &&
                          formikSale.touched.product_options_attributes?.[
                            position - 1
                          ]?.values?.[index] &&
                          'Không được để trống'
                        }
                      />
                    </Grid>
                  )
                )
              : null}
          </Grid>
        </Box>
        <IconButton
          aria-label="close"
          onClick={() => {
            if (options?.length === 1) {
              setClassify(prev =>
                prev.map(el =>
                  el.position === 1
                    ? {
                        ...el,
                        open: false
                      }
                    : el
                )
              );
              formikSale.setFieldValue('product_options_attributes', []);
            } else {
              if (position === 1) {
                formikSale.setFieldValue('product_options_attributes', [
                  {
                    ...options[1],
                    position: 1
                  }
                ]);
                setClassify(prev =>
                  prev.map(el =>
                    el.position === 2
                      ? {
                          ...el,
                          open: false
                        }
                      : el
                  )
                );
              } else {
                formikSale.setFieldValue('product_options_attributes', [
                  options[0]
                ]);
                setClassify(prev =>
                  prev.map(el =>
                    el.position === 2
                      ? {
                          ...el,
                          open: false
                        }
                      : el
                  )
                );
              }
            }
          }}
          sx={{
            position: 'absolute',
            right: 0,
            top: 0,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
    );
  };

  const renderCell = (field: any, indexValue: any) => {
    let variants = formikSale?.values?.product_variants_attributes;
    return (
      <SocialInputField
        key={`${indexValue}-${field}`}
        disabled={!!CUProduct || !!disabled}
        formik={formikSale}
        type={field === 'sku' ? 'text' : 'number'}
        defaultValue={variants?.[indexValue]?.[field]}
        id={`${indexValue}-${field}`}
        inputProps={{
          inputProps: {
            min: 0,
            max: 10
          }
        }}
        field={`product_variants_attributes[${indexValue}][${field}]`}
        required
        placeholder="Nhập vào"
        action={value => {
          if (field === 'inventory_quantity') {
            formikSale.setFieldValue(
              `product_variants_attributes[${indexValue}].old_inventory_quantity`,
              Number(value)
            );
            formikSale.setFieldValue(
              `product_variants_attributes[${indexValue}][${field}]`,
              Number(value)
            );
          } else {
            formikSale.setFieldValue(
              `product_variants_attributes[${indexValue}][${field}]`,
              value
            );
          }
        }}
        error={
          formikSale.touched.product_variants_attributes?.[indexValue]?.[
            field
          ] &&
          Boolean(
            formikSale.errors.product_variants_attributes?.[indexValue]?.[field]
          )
        }
        helperText={
          formikSale.touched.product_variants_attributes?.[indexValue]?.[
            field
          ] &&
          formikSale.errors.product_variants_attributes?.[indexValue]?.[field]
        }
      />
    );
  };

  React.useEffect(() => {
    if (formikSale.values.product_variants_attributes.length > 0) {
      formikSale.values.product_variants_attributes.forEach((item, index) => {
        formikSale.setFieldTouched(
          `product_variants_attributes[${index}].price`,
          true
        );
        formikSale.setFieldTouched(
          `product_variants_attributes[${index}].inventory_quantity`,
          true
        );
      });
    }
  }, [formikSale.values]);

  return (
    <Box className={classes.wrapDragDrop}>
      <Box className={classes.wrapInfoCreate}>
        <Typography
          sx={{
            textAlign: 'left',
            color:
              categories.length > 0 &&
              !categories[categories.length - 1].has_children
                ? theme.palette.text.primary
                : '#999'
          }}
          fontSize={20}
          fontWeight={600}
          marginBottom={classify[0].open ? 2 : 0}
        >
          Thông tin bán hàng
        </Typography>
        {categories.length > 0 &&
        !categories[categories.length - 1].has_children ? (
          <Grid container rowSpacing={2} className={classes.wrapTable}>
            <Grid item container>
              {classify[0].open ? (
                <Grid
                  item
                  container
                  spacing={2}
                  xs={12}
                  display={'flex'}
                  flexDirection={'column'}
                >
                  <Grid item>
                    <Typography>Phân loại hàng</Typography>
                  </Grid>
                  <Grid item>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: '100%'
                      }}
                    >
                      {classify[1].open ? (
                        <Box
                          sx={{
                            backgroundColor: 'background.secondary',
                            padding: '10px 10px',
                            display: 'flex',
                            borderRadius: '8px'
                          }}
                        >
                          {renderInputClassify(
                            'Nhóm phân loại 1',
                            'ví dụ: Màu sắc v.v',
                            'ví dụ: Trắng, Đỏ v.v',
                            1
                          )}
                        </Box>
                      ) : null}

                      {classify[2].open ? (
                        <Box
                          sx={{
                            // backgroundColor: '#F6F6F6',
                            backgroundColor: 'background.secondary',
                            padding: '10px 10px',
                            display: 'flex',
                            marginTop: '10px',
                            borderRadius: '8px'
                          }}
                        >
                          {renderInputClassify(
                            'Nhóm phân loại 2',
                            'ví dụ: Size, v.v',
                            'ví dụ: S, M, v.v',
                            2
                          )}
                        </Box>
                      ) : null}
                      {classify[1].open && classify[2].open ? null : (
                        <Box
                          sx={{
                            // backgroundColor: '#F6F6F6',
                            backgroundColor: 'background.secondary',
                            padding: '10px 10px',
                            display: 'flex',
                            marginTop: '10px',
                            borderRadius: '8px'
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ width: '150px' }}>
                              Nhóm phân loại 2
                            </Typography>

                            <ButtonCustom
                              disabled={!!disabled}
                              label={
                                <Typography style={{ fontWeight: 500 }}>
                                  <i className="fa-solid fa-plus"></i> Thêm nhóm
                                  phân loại 2
                                </Typography>
                              }
                              style={{ width: '220px' }}
                              action={() => {
                                setClassify(prev =>
                                  prev.map(item =>
                                    item.position === 2
                                      ? {
                                          ...item,
                                          open: true
                                        }
                                      : item
                                  )
                                );
                                formikSale.setFieldValue(
                                  'product_options_attributes',
                                  [
                                    formikSale.values
                                      ?.product_options_attributes[0],
                                    {
                                      name: '',
                                      position: 2,
                                      values: ['']
                                    }
                                  ]
                                );
                              }}
                            />
                          </Box>
                        </Box>
                      )}
                    </Box>
                  </Grid>
                </Grid>
              ) : null}
            </Grid>
            {!classify[0].open ? (
              <Grid item container xs={12} spacing={2} display={'flex'}>
                <Grid
                  item
                  container
                  display={'flex'}
                  flexDirection={'column'}
                  lg={6}
                  xl={3}
                >
                  <Grid item>
                    <Typography
                      sx={{ marginTop: '10px' }}
                      className={classes.inputCreateProduct}
                    >
                      <span className={classes.required}>*</span> Giá
                    </Typography>
                  </Grid>
                  <Grid item>
                    {/* <SocialInputFieldPrice
                    disabled={!!CUProduct}
                    formik={formikSale}
                    field={`product_variants_attributes[0].price`}
                    value={
                      formikSale.values?.product_variants_attributes?.[0]?.price
                    }
                    type="text"
                    inputProps={{
                      inputProps: {
                        min: 0,
                        max: 10
                      }
                    }}
                    onKeyPress={event => {
                      if (!/[0-9]/.test(event.key)) {
                        event.preventDefault();
                      }
                    }}
                    required
                    placeholder="Nhập vào"
                    style={{ width: '40%' }}
                    action={value =>
                      formikSale.setFieldValue(
                        `product_variants_attributes[0].price`,
                        value
                      )
                    }
                    error={
                      formikSale.touched.product_variants_attributes?.[0]
                        ?.price &&
                      Boolean(
                        formikSale.errors.product_variants_attributes?.[0]
                          ?.price
                      )
                    }
                    helperText={
                      formikSale.touched.product_variants_attributes?.[0]
                        ?.price &&
                      formikSale.errors.product_variants_attributes?.[0]?.price
                    }
                  /> */}
                    <Box className={classes.inputPrice}>
                      <SocialFieldUpdate
                        setVerify={setVerify}
                        verify={verify}
                        setLoading={setLoading}
                        formik={formikSale}
                        fieldUpdate={fieldUpdateProductPrice}
                        infoUpdate={infoUpdate}
                        spacing={0}
                        onKeyPress={event => {
                          if (!/[0-9]/.test(event.key)) {
                            event.preventDefault();
                          }
                        }}
                      />
                    </Box>
                  </Grid>
                </Grid>
                <Grid
                  item
                  container
                  display={'flex'}
                  flexDirection={'column'}
                  lg={6}
                  xl={3}
                >
                  <Grid item>
                    <Typography sx={{ marginTop: '10px' }}>
                      <span className={classes.required}>*</span> Tồn kho
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Box className={classes.inputPrice}>
                      <SocialInputField
                        disabled={!!CUProduct || !!disabled}
                        formik={formikSale}
                        field={`product_variants_attributes[0].inventory_quantity`}
                        value={
                          formikSale.values?.product_variants_attributes[0]
                            ?.inventory_quantity
                        }
                        type="number"
                        onKeyPress={event => {
                          if (!/[0-9]/.test(event.key)) {
                            event.preventDefault();
                          }
                        }}
                        required
                        placeholder="Nhập vào"
                        action={value => {
                          formikSale.setFieldValue(
                            'product_variants_attributes[0].inventory_quantity',
                            value
                          );
                          formikSale.setFieldValue(
                            'product_variants_attributes[0].old_inventory_quantity',
                            value
                          );
                        }}
                        error={
                          formikSale.touched.product_variants_attributes?.[0]
                            ?.inventory_quantity &&
                          Boolean(
                            formikSale.errors.product_variants_attributes?.[0]
                              ?.inventory_quantity
                          )
                        }
                        helperText={
                          formikSale.touched.product_variants_attributes?.[0]
                            ?.inventory_quantity &&
                          formikSale.errors.product_variants_attributes?.[0]
                            ?.inventory_quantity
                        }
                      />
                    </Box>
                  </Grid>
                </Grid>
                <Grid
                  item
                  container
                  display={'flex'}
                  flexDirection={'column'}
                  lg={6}
                  xl={3}
                >
                  <Grid item>
                    <Typography sx={{ marginTop: '10px' }}>SKU</Typography>
                  </Grid>
                  <Grid item>
                    <Box className={classes.inputPrice}>
                      <SocialInputField
                        disabled={!!CUProduct || !!disabled}
                        formik={formikSale}
                        field={`product_variants_attributes[0].sku`}
                        value={
                          formikSale.values?.product_variants_attributes[0]?.sku
                        }
                        type="text"
                        required
                        placeholder="Nhập vào"
                        action={value =>
                          formikSale.setFieldValue(
                            'product_variants_attributes[0].sku',
                            value
                          )
                        }
                        onKeyPress={event => {
                          const pattern = /[a-zA-Z0-9 ]/;
                          const inputChar = String.fromCharCode(event.charCode);
                          if (!pattern.test(inputChar)) {
                            event.preventDefault();
                          }
                        }}
                        error={
                          formikSale.touched.product_variants_attributes?.[0]
                            ?.sku &&
                          Boolean(
                            formikSale.errors.product_variants_attributes?.[0]
                              ?.sku
                          )
                        }
                        helperText={
                          formikSale.touched.product_variants_attributes?.[0]
                            ?.sku &&
                          formikSale.errors.product_variants_attributes?.[0]
                            ?.sku
                        }
                      />
                    </Box>
                  </Grid>
                </Grid>
                <Grid
                  item
                  container
                  display={'flex'}
                  flexDirection={'column'}
                  lg={6}
                  xl={3}
                >
                  <Grid item height={'34px'}></Grid>
                  <ButtonCustom
                    label={
                      <Typography style={{ fontWeight: 500 }}>
                        <i className="fa-solid fa-plus"></i> Thêm nhóm phân loại
                      </Typography>
                    }
                    style={{ width: '100%', height: '43px' }}
                    action={() => {
                      setClassify(prev =>
                        prev.map(item =>
                          item.position === 0 || item.position === 1
                            ? {
                                ...item,
                                open: true
                              }
                            : item
                        )
                      );
                      formikSale.setFieldValue('product_options_attributes', [
                        {
                          name: '',
                          position: 1,
                          values: ['']
                        }
                      ]);
                      formikSale.setFieldValue('product_variants_attributes', [
                        {
                          option1: null,
                          option2: null,
                          title: formikSale.values?.title,
                          position: 1,
                          compare_at_price: null,
                          weight: 0.25,
                          weight_unit: 'kg',
                          requires_shipping: true
                        }
                      ]);
                    }}
                    disabled={!!disabled}
                  />
                </Grid>
              </Grid>
            ) : (
              <Grid
                item
                container
                xs={12}
                spacing={2}
                display={'flex'}
                flexDirection={'column'}
              >
                <Grid item>
                  <Typography>Danh sách phân loại</Typography>
                </Grid>
                <Grid item>
                  <Box className={classes.wrapApplyToAll}>
                    <InputText
                      disabled={!!CUProduct || !!disabled}
                      field="priceAll"
                      placeholder="Nhập giá"
                      style={{ width: '100%' }}
                      styleInput={{
                        color: theme.palette.mode === 'dark' ? '#fff' : '#000',
                        padding: '0px',
                        backgroundColor:
                          theme.palette.mode === 'dark' ? '#121212' : '#fff',
                        borderRadius: '10px'
                      }}
                      action={value =>
                        setApplyToAll(prev => ({
                          ...prev,
                          priceAll: value
                        }))
                      }
                    />

                    {/* <SocialFieldUpdate
                      setVerify={setVerify}
                      verify={verify}
                      setLoading={setLoading}
                      formik={formikSale}
                      fieldUpdate={fieldUpdateProductPriceClass}
                      infoUpdate={infoUpdate}
                      spacing={0}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault();
                        }
                      }}
                    /> */}

                    <InputText
                      disabled={!!CUProduct || !!disabled}
                      field="inventoryAll"
                      placeholder="Tồn kho"
                      style={{ width: '100%' }}
                      styleInput={{
                        color: theme.palette.mode === 'dark' ? '#fff' : '#000',
                        padding: '0px',
                        backgroundColor:
                          theme.palette.mode === 'dark' ? '#121212' : '#fff',
                        borderRadius: '10px'
                      }}
                      action={value =>
                        setApplyToAll(prev => ({
                          ...prev,
                          inventoryQuantityAll: value,
                          oldInventoryQuantityAll: value
                        }))
                      }
                    />
                    <InputText
                      disabled={!!CUProduct || !!disabled}
                      field="skuAll"
                      placeholder="SKU"
                      style={{ width: '100%' }}
                      styleInput={{
                        color: theme.palette.mode === 'dark' ? '#fff' : '#000',
                        padding: '0px',
                        backgroundColor:
                          theme.palette.mode === 'dark' ? '#121212' : '#fff',
                        borderRadius: '10px'
                      }}
                      action={value =>
                        setApplyToAll(prev => ({
                          ...prev,
                          skuAll: value
                        }))
                      }
                    />
                    <ButtonInherit
                      disabled={
                        !applyToAll.priceAll &&
                        !applyToAll.inventoryQuantityAll &&
                        !applyToAll.oldInventoryQuantityAll &&
                        !applyToAll.skuAll
                      }
                      label="Áp dụng cho tất cả"
                      fullWidth
                      action={() => {
                        const { product_variants_attributes } =
                          formikSale.values;
                        if (!product_variants_attributes?.length) {
                          return;
                        }
                        const valuesToUpdate = [] as any;
                        if (!!applyToAll?.priceAll) {
                          valuesToUpdate.push({
                            fieldName: 'price',
                            value: applyToAll.priceAll
                          });
                        }
                        if (
                          !!applyToAll?.inventoryQuantityAll &&
                          !!applyToAll?.oldInventoryQuantityAll
                        ) {
                          valuesToUpdate.push({
                            fieldName: 'inventory_quantity',
                            value: applyToAll.inventoryQuantityAll
                          });
                          valuesToUpdate.push({
                            fieldName: 'old_inventory_quantity',
                            value: applyToAll.oldInventoryQuantityAll
                          });
                        }
                        if (!!applyToAll?.skuAll) {
                          valuesToUpdate.push({
                            fieldName: 'sku',
                            value: applyToAll.skuAll
                          });
                        }

                        if (!valuesToUpdate.length) {
                          return;
                        }
                        product_variants_attributes.forEach((el, index) => {
                          valuesToUpdate.forEach(({ fieldName, value }) => {
                            const element: any = document.getElementById(
                              `${index}-${fieldName}`
                            );
                            if (element) {
                              element.value = value;
                            }
                            formikSale.setFieldTouched(
                              `product_variants_attributes[${index}].${fieldName}`,
                              true
                            );
                            formikSale.setFieldValue(
                              `product_variants_attributes[${index}].${fieldName}`,
                              value
                            );
                          });
                        });
                      }}
                    />
                  </Box>

                  <TableContainer component={Box}>
                    <Table sx={{ minWidth: 700 }} aria-label="spanning table">
                      <TableHead>
                        <TableRow>
                          <TableCellHeader
                            align="center"
                            variant="head"
                            sx={{
                              width: '100px',
                              maxWidth: '100px',
                              wordBreak: 'break-word',
                              overflow: 'hidden'
                            }}
                          >
                            {formikSale?.values?.product_options_attributes[0]
                              ?.name?.length
                              ? formikSale?.values
                                  ?.product_options_attributes[0]?.name
                              : 'Nhóm phân loại 1'}
                          </TableCellHeader>
                          {formikSale?.values?.product_options_attributes[1] ? (
                            <TableCellHeader
                              align="center"
                              variant="head"
                              sx={{
                                width: '100px',
                                maxWidth: '100px',
                                wordBreak: 'break-word',
                                overflow: 'hidden'
                              }}
                            >
                              {formikSale?.values?.product_options_attributes[1]
                                ?.name?.length
                                ? formikSale?.values
                                    ?.product_options_attributes[1]?.name
                                : 'Nhóm phân loại 2'}
                            </TableCellHeader>
                          ) : null}

                          <TableCellHeader
                            align="center"
                            // className={classes.inputCreateProduct}
                          >
                            * Giá
                          </TableCellHeader>
                          <TableCellHeader
                            align="center"
                            // className={classes.inputCreateProduct}
                          >
                            * Tồn kho
                          </TableCellHeader>
                          <TableCellHeader
                            align="center"
                            // className={classes.inputCreateProduct}
                          >
                            SKU phân loại
                          </TableCellHeader>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {!option1?.length && !option2?.length
                          ? null
                          : option1?.length
                          ? option1?.map((item, index) =>
                              option2?.length ? (
                                option2.map((el, i) => (
                                  <RowVariant
                                    key={`${item}-${i}`}
                                    formik={formikSale}
                                    color={i === 0 ? item : null}
                                    item={item}
                                    size={option2?.length ? el : null}
                                    i={i}
                                    index={index}
                                    renderCell={renderCell}
                                    setObjectSelected={setObjectSelected}
                                    objectSelected={objectSelected}
                                  />
                                ))
                              ) : (
                                <RowVariant
                                  key={`${index}-${item}`}
                                  formik={formikSale}
                                  color={item}
                                  item={item}
                                  index={index}
                                  i={0}
                                  renderCell={renderCell}
                                  setObjectSelected={setObjectSelected}
                                  objectSelected={objectSelected}
                                />
                              )
                            )
                          : option2.map((el, i) => (
                              <RowVariant
                                key={`${el}-${i}`}
                                formik={formikSale}
                                color={i === 0 ? ' ' : null}
                                size={el}
                                i={i}
                                renderCell={renderCell}
                                setObjectSelected={setObjectSelected}
                                objectSelected={objectSelected}
                              />
                            ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>
            )}
          </Grid>
        ) : (
          <Typography sx={{ color: '#999', marginTop: '20px' }}>
            Có thể điều chỉnh sau khi chọn ngành hàng
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default React.memo(SaleInformation);
