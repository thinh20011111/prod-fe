import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Box,
  Grid,
  Divider,
  Avatar,
  Radio,
  TextField,
  InputAdornment
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import { makeStyles } from '@mui/styles';
import { handlePrice } from 'src/helpers/string';
import { useFormik } from 'formik';
import { handleNumber } from 'src/helpers/string';
import * as Yup from 'yup';
import parse from 'date-fns/parse';
import { rechargePayment } from 'src/apis/socialPayment.api';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import DialogBlockRegister from 'src/components/Dialog/DialogBlockRegister';
import Emso from 'src/assets/images/logoEmso/logoEmso.png';
import imageQR from 'src/assets/images/QR_code.jpeg';
import { configs } from 'src/apis/user.api';

const useStyles = makeStyles((theme: any) => ({
  titleRecharge: {
    padding: '20px',
    fontSize: '22px !important',
    fontWeight: 'bold !important'
  },
  itemFlex: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  textBold: {
    fontSize: '16px !important',
    fontWeight: 'bold !important'
  },
  textNote: {
    fontSize: '15px !important',
    opacity: '0.7',
    marginTop: '30px !important'
  },
  textNoteBold: {
    fontSize: '15px !important',
    fontWeight: 'bold !important',
    padding: '0px 2px'
  },
  styleInput: {
    '& .MuiInputBase-root': {
      marginTop: '15px'
    },
    '& .MuiFormHelperText-root': {
      marginLeft: '4px',
      color: '#F44336'
    }
  },
  textInput: {
    '& .MuiFormHelperText-root': {
      marginLeft: '4px',
      color: '#F44336'
    }
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: '16px 22px'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialogTitle-root': {
    padding: '0px !important'
  },
  '& .MuiDialog-paper': {
    maxWidth: '800px',
    borderRadius: '8px'
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

export default function DialogRechargeCoin(props) {
  const {
    open,
    setOpen,
    handleClose,
    meInfo,
    ecoinSelected,
    typePayment,
    dataPayment,
    infoPayment,
    styleInfoPayment
  } = props;
  const [selectedValue, setSelectedValue] = React.useState('');
  const [loadingRechargeCoin, setLoadingRechargeCoin] =
    React.useState<any>(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const classes = useStyles();
  const [openForm, setOpenForm] = React.useState(false);
  const [sendPayment, setSendPayment] = React.useState(false);
  const [openDialog, setOpenDialog] = React.useState<boolean>(false);

  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
  const validationSchema = Yup.object({
    text_note: Yup.string().max(250, 'Không quá 250 kí tự').nullable(),
    phone_number: Yup.string()
      .matches(phoneRegExp, 'Số điện thoại không hợp lệ.Vui lòng nhập lại')
      .typeError('Số điện thoại không hợp lệ.Vui lòng nhập lại')
      .min(10, 'Số điện thoại phải bằng 10 số')
      .max(10, 'Số điện thoại phải bằng 10 số')
      .nullable(),
    cardNumber: Yup.number()
      .integer('Số thẻ phải là số và không chứa ký tự đặc biệt')
      .typeError('Số thẻ phải là số và không chứa ký tự đặc biệt')
      .nullable(),
    expireDate: Yup.date()
      .transform(function (value, originalValue) {
        if (this.isType(value)) {
          return value;
        }
        const result = parse(originalValue, 'MM/yyyy', new Date());
        return result;
      })
      .typeError('Ngày tháng không hợp lệ.Vui lòng nhập lại')
      .min('1969-11-13', 'Ngày tháng không hợp lệ.Vui lòng nhập lại'),
    cvv: Yup.number()
      .integer('Số CVV phải là số và không chứa ký tự đặc biệt')
      .typeError('Số CVV phải là số và không chứa ký tự đặc biệt')
      .nullable(),
    username: Yup.string()
      .matches(
        /^[A-ZA-Z ]*$/,
        'Tên phải là chữ in hoa không có chứa dấu hay ký tự đặc biệt'
      )
      .typeError('Tên không hợp lệ.Vui lòng nhập lại')
      .max(50)
  });
  const handleRecharge = async data => {
    let formData;
    if (typePayment) {
      if (selectedValue === 'vnpay') {
        formData = {
          order_type: 'other',
          ...dataPayment
        };
      } else {
        formData = {
          order_description: formik.values.text_note,
          ...dataPayment
        };
      }
    } else {
      formData = {
        amount: ecoinSelected?.subcoin,
        order_description: formik.values.text_note,
        order_type: 'other'
      };
    }
    try {
      let response = await rechargePayment(
        formData,
        selectedValue,
        typePayment === 'course' ? typePayment : ''
      );
      if (response.status === 200) {
        setOpen(false);
        setLoadingRechargeCoin(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: typePayment
            ? 'Thanh toán thành công.'
            : 'Nạp tiền thành công.'
        });
        window.open(response.data.payment_url);
      }
    } catch (err: any) {
      setLoadingRechargeCoin(false);
      setNoti({
        code: err.response.status,
        message: 'Xảy ra quá trình lỗi khi thanh toán.Vui lòng thử lại sau!'
      });
    }
  };

  const formik = useFormik({
    initialValues: {
      cardNumber: '',
      expireDate: '',
      cvv: '',
      username: '',
      phone_number: null as any,
      text_note: `${
        meInfo?.display_name ? meInfo?.display_name : meInfo?.username
      } nạp  tiền vào tài khoản Emso`
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      try {
        handleRecharge(values);
      } catch (err) {
        console.log(err);
      }
    }
  });
  const handleButtonClick = async () => {
    try {
      const response = await configs();

      if (response.status === 200) {
        if (response.data?.buy_coin === 'false') {
          setOpenDialog(true);
        } else {
          setLoadingRechargeCoin(true);
          formik.handleSubmit();
        }
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    let value = event.target.value;
    setSelectedValue(value);
    setOpenForm(true);
    formik.resetForm();
    if (typePayment) {
      formik.setFieldValue(
        'text_note',
        `${
          meInfo?.display_name ? meInfo?.display_name : meInfo?.username
        } đã thanh toán tiền.`
      );
    } else {
      formik.setFieldValue(
        'text_note',
        `${
          meInfo?.display_name ? meInfo?.display_name : meInfo?.username
        } nạp tiền vào tài khoản Emso.`
      );
    }
  };

  const handleOnChange = (field: any, event: any) => {
    formik.setFieldValue(field, event.target.value);
  };

  const listMethods = [
    // {
    //   id: 'momo',
    //   title: 'Momo',
    //   icon: 'https://upload.wikimedia.org/wikipedia/vi/f/fe/MoMo_Logo.png'
    // },
    // {
    //   id: 'bank',
    //   title: 'Chuyển khoản ngân hàng',
    //   icon: 'https://upload.wikimedia.org/wikipedia/vi/f/fe/MoMo_Logo.png'
    // },
    {
      id: 'vnpay',
      title: 'VNPAY',
      icon: 'https://downloadlogomienphi.com/sites/default/files/logos/download-logo-vector-vnpay-2021-doc-mien-phi.jpg'
    },
    {
      id: 'vtcpay',
      title: 'VTCPAY',
      icon: 'https://img.websosanh.vn/v2/users/financial/images/wbvkd4ki2hv2z.jpg'
    }
  ];
  const filterMethod = () => {
    if (typePayment) {
      return listMethods.slice(2);
    } else {
      return listMethods;
    }
  };

  React.useEffect(() => {
    const isValidForm =
      (formik.values?.cardNumber &&
        formik.values?.expireDate &&
        formik.values?.cvv &&
        formik.values?.username &&
        formik.isValid &&
        formik.dirty) ||
      (formik.values?.phone_number && formik.isValid && formik.dirty) ||
      (formik.values?.text_note &&
        openForm &&
        (selectedValue === 'vnpay' || selectedValue === 'vtcpay') &&
        formik.isValid &&
        formik.dirty);

    setSendPayment(isValidForm);
  }, [
    JSON.stringify(formik.values),
    formik.isValid,
    formik.dirty,
    openForm,
    selectedValue
  ]);

  const renderMethodEcoin = (item: any, index) => {
    return (
      <Box
        key={item.id}
        sx={{
          border: '1px solid #ccc',
          borderRadius: '4px',
          marginTop: '20px'
        }}
      >
        <Box
          className={classes.itemFlex}
          sx={{
            padding: '10px'
          }}
        >
          <Box className={classes.itemFlex}>
            <Radio
              checked={selectedValue === item.id}
              value={item?.id}
              name={`radio-${item.id}`}
              inputProps={{ 'aria-label': 'A' }}
              size="small"
              onChange={handleChange}
            />
            <Typography>{item.title}</Typography>
          </Box>
          <Avatar
            alt="Remy Sharp"
            src={item.icon}
            sx={{
              width: '20px',
              height: '20px',
              borderRadius: 'unset',
              marginLeft: '10px'
            }}
          />
        </Box>
        {openForm && selectedValue === item.id ? (
          item.id === 'momo' ? (
            <Box
              className={classes.itemFlex}
              sx={{ padding: '10px 30px', justifyContent: 'start' }}
            >
              <Typography sx={{ marginRight: '10px' }}>
                Số điện thoại
              </Typography>
              <TextField
                label="Nhập số điện thoại"
                size="small"
                id="outlined-size-small"
                defaultValue={formik.values.phone_number}
                onChange={e => handleOnChange('phone_number', e)}
                className={classes.textInput}
                helperText={formik.errors?.phone_number}
              />
            </Box>
          ) : item.id === 'vnpay' || item.id === 'vtcpay' ? (
            <Box sx={{ padding: '10px 30px', justifyContent: 'start' }}>
              <Typography sx={{ marginRight: '10px' }}>
                Nội dung thanh toán
              </Typography>
              <TextField
                fullWidth
                name="text_note"
                id="text_note"
                placeholder="Nội dung thanh toán..."
                defaultValue={formik.values.text_note}
                onChange={e => handleOnChange('text_note', e)}
                className={classes.styleInput}
                helperText={formik.errors?.text_note}
              />
            </Box>
          ) : (
            <Grid container sx={{ padding: '0px 26px 20px' }}>
              <Grid item xs={12}>
                <Typography>
                  Thông tin thanh toán&ensp;
                  <i
                    style={{ fontSize: '13px' }}
                    className="fa-solid fa-lock"
                  ></i>
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  name="cardNumber"
                  defaultValue={formik.values.cardNumber}
                  onChange={e => handleOnChange('cardNumber', e)}
                  fullWidth
                  id="card-number"
                  placeholder="Số thẻ"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Box
                          sx={{
                            backgroundImage:
                              'url(https://static.xx.fbcdn.net/rsrc.php/v3/yC/r/A9AWbxJI6Lp.png)',
                            backgroundPosition: formik?.values?.cardNumber
                              ? formik?.values?.cardNumber?.slice(0, 1) === '4'
                                ? '-64px -140px'
                                : '-66px -87px'
                              : '-66px -87px',
                            backgroundSize: 'auto',
                            width: '30px',
                            height: '20px',
                            backgroundRepeat: 'no-repeat',
                            display: 'inline-block'
                          }}
                        />
                      </InputAdornment>
                    )
                  }}
                  className={classes.styleInput}
                  helperText={formik.errors?.cardNumber}
                />
              </Grid>
              <Grid container item xs={12} spacing={1}>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    name="expireDate"
                    id="expire"
                    placeholder="MM/YY"
                    defaultValue={formik.values.expireDate}
                    onChange={e => handleOnChange('expireDate', e)}
                    className={classes.styleInput}
                    helperText={formik.errors?.expireDate}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    name="cvv"
                    id="cvv"
                    placeholder="CVV"
                    defaultValue={formik.values.cvv}
                    onChange={e => handleOnChange('cvv', e)}
                    className={classes.styleInput}
                    helperText={formik.errors?.cvv}
                  />
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="username"
                  id="username"
                  placeholder="Tên chủ thẻ"
                  defaultValue={formik.values.username}
                  onChange={e => handleOnChange('username', e)}
                  className={classes.styleInput}
                  helperText={formik.errors?.username}
                />
              </Grid>
            </Grid>
          )
        ) : null}
      </Box>
    );
  };

  const renderInfoRechargeCoin = () => {
    return (
      <>
        <Box>
          <Typography>{handleNumber(ecoinSelected?.ecoin)} E-XU</Typography>
          <Typography className={classes.textBold}>Tổng</Typography>
        </Box>
        <Box>
          <Typography>{handlePrice(ecoinSelected?.subcoin)}</Typography>
          <Typography className={classes.textBold}>
            {handlePrice(ecoinSelected?.subcoin)}
          </Typography>
        </Box>
      </>
    );
  };

  const renderInfoPayMoney = () => (
    <>
      <Box>
        <Typography className={classes.textBold}>
          {infoPayment.title}
        </Typography>
        <Typography className={classes.textBold}>Tổng</Typography>
      </Box>

      <Box>
        <Typography className={classes.textBold}>
          {handlePrice(infoPayment.price)}
        </Typography>
      </Box>
    </>
  );

  const renderInfoPayment = () => {
    if (typePayment) {
      return renderInfoPayMoney();
    } else {
      return renderInfoRechargeCoin();
    }
  };

  return (
    <div>
      <BootstrapDialog
        aria-labelledby="customized-dialog-title"
        open={open}
        onClose={handleClose}
        fullWidth
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography className={classes.titleRecharge}>
            Tóm tắt đơn hàng
          </Typography>
          <Divider />
        </BootstrapDialogTitle>
        <DialogContent>
          <Box>
            <Box className={classes.itemFlex} sx={{ padding: '10px 0px' }}>
              <Typography sx={{ fontSize: '18px', fontWeight: 'bold' }}>
                Tài khoản
              </Typography>
              <Box className={classes.itemFlex}>
                <Avatar
                  alt="Remy Sharp"
                  src={meInfo?.avatar_media?.preview_url}
                />
                <Typography sx={{ fontWeight: '500', paddingLeft: '8px' }}>
                  {meInfo?.display_name}
                </Typography>
              </Box>
            </Box>
            <Divider />
            <Box
              className={classes.itemFlex}
              sx={{ ...styleInfoPayment, padding: '10px 0px' }}
            >
              {renderInfoPayment()}
            </Box>
            <Divider />
            <Box>
              <Box className={classes.itemFlex} sx={{ paddingTop: '20px' }}>
                <Typography
                  className={classes.textBold}
                  sx={{ fontSize: '18px' }}
                >
                  Chọn phương thức thanh toán
                </Typography>
              </Box>
              {listMethods.map((el: any, index) =>
                renderMethodEcoin(el, index)
              )}
            </Box>
            {typePayment === 'course' ? (
              <Typography className={classes.textNote}>
                Bằng việc nhấp vào “xác nhận”, bạn đồng ý với điều khoản thanh
                toán của EMSO.
              </Typography>
            ) : (
              <Typography className={classes.textNote}>
                Bằng việc nhấp vào "Thanh toán ngay", bạn đồng ý với{' '}
                <span className={classes.textNoteBold}>Điều khoản mua Xu</span>
                của chúng tôi. Bằng việc nhấp vào “xác nhận”, bạn đồng ý với
                điều khoản thanh toán của EMSO.
              </Typography>
            )}
          </Box>
          <Divider sx={{ marginTop: '10px !important' }} />
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            action={() => {
              setOpen(false);
            }}
            style={{ fontSize: '14px', backgroundColor: '#ccc', color: '#333' }}
            label={'Hủy'}
          />
          <ButtonInherit
            action={handleButtonClick}
            loading={loadingRechargeCoin}
            color={buttonColor.backgroundColor}
            style={{ fontSize: '14px' }}
            label={'Xác nhận'}
            disabled={!sendPayment}
          />
        </DialogActions>
      </BootstrapDialog>
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
      {openDialog && (
        <DialogBlockRegister
          title="Cảm ơn bạn vì đã trải nghiệm tính năng nạp xu trên EMSO - Mạng xã hội vì người Việt!"
          text={`Hiện tại, chúng tôi đang trong giai đoạn thử nghiệm hệ thống nhằm tối ưu trải nghiệm người dùng trước thời điểm chính <br />
            thức triển khai các hoạt động thương mại trên nền tảng. <br />
            Chúng tôi tin tưởng hành động Donate sẽ là những động lực vô cùng to lớn  cho những cá nhân, dự án sáng tạo nội dung... <br />
            đồng thời cũng là những nguồn lực vô cùng lớn để chúng ta cùng nhau chung tay xây dựng nên một Mạng xã hội của <br />
            người Việt - vì người Việt. <br />
            Chúng tôi cũng tin tưởng và kêu gọi các bạn hãy chung tay ủng hộ chúng tôi bằng những nội dung Hay - Sáng tạo trên nền <br />
            tảng, và hãy lan tỏa mạng xã hội này đến với người thân, bạn bè của bạn. <br />
            Đồng thời, chúng tôi cũng hy vọng sẽ nhận được sự chung tay hỗ trợ của các bạn về tài chính, chúng tôi trân trọng và biết <br/>
            ơn mọi sự đóng góp, ủng hộ của các bạn trong dự án này. Vui lòng ủng hộ chúng tôi theo số tài khoản: <br/>
            <strong>Vietcombank: 0021000449070 Công ty cổ phần EMSO Việt Nam</strong>`}
          open={openDialog}
          handleClose={() => setOpenDialog(false)}
          icon={[Emso, , imageQR]}
        />
      )}
    </div>
  );
}
