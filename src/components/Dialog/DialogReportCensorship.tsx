import * as React from 'react';import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Chip
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import InputCustom from 'src/components/Input/SocialInput/InputText';
import { updateGroupApi } from 'src/apis/socialGroup';
import { useSelector } from 'react-redux';
import { buttonColor, modalBackdrop } from 'src/constants/styles';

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

export default function CustomizedDialogs({ open, setOpen }) {
  const [text, setText] = React.useState<any>('');
  const [listText, setListText] = React.useState<any>([]);

  const handleClose = () => {
    setOpen(false);
  };

  const handleAddText = () => {
    setListText([...listText, text]);
    setText('');
    handleUpdate([...listText, text]);
  };

  const handleDelete = index => {
    setListText([...listText.slice(0, index), ...listText.slice(index + 1)]);
    handleUpdate([...listText.slice(0, index), ...listText.slice(index + 1)]);
  };

  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};

  const handleUpdate = async data => {
    await updateGroupApi(groupSelected.id, {
      monitored_keywords: data
    });
  };

  React.useEffect(() => {
    if (Object.keys(groupSelected).length) {
      setListText(groupSelected.monitored_keywords);
    }
  }, [JSON.stringify(groupSelected)]);

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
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
            Thông báo kiểm duyệt
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Typography>
            Nếu bạn thiết lập tính năng này, thông báo về từ khóa sẽ hiển thị ở
            đây mỗi khi có thành viên dùng từ khóa. Bạn sẽ có thể xét duyệt nội
            dung chứa từ khóa đó và thực hiện hành động. Thành viên sẽ không
            biết là bạn nhận được thông báo.
          </Typography>

          <div style={{ margin: 10, display: 'flex', alignItems: 'center' }}>
            <InputCustom
              value={text}
              action={(newValue) => {
                if (typeof newValue === 'string') {
                  setText(newValue);
                }
              }}
              placeholder="Nhập từ khóa..."
              handleKeyDown={e => {
                if (e.key === 'Enter') {
                  handleAddText();
                }
              }}
            />
            <div style={{ marginLeft: 10 }}>
              <ButtonInherit
                disabled={!text.trim().length}
                color={text.trim().length ? buttonColor.backgroundColor : false}
                label="Thêm"
                action={handleAddText}
              />
            </div>
          </div>

          <div style={{ margin: 10 }}>
            {listText?.map((el: any, i: any) => (
              <Chip
                key={i}
                color="primary"
                variant="outlined"
                style={{ marginRight: 5 }}
                label={el}
                onDelete={() => handleDelete(i)}
              />
            ))}
          </div>
        </DialogContent>
      </BootstrapDialog>
    </div>
  );
}
