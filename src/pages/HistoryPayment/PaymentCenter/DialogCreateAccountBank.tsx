import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Divider,
  Box,
  TextField,
  Grid,
  Autocomplete,
  RadioGroup,
  FormControlLabel,
  FormHelperText,
  Radio
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import { createStyles, makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import { debounce } from 'lodash';
import {
  createUpdatAddBank,
  getListBranchesBank
} from 'src/apis/socialPayment.api';
import { getListBanks } from 'src/apis/socialMarketplace.api';
import * as Yup from 'yup';
import FormControl from '@mui/material/FormControl';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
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

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      inputText: {
        marginBottom: '10px !important'
      },
      infoBank: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 10px'
      },

      infoAccount: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        padding: '10px 16px'
      },
      notiAdd: {
        textAlign: 'center'
      },
      textBold: {
        fontSize: '18px !important',
        fontWeight: '500 !important'
      },
      itemInfo: {
        borderTop: '1px solid #ccc',
        borderBottom: '1px solid #ccc',
        margin: '15px 0px',
        padding: '15px 0px'
      },
      itemTitle: {
        width: '200px'
      },
      autocomplete: {
        width: '100%',
        marginBottom: '15px'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        overflowWrap: 'break-word'
      },
      itemFlex: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }),
  { index: 1 }
);

