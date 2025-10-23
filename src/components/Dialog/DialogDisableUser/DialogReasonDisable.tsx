import CloseIcon from '@mui/icons-material/Close';import {
  Dialog,
  DialogActions,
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
import { disabledUser } from 'src/apis/socialUser';
import { buttonColor } from 'src/constants/styles';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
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
  setOpenVerifiedPass: React.Dispatch<React.SetStateAction<boolean>>;
}

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, setOpenVerifiedPass, ...other } = props;
  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      <div style={{ marginTop: '30px' }}>{children}</div>
      <IconButton
        aria-label="back"
        onClick={() => {
          onClose();
          setOpenVerifiedPass(true);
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
    title: 'Đây là hành động tạm thời. Tôi sẽ quay lại.'
  },
  {
    id: '2',
    title: 'Tài khoản của tôi đã bị hack.'
  },
  {
    id: '3',
    title: 'Tôi không cảm thấy an toàn trên Emso'
  },
  {
    id: '4',
    title: 'Tôi có một tài khoản Emso khác.'
  },
  {
    id: '5',
    title: 'Tôi lo ngại về quyền riêng tư.'
  },
  {
    id: '6',
    title: 'Tôi chưa hiểu cách sử dụng Emso.'
  },
  {
    id: '7',
    title: 'Tôi không thấy Emso hữu ích.'
  },
  {
    id: '8',
    title: 'Tôi nhận được quá nhiều email, lời mời và yêu cầu từ Emso.'
  },
  {
    id: '9',
    title: 'Tôi dành quá nhiều thời gian trên Emso.'
  },
  {
    id: '10',
    title: 'Khác vui lòng giải thích thêm.'
  }
];

export default function DialogReasonDisable(props) {
  const {
    open,
    handleClose,
    setOpenVerifiedPass,
    setOpenDialogPauseUse,
    setOpenDialogRecommendDisable,
    receiveDataReasonDisable,
    dataReasonDisable,
    sendDayToParent
  } = props;
  const [value, setValue] = React.useState('1');
  const classes = useStyles();
  const screenMobile = useMediaQuery('(max-width:672px)');
  const handleFormControlLabelClick = (e, itemId) => {
    if (itemId === '1') {
      setOpenDialogPauseUse(true);
      handleClose();
    }
    receiveDataReasonDisable(itemId);
  };
  React.useEffect(() => {
    setValue(dataReasonDisable);
    sendDayToParent(0);
  }, []);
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
          setOpenVerifiedPass={setOpenVerifiedPass}
        >
          <Typography style={{ fontWeight: 'bold', fontSize: '18px' }}>
            Vô hiệu hóa tài khoản Emso của bạn
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            Trong thời gian bạn khóa tài khoản tạm thời, người khác sẽ không thể
            tìm kiếm, truy cập trang cá nhân cũng như xem ảnh, bài viết, video
            hay bình luận của bạn. Nhưng chúng không bị xóa mà sẽ hiện thị khi
            bạn quay lại sử dụng mxh Emso.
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
                  onClick={e => handleFormControlLabelClick(e, item.id)}
                />
              ))}
            </RadioGroup>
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
