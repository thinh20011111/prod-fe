import {
  FormControl,
  Grid,
  InputBase,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import _ from 'lodash';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  getAboutUser,
  postUpdateInfoUser,
  updateCredentialsUser
} from 'src/apis/socialUser';
import { RegText, formatDateTimeToStringDateTime } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirm from 'src/components/Dialog/DialogConfirm';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor } from 'src/constants/styles';
import { updateInfoMe } from 'src/store/action/userAction';
import { useTheme } from '@mui/styles';
import { urlWebEmso } from 'src/util/config';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 20px 0px 20px',
    backgroundColor: 'background.primary',
    marginBottom: 30,
    borderRadius: 10,
    width: '100%',
    border: 0,
    display: 'flex',
    justifyContent: 'center'
  },
  fontText: {
    fontSize: '15px !important'
  },
  editButton: {
    textTransform: 'none',
    fontSize: '15px !important'
  }
}));

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  // hidden arrow of input has type = number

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
    ].join(',')
  },
  '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button': {
    display: 'none'
  },
  '& input[type=number]': {
    MozAppearance: 'textfield'
  }
}));

const configTextAlert = 'Tên người dùng của bạn phải có tên thật';

const SettingsCommon = () => {
  const history = useHistory();
  const [fieldUpdate, setFieldUpdate] = React.useState('');
  const dispatch = useDispatch();
  const [dataCommonUser, setDataCommonUser] = React.useState<any>(null);
  const userSelected = useSelector((state: any) => state.meReducer.info);
  const [nameInput, setNameInput] = React.useState('');
  const [userNameInput, setUserNameInput] = React.useState('');
  const [phoneInput, setPhoneInput] = React.useState<any>();
  const [validate, setValidate] = React.useState(false);
  const [textAlert, setTextAlert] = React.useState(configTextAlert);
  const [aboutUser, setAboutUser] = React.useState<any>();
  const [openSnackbar, setOpenSnackBar] = React.useState<any>(false);
  const [noti, setNoti] = React.useState({
    code: 200,
    message: ''
  });
  const [textError, setTextError] = React.useState<any>('');
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [checkDate, setCheckDate] = React.useState<any>(false);
  const [openConfirm, setOpenConfirm] = React.useState<any>(false);
  const theme: any = useTheme();

  const handleCheckDate = () => {
    const today = new Date();
    const timeChangeName = new Date(aboutUser.update_display_name_at);
    const timeDifference = today.getTime() - timeChangeName.getTime();
    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    if (days > 60) {
      setCheckDate(true);
    } else {
      setCheckDate(false);
    }
  };

  React.useEffect(() => {
    if (userSelected && Object.keys(userSelected).length !== 0) {
      setDataCommonUser(userSelected);
    }
  }, [userSelected]);

  React.useEffect(() => {
    setNameInput(dataCommonUser?.display_name ?? '');
    setUserNameInput(dataCommonUser?.username);
  }, [dataCommonUser?.display_name, dataCommonUser?.username]);

  React.useEffect(() => {
    if (userSelected?.id) fetchAboutUser(userSelected?.id);
  }, [userSelected?.id]);

  React.useEffect(() => {
    if (aboutUser && Object.keys(aboutUser).length !== 0) {
      setPhoneInput(aboutUser?.general_information?.phone_number);
      handleCheckDate();
    }
  }, [JSON.stringify(aboutUser)]);

  async function fetchAboutUser(id) {
    let response = await getAboutUser(id, null);
    if (response.status === 200) {
      setAboutUser(response.data);
    }
  }

  const handleUpdate = type => {
    if (type === 'identity') {
      history.push('/settings/money');
    } else if (type === 'email') {
      setOpenConfirm(true);
    } else {
      setFieldUpdate(type);
      setValidate(false);
      setTextAlert(configTextAlert);
    }
  };
  const handleChange = e => {
    if (RegText.test(e.target.value)) {
      setNameInput(e.target.value);
    }
  };
  React.useEffect(() => {
    if (nameInput.length > 30) {
      setTextError('Tên quá dài (tối đa 30 ký tự)');
    } else if (nameInput.trim() === '') {
      setTextError('Không được để trống, tên không được chứa kí tự đặc biệt!');
    } else if (RegText.test(nameInput) && nameInput.length > 30) {
      setTextError(
        'Bạn có thể nhập tối đa 30 ký tự (không bao gồm các ký tự đặc biệt)'
      );
    } else {
      setTextError('');
    }
  }, [nameInput]);

  const renderText = (
    titleText: any,
    contentText: any,
    nameButton: any,
    type: any,
    showButton: boolean = true
  ) => {
    return (
      <>
        <TableCell
          className={classes.fontText}
          align="left"
          sx={{
            width: 180
          }}
        >
          <b>{titleText}</b>
        </TableCell>
        <TableCell
          className={classes.fontText}
          align="left"
          sx={{
            fontWeight: 400
          }}
        >
          {contentText ?? 'Chưa có thông tin'}
        </TableCell>
        {showButton && (
          <TableCell align="right">
            <Button
              className={classes.editButton}
              style={{
                width: '100px',
                paddingRight: 0,
                textTransform: 'none',
                color: buttonColor.backgroundColor
              }}
              variant="text"
              onClick={() => handleUpdate(type)}
            >
              {nameButton}
            </Button>
          </TableCell>
        )}
      </>
    );
  };
  const renderButton = type => {
    const isNameValid = nameInput?.trim()?.length > 0 && textError === '';
    const isUsernameValid = userNameInput?.trim()?.length > 0;
    const isPhoneValid = phoneInput?.trim()?.length > 0;

    const isButtonDisabled =
      (type === 'name' && (!checkDate || !isNameValid)) ||
      (type === 'username' && !isUsernameValid) ||
      (type === 'phone' && !isPhoneValid);
    return (
      <>
        <Grid item xs={8} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <ButtonInherit
            label="Lưu thay đổi"
            style={{
              backgroundColor: buttonColor.backgroundColor,
              color: '#fff',
              width: '135px',
              opacity: !checkDate && fieldUpdate === 'name' ? 0.5 : 1
            }}
            action={() => {
              if (fieldUpdate === 'phone') {
                handleUpdatePhone();
              } else if (fieldUpdate === 'name') {
                handleUpdateName({ display_name: nameInput });
              } else if (fieldUpdate === 'username') {
                handleUpdateName({ username: userNameInput });
              }
            }}
            disabled={isButtonDisabled}
          />
          <ButtonInherit
            label={'Hủy'}
            style={{
              backgroundColor:
                theme.palette.mode === 'dark' ? '#4b4b4b' : '#eeeeee',
              width: '100px'
            }}
            action={() => {
              setNameInput(dataCommonUser?.display_name);
              setUserNameInput(dataCommonUser?.username);
              setPhoneInput(aboutUser?.general_information?.phone_number);
              setFieldUpdate('');
            }}
          />
        </Grid>
      </>
    );
  };
  const handleUpdatePhone = async () => {
    try {
      let response = await postUpdateInfoUser({ phone_number: phoneInput });
      if (response.status === 200) {
        setAboutUser(prev => ({
          ...prev,
          general_information: response.data
        }));
        setFieldUpdate('');
      }
    } catch (err: any) {
      setPhoneInput(aboutUser?.general_information?.phone_number);
      setValidate(true);
      setTextAlert(err.response.data.error);
    }
  };

  const handleUpdateName = async params => {
    try {
      let response = await updateCredentialsUser(params);
      if (response.status === 200) {
        let dataStorage: any = localStorage.getItem('dataUser');
        let dataUser: any = JSON.parse(dataStorage) ?? [];
        let index = dataUser?.findIndex((el: any) => el.id === meInfo?.id);
        let token: any = localStorage.getItem('token');

        if (index >= 0) {
          dataUser = [
            ...dataUser.slice(0, index),
            {
              id: meInfo?.id,
              name: response?.data?.display_name,
              // show_url: meInfo?.avatar_media?.url,
              token: token,
              username: meInfo?.username,
              email: meInfo?.email,
              darkThemeUser: meInfo?.theme
            },
            ...dataUser.slice(index + 1)
          ];
          localStorage.setItem('darkThemeUser', meInfo?.theme);
          localStorage.setItem(
            'dataUser',
            JSON.stringify(
              _.uniqBy(
                dataUser?.filter((el: any) => el.id),
                'id'
              )
            )
          );
        }
        dispatch(updateInfoMe(params));
        setFieldUpdate('');
        setOpenSnackBar(true);
        setNoti({
          code: 200,
          message: 'Đổi tên thành công!'
        });
      }
    } catch (error: any) {
      setUserNameInput(dataCommonUser.username);
      setValidate(true);
      setTextAlert(error.response.data.error);
      setOpenSnackBar(true);
      setNoti({
        code: error.response.status,
        message: `${textAlert}`
      });
    }
  };

  const classes = useStyles();
  return aboutUser ? (
    <>
      <div style={{ marginTop: 10, borderRadius: 10 }}>
        <TableContainer
          component={Paper}
          style={{
            borderRadius: 10
          }}
        >
          <Table
            sx={{
              minWidth: 550
            }}
            aria-label="simple table collapsible table"
          >
            <TableHead>
              <TableRow>
                {fieldUpdate === 'name' ? (
                  <TableCell colSpan={3}>
                    <div className={classes.root}>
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
                            style={{ width: '100%' }}
                            variant="standard"
                          >
                            <Typography
                              style={{ fontSize: 17, paddingBottom: 8 }}
                            >
                              Họ và tên
                            </Typography>
                            <BootstrapInput
                              autoFocus={true}
                              fullWidth
                              placeholder="Nhập họ và tên của bạn..."
                              name="title"
                              value={nameInput}
                              onChange={handleChange}
                            />
                          </FormControl>
                        </Grid>
                        {textError === '' ? (
                          <></>
                        ) : (
                          <Grid item xs={8}>
                            <Alert style={{ width: '100%' }} severity="error">
                              {textError}
                            </Alert>
                          </Grid>
                        )}
                        <Grid item xs={8}>
                          <Alert
                            style={{
                              width: '100%'
                            }}
                            severity="info"
                          >
                            <Typography sx={{ fontSize: '14px' }}>
                              {!checkDate
                                ? 'Bạn không thể đổi tên trên Emso ngay lúc này vì bạn đã đổi tên trong 60 ngày qua.Bạn vẫn có thể thay đổi thứ tự tên.'
                                : 'Nếu đổi tên trên EMSO, bạn không thể đổi lại trong 60 ngày.'}
                            </Typography>
                            {!checkDate ? (
                              <Typography sx={{ fontSize: '14px' }}>
                                Lần gần nhất bạn đổi tên là vào{' '}
                                {formatDateTimeToStringDateTime(
                                  aboutUser?.update_display_name_at,
                                  false
                                )}
                                .
                              </Typography>
                            ) : null}
                          </Alert>
                        </Grid>
                        {renderButton('name')}
                      </Grid>
                    </div>
                  </TableCell>
                ) : (
                  renderText('Tên', nameInput, 'Chỉnh sửa', 'name')
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                {fieldUpdate === 'username' ? (
                  <>
                    <TableCell colSpan={3}>
                      <div className={classes.root}>
                        <Grid
                          container
                          spacing={2}
                          style={{
                            display: 'flex',
                            justifyContent: 'center'
                          }}
                        >
                          <Grid item xs={8}>
                            <Typography>
                              Tên người dùng công khai giống với tên trong địa
                              chỉ trên dòng thời gian của bạn:
                            </Typography>

                            <Typography>
                              <b>
                                {`${urlWebEmso}/${dataCommonUser?.username}`}
                              </b>
                            </Typography>
                          </Grid>
                          <Grid item xs={8}>
                            <FormControl
                              style={{ width: '100%' }}
                              variant="standard"
                            >
                              <Typography
                                style={{ fontSize: 17, paddingBottom: 8 }}
                              >
                                Tên người dùng:
                              </Typography>
                              <BootstrapInput
                                autoFocus={true}
                                fullWidth
                                placeholder="Nhập tên của bạn..."
                                name="title"
                                value={userNameInput}
                                onChange={e => {
                                  const regex = /^[a-zA-Z0-9_]*$/; // Chỉ cho phép ký tự chữ cái, số và dấu gạch dưới (_)
                                  if (
                                    (e.target.value?.length <= 30 &&
                                      regex.test(e.target.value)) ||
                                    e.target.value === ''
                                  ) {
                                    setUserNameInput(e.target.value);
                                  }
                                }}
                                // onBlur={() =>}
                              />
                            </FormControl>
                          </Grid>
                          <Grid item xs={8}>
                            {!validate ? (
                              <Alert style={{ width: '100%' }} severity="info">
                                Tên người dùng của bạn phải có tên thật.
                              </Alert>
                            ) : (
                              <Alert style={{ width: '100%' }} severity="error">
                                {textAlert}
                              </Alert>
                            )}
                          </Grid>
                          {renderButton('user_name')}
                        </Grid>
                      </div>
                    </TableCell>
                  </>
                ) : (
                  renderText(
                    'Tên người dùng',
                    `${urlWebEmso}/user/${userNameInput}`,
                    'Chỉnh sửa',
                    'username'
                  )
                )}
              </TableRow>
              <TableRow>
                {fieldUpdate === 'phone' ? (
                  <>
                    <TableCell colSpan={3}>
                      <div className={classes.root}>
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
                              style={{ width: '100%' }}
                              variant="standard"
                            >
                              <Typography
                                style={{ fontSize: 17, paddingBottom: 8 }}
                              >
                                Số điện thoại:
                              </Typography>

                              <TextField
                                fullWidth
                                label="Nhập số điện thoại của bạn..."
                                id="phone_number"
                                type="number"
                                sx={{
                                  '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button':
                                    {
                                      display: 'none'
                                    }
                                }}
                                value={phoneInput}
                                onChange={e => {
                                  if (e.target.value.length <= 10) {
                                    setPhoneInput(e.target.value);
                                  }
                                }}
                                autoFocus={true}
                              />
                            </FormControl>
                          </Grid>
                          <Grid item xs={8}>
                            {!validate ? (
                              <Alert style={{ width: '100%' }} severity="info">
                                Khi nhập số điện thoại, bạn có thể đặt lại mật
                                khẩu dễ dàng và nhận thông báo qua SMS. Nhờ đó,
                                chúng tôi cũng có thể gợi ý bạn bè, cung cấp
                                cũng như cải thiện quảng cáo cho bạn và những
                                người khác.
                              </Alert>
                            ) : (
                              <Alert style={{ width: '100%' }} severity="error">
                                {textAlert.replace(
                                  'Phone number',
                                  'Số điện thoại'
                                )}
                              </Alert>
                            )}
                          </Grid>
                          {renderButton('phone')}
                        </Grid>
                      </div>
                    </TableCell>
                  </>
                ) : (
                  renderText('Số điện thoại', phoneInput, 'Chỉnh sửa', 'phone')
                )}
              </TableRow>
              <TableRow>
                {renderText(
                  'Xác nhận danh tính',
                  'Xác nhận danh tính của bạn để làm những việc như chạy quảng cáo,bầu cử hoặc chính trị',
                  'Xem',
                  'identity'
                )}
              </TableRow>

              <TableRow>
                {renderText(
                  'Liên hệ',
                  `Email: ${meInfo?.email}`,
                  'Chỉnh sửa',
                  'email',
                  false
                )}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </div>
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
      <SnackbarNotification
        style={{ marginLeft: '50px' }}
        open={openSnackbar}
        setOpen={setOpenSnackBar}
        code={noti?.code}
        message={noti?.message}
      />
    </>
  ) : null;
};
export default SettingsCommon;
