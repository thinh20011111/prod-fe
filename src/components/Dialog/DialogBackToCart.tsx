import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { TransitionProps } from '@mui/material/transitions';
import { useHistory } from 'react-router-dom';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { Typography } from '@mui/material';
import { buttonColor } from 'src/constants/styles';

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function DialogBackToCart(props) {
  const { open, setOpen } = props;
  const history = useHistory();
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    history.push('/products/cart');
  };

  return (
    <>
      <Button variant="outlined" onClick={handleClickOpen}>
        Slide in alert dialog
      </Button>
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            Một số sản phẩm trong giỏ hàng vừa được cập nhật, bạn vui lòng kiểm
            tra và thử lại.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            label={
              <Typography style={{ fontWeight: 500 }}>
                Quay lại trang giỏ hàng
              </Typography>
            }
            style={{
              height: '40px',
              backgroundColor: buttonColor.newCheckboxColor,
              color: '#fff'
            }}
            action={handleClose}
          />
        </DialogActions>
      </Dialog>
    </>
  );
}
