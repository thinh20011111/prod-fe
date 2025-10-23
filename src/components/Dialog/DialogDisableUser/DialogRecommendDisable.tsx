import CloseIcon from '@mui/icons-material/Close';import {
  Dialog,
  DialogActions,
  DialogTitle,
  IconButton,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import * as React from 'react';
import { buttonColor } from 'src/constants/styles';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import { useHistory } from 'react-router-dom';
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

export default function DialogRecommendDisable(props) {
  const {
    open,
    handleClose,
    setOpenDialogReasonDisable,
    setOpenDialogConfirmDisable
  } = props;
  const history = useHistory();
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
            Thời gian sử dụng Mạng xã hội Emso
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            Chúng tôi rất tiếc khi bạn rời đi. Trước khi bạn vô hiệu hoá tài
            khoản, có thể chúng tôi sẽ làm được một vài điều để hỗ trợ bạn kiểm
            soát thời gian sử dụng Emso
          </Typography>
          <Typography style={{ fontWeight: 'bold', fontSize: '17px' }}>
            Quản lý thông báo của bạn
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            Giới hạn thông báo bạn nhận được từ chúng tôi là một cách để kiểm
            soát thời gian bạn tương tác với Emso.
            <span
              onClick={() => history.push('/settings/common')}
              style={{ color: buttonColor.backgroundColor, cursor: 'pointer' }}
            >
              Chỉnh sửa cài đặt thông báo
            </span>
          </Typography>
        </BootstrapDialogTitle>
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
              setOpenDialogConfirmDisable(true);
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
