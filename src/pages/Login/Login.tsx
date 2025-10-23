import { Box, Grid, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import logoEmso from 'src/assets/images/logoEmso/logoEmso.png';
import qrcode_ios from 'src/assets/images/ios.png';
import qrcode_apk from 'src/assets/images/apk.png';
import DialogLogin from 'src/components/Dialog/DialogLogin';
import DialogRegisterAccount from 'src/components/Dialog/DialogRegisterAccount';
import FormResetPassword from './FormResetPassword';
import FormSignIn from './FormSignIn';
import FormSubmitReset from './FormSubmitReset';
import { useLocation, useRouteMatch } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginFailed, loginReq } from 'src/store/action/login';
import { Theme } from '@mui/material';
import { PATHS } from 'src/constants/paths';
import { buttonColor } from 'src/constants/styles';
import { getInfoMe } from 'src/apis/user.api';

const useStyles = makeStyles((theme: Theme) => ({
  buttonLink: {
    color: buttonColor.backgroundColor,
    '&:hover': {
      cursor: 'pointer'
    }
  },
  root: {
    width: '100vw',
    minHeight: '100vh',
    backgroundColor: '#f0f2f5 !important',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    paddingTop: '30px',
    overflow: 'hidden',
    '@media (max-width: 960px)': {
      paddingTop: '2px'
    }
  },
  boxFooter: {
    display: 'flex',
    padding: '0px 10px',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    width: '100%',
    marginTop: 'auto',
    transform: 'scale(0.9)', // Thu nhỏ footer 10%
    transformOrigin: 'center' // Đặt gốc thu nhỏ từ trung tâm
  },
  widthFooter: {
    width: '980px !important'
  },
  centerWrapper: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%) scale(0.9)', // Thu nhỏ 10% và giữ căn giữa
    transformOrigin: 'center', // Đặt gốc thu nhỏ từ trung tâm
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    maxWidth: '980px',
    '@media (max-width: 960px)': {
      position: 'static',
      transform: 'scale(0.9)', // Giữ thu nhỏ 10% trên màn hình nhỏ
      margin: '0 auto',
      padding: '20px'
    }
  },
  logoContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: '20px'
  },
  mainContent: {
    display: 'flex',
    flexDirection: 'row',
    gap: '40px',
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: '100%',
    '@media (max-width: 960px)': {
      flexDirection: 'column',
      gap: '20px',
      alignItems: 'center'
    }
  },
  recentLogins: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gridTemplateRows: 'repeat(2, auto)',
    gap: '10px',
    maxHeight: '330px',
    overflowY: 'auto',
    overflowX: 'hidden',
    '&::-webkit-scrollbar': {
      width: '8px'
    },
    '&::-webkit-scrollbar-track': {
      background: '#f1f1f1',
      borderRadius: '4px'
    },
    '&::-webkit-scrollbar-thumb': {
      background: '#888',
      borderRadius: '4px',
      '&:hover': {
        background: '#555'
      }
    },
    '@media (max-width: 600px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
      gridTemplateRows: 'auto',
      maxHeight: '330px',
      '& > *': {
        width: '100%',
        maxWidth: 'auto',
        margin: '0 auto'
      }
    },
    '@media (max-width: 375px)': {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      '& > *': {
        maxWidth: '100vh',
        width: '100%'
      }
    }
  },
  formContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    maxWidth: '396px'
  },
  wrapForm: {
    boxShadow: '0 2px 4px rgb(0, 0, 0, 0.1), 0 8px 16px rgb(0, 0, 0, 0.1)',
    backgroundColor: '#fff',
    borderRadius: 8,
    width: '100%',
    maxWidth: '396px',
    margin: '0',
    padding: '20px 20px 28px',
    textAlign: 'center',
    '@media (max-width: 960px)': {
      padding: '15px 15px 20px'
    }
  },
  textBack: {
    color: buttonColor.backgroundColor,
    display: 'inline-flex',
    alignItems: 'center',
    cursor: 'pointer'
  },
  footerLink: {
    textDecoration: 'none',
    color: 'rgb(113, 101, 224)',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontWeight: 'inherit'
  },
  qrCodeContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: '20px',
    justifyContent: 'center',
    marginTop: '20px',
    transform: 'scale(0.9)', // Thu nhỏ QR container 10%
    transformOrigin: 'center', // Đặt gốc thu nhỏ từ trung tâm
    '@media (max-width: 960px)': {
      gap: '10px',
      marginTop: '15px'
    },
    '@media (max-width: 600px)': {
      transform: 'scale(0.72)' // Điều chỉnh thêm cho màn hình rất nhỏ
    }
  },
  qrCodeImage: {
    width: '80px',
    objectFit: 'contain',
    marginBottom: '10px'
  },
  qrCodeText: {
    fontSize: 14,
    color: '#65676b',
    textAlign: 'center',
    marginBottom: '5px',
    '& a': {
      color: 'rgb(113, 101, 224)',
      textDecoration: 'none'
    }
  }
}));

