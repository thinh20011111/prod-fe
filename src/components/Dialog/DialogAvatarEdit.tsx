import * as React from 'react';
import {
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import { modalBackdrop, scrollStyle } from 'src/constants/styles';

import ButtonInherit from 'src/components/Button/ButtonInherit';
import ButtonCustom from 'src/components/Button/Button';
import AvatarBanner from 'src/components/Dialog/DialogEditProfile/AvatarBanner';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    borderBottom: '0',
    ...scrollStyle,
    padding: '0px !important'
  },
  '& .MuiPaper-root': {
    width: 700
  },
  '& .MuiDialogTitle-root': {
    borderBottom: '1px solid rgba(0, 0, 0, 0.12)'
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

export default function CustomizedDialogs(props) {
  const { open, setOpen, handleOther } = props;
  const handleClose = () => {
    setOpen(false);
    handleOther && handleOther();
  };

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
            Cập nhật ảnh đại diện
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <div style={{ padding: '8px 12px' }}>
            <Grid container spacing={2}>
              <Grid container item xs={12}>
                <Grid item xs={6}>
                  <ButtonCustom
                    label={
                      <Typography style={{ fontWeight: 500 }}>
                        <i className="fa-solid fa-plus"></i> Tải ảnh lên
                      </Typography>
                    }
                  />
                </Grid>
                <Grid item xs={6}>
                  <ButtonInherit
                    style={{ marginRight: 0, width: '100%' }}
                    label={
                      <Typography style={{ fontWeight: 500 }}>
                        <i className="fa-solid fa-crop-simple"></i> Thêm khung
                      </Typography>
                    }
                  />
                </Grid>
              </Grid>
            </Grid>

            <AvatarBanner />
          </div>
        </DialogContent>
        {/* <div>
            <Avatar
              width={390}
              height={295}
              onCrop={onCrop}
              onClose={onClose}
              src={state.src}
            />
          </div>
          </DialogContent>

        <DialogActions>
          <Button
            style={{
              textTransform: 'none',
              color: '#1877e2',
              marginRight: 10,
              fontSize: 15,
              fontWeight: 600
            }}
            onClick={handleClose}
          >
            Hủy
          </Button>
          <ButtonInherit
            color="#1b74e4"
            label="Lưu"
            action={() => {
              action({
                avatar: fileUpload
              });
              handleClose();
            }}
          />
        </DialogActions> */}
      </BootstrapDialog>
    </div>
  );
}
