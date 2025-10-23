import CloseIcon from '@mui/icons-material/Close';import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  IconButton,
  Radio,
  RadioGroup,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import * as React from 'react';
import { buttonColor } from 'src/constants/styles';
const useStyles = makeStyles((theme: any) => ({
  formControl: {
    alignItems: 'flex-start !important',
    border: '1px solid #ccc',
    borderRadius: '10px',
    padding: '10px 0px',
    marginTop: '10px'
  },
  title: {
    fontSize: '16px !important',
    fontWeight: '500 !important'
  },
  subTitle: {
    fontSize: '14px !important',
    fontWeight: '500 !important',
    color: theme.palette.mode === 'dark' ? '#fff' : '#0009'
  },
  content: {
    fontSize: '14px !important',
    opacity: '0.8'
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

const listActionOptions = [
  {
    id: 'account_disable',
    title: 'Vô hiệu hoá tài khoản',
    subTitle: 'Đây có thể là hành động khoá tài khoản tạm thời',
    content:
      'Hệ thống sẽ vô hiệu hoá tài khoản, cũng như gỡ tên và ảnh của bạn khỏi hầu hết những gì bạn đã chia sẻ. Bạn có thể tiếp tục dùng Emso Chat'
  }
];

export default function DialogDisable(props) {
  const { open, handleClose, setOpenVerifiedPass } = props;
  const classes = useStyles();
  const [value, setValue] = React.useState('account_disable');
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
        >
          <Typography style={{ fontWeight: 'bold', fontSize: '18px' }}>
            Vô hiệu hóa tài khoản Emso
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            Nếu muốn tạm ngừng sử dụng Emso, bạn có thể vô hiệu hóa tài
            khoản.Còn nếu muốn xóa vĩnh viễn tài khoản Emso, hãy cho chúng tôi
            biết nhé.
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent>
          <FormControl sx={{ m: 3 }} variant="standard">
            <RadioGroup aria-labelledby="demo-error-radios" name="option">
              {listActionOptions.map((item: any, index) => (
                <FormControlLabel
                  key={item.id}
                  value={value}
                  className={classes.formControl}
                  control={<Radio />}
                  checked={value === item.id}
                  onChange={() => setValue(item.id)}
                  label={
                    <Box>
                      <Typography className={classes.title}>
                        {item.title}
                      </Typography>
                      <Typography className={classes.subTitle}>
                        {item.subTitle}
                      </Typography>
                      <Typography className={classes.content}>
                        {item.content}
                      </Typography>
                    </Box>
                  }
                />
              ))}
            </RadioGroup>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            action={handleClose}
            color={'#ccc'}
            style={{ fontSize: '14px', color: '#000' }}
            label={'Hủy'}
          />

          <ButtonInherit
            action={() => {
              setOpenVerifiedPass(true);
              handleClose();
            }}
            style={{ fontSize: '14px' }}
            color={buttonColor.backgroundColor}
            label={
              value === 'account_disable'
                ? 'Tiếp tục vô hiệu hóa tài khoản'
                : 'Tiếp tục xóa tài khoản'
            }
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
