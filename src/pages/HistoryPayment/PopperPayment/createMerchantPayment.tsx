import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  InputAdornment,
  InputBase,
  Radio,
  RadioGroup,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import React from 'react';
import {
  createMerchantPaymentApi,
  getBankAccount
} from 'src/apis/socialPayment.api';
import NumericFormatCustom from 'src/components/Input/CurrencyTextField';
import { buttonColor } from 'src/constants/styles';
import * as yup from 'yup';
import { handlePrice } from 'src/helpers/string';
const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3)
  },
  '& .MuiInputBase-input': {
    borderRadius: 10,
    position: 'relative',
    border: '1px solid #ced4da',
    fontSize: 16,
    padding: '10px 12px',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow'
    ]),
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',

      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"'
    ].join(','),
    '&:focus': {
      borderColor: theme.palette.primary.main
    }
  }
}));

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      dialogAddVideo: {
        '& .MuiPaper-root': {
          width: '850px'
        }
      },
      search: {
        '& .MuiOutlinedInput-input': {}
      },
      save: {
        '&:hover': {
          backgroundColor: `${buttonColor.backgroundColor} !important`
        },
        '& .MuiLoadingButton-loadingIndicator': {
          color: '#fff'
        }
      },
      title: {
        fontSize: '25px !important',
        fontWeight: '500 !important'
      }
    }),
  { index: 1 }
);

const validationSchema = yup.object({
  amount: yup
    .number()
    .typeError('Vui lòng nhập một số')
    .required('Vui lòng nhập số tiền thanh toán')
    .positive('Số tiền phải là một số dương')
    .integer('Số tiền phải là số nguyên')
    .max(500000000, 'Số tiền phải nhỏ hơn 500 triệu'),
  description: yup
    .string()
    .required('Vui lòng nhập nội dung yêu cầu thanh toán')
    .max(255, 'Nội dung không được vượt quá 255 ký tự')
});

const MerchantPayment = props => {
  const {
    open,
    setOpen,
    title,
    setOpenSnackbar,
    setNoti,
    setParamsFilter,
    paramsFilter,
    pendingRequestAmount,
    accountBalance,
    bankAccountOptions
  } = props;
  const classes = useStyles();
  const theme: any = useTheme();

  const handleClose = () => {
    setOpen(false);
  };
  const createPayment = async params => {
    try {
      const res = await createMerchantPaymentApi(params);
      if (res.status === 200) {
        setNoti({
          code: 200,
          message: 'Tạo yêu cầu thanh toán thành công'
        });
        setParamsFilter({
          ...paramsFilter,
          isUpdate: !paramsFilter.isUpdate
        });
      }
    } catch (error) {
      setNoti({
        code: 400,
        message:
          error?.response?.data?.error || 'Tạo yêu cầu thanh toán thất bại'
      });
    } finally {
      setOpenSnackbar(true);
      handleClose();
    }
  };

  const formik = useFormik({
    initialValues: {
      bank_account_id: '' as any,
      amount: null as any,
      description: '' as any
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      createPayment(values);
    }
  });
  React.useEffect(() => {
    if (!open) {
      formik.resetForm();
    }
  }, [open]);

  React.useEffect(() => {
    formik.setFieldValue(
      'bank_account_id',
      bankAccountOptions.find(el => el.default)?.id
    );
  }, [JSON.stringify(bankAccountOptions)]);
  return (
    <Dialog
      className={classes.dialogAddVideo}
      open={open}
      onClose={handleClose}
    >
      <DialogTitle sx={{ padding: '15px' }}>
        <Typography className={classes.title}>{title}</Typography>
      </DialogTitle>
      <Box sx={{ padding: '15px', display: 'flex' }}>
        <Typography variant="h6" sx={{ marginRight: 7, fontWeight: 600 }}>
          Số dư: {handlePrice(accountBalance)}
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Đang chờ rút: {handlePrice(pendingRequestAmount)}
        </Typography>
      </Box>

      <Box sx={{ padding: '0px 15px 15px 15px' }}>
        <form onSubmit={formik.handleSubmit}>
          <Box sx={{ width: '100%', minHeight: '90px' }}>
            <Typography>Số tiền yêu cầu thanh toán</Typography>
            <TextField
              fullWidth
              id="amount"
              name="amount"
              value={formik.values.amount}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.amount && Boolean(formik.errors.amount)}
              helperText={formik.touched.amount && formik.errors.amount}
              variant="outlined"
              className={classes.search}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="start">
                    <Typography
                      style={{
                        borderLeft: '1px solid #ccc',
                        padding: '0 16px'
                      }}
                    >
                      đ
                    </Typography>
                  </InputAdornment>
                ),
                inputComponent: NumericFormatCustom as any
              }}
            />
          </Box>

          <Box sx={{ width: '100%', minHeight: '165px' }}>
            <Typography>Nội dung yêu cầu</Typography>
            <TextField
              fullWidth
              id="description"
              name="description"
              multiline
              rows={4}
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.description && Boolean(formik.errors.description)
              }
              helperText={
                formik.touched.description && formik.errors.description
              }
              variant="outlined"
              className={classes.search}
            />
          </Box>
          <Box sx={{ width: '100%', padding: '0px 0px 15px 0px' }}>
            <Typography>Tài khoản ngân hàng thanh toán</Typography>
            <Autocomplete
              // disablePortal
              disableClearable
              key={'bankAccount' + formik.values.bank_account_id}
              options={bankAccountOptions}
              onChange={(el, value) => {
                formik.setFieldValue('bank_account_id', value.id);
              }}
              value={bankAccountOptions.find(
                el => el.id === formik.values.bank_account_id
              )}
              size="small"
              // sx={{ width: 600 }}
              renderInput={params => <TextField {...params} />}
            />
          </Box>
          <Box display={'flex'} justifyContent={'flex-end'}>
            <ButtonInherit
              action={handleClose}
              style={{
                border: '1px solid #dfe2e4',
                color: 'unset',
                marginRight: '20px'
              }}
              label={'Huỷ'}
            />

            <ButtonInherit
              action={() => formik.handleSubmit()}
              label={' Gửi yêu cầu'}
              style={{ background: buttonColor.backgroundColor, color: '#fff' }}
            />
          </Box>
        </form>
      </Box>
    </Dialog>
  );
};

export default MerchantPayment;