export default function DialogCreateAccountBank(props) {
  const {
    open,
    handleClose,
    styleDialogContent,
    maxWidth,
    setOpenSnackbar,
    setNoti,
    itemSelected,
    setListBankAccounts,
    listBankAccounts
  } = props;
  const classes = useStyles();
  const [activeStep, setActiveStep] = React.useState(0);
  const [checkStep, setCheckStep] = React.useState<any>({
    step1: false,
    step2: false
  });
  const [optionBanks, setOptionBanks] = React.useState([]);
  const [optionBrancheBanks, setOptionBrancheBanks] = React.useState([]);
  const [bankSelected, setBankSelected] = React.useState<any>({});
  const [isLoading, setIsLoading] = React.useState(false);
  const [textErrorNumber, setTextErrorNumber] = React.useState(false);
  const [fullNameAccount, setFullNameAccount] = React.useState('');

  const handleNext = () => {
    setActiveStep(activeStep + 1);
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  const handleChange = debounce((type, value) => {
    formik.setFieldValue(type, value);
  }, 300);

  const getListOptionBranchesBank = async params => {
    let res = await getListBranchesBank(params);
    if (res.status === 200) {
      setOptionBrancheBanks(res.data);
    }
  };

  const getListBanksOptions = async () => {
    let res = await getListBanks();
    if (res.status === 200) {
      setOptionBanks(res.data);
    }
  };

  const handleCreateUpdateAddBanks = async (type, bankId) => {
    try {
      let response = await createUpdatAddBank(
        {
          title: formik.values.name_account,
          identitycard_number: formik.values.identitycard_number,
          bank_id: formik.values.name_bank.id,
          bank_branch_id: formik.values.name_branch.id,
          bank_account_number: formik.values.bank_account_number,
          full_name_in_bank: formik.values.full_name_account_bank,
          default: formik.values.default
        },
        type,
        bankId
      );
      if (response.status === 200) {
        const data: any = response.data;
        const indexNewDefault = listBankAccounts.findIndex(
          el => el.id === data.id
        );
        const indexOldDefault = listBankAccounts.findIndex(el => el.default);
        const newArray = [...listBankAccounts];
        if (formik.values.default && indexOldDefault !== -1)
          newArray[indexOldDefault].default = false;
        if (type === 'update') {
          newArray[indexNewDefault] = data;
          setListBankAccounts(newArray);
        } else {
          newArray.push(data);
          setListBankAccounts(newArray);
        }
        handleClose();
        setIsLoading(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message:
            type === 'update'
              ? 'Chỉnh sửa tài khoản thành công.'
              : 'Thêm tài khoản ngân hàng thành công.'
        });
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: err.response.status,
        message:
          err.response.status === 422
            ? err.response.data.error
            : 'Có lỗi xảy ra trong quá trình thêm tài khoản ngân hàng.Vui lòng thử lại sau!'
      });
    }
  };
  const validationSchema = Yup.object({
    name_account: Yup.string()
      .matches(/^[\p{L}\u00C0-\u024F\u1E00-\u1EFF ]+$/u, 'Tên không chứa kí tự đặc biệt và số')
      .max(150, 'Không vượt quá 150 kí tự')
      .required('Vui lòng nhập tên tài khoản'),
    identitycard_number: Yup.string()
      .matches(/^\d+$/, 'Chỉ cho phép nhập số không chứa dấu cách')
      .max(15, 'Không vượt quá 15 kí tự')
      .required('Vui lòng nhập số CMND')
  });
  const formik = useFormik({
    validationSchema: validationSchema,
    initialValues: {
      name_account: '',
      identitycard_number: '',
      name_bank: '' as any,
      name_branch: '' as any,
      bank_account_number: '',
      full_name_account_bank: '',
      default: false
    },
    onSubmit: () => {
      try {
        if (itemSelected) {
          handleCreateUpdateAddBanks('update', itemSelected.id);
        } else {
          handleCreateUpdateAddBanks('create', null);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    }
  });

  const handleKeyUp = e => {
    if (e.key === 'Enter') {
      if (
        activeStep === 0 &&
        formik.values.name_account &&
        formik.values.identitycard_number
      ) {
        setActiveStep(1);
      } else if (
        activeStep === 1 &&
        formik.values.name_bank &&
        formik.values.name_branch &&
        formik.values.bank_account_number &&
        formik.values.full_name_account_bank
      ) {
        setActiveStep(2);
      }
    }
  };

  const listInfoBank = [
    {
      id: 'name',
      title: 'Tên Ngân Hàng',
      textInfo: formik.values.name_bank?.bank_name
    },
    {
      id: 'name_bank',
      title: 'Tên Chi Nhánh Ngân Hàng',
      textInfo: formik.values.name_branch?.branch_name
    },
    {
      id: 'number_account',
      title: 'Số Tài Khoản',
      textInfo: formik.values.bank_account_number
    },
    {
      id: 'full_name',
      title: 'Tên Đầy Đủ(Viết In Hoa, Không Dấu)',
      textInfo: formik.values.full_name_account_bank
    }
  ];

  const listInfoAccount = [
    {
      id: 'account',
      title: 'Tài Khoản',
      value: '0131384141414'
    },
    {
      id: 'time',
      title: 'Thời Gian Truy Cập',
      value: '30-07-2023, 14:07'
    }
  ];

  React.useEffect(() => {
    if (!itemSelected) {
      getListBanksOptions();
    }
  }, []);

  React.useEffect(() => {
    if (formik.values.name_bank?.id && !itemSelected) {
      getListOptionBranchesBank({ bank_id: formik.values.name_bank.id });
    }
  }, [formik.values.name_bank]);

  React.useEffect(() => {
    if (activeStep === 0) {
      if (formik.values.name_account && formik.values.identitycard_number) {
        setCheckStep(prev => ({ ...prev, step1: true }));
      } else {
        setCheckStep(prev => ({ ...prev, step1: false }));
      }
    } else if (activeStep === 1) {
      if (
        formik.values.name_bank &&
        formik.values.name_branch &&
        formik.values.bank_account_number &&
        formik.values.full_name_account_bank &&
        !textErrorNumber
      ) {
        setCheckStep(prev => ({ ...prev, step2: true }));
      } else {
        setCheckStep(prev => ({ ...prev, step2: false }));
      }
    }
  }, [
    JSON.stringify(formik.values),
    JSON.stringify(formik.errors),
    activeStep,
    textErrorNumber
  ]);

  React.useEffect(() => {
    if (itemSelected) {
      let tempData = {
        name_account: itemSelected.title,
        identitycard_number: itemSelected.identity_verification_number,
        name_bank: itemSelected.bank,
        name_branch: itemSelected.bank_branch,
        bank_account_number: itemSelected.bank_account_number,
        full_name_account_bank: itemSelected.full_name_in_bank,
        default: itemSelected.default
      };
      formik.setValues(tempData);
    }
  }, [JSON.stringify(itemSelected)]);

  const renderBody = step => {
    switch (step) {
      case 0:
        return renderInfoAcount();
      case 1:
        return renderAddAcountBank();
      case 2:
        return renderVerifiedInfo();
      case 3:
        return renderAddBankSuccess();
      default:
        throw new Error('Unknown Step');
    }
  };

  const renderTitle = step => {
    if (itemSelected) {
      return 'Chỉnh sửa chế độ mặc định';
    } else if (step === 0) {
      return 'Thông tin người dùng';
    } else if (step === 1) {
      return 'Thêm tài khoản ngân hàng';
    } else if (step === 2) {
      return 'Xác nhận thông tin';
    } else if (step === 3) {
      return 'Thông báo';
    }
  };

  const convertViToEn = str => {
    str = str.toLowerCase();
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
    str = str.replace(/đ/g, 'd');
    str = str.replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, ''); // Huyền sắc hỏi ngã nặng
    str = str.replace(/\u02C6|\u0306|\u031B/g, ''); // Â, Ê, Ă, Ơ, Ư

    return str.toUpperCase();
  };

  const renderFormRadio = () => (
    <RadioGroup
      aria-labelledby="demo-radio-buttons-group-label"
      defaultValue="female"
      name="radio-buttons-group"
      sx={{ marginTop: '10px', flexDirection: 'row' }}
      className={classes.itemFlex}
    >
      <Typography>Chế độ tài khoản mặc định</Typography>
      <Box>
        <FormControlLabel
          value={true}
          checked={formik.values.default === true}
          control={<Radio />}
          onChange={(e: any) => {
            formik.setFieldValue(
              'default',
              e.target.value.toLowerCase() === 'true'
            );
          }}
          label="Có"
        />
        <FormControlLabel
          control={<Radio />}
          value={false}
          checked={formik.values.default === false}
          onChange={(event: any) => {
            formik.setFieldValue(
              'default',
              event.target.value.toLowerCase() === 'true'
            );
          }}
          label="Không"
        />
      </Box>
    </RadioGroup>
  );

  const renderInfoAcount = () => (
    <Box>
      <FormControl
        fullWidth
        error={
          formik.touched.name_account && Boolean(formik.errors.name_account)
        }
      >
        <TextField
          fullWidth
          label="Tên"
          id="name_account"
          name="name_account"
          className={classes.inputText}
          value={formik.values.name_account}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.name_account && Boolean(formik.errors.name_account)
          }
        />
        {formik.errors.name_account && formik.touched.name_account && (
          <FormHelperText sx={{ marginBottom: '15px' }}>
            {formik.errors.name_account}
          </FormHelperText>
        )}
      </FormControl>
      <TextField
        fullWidth
        label="Số CMND"
        id="identitycard_number"
        type="text"
        defaultValue={formik.values.identitycard_number}
        onChange={e => {
          handleChange('identitycard_number', e.target.value);
        }}
        onBlur={formik.handleBlur}
        error={
          formik.touched.identitycard_number &&
          Boolean(formik.errors.identitycard_number)
        }
        onKeyUp={e => handleKeyUp(e)}
      />
      {formik.errors?.identitycard_number && (
        <FormHelperText sx={{ marginBottom: '15px', color: 'red' }}>
          {formik.errors.identitycard_number}
        </FormHelperText>
      )}
    </Box>
  );

  const renderAddAcountBank = () => (
    <Box>
      <Autocomplete
        disablePortal
        id="combo-box-demo"
        options={optionBanks}
        getOptionLabel={(option: any) => {
          if (typeof option === 'string') {
            return option;
          }
          if (option.inputValue) {
            return option.inputValue;
          }
          return option.bank_name;
        }}
        className={classes.autocomplete}
        value={formik.values.name_bank?.bank_name}
        onChange={(e, value) => {
          formik.setFieldValue('name_bank', value);
          setBankSelected(value);
        }}
        renderInput={params => (
          <TextField
            {...params}
            label="Tên ngân hàng"
            inputProps={{
              ...params.inputProps,
              style: {
                paddingRight: '80px'
              }
            }}
          />
        )}
      />
      <Autocomplete
        disablePortal
        id="combo-box-demo"
        options={optionBrancheBanks}
        getOptionLabel={(option: any) => {
          if (typeof option === 'string') {
            return option;
          }
          if (option.inputValue) {
            return option.inputValue;
          }
          return option.branch_name;
        }}
        className={classes.autocomplete}
        value={formik.values.name_branch?.branch_name}
        onChange={(e, value) => {
          formik.setFieldValue('name_branch', value);
        }}
        renderInput={params => (
          <TextField
            {...params}
            label="Tên chi nhánh ngân hàng"
            inputProps={{
              ...params.inputProps,
              style: {
                paddingRight: '80px'
              }
            }}
          />
        )}
      />
      <TextField
        fullWidth
        label="Số thẻ"
        id="bank_account_number"
        type="number"
        defaultValue={formik.values.bank_account_number}
        onChange={e => {
          handleChange('bank_account_number', e.target.value);
        }}
        onBlur={e => {
          let numberLength = e.target.value.length;
          let arrayNumberBank = bankSelected?.valid_lengths;
          let validateNumberBank = arrayNumberBank?.includes(numberLength);
          setTextErrorNumber(!validateNumberBank);
        }}
      />
      {textErrorNumber ? (
        <Typography sx={{ fontSize: '12px', color: '#ff0000f0' }}>
          Số thẻ không hợp lệ.Vui lòng thử lại!
        </Typography>
      ) : null}
      <TextField
        fullWidth
        label="Tên chủ tài khoản"
        id="full_name_account_bank"
        defaultValue={formik.values.full_name_account_bank}
        onChange={e => {
          const value = convertViToEn(e.target.value);
          setFullNameAccount(value);
          handleChange('full_name_account_bank', value);
        }}
        onKeyUp={e => handleKeyUp(e)}
        sx={{ marginTop: '15px' }}
        value={fullNameAccount}
      />
      {renderFormRadio()}
    </Box>
  );

  const renderVerifiedInfo = () => (
    <Box>
      {listInfoBank.map((item, index) => (
        <Grid container key={index} className={classes.infoBank}>
          <Grid item xs={6}>
            <Typography className={classes.lineClamp}>{item.title}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography className={classes.lineClamp}>
              {item.textInfo}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </Box>
  );

  const renderAddBankSuccess = () => (
    <Box className={classes.notiAdd}>
      <i
        className="fa-light fa-circle-check"
        style={{
          fontSize: '50px',
          color: buttonColor.backgroundColor,
          padding: '20px 0px'
        }}
      ></i>
      <Typography className={classes.textBold}>
        Yêu cầu thêm tài khoản ngân hàng của bạn đã được chấp nhận
      </Typography>
      <Box className={classes.itemInfo}>
        {listInfoAccount.map((item, index) => (
          <Grid container key={index} className={classes.infoAccount}>
            <Grid item xs={6} textAlign={'left'}>
              {item.title}
            </Grid>
            <Grid item xs={6} textAlign={'right'}>
              {item.value}
            </Grid>
          </Grid>
        ))}
      </Box>
    </Box>
  );

  return (
    <div>
      <BootstrapDialog
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        maxWidth={maxWidth ?? undefined}
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 20 }}
            textAlign={'center'}
          >
            {renderTitle(activeStep)}
          </Typography>
        </BootstrapDialogTitle>
        <Divider />
        <DialogContent style={{ ...styleDialogContent }}>
          {itemSelected ? renderFormRadio() : renderBody(activeStep)}
        </DialogContent>
        {activeStep !== 3 ? (
          <DialogActions>
            <ButtonInherit
              action={() => {
                if (activeStep === 0 || itemSelected) {
                  handleClose();
                } else {
                  handleBack();
                }
                setIsLoading(false);
              }}
              style={{
                // ...buttonStyle,
                textTransform: 'none'
                // color: buttonColor.backgroundColor
              }}
              label="Trở lại"
            />

            <ButtonInherit
              action={() => {
                if (activeStep === 2 || itemSelected) {
                  setIsLoading(true);
                  formik.handleSubmit();
                } else {
                  handleNext();
                }
              }}
              color={buttonColor.backgroundColor}
              style={{ fontSize: '14px' }}
              label={'Hoàn thành'}
              loading={isLoading}
              disabled={
                (activeStep === 0
                  ? !checkStep.step1
                  : activeStep === 1
                  ? !checkStep.step2
                  : false) ||
                !formik.isValid ||
                !formik.dirty
              }
            />
          </DialogActions>
        ) : null}
      </BootstrapDialog>
    </div>
  );
}
