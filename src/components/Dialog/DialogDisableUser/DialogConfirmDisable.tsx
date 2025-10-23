import CloseIcon from '@mui/icons-material/Close';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  FormControlLabel,
  IconButton,
  Radio,
  RadioGroup,
  Typography,
  useMediaQuery
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import * as React from 'react';
import { deactivateUser } from 'src/apis/socialUser';
import { buttonColor } from 'src/constants/styles';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import { useHistory } from 'react-router-dom';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { PATHS } from 'src/constants/paths';
import { resetToken } from 'src/util/config';
const useStyles = makeStyles((theme: any) => ({
  formControl: {
    alignItems: 'flex-start !important',
    border: '1px solid #ccc',
    borderRadius: '10px',
    padding: '10px 0px',
    margin: '10px 5px 0px !important'
  },
  title: {
    fontSize: '16px !important',
    fontWeight: '500 !important',
    margin: '7px 0px 0px 12px !important',
    width: '100%'
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: '0px'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialogTitle-root': {
    padding: '16px 16px 0px'
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
  setOpenDialogRecommendDisable: React.Dispatch<React.SetStateAction<boolean>>;
}

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, setOpenDialogRecommendDisable, ...other } = props;
  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      <div style={{ marginTop: '30px' }}>{children}</div>
      <IconButton
        aria-label="back"
        onClick={() => {
          onClose();
          setOpenDialogRecommendDisable(true);
        }}
        sx={{
          position: 'absolute',
          left: 8,
          top: 8,
          color: theme => theme.palette.grey[500]
        }}
      >
        <ArrowBackIosNewIcon fontSize="small" />
      </IconButton>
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

const listActionOptions = [
  {
    id: '1',
    title: 'Tiếp tục sử dụng Emso Chat'
  }
];

export default function DialogConfirmDisable(props) {
  const {
    open,
    handleClose,
    setOpenDialogRecommendDisable,
    dataReceiveDay,
    setNoti,
    setOpenSnackbar
  } = props;
  const [value, setValue] = React.useState('0');
  const classes = useStyles();
  const history = useHistory();
  const screenMobile = useMediaQuery('(max-width:672px)');
  function handleLogOut() {
    localStorage.removeItem('isFastLogin');
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('me');
    resetToken();
    history.push(`${PATHS.LOGIN}`);
    const channel = new BroadcastChannel('tokenChannel');
    channel.postMessage(null);
  }
  const deactivateAccount = async idDay => {
    try {
      let res = await deactivateUser({
        deactivation_days: idDay === 0 ? null : idDay
      });
      if (res.status === 200) {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Vô hiệu hóa tài khoản thành công!'
        });
        handleLogOut();
      }
    } catch (error) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Vô hiệu hóa tài khoản thất bại.Vui lòng thử lại sau!'
      });
    }
  };
  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
          setOpenDialogRecommendDisable={setOpenDialogRecommendDisable}
        >
          <Typography style={{ fontWeight: 'bold', fontSize: '18px' }}>
            Xác nhận tạm thời vô hiệu hoá tài khoản
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            Chúng tôi mong muốn bạn có nhiều quyền kiểm soát hơn với trải nghiệm
            của mình trên Emso, ngay cả khi bạn đã vô hiệu hoá tài khoản. Hãy
            xem lại các nội dung sau và thay đổi nếu muốn.
          </Typography>
          <Typography style={{ fontWeight: 'bold', fontSize: '17px' }}>
            Trước khi bạn vô hiệu hoá
          </Typography>
          <Typography style={{ fontWeight: 'bold', fontSize: '17px' }}>
            Emso Chat
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            Bạn có thể chọn tiếp tục dùng Emso Chat của trang cá nhân chính.
            Hành động này sẽ không kích hoạt lại tài khoản Emso đã vô hiệu hoá.
            Trong khi sử dụng Emso Chat, ảnh đại diện của bạn sẽ vẫn hiển thị
            trong cuộc trò chuyện và mọi người vẫn có thể tìm kiếm bạn theo tên
            để nhắn tin cho bạn. Bạn sẽ tiếp tục hiển thị với bạn bè trên Emso ở
            những nơi mà họ có thể nhắn tin cho bạn. Emso Chat của bạn sẽ bị vô
            hiệu hoá nếu bạn chọn không tiếp tục sử dụng.
            <span
              onClick={() =>
                history.push('/help_item/remove_account?helpref=hc_enav')
              }
              style={{ color: buttonColor.backgroundColor, cursor: 'pointer' }}
            >
              Tìm hiểu thêm
            </span>
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            Chúng tôi mong muốn bạn có nhiều quyền kiểm soát hơn với trải nghiệm
            của mình trên Emso, ngay cả khi bạn đã vô hiệu hoá tài khoản. Hãy
            xem lại các nội dung sau và thay đổi nếu muốn.
          </Typography>
        </BootstrapDialogTitle>
        <DialogContentText>
          <FormControl
            sx={{
              display: 'flex',
              alignItems: 'flex-start'
            }}
            variant="standard"
          >
            <RadioGroup aria-labelledby="demo-error-radios" name="option">
              {listActionOptions.map((item: any, index) => (
                <FormControlLabel
                  key={item.id}
                  className={classes.formControl}
                  control={<Radio />}
                  labelPlacement="start"
                  checked={value === item.id}
                  onChange={() => setValue(item.id)}
                  label={
                    <Typography
                      className={classes.title}
                      sx={{ width: screenMobile ? '100%' : '510px' }}
                    >
                      {item.title}
                    </Typography>
                  }
                />
              ))}
            </RadioGroup>
          </FormControl>
        </DialogContentText>
        <Typography sx={{ fontSize: '15px', marginLeft: '15px' }}>
          Bạn có thể vô hiệu hoá tài khoản bất cứ lúc nào thông qua Trung tâm
          tài khoản hoặc bằng cách đăng nhập vào tài khoản Emso bằng email/số
          điện thoại và mật khẩu của mình.
        </Typography>
        <DialogActions>
          <ButtonInherit
            action={handleClose}
            color={'#ccc'}
            style={{ fontSize: '14px', color: '#000' }}
            label={'Hủy'}
          />

          <ButtonInherit
            action={() => {
              deactivateAccount(dataReceiveDay);
              handleClose();
            }}
            icon={<ErrorOutlineIcon />}
            style={{ fontSize: '14px' }}
            color={buttonColor.backgroundColor}
            label={'Vô hiệu hoá tài khoản của tôi'}
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
