import CloseIcon from '@mui/icons-material/Close';
import { CardMedia } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Slide from '@mui/material/Slide';
import { TransitionProps } from '@mui/material/transitions';
import * as React from 'react';
import firework from 'src/assets/images/marketPlace/firework.png';

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function DialogSignUpVoucherSuccess({ open, setOpen }) {
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <React.Fragment>
      <Dialog
        sx={{
          '& .MuiPaper-root': {
            maxWidth: '700px'
          }
        }}
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle></DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column'
          }}
        >
          <CardMedia
            sx={{ height: 330, width: 306 }}
            component="img"
            src={firework}
            alt="firework"
            loading="lazy"
          />
          <DialogContentText sx={{ p: 2 }} id="alert-dialog-slide-description">
            Cảm ơn bạn đã đăng ký tham gia chương trình, chúng tôi sẽ gửi kết
            quả đến bạn trong thời gian tối đa 2 ngày cho việc duyệt gói.
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
}
