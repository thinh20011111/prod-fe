import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import {
  Box,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ButtonOptions from 'src/components/Button/ButtonOptions';
import { buttonColor } from 'src/constants/styles';
import { resetProduct } from 'src/store/action/socialProductAction';
import * as Yup from 'yup';

const useStyles = makeStyles((theme: any) => ({
  wrapDragDrop: {
    marginTop: '10px',
    borderRadius: '8px',
    backgroundColor: theme.palette.background.primary,
    padding: '20px'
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
  wrapHelper: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  }
}));

const OtherInformation = props => {
  const {
    CUProduct,
    productInfo,
    renderError,
    setDataForm,
    categories,
    setValidateCUPProduct,
    setErrorOtherInfo,
    disabled
  } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const infoPreview = useSelector(
    (state: any) => state.productReducer.infoPreview
  );

  const dispatch = useDispatch();

  const validationSchema = Yup.object().shape({
    days_to_ship: Yup.number().test(
      'days_to_ship',
      'Thời gian chuẩn bị hàng của bạn ngoài phạm vi ngày chuẩn bị hàng. Vui lòng thay đổi thời gian khác',
      (value, { parent }) => {
        if (
          (parent.pre_order === true &&
            (parent.days_to_ship < 7 || parent.days_to_ship > 15)) ||
          !value
        ) {
          return false;
        }

        return true;
      }
    )
  });

  const formikOther: any = useFormik<any>({
    initialValues: {
      pre_order: false,
      condition: 'new_product' as any,
      days_to_ship: 7 as any
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      setDataForm(prev => ({
        ...prev,
        ...values
      }));
      setValidateCUPProduct(prev => ({ ...prev, otherInfo: true }));
    }
  });

  React.useEffect(() => {
    setErrorOtherInfo(
      Object.keys(formikOther.errors).length > 0
        ? { ...formikOther.errors }
        : {}
    );
  }, [formikOther.errors]);

  React.useLayoutEffect(() => {
    if (!!CUProduct) {
      formikOther.submitForm();
    }
  }, [!!CUProduct]);

  React.useEffect(() => {
    if (formikOther.values.pre_order) {
      formikOther.setFieldValue(
        'days_to_ship',
        productInfo?.days_to_ship ? productInfo?.days_to_ship : 7
      );
    } else {
      formikOther.setFieldValue('days_to_ship', 2);
    }
  }, [formikOther.values.pre_order]);

  React.useEffect(() => {
    if (!!productInfo?.id) {
      let tempData = {
        pre_order: productInfo?.pre_order,
        condition: productInfo?.condition,
        days_to_ship: productInfo?.days_to_ship
      };
      formikOther.setValues(tempData);
      return () => {
        dispatch(resetProduct());
      };
    } else {
      formikOther.handleReset();
    }
  }, [productInfo?.id]);

  const handleRadioChangePreOrder = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    formikOther.setFieldValue(
      'pre_order',
      (event.target as HTMLInputElement).value === 'true' ? true : false
    );
  };
  const handleRadioChangeCondition = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if ((event.target as HTMLInputElement).value === 'new_product') {
      formikOther.setFieldValue('condition', 'new_product');
    } else {
      formikOther.setFieldValue('condition', 'used_product');
    }
  };

  const renderRow = (title, secondary, content, field) => {
    return (
      <Grid
        container
        item
        xs={12}
        sm={12}
        md={12}
        lg={12}
        xl={12}
        sx={{ marginTop: '10px' }}
        spacing={2}
      >
        <Grid item xs={2}>
          <Typography sx={{ marginTop: '10px  ' }}>{title}</Typography>
        </Grid>
        <Grid item xs={10}>
          {content}
          {renderError(formikOther, field)}
        </Grid>
      </Grid>
    );
  };

  return (
    <Box className={classes.wrapDragDrop}>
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
          Thông tin khác
        </Typography>
      </Box>
      {categories.length > 0 &&
      !categories[categories.length - 1].has_children ? (
        <Grid container>
          <Grid container item xs={12} md={12} lg={12} sm={12} xl={12}>
            {renderRow(
              <Typography fontSize={15}>Hàng đặt trước</Typography>,
              '',
              <Grid item xs={12}>
                <FormControl variant="standard">
                  <RadioGroup
                    row
                    aria-labelledby="demo-error-radios"
                    value={formikOther.values.pre_order}
                    onChange={handleRadioChangePreOrder}
                  >
                    <FormControlLabel
                      value={false}
                      control={<Radio disabled={!!disabled} />}
                      label="Không"
                      sx={{
                        '& .Mui-checked': {
                          color: `${buttonColor.backgroundColor} !important`
                        }
                      }}
                    />
                    <FormControlLabel
                      value={true}
                      control={<Radio disabled={!!disabled} />}
                      label="Đồng ý"
                      sx={{
                        '& .Mui-checked': {
                          color: `${buttonColor.backgroundColor} !important`
                        }
                      }}
                    />
                  </RadioGroup>
                  {!formikOther.values.pre_order ? (
                    <Typography fontSize={14} color="#888">
                      Tôi sẽ gửi hàng trong 2 ngày (không bao gồm các ngày nghỉ
                      lễ, Tết và những ngày đơn vị vận chuyển không làm việc)
                    </Typography>
                  ) : (
                    <Box>
                      <Box className={classes.wrapHelper}>
                        <Typography fontSize={14} color="#888">
                          Tôi cần
                        </Typography>{' '}
                        <TextField
                          sx={{ width: '70px' }}
                          size="small"
                          type="number"
                          aria-describedby="days_to_ship"
                          value={formikOther.values.days_to_ship}
                          onChange={e => {
                            formikOther.setFieldValue(
                              'days_to_ship',
                              e.target.value
                            );
                          }}
                          disabled={!!disabled}
                        />{' '}
                        <Typography fontSize={14} color="#888">
                          ngày thời gian chuẩn bị hàng (tối thiểu: 7 ngày - tối
                          đa: 15 ngày)
                        </Typography>
                      </Box>

                      <FormHelperText
                        error={Boolean(formikOther.errors?.days_to_ship)}
                        id="days_to_ship"
                      >
                        {formikOther.errors?.days_to_ship
                          ? formikOther.errors?.days_to_ship
                          : ''}
                      </FormHelperText>
                    </Box>
                  )}
                </FormControl>
              </Grid>,
              'pre_order'
            )}
            {renderRow(
              <Typography fontSize={15}>Tình trạng</Typography>,
              '',
              <Grid item>
                <RadioGroup
                  row
                  aria-labelledby="demo-error-radios"
                  value={formikOther.values.condition}
                  onChange={handleRadioChangeCondition}
                >
                  <FormControlLabel
                    value={'new_product'}
                    control={<Radio disabled={!!disabled} />}
                    label="Mới"
                    sx={{
                      '& .Mui-checked': {
                        color: `${buttonColor.backgroundColor} !important`
                      }
                    }}
                  />
                  <FormControlLabel
                    value={'used_product'}
                    control={<Radio disabled={!!disabled} />}
                    label="Đã qua sử dụng"
                    sx={{
                      '& .Mui-checked': {
                        color: `${buttonColor.backgroundColor} !important`
                      }
                    }}
                  />
                </RadioGroup>

                {/* <ButtonOptions
                  label={
                    formikOther.values.condition === 'used_product'
                      ? 'Đã sử dụng'
                      : 'Mới'
                  }
                  endIcon={<ArrowDropDownIcon sx={{ fontSize: '25px' }} />}
                  options={[
                    {
                      id: 'new_product',
                      label: 'Mới',
                      labelStyle: {
                        color:
                          formikOther.values.condition === 'new_product'
                            ? buttonColor.backgroundColor
                            : theme.palette.text.primary,
                        fontSize: '15px',
                        fontWeight: 400
                      },
                      action: () => {
                        formikOther.setFieldValue('condition', 'new_product');
                      }
                    },
                    {
                      id: 'used_product',
                      label: 'Đã sử dụng',
                      labelStyle: {
                        color:
                          formikOther.values.condition === 'used_product'
                            ? buttonColor.backgroundColor
                            : theme.palette.text.primary,
                        fontSize: '15px',
                        fontWeight: 400
                      },
                      action: () => {
                        formikOther.setFieldValue('condition', 'used_product');
                      }
                    }
                  ]}
                  style={{
                    width: '230px',
                    height: '43px',
                    borderRadius: 'unset',
                    margin: '0px 5px',
                    justifyContent: 'space-between',
                    backgroundColor: theme.palette.background.primary,
                    color: theme.palette.text.primary,
                    border: theme.palette.border.light,
                    '&:hover': {
                      backgroundColor: 'button.custom.hover'
                    }
                  }}
                  width="230px"
                  labelStyle={{ fontSize: '15px', fontWeight: 400 }}
                /> */}
              </Grid>,
              'condition'
            )}
          </Grid>
        </Grid>
      ) : (
        <Typography sx={{ color: '#999', marginTop: '20px' }}>
          Có thể điều chỉnh sau khi chọn ngành hàng
        </Typography>
      )}
    </Box>
  );
};

export default React.memo(OtherInformation);
