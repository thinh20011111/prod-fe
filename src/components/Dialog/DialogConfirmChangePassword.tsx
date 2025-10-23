import * as React from 'react';import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Divider,
  ListItem,
  ListItemText,
  Theme,
  Radio,
  FormControl,
  RadioGroup
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { changePassword } from 'src/apis/socialUser';
import { useSelector } from 'react-redux';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 0px 0px 15px',
    backgroundColor: '#fff',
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
  list: {
    '&.MuiListItem-root': {
      display: 'flex !important',
      padding: '0px 12px 4px 0px'
    }
  },
  firstListItem: {
    marginLeft: 10,
    '&.MuiListItemText-root': {
      fontWeight: 'bold'
    }
  }
}));
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialog-paper': {
    maxWidth: 550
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
            right: 13,
            top: 13,
            color: '#606770',
            backgroundColor: '#e4e6eb',
            padding: '5px'
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

export default function DialogConfirmChangePassword(props) {
  const classes = useStyles();
  const { open, handleClose, dataPassword } = props;
  const [isLogOut, setIsLogOut] = React.useState(true);
  const [loadingButton, setLoadingButton] = React.useState<any>(false);
  const [value, setValue] = React.useState('logOutAll');
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
    setIsLogOut(!isLogOut);
  };

  const handleChangePassword = async (params: any, isLogOut: boolean) => {
    if (isLogOut) {
      let response = await changePassword({
        ...params,
        revoke_token: true
      });
      if (response.status === 200) {
        let dataUser = JSON.parse(localStorage?.getItem('dataUser') as any);
        let index = dataUser?.findIndex((el: any) => el.id === meInfo?.id);
        if (index >= 0) {
          dataUser = [
            ...dataUser.slice(0, index),
            {
              id: meInfo?.id,
              name: !!meInfo?.display_name
                ? meInfo?.display_name
                : meInfo?.username,
              show_url: meInfo?.avatar_media?.url,
              username: meInfo?.username,
              darkThemeUser: meInfo?.theme,
              email: meInfo?.email,
              // isRememberPassword: false
            },
            ...dataUser.slice(index + 1)
          ];
          localStorage.setItem('darkThemeUser', meInfo?.theme);
          localStorage.setItem('dataUser', JSON.stringify(dataUser));
        }
        localStorage.removeItem('token');
        localStorage.removeItem('userId');

        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Thay đổi mật khẩu thành công'
        });
        setTimeout(() => (window.location.href = '/login'), 2000);
      }
    } else {
      let response = await changePassword({
        ...params,
        revoke_token: false
      });
      if (response.status === 200) {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Thay đổi mật khẩu thành công'
        });
      }
    }
    let listdataStorage: any = localStorage.getItem('userRememberPassword');
    let listdataUser: any = JSON.parse(listdataStorage) ?? [];
    let index = listdataUser?.findIndex((el: any) => el.id === meInfo?.id);
    if (index >= 0) {
      listdataUser = [
        ...listdataUser.slice(0, index),
        {
          id: meInfo?.id,
          isFastLogin: 'no'
          // isRememberPassword: false
        },
        ...listdataUser.slice(index + 1)
      ];
      localStorage.setItem(
        'userRememberPassword',
        JSON.stringify(listdataUser)
      );
    }
  };
  return (
    <div>
      <BootstrapDialog
        onClose={() => {
          handleClose();
        }}
        open={open}
        fullWidth
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={() => {
            // handleChangePassword(dataPassword, true);
            handleClose();
          }}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            Đổi mật khẩu
          </Typography>
        </BootstrapDialogTitle>
        <Divider />
        <DialogContent sx={{ padding: '0px 0px 4px 0px !important' }}>
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              flexDirection: 'column',
              alignItems: 'center',
              margin: '10px 0px',
              paddingLeft: '10px',
              paddingRight: '10px'
            }}
          >
            <Typography variant="caption" sx={{ fontSize: 15 }}>
              Nếu bạn cho rằng ai đó có thể biết mật khẩu cũ của mình, bạn nên
              đăng xuất khỏi mọi điện thoại, máy tính khác và kiểm tra các thay
              đổi gần đây cho tài khoản của mình.
            </Typography>
            <Divider style={{ width: '100%', marginTop: 6 }} />
            <FormControl className={classes.list}>
              <RadioGroup
                aria-labelledby="demo-controlled-radio-buttons-group"
                name="controlled-radio-buttons-group"
                value={value}
                onChange={handleChange}
                sx={{
                  flexFlow: 'wrap'
                }}
              >
                {/* <FormControlLabel
                  value="female"
                  control={<Radio />}
                  label="Duy trì tài khoản"
                /> */}
                <ListItem className={classes.list}>
                  <Radio
                    // checked={}
                    onChange={handleChange}
                    value="keepLogin"
                    name="radio-buttons"
                    inputProps={{ 'aria-label': 'A' }}
                    size="small"
                  />
                  <ListItemText
                    className={classes.firstListItem}
                    primary={
                      <>
                        <Typography
                          style={{
                            fontSize: 15,

                            fontWeight: 600
                          }}
                        >
                          Duy trì đăng nhập
                        </Typography>
                        <Typography
                          style={{
                            fontSize: 15,
                            color: '#808080',
                            fontWeight: 400
                          }}
                        >
                          Chúng tôi giúp bạn tiếp tục đăng nhập trên thiết bị.
                        </Typography>
                      </>
                    }
                  />
                </ListItem>
                {/* <FormControlLabel
                  value="male"
                  control={<Radio />}
                  label="Đăng xuất khỏi các thiết bị"
                /> */}
                <ListItem className={classes.list}>
                  <Radio
                    onChange={handleChange}
                    value="logOutAll"
                    name="radio-buttons"
                    inputProps={{ 'aria-label': 'A' }}
                    size="small"
                  />
                  <ListItemText
                    className={classes.firstListItem}
                    primary={
                      <>
                        <Typography
                          style={{
                            fontSize: 15,

                            fontWeight: 600
                          }}
                        >
                          Đăng xuất trên tất cả các thiết bị
                        </Typography>
                        <Typography
                          style={{
                            fontSize: 15,
                            color: '#808080',
                            fontWeight: 400
                          }}
                        >
                          Chúng tôi giúp bạn bảo mật thông tin.
                        </Typography>
                      </>
                    }
                  />
                </ListItem>
              </RadioGroup>
            </FormControl>

            <Divider style={{ width: '100%' }} />
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'end'
              }}
            >
              <ButtonInherit
                action={() => {
                  handleClose();
                  handleChangePassword(dataPassword, isLogOut);
                }}
                color={buttonColor.backgroundColor}
                label={'Xác nhận'}
                loading={loadingButton}
                style={{
                  width: '100px',
                  height: '30px',
                  fontSize: 14,
                  marginTop: '10px'
                }}
              />
            </div>
          </div>
        </DialogContent>
      </BootstrapDialog>
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </div>
  );
}
