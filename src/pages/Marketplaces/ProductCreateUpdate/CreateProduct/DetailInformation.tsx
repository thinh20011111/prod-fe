import {
  Box,
  FormControl,
  Grid,
  InputAdornment,
  ListItemText,
  MenuItem,
  Select,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import { debounce } from 'lodash';
import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  addValueAttributeApi,
  getBrandApi,
  productCategories,
  removeValueAttributeApi
} from 'src/apis/socialMarketplace.api';
import InputType from 'src/components/Input/InputType';
import { buttonColor, colorBlue } from 'src/constants/styles';
import * as Yup from 'yup';

const useStyles = makeStyles((theme: any) => ({
  wrapDragDrop: {
    marginTop: '10px',
    borderRadius: '8px',
    backgroundColor: theme.palette.background.primary,
    padding: '20px 20px 50px',
    overflow: 'hidden',
    position: 'relative'
  },
  wrapTable: {
    marginTop: '10px'
  },
  wrapHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  required: {
    color: 'red'
  },
  moreOrShrink: {
    position: 'absolute',
    bottom: '0px',
    right: 0,
    background: theme.palette.mode === 'dark' ? '#242526e6' : '#ffffffe6',
    height: '36px'
  }
}));

const DetailInformation = props => {
  const {
    CUProduct,
    renderError,
    setDataForm,
    categories,
    productInfo,
    setErrorDetailInfo,
    setValidateCUPProduct,
    disabled
  } = props;

  const classes = useStyles();
  const theme: any = useTheme();
  const history = useHistory();

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const dispatch = useDispatch();

  const [listField, setListField] = React.useState<any>([]);
  const [moreOrShrink, setMoreOrShrink] = React.useState<
    string | 'more' | 'shrink'
  >('more');
  const [listBrand, setListBrand] = React.useState<any>([]);

  const validationSchema = Yup.object().shape({
    brand: Yup.object().shape({
      id: Yup.mixed().required('Thương hiệu không được để trống')
    }),
    product_attribute_informations_attributes: Yup.array().of(
      Yup.object()
        .test(
          'compare with dateManufacture',
          'Ngày hết hạn nhỏ hơn ngày sản xuất',
          function (el) {
            const dateManufacture = this.parent.find(
              ele => ele.name === 'Ngày sản xuất'
            );
            const dateExpiration: any =
              el.name === 'Ngày hết hạn' ? el.value : null;

            if (
              dateManufacture?.value?.value instanceof Date &&
              dateExpiration?.value instanceof Date
            ) {
              return dateManufacture?.value?.value < dateExpiration?.value;
            }

            return true;
          }
        )
        .test(
          'compare with today',
          'Ngày hết hạn nhỏ hơn ngày vận chuyển',
          function (el) {
            const toDay = new Date().setDate(new Date().getDate() + 7);
            const dateExpiration: any =
              el?.name === 'Ngày hết hạn' ? el?.value : null;

            if (dateExpiration?.value instanceof Date) {
              return toDay <= dateExpiration?.value;
            }

            return true;
          }
        )
    )
  });

  const formikDetail: any = useFormik<any>({
    initialValues: {
      brand: null as any,
      product_attribute_informations_attributes: [] as any
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      setDataForm(prev => ({
        ...prev,
        ...values
      }));
      setValidateCUPProduct(prev => ({ ...prev, detailInfo: true }));
    }
  });

  const productAttInfo =
    formikDetail?.values?.product_attribute_informations_attributes;

  React.useEffect(() => {
    setErrorDetailInfo(
      Object.keys(formikDetail.errors).length > 0
        ? { ...formikDetail.errors }
        : {}
    );
  }, [formikDetail.errors]);

  React.useEffect(() => {
    if (
      categories.length > 0 &&
      !categories[categories.length - 1].has_children
    ) {
      getAttributesCategory(categories[categories.length - 1].id);
      getBrandByCategory(categories[categories.length - 1].id);
    }
    return () => {
      setListField([]);
    };
  }, [
    categories?.length,
    !categories[categories.length - 1].has_children &&
      categories[categories.length - 1].id
  ]);

  React.useEffect(() => {
    if (
      (listField.length && !productInfo?.id) ||
      categories[categories.length - 1].id !== productInfo?.product_category?.id
    ) {
      formikDetail.setFieldValue(
        'product_attribute_informations_attributes',
        listField.map(el => ({
          product_attribute_id: el.id,
          name: el.name,
          value: [],
          unit: ''
        }))
      );
    }
  }, [JSON.stringify(listField), productInfo]);

  React.useLayoutEffect(() => {
    if (!!CUProduct) {
      formikDetail.submitForm();
    }
  }, [!!CUProduct]);

  React.useEffect(() => {
    if (!!productInfo?.id && listField?.length) {
      const tempData: any = [];

      for (let i = 0; i < listField.length; i++) {
        const field = listField[i];

        const indexValue =
          productInfo?.product_attribute_informations?.findIndex(
            item => item.product_attribute_id === field?.id
          );

        let dataValue;
        if (field?.product_attribute_values?.length) {
          dataValue = field?.product_attribute_values.filter(item =>
            productInfo?.product_attribute_informations[
              indexValue
            ]?.value?.includes(item?.value)
          );
        } else {
          dataValue =
            productInfo?.product_attribute_informations[indexValue]?.value;
        }

        const newData = {
          product_attribute_id: field?.id,
          name: field?.name,
          value: indexValue < 0 ? '' : dataValue,
          unit: productInfo?.product_attribute_informations?.[indexValue]?.unit
        };
        tempData.push(newData);
      }

      formikDetail.setValues({
        brand: productInfo?.brand,
        product_attribute_informations_attributes: tempData
      });
    }
  }, [productInfo?.id, listField]);

  const handleShowData = typeMoreOrShrink => {
    setMoreOrShrink(typeMoreOrShrink);
  };

  const getAttributesCategory = async id => {
    try {
      setIsLoading(true);
      let res: any = await productCategories(id, null);
      if (res.status === 200) {
        if (res.data.category_attributes.length > 0) {
          setListField(
            res.data.category_attributes.map(el => el.product_attribute)
          );
        } else {
          setListField([]);
        }
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getBrandByCategory = async id => {
    formikDetail.setFieldValue('brand', null);

    let res: any = await getBrandApi({ product_category_id: id });
    if (res.status === 200) {
      if (res.data.length > 0) {
        setListBrand(res.data);
      } else {
        setListBrand([]);
      }
    }
  };

  const handleDebounceFn = async inputValue => {
    try {
      const res = await getBrandApi({
        product_category_id: categories[categories.length - 1].id,
        q: inputValue
      });
      if (res.status === 200) {
        setListBrand(res.data);
      }
    } catch (e) {}
  };

  const handleChangeSelectUnit = (e, idx) => {
    formikDetail.setFieldValue(
      `product_attribute_informations_attributes[${idx}].unit`,
      e.target.value
    );
  };

  const debounceFn = debounce(handleDebounceFn, 1000);

  const getApiByKey = value => {
    debounceFn(value);
  };

  const addValueAttribute = async (id, data) => {
    let res = await addValueAttributeApi(id, data);
    if (res.status === 200) {
      const index = listField.findIndex(item => item.id === id);
      setListField([
        ...listField.slice(0, index),
        {
          ...listField[index],
          product_attribute_values: [
            ...listField[index].product_attribute_values,
            data
          ]
        },
        ...listField.slice(index + 1)
      ]);
    }
  };

  const removeValueAttribute = async (id, data) => {
    let res = await removeValueAttributeApi(id, data);
    if (res.status === 200) {
      const index = listField.findIndex(item => item.id === id);
      setListField([
        ...listField.slice(0, index),
        {
          ...listField[index],
          product_attribute_values: listField[
            index
          ].product_attribute_values.filter(
            el => el.id !== data.attribute_value_id
          )
        },
        ...listField.slice(index + 1)
      ]);
    }
  };

  const renderRow = (title, secondary, content, field, index) => {
    return (
      <Grid
        key={index}
        container
        item
        lg={6}
        xl={4}
        sx={{
          marginTop: '10px',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Grid item minHeight={'34.5px'} margin={'6px'}>
          <ListItemText
            primary={title}
            secondary={secondary}
            sx={{
              display: 'flex',
              alignItems: 'center'
            }}
          />
        </Grid>
        <Grid item>
          {content}
          {renderError(formikDetail, field)}
        </Grid>
      </Grid>
    );
  };

  const renderEndAdornment = (filed, index) => {
    return {
      endAdornment: (
        <InputAdornment position="start">
          <FormControl
            sx={{
              minWidth: 90,
              mr: '-8px',
              '& .MuiInputBase-root': {
                borderTopLeftRadius: '0px !important',
                borderBottomLeftRadius: '0px !important'
              }
            }}
            size="small"
          >
            <Select
              value={
                formikDetail.values.product_attribute_informations_attributes[
                  index
                ]?.unit || filed?.list_units?.[0]
              }
              onChange={e => handleChangeSelectUnit(e, index)}
              disabled={disabled}
            >
              {filed?.list_units?.map(unit => (
                <MenuItem value={unit}>{unit}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </InputAdornment>
      )
    };
  };

  if (isLoading) {
    return null;
  }

  return (
    <Box
      className={classes.wrapDragDrop}
      sx={{ maxHeight: moreOrShrink === 'more' ? ' 328px' : '100%' }}
    >
      <Box className={classes.wrapHeader}>
        <Typography
          sx={{
            color:
              categories.length > 0 &&
              !categories[categories.length - 1].has_children
                ? theme.palette.text.primary
                : '#999'
          }}
          fontSize={20}
          fontWeight={600}
        >
          Thông tin chi tiết
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {renderRow(
          <Typography align="right" fontSize={15} minHeight={'26.5px'}>
            <span className={classes.required}>*</span> Thương hiệu
          </Typography>,
          '',
          <>
            <InputType
              formik={formikDetail}
              field="brand"
              typeInput="options"
              placeholder="Vui lòng chọn"
              options={listBrand}
              defaultValue={productInfo?.id ? productInfo.brand : ''}
              getApiByKey={getApiByKey}
              helperText={true}
              disabled={disabled}
            />
            <Typography
              fontSize={14}
              fontWeight={500}
              color={colorBlue.color}
              sx={{ cursor: 'pointer' }}
              onClick={() =>
                history.push(
                  `/marketplace/shop/brand?page_id=${productOwner?.id}`
                )
              }
            >
              Nhấn vào để thêm thương hiệu của bạn.
            </Typography>
          </>,
          'brand',
          ''
        )}

        {listField?.length
          ? listField.map((item, index) =>
              renderRow(
                <Typography mr={1} fontSize={15} align="left" noWrap>
                  {item.name}
                </Typography>,
                item.count_values > 1 ? (
                  <Typography fontSize={13} align="right">
                    {`${
                      formikDetail.values
                        .product_attribute_informations_attributes[index]?.value
                        ?.length || 0
                    }/` + item.count_values}
                  </Typography>
                ) : (
                  ''
                ),
                <InputType
                  formik={formikDetail}
                  field={`product_attribute_informations_attributes[${index}].value`}
                  date={
                    formikDetail.values
                      ?.product_attribute_informations_attributes[index]
                      ?.value?.[0]
                  }
                  index={index}
                  defaultValue={
                    categories[categories.length - 1].id !==
                    productInfo?.product_category?.id
                      ? []
                      : item.count_values > 1
                      ? productInfo?.id
                        ? productAttInfo[index]?.value
                        : []
                      : productAttInfo[index]?.value
                      ? productAttInfo[index]?.value[0]
                      : ''
                  }
                  typeInput={item.data_type}
                  type={item.data_type === 'date' ? 'date' : ''}
                  styleFieldDate={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                  multiple={item.count_values > 1}
                  limitTags={item.count_values ? item.count_values : -1}
                  placeholder={
                    formikDetail.values
                      .product_attribute_informations_attributes[index]?.value
                      ?.length
                      ? ''
                      : item.data_type === 'string'
                      ? 'Vui lòng nhập'
                      : 'Vui lòng chọn'
                  }
                  options={item.product_attribute_values}
                  disableCloseOnSelect={item.count_values > 1}
                  onChange={value =>
                    addValueAttribute(item.id, {
                      value: value
                    })
                  }
                  handleDelete={id => {
                    removeValueAttribute(item.id, {
                      attribute_value_id: id
                    });
                  }}
                  action={value => {
                    formikDetail.setFieldValue(
                      `product_attribute_informations_attributes[${index}].value`,
                      value ? { value } : ''
                    );
                  }}
                  disabled={disabled}
                  inputProps={
                    item?.list_units?.length
                      ? renderEndAdornment(item, index)
                      : null
                  }
                />,
                item.code,
                index
              )
            )
          : null}
      </Grid>
      <Grid
        marginTop={1.5}
        marginRight={1.5}
        display={'flex'}
        justifyContent={'flex-end'}
        color={buttonColor.backgroundColor}
        className={classes.moreOrShrink}
        sx={{
          width: moreOrShrink === 'more' ? '100%' : '60px'
        }}
      >
        <Typography
          fontStyle={'italic'}
          sx={{ cursor: 'pointer' }}
          onClick={() => {
            handleShowData(moreOrShrink === 'more' ? 'shrink' : 'more');
          }}
        >
          {moreOrShrink === 'more' ? 'Xem thêm' : 'Thu gọn'}
        </Typography>
      </Grid>
    </Box>
  );
};

export default React.memo(DetailInformation);
