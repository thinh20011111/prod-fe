import * as React from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, buttonStyle, modalBackdrop } from 'src/constants/styles';
import InputCustom from 'src/components/Input/SocialInput/InputText';
import { noteActivityLogReq } from 'src/store/action/socialGroupAction';
import { useDispatch, useSelector } from 'react-redux';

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

export default function CustomizedDialogs({
  open,
  setOpen,
  logSelected,
  setLogSelected
}) {
  const dispatch = useDispatch();
  const [text, setText] = React.useState<any>('');
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};

  const handleClose = () => {
    setOpen(false);
    setText('');
    setLogSelected(null);
  };

  const handleSubmit = () => {
    dispatch(
      noteActivityLogReq(
        groupSelected.id,
        {
          activity_log_id: logSelected.id
        },
        {
          note: text
        }
      )
    );
    handleClose();
  };

  React.useEffect(() => {
    if (logSelected && logSelected.note) {
      setText(logSelected.note);
    }
  }, [JSON.stringify(logSelected)]);

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            {logSelected && logSelected.note
              ? 'Chỉnh sửa ghi chú'
              : 'Thêm ghi chú'}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <div>
            <InputCustom
              fullWidth
              multiline
              rows={5}
              placeholder="Cung cấp cho các quản trị viên khác chi tiết về hoạt động này"
              value={text}
              action={setText}
            />
          </div>
        </DialogContent>
        <DialogActions>
          <ButtonInherit label="Hủy" action={handleClose} />
          <ButtonInherit
            disabled={!text.trim().length}
            color={buttonColor.backgroundColor}
            label="Lưu"
            action={handleSubmit}
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
