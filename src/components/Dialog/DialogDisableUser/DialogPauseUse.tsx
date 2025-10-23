import CloseIcon from '@mui/icons-material/Close';import {
  Dialog,
  DialogActions,
  DialogContentText,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import * as React from 'react';
import { buttonColor } from 'src/constants/styles';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import { PATHS } from 'src/constants/paths';
import { useHistory } from 'react-router-dom';
const useStyles = makeStyles((theme: any) => ({
  formControl: {
    alignItems: 'flex-start !important',
    border: '1px solid #ccc',
    borderRadius: '10px',
    padding: '10px 0px',
    margin: '15px 0px 0px 15px !important',
    width: '95%'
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
  setOpenDialogReasonDisable: React.Dispatch<React.SetStateAction<boolean>>;
}

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, setOpenDialogReasonDisable, ...other } = props;
  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      <div style={{ marginTop: '30px' }}>{children}</div>
      <IconButton
        aria-label="back"
        onClick={() => {
          onClose();
          setOpenDialogReasonDisable(true);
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
    id: 1,
    title: '1 ngày'
  },
  {
    id: 2,
    title: '2 ngày'
  },
  {
    id: 3,
    title: '3 ngày'
  },
  {
    id: 4,
    title: '4 ngày'
  },
  {
    id: 5,
    title: '5 ngày'
  },
  {
    id: 6,
    title: '6 ngày'
  },
  {
    id: 7,
    title: '7 ngày'
  }
];

export default function DialogPauseUse(props) {
  const {
    open,
    handleClose,
    setOpenDialogReasonDisable,
    setOpenDialogRecommendDisable,
    sendDayToParent
  } = props;
  const [value, setValue] = React.useState<number>(7);
  const classes = useStyles();
  const history = useHistory();
  function handleLogOut() {
    localStorage.removeItem('isFastLogin');
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    history.push(`${PATHS.LOGIN}`);
    const channel = new BroadcastChannel('tokenChannel');
    channel.postMessage(null);
  }
  const handleChange = event => {
    setValue(event.target.value);
    sendDayToParent(event.target.value);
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
          setOpenDialogReasonDisable={setOpenDialogReasonDisable}
        >
          <Typography style={{ fontWeight: 'bold', fontSize: '18px' }}>
            Tạm ngừng sử dụng Mạng xã hội Emso
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            Chúng tôi rất tiếc khi bạn rời đi. Nếu bạn muốn vô hiệu hoá tài
            khoản để tạm dừng sử dụng, chúng tôi sẵn lòng hỗ trợ. Bạn cũng có
            thể chọn cách đăng xuất đấy.
          </Typography>
          <Typography style={{ fontWeight: 'bold', fontSize: '16px' }}>
            Bạn có muốn đăng xuất không?
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            Nếu bạn muốn tạm ngừng sử dụng Emso, nhưng vẫn hiển thị trang cá
            nhân, bạn nên đăng xuất chứ không cần vô hiệu hoá.{' '}
            <span
              onClick={handleLogOut}
              style={{ color: buttonColor.backgroundColor, cursor: 'pointer' }}
            >
              Đăng xuất
            </span>
          </Typography>
          <Typography style={{ fontWeight: 'bold', fontSize: '16px' }}>
            Lưu bài viết trong kho lưu trữ
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            Nếu bạn muốn giữ tài khoản hoạt động, nhưng gỡ một số bài viết và
            ảnh nhất định mà mình không muốn hiển thị trên trang cá nhân nữa,
            bạn có thể chuyển các nội dung này vào kho lưu trữ. Đây là nơi lưu
            các bài viết và ảnh mà bạn không muốn người khác nhìn thấy, nhưng
            cũng chẳng nỡ xoá. Bạn có thể đi đến kho lưu trữ của mình bất cứ lúc
            nào bằng cách truy nhập nhật ký hoạt động.{' '}
            <span
              onClick={() => history.push('/saved')}
              style={{ color: buttonColor.backgroundColor, cursor: 'pointer' }}
            >
              Đi đến Nhật ký hoạt động
            </span>
          </Typography>
        </BootstrapDialogTitle>
        <DialogContentText>
          <FormControl variant="standard" className={classes.formControl}>
            <InputLabel
              id="demo-simple-select-label"
              style={{ color: buttonColor.backgroundColor }}
            >
              Tự động kích hoạt lại tài khoản của tôi sau:
            </InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={value}
              onChange={handleChange}
            >
              {listActionOptions.map(actionDay => {
                return (
                  <MenuItem value={actionDay.id}>{actionDay.title}</MenuItem>
                );
              })}
            </Select>
          </FormControl>
        </DialogContentText>
        <DialogActions>
          <ButtonInherit
            action={handleClose}
            color={'#ccc'}
            style={{ fontSize: '14px', color: '#000' }}
            label={'Hủy'}
          />

          <ButtonInherit
            action={() => {
              handleClose();
              setOpenDialogRecommendDisable(true);
            }}
            style={{ fontSize: '14px' }}
            color={buttonColor.backgroundColor}
            label={'Tiếp tục'}
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
