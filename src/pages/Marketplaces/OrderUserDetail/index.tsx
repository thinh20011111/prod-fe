import { TableContainer } from '@material-ui/core';
import {
  Box,
  CardMedia,
  Divider,
  Grid,
  ListItemText,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { SxProps, Theme, useTheme } from '@mui/material/styles';
import { createStyles, makeStyles } from '@mui/styles';
import moment from 'moment';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { patchOrderBuyer } from 'src/apis/socialMarketplace.api';
import { renderStatusOrder } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogChangePayment from 'src/components/Dialog/DialogChangePayment';
import { buttonColor, lineClamp } from 'src/constants/styles';
import { formatDateTime, handlePrice } from 'src/helpers/string';

import OrderStatusLogs from '../MarketComponents/OrderStatusLogs';
import { OrderLogsUser } from './OrderLogsUser';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        height: '100%',
        width: '100%',
        display: 'flex',
        alignItems: 'start',
        gap: '20px',
        position: 'relative',
        marginTop: 20
      },
      wrapContainer: {
        display: 'flex',
        alignItems: 'start',
        flexDirection: 'column',
        gap: '20px',
        flex: 1
      },
      wrapActionOrder: {
        width: '100%',
        padding: '20px',
        borderRadius: '10px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        backgroundColor: theme.palette.background.primary
      },
      wrapAction: {
        padding: '26px',
        backgroundColor: theme.palette.background.secondary,
        borderRadius: '4px',
        gap: '12px'
      },
      wrapMediaOrder: {
        display: 'flex',
        width: '80%',
        '&:hover': { cursor: 'pointer' }
      },
      mediaContainer: { width: '60px', height: '60px' },
      mediaProduct: {
        width: '60px !important',
        height: '60px !important',
        borderRadius: '4px'
      },
      listItemText: {
        margin: '0px !important'
      },
      goBack: {
        '&:hover': {
          cursor: 'pointer'
        }
      },
      orderLogs: {
        position: 'sticky',
        top: '134px',
        padding: '20px',
        borderRadius: '10px',
        backgroundColor: theme.palette.background.primary,
        width: '48%'
      }
    }),
  { index: 1 }
);

