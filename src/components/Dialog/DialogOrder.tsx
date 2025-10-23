import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Stack,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import { handlePrice } from 'src/helpers/string';

const useStyles = makeStyles((theme: any) => ({
  infoOrder: {
    marginTop: '4px',
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ccc'
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialogTitle-root': {
    padding: '20px !important'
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
export function DialogConfirm(props) {
  const { open, setOpen, handleClose, order, handleChangeStatus } = props;
  const classes = useStyles();
  const theme = useTheme();

  return (
    <div>
      <BootstrapDialog
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography style={{ fontSize: 20, fontWeight: 500 }}>
            Xác nhận xử lý mã đơn hàng {order?.id}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Stack gap={1}>
            <Typography fontWeight={500}>Tên sản phẩm</Typography>
            {order?.order_items?.map(item => (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CardMedia
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '8px'
                  }}
                  component="img"
                  src={item?.image?.url}
                />
                <Stack flex={1}>
                  <Typography fontWeight={500}>{item?.title}</Typography>

                  <Typography>Số lượng: {item?.quantity}</Typography>
                </Stack>
              </Box>
            ))}
          </Stack>

          <Box mt="20px">
            <Typography fontWeight={500}>
              Tổng số tiền:{' '}
              <span style={{ fontWeight: 400 }}>
                {handlePrice(order?.order_total)}
              </span>
            </Typography>
          </Box>

          <Box sx={{ marginTop: '20px' }}>
            <Typography fontWeight={500}>Vận chuyển</Typography>
            <Typography>Giao hàng nhanh</Typography>
          </Box>
          <Box sx={{ marginTop: '20px' }}>
            <Typography fontWeight={500}>Địa chỉ nhận hàng</Typography>
            <Grid className={classes.infoOrder}>
              <Typography
                gutterBottom
                sx={{ color: theme.palette.text.secondary }}
              >
                Họ và tên:{' '}
                {!!order?.delivery_address?.name
                  ? `${order.delivery_address.name.charAt(
                      0
                    )}*****${order.delivery_address.name.slice(-1)}`
                  : ''}
              </Typography>
              <Typography
                gutterBottom
                sx={{ color: theme.palette.text.secondary }}
              >
                Số điện thoại:{' '}
                {order?.delivery_address?.phone_number
                  ? `${'*'.repeat(
                      order.delivery_address.phone_number?.length - 2
                    )}${order.delivery_address.phone_number.slice(-2)}`
                  : 'Không có số điện thoại nhận hàng'}
              </Typography>
              <Typography
                gutterBottom
                sx={{ color: theme.palette.text.secondary }}
              >
                Địa chỉ:{' '}
                {order?.detail_addresses
                  ? `${order.detail_addresses.charAt(
                      0
                    )}*****${order.detail_addresses.slice(-1)}`
                  : ''}
                {!!order?.ward && `, ${order?.ward}`}
                {!!order?.district && `, ${order?.district}`}
                {!!order?.province && `, ${order?.province}`}
              </Typography>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            action={() => {
              setOpen(false);
            }}
            style={{ fontSize: '14px', backgroundColor: '#ccc', color: '#333' }}
            label={'Hủy'}
          />
          <ButtonInherit
            action={() => {
              setOpen(false);
              handleChangeStatus(order);
            }}
            color={buttonColor.backgroundColor}
            style={{ fontSize: '14px' }}
            label={'Xác nhận'}
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
export function DialogOrder(props) {
  const { open, setOpen, handleClose, order, handleChangeStatus } = props;
  const classes = useStyles();
  const theme = useTheme();

  return (
    <div>
      <BootstrapDialog
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography style={{ fontSize: 20, fontWeight: 500 }}>
            Chuẩn bị mã đơn hàng {order?.id}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Stack gap={1}>
            <Typography fontWeight={500}>Tên sản phẩm</Typography>
            {order?.order_items?.map(item => (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CardMedia
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '8px'
                  }}
                  component="img"
                  src={item?.product_variant?.image?.url}
                />
                <Stack flex={1}>
                  <Typography fontWeight={500}>
                    {item?.product_variant?.title}
                  </Typography>

                  <Typography>Số lượng: {item?.quantity}</Typography>
                </Stack>
              </Box>
            ))}
          </Stack>
          <Box mt="20px">
            <Typography fontWeight={500}>
              Tổng số tiền:{' '}
              <span style={{ fontWeight: 400 }}>
                {handlePrice(order?.order_total)}
              </span>
            </Typography>
          </Box>
          <Box sx={{ marginTop: '20px' }}>
            <Typography fontWeight={500}>Vận chuyển</Typography>
            <Typography>Giao hàng nhanh</Typography>
          </Box>
          <Box sx={{ marginTop: '20px' }}>
            <Typography fontWeight={500}>Địa chỉ nhận hàng</Typography>
            <Grid className={classes.infoOrder}>
              <Typography
                gutterBottom
                sx={{ color: theme.palette.text.secondary }}
              >
                Họ và tên:{' '}
                {!!order?.delivery_address?.name
                  ? `${order.delivery_address.name.charAt(
                      0
                    )}*****${order.delivery_address.name.slice(-1)}`
                  : ''}
              </Typography>
              <Typography
                gutterBottom
                sx={{ color: theme.palette.text.secondary }}
              >
                Số điện thoại:{' '}
                {order?.delivery_address?.phone_number
                  ? `${'*'.repeat(
                      order.delivery_address.phone_number?.length - 2
                    )}${order.delivery_address.phone_number.slice(-2)}`
                  : 'Không có số điện thoại nhận hàng'}
              </Typography>
              <Typography
                gutterBottom
                sx={{ color: theme.palette.text.secondary }}
              >
                Địa chỉ:{' '}
                {order?.detail_addresses
                  ? `${order.detail_addresses.charAt(
                      0
                    )}*****${order.detail_addresses.slice(-1)}`
                  : ''}
                {!!order?.ward && `, ${order?.ward}`}
                {!!order?.district && `, ${order?.district}`}
                {!!order?.province && `, ${order?.province}`}
              </Typography>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            action={() => {
              setOpen(false);
            }}
            style={{ fontSize: '14px', backgroundColor: '#ccc', color: '#333' }}
            label={'Hủy'}
          />
          <ButtonInherit
            action={() => {
              setOpen(false);
              handleChangeStatus(order);
            }}
            color={buttonColor.backgroundColor}
            style={{ fontSize: '14px' }}
            label={'Xác nhận'}
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
