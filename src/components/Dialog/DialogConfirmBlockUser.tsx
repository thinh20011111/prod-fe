import * as React from 'react';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import { createStyles, makeStyles } from '@mui/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor } from 'src/constants/styles';
const useStyles = makeStyles((theme: any) =>
  createStyles({
    nameUser: {
      fontWeight: '600 !important',
      textAlign: 'center'
    }
  })
);

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
    [theme.breakpoints.down('sm')]: {
      minWidth: 'fit-content !important'
    },
    minWidth: '500px'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

const DialogConfirmBlockUser = props => {
  const { open, setOpen, inforUserBlock, handlePostUserBlock } = props;
  const classes = useStyles();
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <React.Fragment>
      <Button variant="outlined" onClick={handleClickOpen}>
        Open dialog
      </Button>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          <Typography className={classes.nameUser}>
            Chặn {inforUserBlock.infor.display_name}?
          </Typography>
        </DialogTitle>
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
        <DialogContent dividers>
          <Typography gutterBottom>
            {inforUserBlock.infor.display_name} sẽ không thể:
          </Typography>
          <Typography gutterBottom>
            <ul style={{ listStyle: 'inside' }}>
              <li>Xem bài viết trên dòng thời gian của bạn</li>
              <li>Gắn thẻ bạn</li>
              <li>Mời tham gia sự kiện hoặc nhóm</li>
              <li>Nhắn tin cho bạn</li>
              <li>Thêm bạn làm bạn bè</li>
            </ul>
          </Typography>
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            label="Hủy"
            action={handleClose}
            style={{ textTransform: 'inherit' }}
          />
          <ButtonInherit
            action={() => {
              handlePostUserBlock();
              handleClose();
            }}
            label="Xác nhận"
            color={buttonColor.backgroundColor}
          />
        </DialogActions>
      </BootstrapDialog>
    </React.Fragment>
  );
};

export default DialogConfirmBlockUser;
