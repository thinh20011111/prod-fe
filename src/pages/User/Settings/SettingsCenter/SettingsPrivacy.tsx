import {
  Alert,
  Divider,
  FormControl,
  Grid,
  InputBase,
  List,
  ListItem,
  ListItemText,
  ListSubheader,
  Theme,
  Typography
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { checkPasswordUser } from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirm from 'src/components/Dialog/DialogConfirm';
import DialogConfirmChangePassword from 'src/components/Dialog/DialogConfirmChangePassword';
import DialogForgetPassWord from 'src/components/Dialog/DialogForgetPassWord';
import * as Yup from 'yup';
import { useTheme } from '@mui/styles';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 0px 0px 15px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',

    marginBottom: 10,
    // borderRadius: 10,
    width: '100%',
    border: '1px solid rgba(0,0,0,0.10)',
    boxShadow: '0 1px 2px rgb(0 0 0 / 20%) !important',
    marginTop: 10,
    minWidth: 550
  },
  listItem: {
    '&.MuiListItemButton-root': {
      cursor: 'text',
      '&:hover': {
        backgroundColor: '#fff'
      },
      '&:focus': {
        backgroundColor: '#fff'
      },
      '&.Mui-focusVisible': {
        '&:focus': {
          backgroundColor: '#fff'
        }
      }
    }
  },
  typography: {
    fontSize: 17,
    fontWeight: 700
  },
  list: {
    '&.MuiListItem-root': {
      display: 'flex !important',
      padding: '8px 12px 4px 12px'
    }
  },
  firstListItem: {
    marginLeft: 0,
    '&.MuiListItemText-root': {
      fontWeight: 'bold'
    }
  },
  textHover: {
    '&:hover': {
      textDecoration: 'underline'
    }
  }
}));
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
    // Use the system font instead of the default Roboto font.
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
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main
    }
  }
}));
const SettingsPrivacy = () => {
  const classes = useStyles();
  const [fieldUpdate, setFieldUpdate] = React.useState('');
  const [dataPassword, setDataPassword] = React.useState<any>('');
  const [openDialogConfirm, setOpenDialogConfirm] = React.useState(false);
  const [isForgetPassword, setIsForgetPassword] = React.useState(false);
  const [openConfirm, setOpenConfirm] = React.useState<any>(false);
  const [changePassword, setChangePassword] = React.useState(false);
  const [loadingAction, setLoadingAction] = React.useState(false);
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [objectError, setObjectError] = React.useState({
    isError: false,
    message: ''
  });
  const theme: any = useTheme();

  const ListItemPrivacy = [
    {
      title: 'Đăng nhập',
      listContent: [
        {
          id: 'changePassword',
          icon: 'fa-light fa-key',
          contentTop: 'Đổi mật khẩu',
          contentBottom:
            'Bạn nên sử dụng mật khẩu mạnh mà mình chưa sử dụng ở đâu khác.',
          nameButton: 'Chỉnh sửa',
          action: () => {
            setFieldUpdate('changePassword');
          }
        }
        //tính năng chưa phát triển
        // {
        //   id: 'saveInfo',
        //   icon: 'fa-light fa-user-tie-hair',
        //   contentTop: ' Lưu thông tin đăng nhập của bạn',
        //   contentBottom:
        //     'Thông tin này sẽ chỉ được lưu trên những trình duyệt và thiết bị bạn chọn',
        //   nameButton: 'Chỉnh sửa',
        //   action: () => {
        //     setFieldUpdate('saveInfo');
        //     setOpenConfirm(true);
        //   }
        // }
      ]
    }
    // {
    //   title: 'Xác thực 2 yếu tố',
    //   listContent: [
    //     {
    //       id: 'confirm',
    //       icon: 'fa-light fa-shield-check',
    //       contentTop: 'Dùng tính năng xác thực 2 yếu tố',
    //       contentBottom:
    //         'Chúng tôi sẽ yêu cầu mã đăng nhập nếu phát hiện thấy lần đăng nhập từ thiết bị hoặc trình duyệt lạ.',
    //       nameButton: 'Chỉnh sửa',
    //       action: () => {
    //         setFieldUpdate('confirm');
    //         setOpenConfirm(true);
    //       }
    //     },
    //     {
    //       id: 'valid',
    //       icon: 'fa-light fa-mobile-screen',
    //       contentTop: 'Đăng nhập hợp lệ',
    //       contentBottom:
    //         'Xem lại danh sách thiết bị mà bạn sẽ không cần dùng mã đăng nhập',
    //       nameButton: 'Xem',
    //       action: () => {
    //         setFieldUpdate('valid');
    //         setOpenConfirm(true);
    //       }
    //     }
    //   ]
    // },
    // {
    //   title: 'Tăng cường bảo mật',
    //   listContent: [
    //     {
    //       id: 'security',
    //       icon: 'fa-light fa-bell',
    //       contentTop: 'Nhận cảnh báo về những lần đăng nhập lạ',
    //       contentBottom:
    //         'Chúng tôi sẽ cho bạn biết nếu ai đó đăng nhập từ thiết bị hoặc trình duyệt mà bạn không thường dùng.',
    //       nameButton: 'Chỉnh sửa',
    //       action: () => {
    //         setFieldUpdate('security');
    //         setOpenConfirm(true);
    //       }
    //     }
    //   ]
    // },
    // {
    //   title: 'Nâng cao',
    //   listContent: [
    //     {
    //       id: 'encode',
    //       icon: 'fa-light fa-lock',
    //       contentTop: 'Mã hóa email thông báo',
    //       contentBottom:
    //         'Thêm bảo mật bổ sung vào email thông báo từ Emso (chỉ mình bạn có thể giải mã các email này).',
    //       nameButton: 'Chỉnh sửa',
    //       action: () => {
    //         setFieldUpdate('encode');
    //         setOpenConfirm(true);
    //       }
    //     },
    //     {
    //       id: 'seenEmail',
    //       icon: 'fa-light fa-mobile-screen',
    //       contentTop: 'Xem email gần đây từ EMSO',
    //       contentBottom:
    //         'Xem danh sách email mà gần đây chúng tôi đã gửi cho bạn, trong đó có các email về bảo mật',
    //       nameButton: 'Xem',
    //       action: () => {
    //         setFieldUpdate('seenEmail');
    //         setOpenConfirm(true);
    //       }
    //     }
    //   ]
    // }
  ];

  async function handleCheckPasswords(
    password: any,
    new_password: any,
    new_password_confirmation: any
  ) {
    try {
      let response = await checkPasswordUser({ current_password: password });
      if (response.status === 200) {
        if (new_password !== new_password_confirmation) {
          setObjectError({
            isError: true,
            message: 'Xác nhận mật khẩu mới không đúng, vui lòng kiểm tra lại'
          });
        } else if (new_password.length <= 8) {
          setObjectError({
            isError: true,
            message: 'Mật khẩu mới phải tối thiểu 8 kí tự'
          });
        } else {
          setObjectError({
            isError: false,
            message: ''
          });
          setDataPassword({
            current_password: password,
            new_password: new_password,
            new_password_confirmation: new_password_confirmation
          });
          setOpenDialogConfirm(true);
        }
        setLoadingAction(false);
      }
    } catch (error: any) {
      setObjectError({
        isError: true,
        message: error.response.data.error
      });
      setLoadingAction(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      password: '',
      new_password: '',
      new_password_confirmation: ''
    },
    validationSchema: Yup.object().shape({
      password: Yup.string()
        .matches(/^\S*$/, 'Không được chứa khoảng trắng')
        .required('Mật khẩu không được để trống.')
        .max(50, 'Mật khẩu không quá 50 kí tự!')
        .min(9, 'Mật khẩu phải tối thiểu 9 kí tự.'),
      new_password: Yup.string()
        .matches(/^\S*$/, 'Không được chứa khoảng trắng')
        .required('Mật khẩu  không được để trống')
        .max(50, 'Mật khẩu không quá 50 kí tự!')
        .notOneOf(
          [Yup.ref('password')],
          'Mật khẩu mới không thể trùng với mật khẩu cũ'
        )
        .min(9, 'Mật khẩu phải tối thiểu 9 kí tự.'),
      new_password_confirmation: Yup.string()
        .matches(/^\S*$/, 'Không được chứa khoảng trắng')
        .required('Mật khẩu không được để trống.')
        .max(50, 'Mật khẩu không quá 50 kí tự!')
        .notOneOf(
          [Yup.ref('password')],
          'Mật khẩu mới không thể trùng với mật khẩu cũ'
        )
        .oneOf(
          [Yup.ref('new_password')],
          'Mật khẩu xác nhận phải giống mật khẩu mới'
        )
        .min(9, 'Mật khẩu phải tối thiểu 9 kí tự.')
    }),
    onSubmit: values => {
      handleCheckPasswords(
        values.password,
        values.new_password,
        values.new_password_confirmation
      );
    }
  });

  React.useEffect(() => {
    if (
      formik.values.password &&
      formik.values.new_password &&
      formik.values.new_password_confirmation &&
      Object.keys(formik.errors).length === 0
    ) {
      setChangePassword(true);
    } else {
      setChangePassword(false);
    }
  }, [JSON.stringify(formik.values), JSON.stringify(formik.errors)]);

  const renderAlert = (nameError: string) => {
    return (
      <Grid item xs={12} style={{ paddingTop: 10 }}>
        <Alert sx={{ width: '100% !important' }} severity="error">
          <Typography style={{ fontSize: 15, fontStyle: 'italic' }}>
            {nameError}
          </Typography>
        </Alert>
      </Grid>
    );
  };

  const renderBody = (item: any) => {
    return (
      <div className={classes.root}>
        <Grid container spacing={2} style={{ paddingTop: 10, marginLeft: -15 }}>
          <List
            sx={{
              width: '100%',
              maxWidth: '100%',
              bgcolor: 'background.primary',
              paddingBottom: 0
            }}
            component="nav"
            aria-labelledby="nested-list-subheader"
            subheader={
              <ListSubheader
                disableSticky
                component="div"
                id="nested-list-subheader"
              >
                <Typography
                  style={{
                    fontSize: 17,

                    fontWeight: 600,
                    paddingBottom: 10
                  }}
                >
                  {item?.title}
                </Typography>
              </ListSubheader>
            }
          >
            {item?.listContent?.map((i: any) => (
              <>
                <Divider style={{ width: '100%' }} />

                {fieldUpdate === i?.id && fieldUpdate === 'changePassword' ? (
                  <ListItem className={classes.list}>
                    <Grid
                      container
                      spacing={2}
                      style={{
                        display: 'flex',
                        justifyContent: 'center'
                      }}
                    >
                      <Grid item xs={8}>
                        <FormControl
                          style={{ width: '100%', marginBottom: 5 }}
                          variant="standard"
                        >
                          <Typography className={classes.typography}>
                            Nhập mật khẩu cũ
                          </Typography>
                          <BootstrapInput
                            fullWidth
                            placeholder="Nhập mật khẩu cũ..."
                            name="password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.errors.password &&
                            formik.touched.password &&
                            renderAlert(formik.errors.password)}
                        </FormControl>
                        <FormControl
                          style={{ width: '100%', marginBottom: 5 }}
                          variant="standard"
                        >
                          <Typography className={classes.typography}>
                            Nhập mật khẩu mới
                          </Typography>
                          <BootstrapInput
                            fullWidth
                            placeholder="Nhập mật khẩu mới..."
                            name="new_password"
                            value={formik.values.new_password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.errors.new_password &&
                            formik.touched.new_password &&
                            renderAlert(formik.errors.new_password)}
                        </FormControl>
                        <FormControl
                          style={{ width: '100%' }}
                          variant="standard"
                        >
                          <Typography className={classes.typography}>
                            Nhập lại mật khẩu mới
                          </Typography>
                          <BootstrapInput
                            fullWidth
                            placeholder="Nhập lại mật khẩu mới..."
                            name="new_password_confirmation"
                            value={formik.values.new_password_confirmation}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.errors.new_password_confirmation &&
                            formik.touched.new_password_confirmation &&
                            renderAlert(
                              formik.errors.new_password_confirmation
                            )}
                        </FormControl>
                      </Grid>

                      {objectError.isError && (
                        <Grid item xs={8}>
                          <Alert
                            sx={{ width: '100% !important' }}
                            severity="error"
                          >
                            <Typography
                              style={{ fontSize: 15, fontStyle: 'italic' }}
                            >
                              {objectError.message}
                            </Typography>
                          </Alert>
                        </Grid>
                      )}
                      <Grid
                        item
                        xs={8}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between'
                        }}
                      >
                        <div>
                          <Typography
                            className={classes.textHover}
                            style={{ color: '#7165e0 ', cursor: 'pointer' }}
                            onClick={() => setIsForgetPassword(true)}
                          >
                            Bạn quên mật khẩu ư?
                          </Typography>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'flex-end'
                          }}
                        >
                          <ButtonInherit
                            label="Cập nhật"
                            color="#7165e0 "
                            disabled={changePassword ? false : true}
                            loading={loadingAction}
                            action={() => {
                              formik.submitForm();
                              setLoadingAction(true);
                            }}
                          />
                          <ButtonInherit
                            label={'Hủy'}
                            style={{
                              backgroundColor:
                                theme.palette.mode === 'dark'
                                  ? '#4b4b4b'
                                  : '#eeeeee',
                              width: '100px',
                              marginRight: 0
                            }}
                            action={() => {
                              setFieldUpdate('');
                              setLoadingAction(false);
                            }}
                          />
                        </div>
                      </Grid>
                    </Grid>
                  </ListItem>
                ) : (
                  <ListItem className={classes.list}>
                    <ListItemText
                      className={classes.firstListItem}
                      sx={{ width: 'calc(100% - 110px)' }}
                      primary={
                        <div style={{ display: 'flex' }}>
                          <i
                            className={i?.icon}
                            style={{ fontSize: 20, margin: '20px' }}
                          ></i>
                          <div
                            style={{ display: 'flex', flexDirection: 'column' }}
                          >
                            <Typography
                              style={{
                                fontSize: 15,

                                fontWeight: 600
                              }}
                            >
                              {i?.contentTop}
                            </Typography>
                            <Typography
                              style={{
                                fontSize: 15,
                                color: '#808080',
                                fontWeight: 400
                              }}
                            >
                              {i?.contentBottom}
                            </Typography>
                          </div>
                        </div>
                      }
                    />

                    <ButtonInherit
                      style={{ width: '120px !important' }}
                      label={i?.nameButton}
                      action={() => i?.action()}
                    />
                  </ListItem>
                )}
              </>
            ))}
          </List>
        </Grid>
      </div>
    );
  };
  return (
    <>
      {ListItemPrivacy.map((el: any) => renderBody(el))}
      <DialogConfirmChangePassword
        sx={{ maxWidth: 550 }}
        open={openDialogConfirm}
        dataPassword={dataPassword}
        handleClose={() => {
          setOpenDialogConfirm(false);
        }}
      />
      {isForgetPassword && (
        <DialogForgetPassWord
          meInfo={meInfo}
          setIsForgetPassword={setIsForgetPassword}
          open={isForgetPassword}
          handleClose={() => {
            setIsForgetPassword(false);
          }}
        />
      )}
      {openConfirm && (
        <DialogConfirm
          title={`Thông báo`}
          text="Tính năng đang phát triển.Vui lòng thử lại sau!!"
          open={openConfirm}
          handleClose={() => setOpenConfirm(false)}
          alignText="center"
          lableButton="OK"
        />
      )}
    </>
  );
};

export default SettingsPrivacy;
