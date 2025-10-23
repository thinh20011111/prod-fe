import {
  Box,
  Divider,
  Grid,
  InputAdornment,
  ListItemText,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import InputType from 'src/components/Input/InputType';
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
  }
}));

const TransportInformation = props => {
  const {
    CUProduct,
    productInfo,
    renderError,
    setDataForm,
    categories,
    setErrorTransportInfo,
    setValidateCUPProduct,
    disabled
  } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const history = useHistory();
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const infoPreview = useSelector(
    (state: any) => state.productReducer.infoPreview
  );
  const dispatch = useDispatch();

  const validationSchema = Yup.object().shape({
    weight_package: Yup.number()
      .typeError('Số cân nặng hàng không hợp lệ. Vui lòng nhập lại!')
      .min(1, 'Giá trị phải lớn hơn hoặc bằng 1')
      .max(100000, 'Giá trị không được lớn hơn 100kg')
      .required('Không được để ô trống')
  });

  const formikTransport: any = useFormik<any>({
    initialValues: {
      weight_package: null as any,
      length_package: null as any,
      width_package: null as any,
      height_package: null as any
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      setDataForm(prev => ({
        ...prev,
        ...values
      }));
      setValidateCUPProduct(prev => ({ ...prev, transportInfo: true }));
    }
  });

  const handleKeyPress = React.useCallback(event => {
    const charCode = event.which || event.keyCode;
    // Kiểm tra xem phím được nhấn có phải là số không
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }, []);

  React.useEffect(() => {
    formikTransport.validateForm();
  }, []);

  React.useEffect(() => {
    setErrorTransportInfo(
      Object.keys(formikTransport.errors).length > 0
        ? { ...formikTransport.errors }
        : {}
    );
  }, [formikTransport.errors]);

  React.useLayoutEffect(() => {
    if (!!CUProduct) {
      formikTransport.submitForm();
    }
  }, [!!CUProduct]);

  React.useEffect(() => {
    if (!!productInfo?.id) {
      let tempData = {
        weight_package: productInfo?.weight_package,
        length_package: productInfo?.length_package,
        width_package: productInfo?.width_package,
        height_package: productInfo?.height_package
      };
      formikTransport.setValues(tempData);
      return () => {
        dispatch(resetProduct());
      };
    } else {
      formikTransport.handleReset();
    }
  }, [productInfo?.id]);

  const renderRow = (title, secondary, content, field) => {
    return (
      <Grid
        container
        item
        xs={12}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}
      >
        <Grid item>
          <ListItemText primary={title} secondary={secondary} />
        </Grid>
        <Grid item>
          {content}
          {renderError(formikTransport, field)}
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
          Vận chuyển
        </Typography>
      </Box>
      {categories.length > 0 &&
      !categories[categories.length - 1].has_children ? (
        <Grid container item xs={12} gap="20px">
          <Grid
            container
            item
            xs={12}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <Grid item xs={3.5}>
              <ListItemText
                primary={
                  <Typography fontSize={15}>
                    Cân nặng (sau khi đóng gói)
                    <span className={classes.required}>*</span>
                  </Typography>
                }
                secondary={''}
              />
              <InputType
                required={true}
                formik={formikTransport}
                field="weight_package"
                typeInput="string"
                type="number"
                error={
                  formikTransport.errors.weight_package &&
                  formikTransport.touched.weight_package
                }
                placeholder="Nhập vào"
                onKeyPress={handleKeyPress}
                action={value =>
                  formikTransport.setFieldValue('weight_package', value)
                }
                inputProps={{
                  endAdornment: (
                    <>
                      <Divider sx={{ height: 28 }} orientation="vertical" />
                      <InputAdornment
                        position="end"
                        sx={{
                          marginRight: '10px',
                          borderLeft: '1px solid #d2d2d2'
                        }}
                      >
                        gr
                      </InputAdornment>
                    </>
                  )
                }}
                disabled={!!disabled}
              />
              {!!formikTransport.values['weight_package'] && (
                <Typography
                  margin="4px 0 8px 0"
                  fontSize={14}
                  color={theme.palette.text.secondary}
                >{`(${
                  formikTransport.values['weight_package'] / 1000
                } kg)`}</Typography>
              )}
            </Grid>
            {renderError(formikTransport, 'weight_package')}
          </Grid>

          <Grid
            container
            item
            xs={12}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <Grid item>
              <ListItemText
                primary={
                  <Typography fontSize={15}>
                    Kích thước đóng gói (sau khi đóng gói)
                  </Typography>
                }
                secondary={''}
              />
            </Grid>
            <Grid item>
              <Grid
                container
                item
                xs={12}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <Grid item xs={3.5}>
                  <InputType
                    formik={formikTransport}
                    field="width_package"
                    action={value =>
                      formikTransport.setFieldValue('width_package', value)
                    }
                    typeInput="string"
                    placeholder="R"
                    inputProps={{
                      endAdornment: (
                        <>
                          <Divider sx={{ height: 28 }} orientation="vertical" />
                          <InputAdornment
                            position="end"
                            sx={{
                              marginRight: '10px',
                              borderLeft: '1px solid #d2d2d2'
                            }}
                          >
                            cm
                          </InputAdornment>
                        </>
                      )
                    }}
                    disabled={!!disabled}
                  />
                </Grid>
                <Grid display="flex" justifyContent="center" item xs={0.5}>
                  X
                </Grid>
                <Grid item xs={3.5}>
                  <InputType
                    formik={formikTransport}
                    field="length_package"
                    action={value =>
                      formikTransport.setFieldValue('length_package', value)
                    }
                    typeInput="string"
                    placeholder="D"
                    inputProps={{
                      endAdornment: (
                        <>
                          <Divider sx={{ height: 28 }} orientation="vertical" />
                          <InputAdornment
                            position="end"
                            sx={{
                              marginRight: '10px',
                              borderLeft: '1px solid #d2d2d2'
                            }}
                          >
                            cm
                          </InputAdornment>
                        </>
                      )
                    }}
                    disabled={!!disabled}
                  />
                </Grid>
                <Grid display="flex" justifyContent="center" item xs={0.5}>
                  X
                </Grid>
                <Grid item xs={3.5}>
                  <InputType
                    formik={formikTransport}
                    field="height_package"
                    action={value =>
                      formikTransport.setFieldValue('height_package', value)
                    }
                    typeInput="string"
                    placeholder="C"
                    inputProps={{
                      endAdornment: (
                        <>
                          <Divider sx={{ height: 28 }} orientation="vertical" />
                          <InputAdornment
                            position="end"
                            sx={{
                              marginRight: '10px',
                              borderLeft: '1px solid #d2d2d2'
                            }}
                          >
                            cm
                          </InputAdornment>
                        </>
                      )
                    }}
                    disabled={!!disabled}
                  />
                </Grid>
              </Grid>
              {renderError(formikTransport, 'weight')}
            </Grid>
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

export default React.memo(TransportInformation);
