import {
  Box,
  Dialog,
  DialogActions,
  DialogTitle,
  FormControl,
  InputAdornment,
  TextField,
  Theme,
  createTheme
} from '@mui/material';
import { makeStyles, ThemeProvider } from '@mui/styles';
import { useFormik } from 'formik';
import React from 'react';
import { investmentRequest } from 'src/apis/socialGrow.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor } from 'src/constants/styles';
import * as Yup from 'yup';

const useStyles = makeStyles((theme: Theme) => ({
  styleTextField: {
    '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: `${buttonColor.backgroundColor} !important`
    },
    '& .Mui-focused': {
      color: `${buttonColor.backgroundColor} !important`
    }
  }
}));
const theme = createTheme();
export default function DialogInvestmentProject(props) {
  const { open, setOpen, id, setOpenSnackbar, setNoti } = props;
  const classes = useStyles();

  const [isLoading, setIsLoading] = React.useState<any>(false);
  const handleClose = () => {
    setOpen(false);
  };

  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .min(3, 'Không được để trống, tối thiểu 3 kí tự')
      .max(50, 'Không được nhập quá 50 kí tự')
      .transform(value => {
        if (typeof value === 'string' && value !== null) {
          return value.trim();
        }
        return value;
        })
      .required('Trường này không được bỏ trống'),
    email: Yup.string()
      .email('Địa chỉ email không hợp lệ')
      .required('Trường này không được bỏ trống'),
    phone_number: Yup.string()
      .matches(phoneRegExp, 'Vui lòng nhập đúng, số điện thoại chỉ chứa số đầu cuối không được có khoảng cách')
      .typeError('Số điện thoại không hợp lệ.Vui lòng nhập lại!!')
      .min(10, 'Số điện thoại phải bằng 10 số')
      .max(10, 'Số điện thoại phải bằng 10 số')
      .nullable()
      .required('Trường này không được bỏ trống'),
    company: Yup.string()
      .max(150, 'Không được nhập quá 150 kí tự')
      .min(3, 'Không được để trống, tối thiểu 3 kí tự')
      .transform(value => {
        if (typeof value === 'string' && value !== null) {
          return value.trim();
        }
        return value;
        })
      .required('Trường này không được bỏ trống'),
    address: Yup.string()
      .max(250, 'Không được nhập quá 250 kí tự')
      .min(3,'Tối thiểu 3 kí tự, không được để trống!!!!')
      .required('Trường này không được bỏ trống'),
    share: Yup.string()
      .required('Trường này không được bỏ trống')
      .matches(/^[0-9]+$/, 'Chỉ được nhập số')
      .test('share', 'Vui lòng nhập giá trị không được vượt quá 100%', value => value <= 100)
      .max(100,'Giá trị không được vượt quá 100%'),
    amount: Yup.number()
      .test(
        'amount',
        'Vui lòng nhập giá trị lớn hơn 1000',
        value => Number(value!) >= 1000
      )
      .max(100000000000000, 'Số tiền không được vượt quá 100.000.000.000 VND')
      .required('Trường này không được bỏ trống')
  });

  const formik = useFormik({
    initialValues: {
      email: '',
      name: '',
      company: '',
      address: '',
      phone_number: '',
      amount: '',
      share: ''
    },
    enableReinitialize: true,
    validationSchema: validationSchema,
    onSubmit: (values, { setSubmitting }) => {
      handleSubmitInvestment(values);
    }
  });
  const handleSubmitInvestment = async values => {
    setIsLoading(true);
    try {
      let res = await investmentRequest(id, values);
      if (res.status === 200) {
        setIsLoading(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message:
            'Yêu cầu đầu tư của bạn đang được chúng tôi xử lý, xin vui lòng chờ phản hồi!'
        });
        handleClose();
      }
    } catch (error) {
      setIsLoading(false);
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Gửi yêu cầu thất bại!'
      });
    }
  };
  const {
    values,
    errors,
    touched,
    handleChange,
    handleSubmit,
    handleBlur,
    isSubmitting,
    isValid
  } = formik;

  const formatCurrency = value => {
    const formatter = new Intl.NumberFormat('vi-VN', {
      currency: 'VND',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
    return formatter.format(value);
  };

  const handleAmountChange = event => {
    const inputAmount = event.target.value.replace(/\D/g, ''); // Loại bỏ tất cả các ký tự không phải số
    formik.setFieldValue('amount', inputAmount);
  };

  const isFormEmpty = Object.values(values).every(value => value === '');
  const isFormValid = isValid && !isFormEmpty;

  return (
    <div>
    <ThemeProvider theme={theme}>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="xl"
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <form onSubmit={handleSubmit}>
          <DialogTitle id="alert-dialog-title" sx={{ textAlign: 'center' }}>
            Yêu cầu đầu tư
          </DialogTitle>
          <Box sx={{ maxWidth: '45vw', width: '45vw', padding: '15px' }}>
            <FormControl fullWidth>
              <TextField
                sx={{
                  '& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'red !important'
                  }
                }}
                // className={classes.styleTextField}
                label="Tên nhà đầu tư"
                variant="outlined"
                name="name"
                value={values.name}
                onBlur={handleBlur}
                onChange={handleChange}
                error={!!touched.name && !!errors.name}
                helperText={touched.name && errors.name}
              />

              <Box
                sx={{
                  display: 'flex',
                  width: '100%',
                  justifyContent: 'space-between',
                  padding: '15px 0px'
                }}
              >
                <Box sx={{ width: '48%' }}>
                  <TextField
                    // className={classes.styleTextField}
                    sx={{
                      width: '100%',
                      '& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'red !important'
                        }
                     }}
                    label="Email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={!!touched.email && !!errors.email}
                    helperText={touched.email && errors.email}
                  />
                </Box>
                <Box sx={{ width: '48%' }}>
                  <TextField
                    // className={classes.styleTextField}
                    sx={{
                      width: '100%',
                      '& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'red !important'
                        }
                     }}
                    label="Số điện thoại"
                    name="phone_number"
                    value={values.phone_number}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={!!touched.phone_number && !!errors.phone_number}
                    helperText={touched.phone_number && errors.phone_number}
                  />
                </Box>
              </Box>
              <TextField
                  // className={classes.styleTextField}
                sx={{
                  '& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'red !important'
                  }
                }}  
                label="Doanh nghiệp/Tập đoàn đầu tư"
                variant="outlined"
                name="company"
                value={values.company}
                onBlur={handleBlur}
                onChange={handleChange}
                error={!!touched.company && !!errors.company}
                helperText={touched.company && errors.company}
              />
              <TextField
                // className={classes.styleTextField}
                sx={{
                  width: '100%',
                  margin: '15px 0px',
                  '& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'red !important'
                    }
                 }}
                label="Số vốn muốn đầu tư"
                name="amount"
                value={formatCurrency(values.amount)}
                onBlur={handleBlur}
                onChange={handleAmountChange}
                error={!!touched.amount && !!errors.amount}
                helperText={touched.amount && errors.amount}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="start">VND</InputAdornment>
                  )
                }}
              />
              <TextField
                  // className={classes.styleTextField}
                label="Cổ phần mong muốn sở hữu"
                variant="outlined"
                name="share"
                value={values.share}
                onChange={handleChange}
                sx={{
                  margin: '15px 0px',
                  '& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'red !important'
                    }
                }}
                onBlur={handleBlur}
                error={!!touched.share && !!errors.share}
                helperText={touched.share && errors.share}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="start">%</InputAdornment>
                  )
                }}
              />
              <TextField
                // className={classes.styleTextField}
                sx={{
                  width: '100%',
                  '& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'red !important'
                    }
                }}
                label="Địa chỉ"
                name="address"
                value={values.address}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.address && !!errors.address}
                helperText={touched.address && errors.address}
              />
            </FormControl>
            <DialogActions>
              <ButtonInherit label="Hủy" action={handleClose} />

              <ButtonInherit
                label="Gửi"
                type="submit"
                disabled={isSubmitting || !isFormValid}
                variant="contained"
                color={buttonColor.backgroundColor}
                loading={isLoading}
              />
            </DialogActions>
          </Box>
        </form>
      </Dialog>
    </ThemeProvider>
    </div>
  );
}