export default function SignInSide() {
  const classes = useStyles();
  const dispatch = useDispatch();
  const match = useRouteMatch();
  const [openRegister, setOpenRegister] = React.useState(false);
  const [isForgetPassword, setIsForgetPassword] = React.useState(false);
  const [tokenReset, setTokenReset] = React.useState<any>('');
  const [listUserLogin, setListUserLogin] = React.useState<any>([]);
  const [listUserFastLogin, setListUserFastLogin] = React.useState<any>([]);
  const [isRememberPassword, setIsRememberPassword] = React.useState(false);
  const [userSelected, setUserSelected] = React.useState({});
  const [open, setOpen] = React.useState(false);
  const [resetInput, setResetInput] = React.useState(false);
  const openLogin: any = localStorage.getItem('openLogin');
  let listUserLoginStorage: any = localStorage.getItem('dataUser') ?? '[]';

  function useQuery() {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
  }

  const handleClickLoginUser = async (user, userRememberPassword) => {
    const userSelectedLogin = listUserLogin.find(
      (el: any) => el.id === user.id
    );
    if (userSelectedLogin) {
      if (userSelectedLogin.isFastLogin === 'no') {
        setOpen(true);
        setResetInput(true);
        setUserSelected(user);
      } else {
        try {
          const res = await getInfoMe(userSelectedLogin.token);
          if (res.status === 200) {
            if (res.data.id) {
              localStorage.setItem('userId', res.data.id);
              localStorage.setItem('darkThemeUser', res.data?.theme);
            }
            dispatch(loginReq(null, null, userSelectedLogin.token));
          }
        } catch (error) {
          setOpen(true);
          setResetInput(true);
          setUserSelected(user);
        }
      }
    }
  };

  const handleDeleteSignIn = user => {
    let newListUserLogin: any = listUserLogin?.filter(
      (el: any) => el.id !== user.id
    );
    let newListUserFastLogin: any = listUserFastLogin?.filter(
      (el: any) => el.id !== user.id
    );
    setListUserLogin(newListUserLogin);
    setListUserFastLogin(newListUserFastLogin);
    localStorage.setItem('dataUser', JSON.stringify(newListUserLogin));
    localStorage.setItem(
      'userRememberPassword',
      JSON.stringify(newListUserFastLogin)
    );
  };

  const BoxSignIn = ({ user, userRememberPassword }) => {
    return (
      <div
        key={user.id}
        style={{
          width: 120,
          height: 150,
          margin: '4px',
          display: 'inline-block'
        }}
      >
        <div
          onClick={() => {
            handleClickLoginUser(user, userRememberPassword);
            dispatch(loginFailed({ isError: false }));
          }}
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            borderRadius: 8,
            border: '1px solid rgba(0,0,0,0.1)',
            backgroundColor: '#fff'
          }}
        >
          <div
            style={{
              width: '100%',
              height: '120px',
              borderRadius: '8px 8px 0px 0px',
              backgroundImage: `url(${user.show_url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <Typography
            style={{
              fontSize: 16,
              color: '#65676b',
              textAlign: 'center',
              padding: '4px 0'
            }}
          >
            {user?.name?.split(' ')[user?.name?.split(' ')?.length - 1]}
          </Typography>
          <div
            onClick={e => {
              e.stopPropagation();
              handleDeleteSignIn(user);
            }}
            style={{
              position: 'absolute',
              top: -6,
              right: -6,
              width: 18,
              height: 18,
              backgroundColor: '#ffffff',
              borderRadius: '50%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: '#4b4b4b',
              cursor: 'pointer',
              padding: 0,
              margin: 0
            }}
          >
            <i
              className="fa-light fa-circle-xmark"
              style={{ fontSize: 12 }}
            ></i>
          </div>
        </div>
      </div>
    );
  };

  React.useEffect(() => {
    setListUserLogin(JSON.parse(listUserLoginStorage));
    let listUserLoginFastStorage: any =
      localStorage.getItem('userRememberPassword') ?? '[]';
    setListUserFastLogin(JSON.parse(listUserLoginFastStorage));
  }, []);

  let query = useQuery();

  React.useEffect(() => {
    if (query.get('reset_password_token')) {
      setTokenReset(query.get('reset_password_token'));
    }
  }, [query.get('reset_password_token')]);

  React.useEffect(() => {
    if (openLogin && !open) {
      const convertOpen: any = JSON.parse(openLogin);
      const convertData: any = JSON.parse(listUserLoginStorage);
      const userLogin = convertData.find(item => item.id === convertOpen.id);
      if (convertOpen.open) {
        setOpen(true);
        setUserSelected(userLogin);
      }
    }
    return () => {
      localStorage.removeItem('openLogin');
      setUserSelected({});
    };
  }, [openLogin]);

  const listMenuTop = [
    { text: 'Về chúng tôi', url: 'https://emso.vn/about_us/mission' },
    {
      text: 'Tiêu chuẩn cộng đồng',
      url: 'https://policies.emso.vn/community-standards'
    },
    {
      text: 'Chính sách kiếm tiền',
      url: 'https://policies.emso.vn/money-making-policy'
    },
    { text: 'Chính sách nội dung', url: 'https://policies.emso.vn/ipr' },
    {
      text: 'Chính sách quảng cáo',
      url: 'https://policies.emso.vn/advertising-marketing'
    },
    {
      text: 'Quyền riêng từ và Tiêu chuẩn bảo mật',
      url: '/policies'
    }
  ];

  return (
    <Box className={classes.root}>
      <div className={classes.centerWrapper}>
        <div className={classes.mainContent}>
          {listUserLogin.length ? (
            <div style={{ paddingTop: '90px' }}>
              <div>
                <Typography
                  style={{
                    fontSize: 17,
                    fontWeight: 500,
                    color: '#65676b',
                    marginBottom: '10px',
                    textAlign: 'center'
                  }}
                >
                  Đã đăng nhập gần đây
                </Typography>
                <div className={classes.recentLogins}>
                  {listUserLogin
                    .slice()
                    .reverse()
                    .map((el: any, index) => (
                      <BoxSignIn
                        user={el}
                        key={el.id}
                        userRememberPassword={listUserFastLogin?.filter(
                          (item: any) => item.id === el.id
                        )}
                      />
                    ))}
                </div>
              </div>
            </div>
          ) : null}
          <div className={classes.formContainer}>
            <div className={classes.logoContainer}>
              <img style={{ width: '80px' }} src={logoEmso} alt="logo" />
              <Typography
                style={{ fontSize: 20, color: '#7165e0', marginTop: 10 }}
              >
                Mạng xã hội vì người Việt
              </Typography>
            </div>
            <div className={classes.wrapForm}>
              {tokenReset && match.path === PATHS.LOGIN_RESET ? (
                <FormSubmitReset
                  tokenReset={tokenReset}
                  setTokenReset={setTokenReset}
                />
              ) : isForgetPassword ? (
                <FormResetPassword
                  setIsForgetPassword={setIsForgetPassword}
                  resetInput={resetInput}
                  classes={classes}
                  setOpenRegister={setOpenRegister}
                />
              ) : (
                <FormSignIn
                  query={query}
                  setIsForgetPassword={setIsForgetPassword}
                  classes={classes}
                  setOpenRegister={setOpenRegister}
                />
              )}
            </div>
            <div className={classes.qrCodeContainer}>
              <div>
                <img
                  src={qrcode_ios}
                  alt="iOS QR Code"
                  className={classes.qrCodeImage}
                />
                <Typography className={classes.qrCodeText}>
                  <a
                    target="blank"
                    href="https://apps.apple.com/vn/app/emso/id6446207279?l=vi"
                  >
                    App Store
                  </a>
                </Typography>
              </div>
              <div>
                <img
                  src={qrcode_apk}
                  alt="Android QR Code"
                  className={classes.qrCodeImage}
                />
                <Typography className={classes.qrCodeText}>
                  <a
                    target="blank"
                    href="https://play.google.com/store/search?q=emso&c=apps&hl=vi"
                  >
                    Google Play
                  </a>
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </div>
      {openRegister && (
        <DialogRegisterAccount
          open={openRegister}
          handleClose={() => setOpenRegister(false)}
        />
      )}
      {open && (
        <DialogLogin
          open={open}
          handleClose={() => {
            setOpen(false);
            setResetInput(false);
            localStorage.removeItem('openLogin');
          }}
          userSelected={userSelected}
          setIsRememberPassword={setIsRememberPassword}
          setIsForgetPassword={setIsForgetPassword}
          isRememberPassword={isRememberPassword}
        />
      )}
      <Grid className={classes.boxFooter} xs={12}>
        <Grid className={classes.widthFooter} container>
          <div
            style={{ width: '100%', padding: '20px 0px', textAlign: 'center' }}
          >
            <div style={{ width: '100%', textAlign: 'center' }}>
              {listMenuTop.map((el, index) => (
                <span
                  key={index}
                  style={{
                    paddingRight: '8px',
                    fontFamily: 'inherit',
                    fontSize: 'inherit',
                    color: '#000',
                    fontWeight: 'inherit',
                    display: 'inline-block'
                  }}
                >
                  <a
                    href={el.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classes.footerLink}
                  >
                    {el.text}
                  </a>
                </span>
              ))}
            </div>
            <Typography
              sx={{ color: 'text.secondary', fontSize: 14 }}
            ></Typography>
          </div>
        </Grid>
      </Grid>
    </Box>
  );
}
