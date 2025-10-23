import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Theme,
  Grid,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  RadioProps,
  DialogActions,
  Button
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import { buttonStyle, modalBackdrop } from 'src/constants/styles';
import { makeStyles } from '@mui/styles';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import { Check } from '@mui/icons-material';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import ButtonInherit from 'src/components/Button/ButtonInherit';
interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const useStyles = makeStyles((theme: Theme) => ({
  titleDialog: {
    fontWeight: '400 !important',
    fontSize: '22px !important'
  },
  titleContent: {
    textTransform: 'uppercase',
    fontSize: '15px !important',
    color: theme.palette.mode === 'dark' ? '#fff' : '#929292'
  },
  subTitleContent: {
    color: '#bbb',
    fontSize: '13px !important'
  },

  formControlLabel: {
    fontSize: '0.6rem',
    background: theme.palette.mode === 'dark' ? '#transparent' : '#fafafa',
    padding: '10px 5px',
    margin: '5px 0 !important',
    '& .MuiTypography-body1.MuiFormControlLabel-label': { width: '100%' }
  },
  typeContent: {
    fontSize: '15px!important',
    fontWeight: '500 !important',
    color: theme.palette.mode === 'dark' ? '#fff' : '#222'
  },
  shippingFeeContent: {
    color: '#ee4d2d',
    fontWeight: '400 !important',
    fontSize: '16px !important'
  },
  timeContent: {
    color: '#929292',
    fontSize: '13px !important'
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(3),
    paddingTop: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(2)
  }
}));

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 3, paddingBottom: 1 }} {...other}>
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

const BpRadio = (props: RadioProps) => {
  return <Radio disableRipple color="error" {...props} />;
};

interface dialogProps {
  open: any;
  setOpen: any;
  handleClose: () => void;
}

const CustomizedDialogs = ({ open, setOpen, handleClose }: dialogProps) => {
  const classes = useStyles();
  const [value, setValue] = React.useState<any>('fast');
  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open.open}
      BackdropProps={modalBackdrop}
      fullWidth
      maxWidth="sm"
    >
      <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
        <Typography className={classes.titleDialog} textAlign={'left'}>
          Chọn đơn vị vận chuyển
        </Typography>
      </BootstrapDialogTitle>
      {open.lead_time && open.shipping_fee && (
        <DialogContent>
          <div>
            <Typography className={classes.titleContent} textAlign={'left'}>
              Kênh vận chuyển liên kết với Emso
            </Typography>
            <Typography className={classes.subTitleContent} textAlign={'left'}>
              Bạn có thể theo dõi đơn hàng trên ứng dụng khi chọn một trong các
              đơn vị vận chuyển
            </Typography>
          </div>
          <div style={{ marginTop: '10px' }}>
            <FormControl fullWidth>
              <RadioGroup
                defaultValue="fast"
                aria-labelledby="demo-customized-radios"
                name="customized-radios"
                onChange={(e, value) => {
                  setValue(value);
                }}
              >
                <FormControlLabel
                  className={classes.formControlLabel}
                  value="fast"
                  control={<BpRadio />}
                  label={
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <Typography
                          className={classes.typeContent}
                          component="span"
                        >
                          Nhanh{' '}
                          <Typography
                            className={classes.shippingFeeContent}
                            component="span"
                          >
                            {open.shipping_fee}
                          </Typography>
                        </Typography>
                        <Typography className={classes.timeContent}>
                          {`Nhận hàng trước ngày ${open.lead_time}`}
                        </Typography>
                      </div>
                      <div>
                        {value === 'fast' && (
                          <CheckIcon
                            sx={{ color: '#ee4d2d', fontSize: '30px' }}
                          />
                        )}
                      </div>
                    </div>
                  }
                />
                <FormControlLabel
                  className={classes.formControlLabel}
                  value="express"
                  disabled
                  control={<BpRadio />}
                  label={
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <Typography
                          className={classes.typeContent}
                          component="span"
                          style={{ color: '#ccc' }}
                        >
                          Hỏa tốc{' '}
                          <Typography
                            className={classes.shippingFeeContent}
                            component="span"
                            style={{ color: '#ccc' }}
                          >
                            0 đ
                          </Typography>
                        </Typography>
                        <Typography
                          className={classes.timeContent}
                          color="error"
                        >
                          Nằm ngoài khu vực hỗ trợ giao hàng
                        </Typography>
                      </div>
                      <div>
                        {value === 'express' && (
                          <CheckIcon
                            sx={{ color: '#ee4d2d', fontSize: '30px' }}
                          />
                        )}
                      </div>
                    </div>
                  }
                />
              </RadioGroup>
            </FormControl>
          </div>
        </DialogContent>
      )}
      <DialogActions>
        <ButtonInherit
          label="Trở lại"
          style={{ marginRight: 0, marginLeft: 5 }}
          action={handleClose}
        />
        <ButtonInherit
          action={handleClose}
          label="Hoàn thành"
          color="#ee4d2d"
        />
      </DialogActions>
    </BootstrapDialog>
  );
};

export default CustomizedDialogs;
