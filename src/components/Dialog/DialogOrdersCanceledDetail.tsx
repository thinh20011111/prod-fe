import {
  DialogActions,
  DialogContent,
  DialogTitle,
  Dialog,
  Typography,
  Grid,
  CardMedia,
  Divider,
  Box
} from '@mui/material';
import { createStyles, makeStyles, styled } from '@mui/styles';
import React from 'react';
import { convertMoneyToVietnameseDongString } from 'src/helpers/string';
import StorefrontIcon from '@mui/icons-material/Storefront';
import { buttonColor } from 'src/constants/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { useHistory } from 'react-router-dom';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      mediaProduct: {
        width: '80px !important',
        borderRadius: '5px',
        height: '80px !important',
        '&:hover': { cursor: 'pointer' }
      },
      wrapShop: {
        margin: '10px 0'
      },
      orderTitleText: {
        fontWeight: '600 !important',
        fontSize: '16px !important',
        width: '100% !important'
      },
      orderQuantityText: {
        fontSize: '14px !important'
      },
      wrapOrder: {
        margin: '10px 0'
      },
      textPrice: {
        textDecorationLine: 'line-through'
      },
      textSalePrice: {
        color: `${buttonColor.newCheckboxColor} !important`,
        fontSize: '24px !important',
        fontWeight: '600 !important'
      },
      wrapInfo: {
        display: 'flex',
        flexDirection: 'row',
        gap: '20px',
        justifyContent: 'flex-end',
        margin: '10px 0'
      },
      wrapInfoText: {
        width: '100px !important',
        textAlign: 'right'
      },
      infoText: {
        fontSize: '14px !important'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        overflowWrap: 'break-word'
      }
    }),
  { index: 1 }
);

const BootstrapDialog = styled(Dialog)(({ theme }: any) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

const DialogOrdersCanceledDetail = props => {
  const { open, setOpen, order, orderItemSelected, handleRebuy } = props;

  const classes = useStyles();
  const history = useHistory();
  const handleClose = () => {
    setOpen(false);
  };
  const handleReturnToShopping = () => {
    handleClose();
    history.push(`/marketplace/home`);
  };

  const handleRebuyAction = () => {
    if (orderItemSelected) {
      handleRebuy(orderItemSelected);
    }
    handleClose();
  };

  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle
          align="center"
          sx={{ m: 0, p: 2 }}
          id="customized-dialog-title"
        >
          Chi tiết hủy đơn
        </DialogTitle>
        <DialogContent dividers>
          <Grid
            container
            direction="row"
            justifyContent="start"
            className={classes.wrapShop}
          >
            <Grid
              item
              container
              direction="row"
              alignItems="center"
              spacing={1}
              maxWidth={'100%'}
            >
              <Typography
                noWrap
                fontWeight={600}
                fontSize={16}
                className={classes.lineClamp}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <StorefrontIcon sx={{ fontSize: '24px', marginTop: '3px' }} />
                {order?.page?.title}
              </Typography>
            </Grid>
          </Grid>
          <Divider />
          <Box className={classes.wrapOrder}>
            {order?.order_items?.map(el => (
              <>
                <Grid
                  key={el?.id}
                  container
                  direction="row"
                  sx={{ margin: '10px 0' }}
                  justifyContent="space-between"
                >
                  <Grid
                    item
                    container
                    direction="row"
                    justifyContent="start"
                    alignItems="center"
                    sm={8}
                    xs={12}
                    spacing={2}
                    sx={{ overflow: 'hidden !important' }}
                  >
                    <Grid item xs={4} sm={3} md={2}>
                      <CardMedia
                        image={el.product_variant?.image?.url}
                        component="img"
                        className={classes.mediaProduct}
                      />
                    </Grid>
                    <Grid
                      item
                      container
                      direction="column"
                      xs={8}
                      sm={9}
                      md={10}
                      spacing={1}
                    >
                      <Grid item sx={{ width: '100%' }}>
                        <Typography
                          className={`${classes.orderTitleText} max-2-line-text `}
                        >
                          {el.product_variant?.title}
                        </Typography>
                      </Grid>
                      <Grid item>
                        <Typography className={classes.orderQuantityText}>
                          Số lượng:{' '}
                          <span style={{ fontWeight: 600 }}>
                            {el?.quantity}
                          </span>
                        </Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid
                    item
                    container
                    sm={4}
                    xs={12}
                    alignItems="center"
                    justifyContent="end"
                  >
                    <Grid
                      item
                      container
                      direction="column"
                      alignItems="end"
                      spacing={1}
                    >
                      <Grid item>
                        <Typography className={classes.textPrice}>
                          {convertMoneyToVietnameseDongString(
                            Number(el.product_variant?.price)
                          )}
                        </Typography>
                      </Grid>
                      <Grid item>
                        <Typography className={classes.textSalePrice}>
                          {convertMoneyToVietnameseDongString(
                            Number(el.product_variant?.sale_price) ||
                              Number(el.product_variant?.price)
                          )}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
                <Divider />
              </>
            ))}
          </Box>
          <Box sx={{ margin: '10px 0' }}>
            <Grid
              container
              direction="row"
              justifyContent={'space-between'}
              alignItems="start"
            >
              <Grid item>
                <Typography className={classes.infoText}>
                  Lý do hủy đơn: {order?.cancel_reason?.text}
                </Typography>
              </Grid>
              <Grid item>
                <Box className={classes.wrapInfo}>
                  <Box>
                    <Typography className={classes.infoText}>
                      Yêu cầu bởi:
                    </Typography>
                  </Box>
                  <Box className={classes.wrapInfoText}>
                    <Typography className={classes.infoText}>
                      {order?.cancel_reason?.cancel_type === 'seller'
                        ? 'Người bán'
                        : 'Người mua'}
                    </Typography>
                  </Box>
                </Box>
                <Box className={classes.wrapInfo}>
                  <Box>
                    <Typography className={classes.infoText}>
                      Phương thức thanh toán:
                    </Typography>
                  </Box>
                  <Box className={classes.wrapInfoText}>
                    <Typography className={classes.infoText}>
                      {order?.shipping_method_id}
                    </Typography>
                  </Box>
                </Box>
                <Box className={classes.wrapInfo}>
                  <Box>
                    <Typography className={classes.infoText}>
                      Mã đơn hàng:
                    </Typography>
                  </Box>
                  <Box className={classes.wrapInfoText}>
                    <Typography
                      fontWeight={500}
                      color={buttonColor.newBackgroundColor}
                      className={classes.infoText}
                    >
                      #{order?.id}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            label="Mua lại"
            style={{
              height: '35px',
              backgroundColor: buttonColor.newBackgroundColor,
              color: 'white'
            }}
            action={handleRebuyAction}
          />

          <ButtonInherit
            label="Quay lại mua sắm"
            style={{
              height: '35px'
            }}
            action={handleReturnToShopping}
          />
        </DialogActions>
      </BootstrapDialog>
    </>
  );
};

export default DialogOrdersCanceledDetail;