export default function OrderUserDetail(props) {
  const { order, setListOrder, setOpenCancelReason } = props;

  const { detailOrder } = order ?? {};
  const isShowButtonCancel =
    detailOrder?.status === 'pending' ||
    detailOrder?.status === 'order_confirmed' ||
    detailOrder?.status === 'wait_shipping_units';
  const isShowButtonChangePayment =
    detailOrder?.payment_status === 'unpaid' &&
    detailOrder?.shipping_method_id !== 'COD';

  const pageId = useSelector(
    (state: any) => state.productReducer.productOwner?.page_owner_id
  );

  const theme: any = useTheme();
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();

  const [openUserPayment, setOpenUserPayment] = React.useState<any>(true);
  const [openChangePayment, setOpenChangePayment] =
    React.useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = React.useState<any>('');
  const [isLoadingPayment, setIsLoadingPayment] =
    React.useState<boolean>(false);

  React.useEffect(() => {
    setPaymentMethod(
      detailOrder.shipping_method_id
        ? detailOrder.shipping_method_id.toLowerCase()
        : ''
    );
  }, [detailOrder.shipping_method_id]);

  const handleClose = () => {
    if (!isLoadingPayment) {
      setOpenChangePayment(false);
      setPaymentMethod(
        detailOrder.shipping_method_id
          ? detailOrder.shipping_method_id.toLowerCase()
          : ''
      );
    }
  };

  const handleChangePayment = async () => {
    setIsLoadingPayment(true);
    const data = {
      shipping_method_id: paymentMethod ? paymentMethod.toUpperCase() : ''
    };
    const res = await patchOrderBuyer(detailOrder?.id, data);
    if (res.status === 200) {
      setListOrder([
        {
          ...detailOrder,
          shipping_method_id: paymentMethod ? paymentMethod.toUpperCase() : ''
        }
      ]);
      setIsLoadingPayment(false);
      history.push(`/products/payment?order_ids=${detailOrder?.id}`);
    }
  };

  const renderTextThankYou = () => {
    const prepaymentTime = moment(detailOrder?.created_at).add(1, 'days');

    if (isShowButtonChangePayment) {
      return (
        <>
          Bạn cần hoàn thành thanh toán đơn trước{' '}
          <b>{formatDateTime(prepaymentTime)}</b> trước khi đơn tự động huỷ bởi
          EMSO.
        </>
      );
    } else {
      return 'Cảm ơn bạn đã mua sắm ở EMSO Social!';
    }
  };

  return (
    <>
      <OrderLogsUser order={order} />

      <Box className={classes.root}>
        <Box className={classes.orderLogs}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            pb={'12px'}
          >
            <Box width="100px">
              <ButtonInherit
                label={'Trở lại'}
                action={() => history.push('/products/past')}
                icon={
                  <i
                    style={{ fontSize: 12 }}
                    className="fa-regular fa-chevron-left"
                  ></i>
                }
                color={buttonColor.newBackgroundColor}
              />
            </Box>
            <Box flex={1}>
              <Typography
                textAlign="end"
                fontSize={14}
                fontWeight={500}
                sx={{ color: buttonColor.newTextColor }}
              >
                {renderStatusOrder(detailOrder, 'buyer')}
              </Typography>
              {detailOrder?.cancel_reason?.text && (
                <Typography textAlign="end" fontSize={14} fontWeight={500}>
                  Lý do: {detailOrder.cancel_reason.text}
                </Typography>
              )}
            </Box>
          </Stack>
          <Divider />
          <Box sx={{ width: '100%', overflow: 'auto' }}>
            <OrderStatusLogs order={detailOrder} />
          </Box>
          <Grid
            container
            justifyContent="space-between"
            alignItems="center"
            className={classes.wrapAction}
          >
            <Grid item>
              <Typography sx={{ color: theme.palette.text.secondary }}>
                {renderTextThankYou()}
              </Typography>
            </Grid>
            <Grid item>
              {isShowButtonCancel && (
                <ButtonInherit
                  label="Hủy đơn hàng"
                  action={() => {
                    setOpenCancelReason(detailOrder.id);
                  }}
                />
              )}

              {isShowButtonChangePayment && (
                <ButtonInherit
                  label="Đổi phương thức thanh toán"
                  color={buttonColor.newBackgroundColor}
                  action={() => {
                    setOpenChangePayment(true);
                  }}
                />
              )}
            </Grid>
          </Grid>
        </Box>

        <Box className={classes.wrapContainer}>
          <Box className={classes.wrapActionOrder}>
            <Typography fontWeight={500} fontSize={16}>
              <i
                style={{ color: buttonColor.backgroundColor }}
                className="fa-regular fa-location-dot"
              ></i>
              &ensp; Địa chỉ nhận hàng
            </Typography>

            <Typography
              gutterBottom
              sx={{ color: theme.palette.text.secondary }}
            >
              Họ và tên:{' '}
              {!!detailOrder?.delivery_address?.name
                ? `${detailOrder.delivery_address.name.charAt(
                    0
                  )}${detailOrder.delivery_address.name.slice(1)}`
                : ''}
            </Typography>
            <Typography
              gutterBottom
              sx={{ color: theme.palette.text.secondary }}
            >
              Số điện thoại:{' '}
              {detailOrder?.delivery_address?.phone_number
                ? detailOrder.delivery_address.phone_number
                : 'Không có số điện thoại nhận hàng'}
            </Typography>
            <Typography
              gutterBottom
              sx={{ color: theme.palette.text.secondary }}
            >
              Địa chỉ:{' '}
              {detailOrder?.detail_addresses
                ? detailOrder?.detail_addresses
                : ''}
              {!!detailOrder?.ward && `, ${detailOrder?.ward}`}
              {!!detailOrder?.district && `, ${detailOrder?.district}`}
              {!!detailOrder?.province && `, ${detailOrder?.province}`}
            </Typography>
          </Box>
          <Box className={classes.wrapActionOrder}>
            <Box>
              <Typography fontWeight={500}>
                <i
                  style={{ color: buttonColor.backgroundColor }}
                  className="fa-regular fa-money-check-dollar"
                ></i>
                &ensp; Thông tin sản phẩm
              </Typography>
            </Box>
            <TableContainer component={Box}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>STT</TableCell>
                    <TableCell>Sản phẩm</TableCell>
                    <TableCell>Đơn giá</TableCell>
                    <TableCell>Số lượng</TableCell>
                    <TableCell>Thành tiền</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {detailOrder?.order_items?.map((item, index) => (
                    <TableRow key={item?.title}>
                      <TableCell align="center">{index + 1}</TableCell>
                      <TableCell
                        onClick={() => {
                          history.push(
                            `/product/${item.product_variant?.product_id}/about`
                          );
                        }}
                      >
                        <Box className={classes.wrapMediaOrder}>
                          <Box className={classes.mediaContainer}>
                            <CardMedia
                              component="img"
                              src={item?.image?.preview_url ?? item?.image?.url}
                              className={classes.mediaProduct}
                            />
                          </Box>
                          <Box sx={{ width: '100%', marginLeft: '10px' }}>
                            <ListItemText
                              primary={item?.title}
                              primaryTypographyProps={{
                                sx: {
                                  ...lineClamp(2),
                                  wordBreak: 'break-word'
                                } as SxProps<Theme>
                              }}
                              secondary={
                                item?.option1
                                  ? `Phân loại hàng: ${item?.option1}${
                                      item?.option2 ? ', ' + item?.option2 : ''
                                    }`
                                  : ''
                              }
                              className={classes.listItemText}
                            />
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {handlePrice(
                          item?.price || item?.product_variant?.price
                        )}
                      </TableCell>
                      <TableCell>{item?.quantity}</TableCell>
                      <TableCell>
                        {handlePrice(
                          (item?.price || item?.product_variant?.price) *
                            item?.quantity
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <Box className={classes.wrapActionOrder}>
            <TableContainer component={Box}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell padding="none" colSpan={5}>
                      <Box display="flex" justifyContent="space-between">
                        <Box>
                          <Typography fontWeight={500}>
                            <i
                              style={{ color: buttonColor.backgroundColor }}
                              className="fa-regular fa-hand-holding-dollar"
                            ></i>
                            &ensp; Thông tin thanh toán của bạn
                          </Typography>
                        </Box>
                        <Box pr={2}>
                          <Typography fontWeight={500}>
                            {detailOrder?.shipping_method_id === 'COD'
                              ? 'Thanh toán khi nhận hàng'
                              : 'Thanh toán qua tài khoản ngân hàng'}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={3} align="right">
                      Tổng tiền sản phẩm
                    </TableCell>
                    <TableCell colSpan={2} align="right">
                      {detailOrder?.subtotal
                        ? handlePrice(detailOrder?.subtotal)
                        : handlePrice(0)}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={3} align="right">
                      Phí vận chuyển
                    </TableCell>
                    <TableCell colSpan={2} align="right">
                      {detailOrder?.delivery_fee
                        ? handlePrice(detailOrder?.delivery_fee)
                        : handlePrice(0)}
                    </TableCell>
                  </TableRow>

                  {detailOrder?.shipping_voucher_discount !== '0.0' && (
                    <TableRow>
                      <TableCell colSpan={3} align="right">
                        Giảm giá vận chuyển
                      </TableCell>
                      <TableCell colSpan={2} align="right">
                        {handlePrice(detailOrder?.shipping_voucher_discount)}
                      </TableCell>
                    </TableRow>
                  )}
                  {detailOrder?.shop_voucher_discount !== '0.0' && (
                    <TableRow>
                      <TableCell colSpan={3} align="right">
                        Voucher của Shop
                      </TableCell>
                      <TableCell colSpan={2} align="right">
                        {handlePrice(detailOrder?.shop_voucher_discount)}
                      </TableCell>
                    </TableRow>
                  )}
                  {detailOrder?.emso_voucher_discount !== '0.0' && (
                    <TableRow>
                      <TableCell colSpan={3} align="right">
                        Voucher của EMSO
                      </TableCell>
                      <TableCell colSpan={2} align="right">
                        {handlePrice(detailOrder?.emso_voucher_discount)}
                      </TableCell>
                    </TableRow>
                  )}

                  <TableRow>
                    <TableCell colSpan={3} align="right">
                      <Typography fontWeight={500}>
                        Tổng tiền thanh toán
                      </Typography>
                    </TableCell>
                    <TableCell colSpan={2} align="right">
                      <Typography
                        fontSize={20}
                        fontWeight={500}
                        sx={{ color: '#ee4d2d' }}
                      >
                        {handlePrice(detailOrder?.order_total)}
                      </Typography>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Box>

      {openChangePayment ? (
        <DialogChangePayment
          openChangePayment={openChangePayment}
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
          handleClose={handleClose}
          isLoadingPayment={isLoadingPayment}
          handleChangePayment={handleChangePayment}
        />
      ) : null}
    </>
  );
}
