import { TableContainer } from '@material-ui/core';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import {
  Box,
  CardMedia,
  Collapse,
  Grid,
  ListItemText,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { createStyles, makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  deleteOrderSeller,
  detailOrder,
  getDetailShipping,
  getListVoucherShopApi,
  patchOrder,
  shopListCancelReasonsApi,
  updateStatusOrder
} from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import {
  default as DialogCancelOrder,
  default as DialogConfirmOrder
} from 'src/components/Dialog/DialogConfirmDelete';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { buttonColor } from 'src/constants/styles';
import { handlePrice } from 'src/helpers/string';
import * as Yup from 'yup';
import OrderStatusLogs from '../MarketComponents/OrderStatusLogs';
const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        height: '100%',
        width: '100%',
        position: 'relative'
      },
      wrapContainerLeft: {
        display: 'flex',
        alignItems: 'start',
        flexDirection: 'column',
        gap: '8px'
      },
      wrapContainerRight: {
        width: '100%',
        padding: '20px',
        borderRadius: '8px',
        gap: '16px',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: theme.palette.background.primary
      },
      wrapInfoOrder: {
        width: '100%',
        padding: '20px',
        borderRadius: '8px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        justifyContent: 'space-between',
        backgroundColor: theme.palette.background.primary,
        '& > *': {
          width: 'calc(50% - 8px)'
        }
      },
      wrapCancelOrder: {
        width: '100%',
        padding: '20px',
        borderRadius: '8px',
        display: 'flex',
        backgroundColor: theme.palette.background.primary
      },
      wrapActionCancelOrder: {
        padding: '16px',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.palette.background.secondary,
        marginTop: '10px',
        borderRadius: '4px'
      },

      wrapActionOrder: {
        width: '100%',
        padding: '20px',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        backgroundColor: theme.palette.background.primary
      },
      wrapAction: {
        display: 'flex',
        padding: '30px 10px',
        backgroundColor: theme.palette.background.secondary,
        justifyContent: 'space-between',
        alignItems: 'center'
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
        '&:hover': { cursor: 'pointer' }
      },
      listItemText: {
        margin: '0px !important',
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        wordBreak: 'break-all'
      },
      itemFlex: {
        display: 'flex',
        width: '100%'
      },
      infoOrder: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginTop: '10px'
      },
      actionNote: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'end',
        marginTop: '10px'
      },
      wrapTransport: {
        width: '100%',
        marginTop: '10px',
        padding: '10px',
        borderRadius: '4px',
        backgroundColor: theme.palette.background.secondary
      },
      loaderMarketShop: {
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      styleIcon: {
        color: buttonColor.backgroundColor,
        width: '32px',
        marginTop: '4px'
      }
    }),
  { index: 1 }
);

export default function OrderDetail(props) {
  const { setOpenSnackbar, setNoti } = props;

  const pageId = useSelector(
    (state: any) => state.productReducer.productOwner?.page_owner_id
  );

  const theme: any = useTheme();
  const history = useHistory();
  const classes = useStyles();
  const dispatch = useDispatch();
  const match: any = useRouteMatch();

  const [order, setOrder] = React.useState<any>(null);
  const [openRevenue, setOpenRevenue] = React.useState<any>(true);
  const [openUserPayment, setOpenUserPayment] = React.useState<any>(true);
  const [detailShipping, setDetailShipping] = React.useState<any>(null);
  const [openNote, setOpenNote] = React.useState<any>(false);
  const [detailVoucher, setDetailVoucher] = React.useState<any>(null);
  const [isLoadingBtn, setIsLoadingBtn] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [openDialogCancelOrder, setOpenDialogCancelOrder] =
    React.useState(false);
  const [openDialogConfirmOrder, setOpenDialogConfirmOrder] =
    React.useState(false);
  const [cancelReasons, setCancelReasons] = React.useState<any>([]);
  const [cancelReasonSelectedId, setCancelReasonSelectedId] =
    React.useState(null);
  const [isLoadingBtnCancelOrder, setIsLoadingBtnCancelOrder] =
    React.useState(false);
  const [isLoadingBtnConfirmOrder, setIsLoadingBtnConfirmOrder] =
    React.useState(false);
  const [accessGranted, setAccessGranted] = React.useState(true);
  const [initialNote, setInitialNote] = React.useState(
    order?.seller_note || ''
  );
  const [hasChanged, setHasChanged] = React.useState(false);
  let { id } = match.params;

  const validationSchema = Yup.object().shape({
    seller_note: Yup.string()
      .trim()
      .required('Không được để trống')
      .max(350, 'Không được quá 350 ký tự')
  });

  const formik = useFormik({
    initialValues: {
      seller_note: order?.seller_note || ''
    },
    validationSchema,
    onSubmit: values => {}
  });

  const getDetailVoucher = async () => {
    try {
      const res = await getListVoucherShopApi(order?.page.id, {
        page_id: order?.page.id,
        q: order?.shop_voucher
      });

      if (res.status === 200) {
        setDetailVoucher(res.data.data[0]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getDetailTransport = async () => {
    try {
      let res = await getDetailShipping({ order_id: order.id });
      if (res.status === 200) {
        setDetailShipping(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getShopListCancelReason = async () => {
    try {
      const res = await shopListCancelReasonsApi(pageId, order?.id);
      if (res.status === 200) {
        setCancelReasons(res.data);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    }
  };

  const handleNoteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    value = value.replace(/\s{3,}/g, ' ');
    formik.setFieldValue('seller_note', value);
    if (value.trim() !== initialNote.trim()) {
      setHasChanged(true);
    } else {
      setHasChanged(false);
    }
  };
  const handleSaveSellerNote = async () => {
    try {
      if (!openNote) {
        setOpenNote(true);
        return;
      }

      if (
        hasChanged &&
        formik.values.seller_note.trim() !== initialNote.trim()
      ) {
        setIsLoadingBtn(true);
        const res = await patchOrder(pageId, order.id, {
          seller_note: formik.values.seller_note.trim()
        });

        if (res.status === 200) {
          setOpenNote(false);
          setOrder(res.data);

          setInitialNote(formik.values.seller_note.trim());
          setHasChanged(false);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingBtn(false);
    }
  };

  const getOrderDetail = async idOrder => {
    try {
      setIsLoading(true);
      const res = await detailOrder(pageId, idOrder);
      if (res.status === 200) {
        setAccessGranted(true);
        setOrder(res.data);
      }
    } catch (error) {
      setAccessGranted(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelOrder = async () => {
    try {
      const res = await deleteOrderSeller(pageId, order?.id, {
        cancel_reason: cancelReasonSelectedId
      });
      if (res.status === 200) {
        setNoti({
          code: 200,
          message: 'Huỷ đơn hàng thành công'
        });

        setOpenDialogCancelOrder(false);
        getOrderDetail(order?.id);
        // setOrder(prev => ({
        //   ...prev,
        //   cancel_reason: cancelReasons.find(
        //     item => item?.id === cancelReasonSelectedId
        //   ),
        //   status: 'cancelled'
        // }));
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error
      });
    } finally {
      setOpenSnackbar(true);
      setIsLoadingBtnCancelOrder(false);
    }
  };

  const handleChangeOrderStatus = async () => {
    try {
      let status = '';
      switch (order?.status) {
        case 'pending':
          status = 'order_confirmed';
          break;
        case 'order_confirmed':
          status = 'wait_shipping_units';
          break;
        default:
          status = 'pending';
          break;
      }
      let response = await updateStatusOrder(pageId, order?.id, {
        status: status
      });

      if (response.status === 200) {
        getOrderDetail(order?.id);
        setOpenDialogConfirmOrder(false);
      }
    } catch (err: any) {
      setNoti({
        code: 400,
        message: err.response.data.error
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoadingBtnConfirmOrder(false);
    }
  };

  const isWaitForPay =
    order?.status === 'pending' &&
    order?.payment_status === 'unpaid' &&
    order?.shipping_method_id !== 'COD';

  const renderColLeft = () => {
    return (
      <Grid item container lg={7} md={12} xs={12}>
        <Box className={classes.wrapContainerLeft}>
          {['pending', 'order_confirmed'].includes(order?.status) && (
            <Box className={classes.wrapCancelOrder}>
              <Box width="100%" display="flex">
                <i className={`fa-regular fa-note ${classes.styleIcon}`}></i>
                <Box flex={1}>
                  <Typography fontWeight={500}>
                    {isWaitForPay ? 'Chờ thanh toán' : 'Chờ lấy hàng'}
                  </Typography>
                  <Typography sx={{ color: theme.palette.text.secondary }}>
                    {isWaitForPay ? (
                      'Bạn cần chờ người mua hoàn thành quá trình thanh toán để có thể xác nhận đơn hàng và chuẩn bị hàng cho người mua. '
                    ) : (
                      <>
                        Người mua đang đợi bạn{' '}
                        {order?.status === 'pending'
                          ? 'xác nhận đơn hàng'
                          : order?.status === 'order_confirmed'
                          ? 'chuẩn bị hàng'
                          : ''}
                        .
                      </>
                    )}
                  </Typography>
                  {!isWaitForPay && (
                    <Stack
                      direction="row"
                      className={classes.wrapActionCancelOrder}
                    >
                      <Typography fontWeight={500}>
                        TIẾP THEO BẠN CÓ THỂ
                      </Typography>
                      <Stack direction="row">
                        <ButtonInherit
                          label="Huỷ đơn Hàng"
                          action={() => setOpenDialogCancelOrder(true)}
                        />
                        <ButtonInherit
                          label={
                            order?.status === 'pending'
                              ? 'Xác nhận đơn'
                              : order?.status === 'order_confirmed'
                              ? 'Chuẩn bị hàng'
                              : ''
                          }
                          action={() => setOpenDialogConfirmOrder(true)}
                          color={buttonColor.backgroundColor}
                        />
                      </Stack>
                    </Stack>
                  )}
                </Box>
              </Box>
            </Box>
          )}

          <Typography></Typography>
          <Box className={classes.wrapInfoOrder}>
            <Box display="flex">
              <i
                className={`fa-regular fa-code-simple ${classes.styleIcon}`}
              ></i>
              <Box>
                <Typography fontWeight={500}>Mã đơn hàng</Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  {order?.id ? order?.id : 'Không có mã đơn hàng'}
                </Typography>
              </Box>
            </Box>
            <Box display="flex">
              <i className={`fa-regular fa-user ${classes.styleIcon}`}></i>
              <Box>
                <Typography fontWeight={500}>Người nhận đơn </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', my: 1 }}>
                  <AvatarSocial
                    type="feed"
                    avatarObj={
                      order?.account?.avatar_media ||
                      order?.account?.avatar_static ||
                      order?.account?.avatar_url
                    }
                    style={{
                      width: '30px',
                      height: '30px',
                      marginRight: '10px'
                    }}
                    isPopup={false}
                    object={order?.account}
                  />
                  <NameSocial
                    name={order?.account?.display_name}
                    object={order?.account}
                    isPopup={false}
                    style={{ color: 'text.primary' }}
                  />
                </Box>
              </Box>
            </Box>
            <Box display="flex">
              <i
                className={`fa-regular fa-location-dot ${classes.styleIcon}`}
              ></i>
              <Box flex={1}>
                <Typography fontWeight={500}>Địa chỉ nhận hàng</Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  Họ và tên:{' '}
                  {!!order?.delivery_address?.name
                    ? `${order.delivery_address.name.charAt(
                        0
                      )}*****${order.delivery_address.name.slice(-1)}`
                    : ''}
                </Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  Số điện thoại:{' '}
                  {order?.delivery_address?.phone_number
                    ? `${'*'.repeat(
                        order.delivery_address.phone_number?.length - 2
                      )}${order.delivery_address.phone_number.slice(-2)}`
                    : 'Không có số điện thoại nhận hàng'}
                </Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  Địa chỉ:{' '}
                  {order?.detail_addresses
                    ? `${order.detail_addresses.charAt(
                        0
                      )}*****${order.detail_addresses.slice(-1)}, `
                    : ''}
                  {!!order?.ward && `${order?.ward}, `}
                  {!!order?.district && `${order?.district}, `}
                  {order?.province}
                </Typography>
              </Box>
            </Box>
            <Box display="flex">
              <i
                className={`fa-regular fa-message-lines ${classes.styleIcon}`}
              ></i>
              <Box>
                <Typography fontWeight={500}>Lời nhắn từ Người mua</Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  {order?.note ? order.note : 'Không có lời nhắn nào'}
                </Typography>
              </Box>
            </Box>

            {order?.status === 'delivery_failed' && (
              <Box display="flex">
                <i
                  className={`fa-regular fa-circle-exclamation ${classes.styleIcon}`}
                ></i>
                <Box>
                  <Typography fontWeight={500}>
                    Lý do giao không thành công
                  </Typography>
                  <Typography sx={{ color: theme.palette.text.secondary }}>
                    {order?.child_status === 'lost'
                      ? 'Lỗi do đơn vị vận chuyển'
                      : 'Người mua không nhận đơn hàng'}
                  </Typography>
                </Box>
              </Box>
            )}

            {!!order?.cancel_reason && (
              <Box display="flex">
                <i className={`fa-regular fa-ban ${classes.styleIcon}`}></i>
                <Box>
                  <Typography fontWeight={500}>Lý do huỷ đơn hàng</Typography>
                  <Typography sx={{ color: theme.palette.text.secondary }}>
                    Yêu cầu từ:{' '}
                    {order?.cancel_reason?.cancel_type === 'seller'
                      ? 'Người bán'
                      : 'Người mua'}
                  </Typography>
                  <Typography sx={{ color: theme.palette.text.secondary }}>
                    Lý do: {order?.cancel_reason?.text}
                  </Typography>
                </Box>
              </Box>
            )}
          </Box>
          <Box className={classes.wrapActionOrder}>
            <Stack direction="row" justifyContent="space-between">
              <Typography fontWeight={500}>
                <i
                  style={{ color: buttonColor.backgroundColor }}
                  className="fa-regular fa-money-check-dollar"
                ></i>
                &ensp; Thông tin thanh toán
              </Typography>
              <Typography fontWeight={500} color={buttonColor.newTextColor}>
                {order?.shipping_method_id === 'COD'
                  ? 'Thanh toán khi nhận hàng'
                  : 'Thanh toán qua tài khoản ngân hàng'}
              </Typography>
            </Stack>
            <TableContainer component={Box}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>STT</TableCell>
                    <TableCell width="400px">Sản phẩm</TableCell>
                    <TableCell>Đơn giá</TableCell>
                    <TableCell>Số lượng</TableCell>
                    <TableCell>Thành tiền</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {order?.order_items?.map((item, index) => (
                    <TableRow>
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
                      <TableCell>{handlePrice(item?.price)}</TableCell>
                      <TableCell>{item?.quantity}</TableCell>
                      <TableCell>
                        {handlePrice(item?.price * item?.quantity)}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow>
                    <TableCell colSpan={5}>
                      <Box
                        sx={{
                          display: 'flex',
                          gap: '5px',
                          justifyContent: 'right',
                          '&:hover': {
                            cursor: 'pointer'
                          }
                        }}
                        onClick={() => setOpenRevenue(prev => !prev)}
                      >
                        <Typography>Hiện chi tiết doanh thu</Typography>
                        {openRevenue ? <ExpandLessIcon /> : <ExpandMore />}
                      </Box>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={5} align="right">
                      <Collapse in={openRevenue} timeout="auto" unmountOnExit>
                        <Table>
                          {order?.shop_voucher ? (
                            <TableRow>
                              <TableCell colSpan={3} align="right">
                                Giảm giá từ voucher của Shop
                              </TableCell>
                              <TableCell colSpan={2} align="right">
                                {handlePrice(detailVoucher?.amount) ||
                                  handlePrice(0)}
                              </TableCell>
                            </TableRow>
                          ) : null}
                          <TableRow>
                            <TableCell colSpan={3} align="right">
                              <Typography fontWeight={500}>
                                Tổng tiền sản phẩm
                              </Typography>
                            </TableCell>
                            <TableCell colSpan={2} align="right">
                              <Typography fontWeight={500}>
                                {order?.subtotal
                                  ? handlePrice(order?.subtotal)
                                  : handlePrice(0)}
                              </Typography>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell colSpan={3} align="right">
                              <Typography fontWeight={500}>
                                {`Phí vận chuyển (không tính trợ giá) `}
                              </Typography>
                            </TableCell>
                            <TableCell
                              colSpan={2}
                              align="right"
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                              }}
                            >
                              <Tooltip title="Phí vận chuyển không được tính vào doanh thu đơn hàng">
                                <HelpOutlineIcon fontSize="small" />
                              </Tooltip>
                              <Typography fontWeight={500}>
                                {order?.delivery_fee
                                  ? handlePrice(order?.delivery_fee)
                                  : handlePrice(0)}
                              </Typography>
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell colSpan={3} align="right">
                              Phí vận chuyển Người mua trả
                            </TableCell>
                            <TableCell colSpan={2} align="right">
                              {order?.delivery_fee
                                ? handlePrice(order?.delivery_fee)
                                : handlePrice(0)}
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell colSpan={3} align="right">
                              <Typography fontWeight={500}>
                                Phí giao dịch
                              </Typography>
                            </TableCell>
                            <TableCell colSpan={2} align="right">
                              <Typography fontWeight={500}>
                                {handlePrice(
                                  Number(order?.transaction_fee).toFixed()
                                )}
                              </Typography>
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell colSpan={3} align="right">
                              Phí cố định
                            </TableCell>
                            <TableCell colSpan={2} align="right">
                              {handlePrice(Number(order?.fixed_fee).toFixed())}
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell colSpan={3} align="right">
                              Phí thanh toán
                            </TableCell>
                            <TableCell colSpan={2} align="right">
                              {handlePrice(
                                Number(order?.payment_fee).toFixed()
                              )}
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell colSpan={3} align="right">
                              <Typography fontWeight={500}>
                                Doanh Thu Đơn hàng
                              </Typography>
                            </TableCell>
                            <TableCell colSpan={2} align="right">
                              <Typography
                                fontSize={20}
                                fontWeight={500}
                                color={buttonColor.newTextColor}
                              >
                                {handlePrice(
                                  Number(order?.order_profit).toFixed()
                                )}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        </Table>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <Box className={classes.wrapActionOrder}>
            <Typography fontWeight={500}>
              <i
                style={{ color: buttonColor.backgroundColor }}
                className="fa-regular fa-hand-holding-dollar"
              ></i>
              &ensp; Thanh toán của người mua
            </Typography>
            <TableContainer component={Box}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell colSpan={5}>
                      <Box
                        sx={{
                          display: 'flex',
                          gap: '5px',
                          justifyContent: 'right',
                          '&:hover': {
                            cursor: 'pointer'
                          }
                        }}
                        onClick={() => setOpenUserPayment(prev => !prev)}
                      >
                        <Typography>Hiện chi tiết doanh thu</Typography>
                        {openUserPayment ? <ExpandLessIcon /> : <ExpandMore />}
                      </Box>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={5} align="right">
                      <Collapse
                        in={openUserPayment}
                        timeout="auto"
                        unmountOnExit
                      >
                        <Table>
                          {order?.shop_voucher ? (
                            <TableRow>
                              <TableCell colSpan={3} align="right">
                                Giảm giá từ voucher của Shop
                              </TableCell>
                              <TableCell colSpan={2} align="right">
                                {handlePrice(detailVoucher?.amount) ||
                                  handlePrice(0)}
                              </TableCell>
                            </TableRow>
                          ) : null}
                          <TableRow>
                            <TableCell colSpan={3} align="right">
                              Tổng tiền sản phẩm
                            </TableCell>
                            <TableCell colSpan={2} align="right">
                              {order?.subtotal
                                ? handlePrice(order?.subtotal)
                                : handlePrice(0)}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell colSpan={3} align="right">
                              Phí vận chuyển
                            </TableCell>
                            <TableCell colSpan={2} align="right">
                              {order?.delivery_fee
                                ? handlePrice(order?.delivery_fee)
                                : handlePrice(0)}
                            </TableCell>
                          </TableRow>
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
                                color={buttonColor.newTextColor}
                              >
                                {order?.order_total
                                  ? handlePrice(order?.order_total)
                                  : handlePrice(0)}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        </Table>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Grid>
    );
  };

  const renderColRight = () => {
    return (
      <Grid container item lg={5} md={12} xs={12}>
        <Box className={classes.wrapContainerRight}>
          <Box className={classes.itemFlex}>
            <i className={`fa-regular fa-truck ${classes.styleIcon}`}></i>
            <Box sx={{ width: '100%' }}>
              <Typography fontWeight={500}>Thông tin vận chuyển</Typography>
              <Typography>Kiện hàng 1: Nhanh</Typography>
              <Box className={classes.infoOrder}>
                {order?.order_items?.map(item => (
                  <CardMedia
                    component="img"
                    src={item?.image?.preview_url}
                    sx={{ width: '40px', height: '40px' }}
                  />
                ))}
                <Typography>
                  Tổng sản phẩm :{' '}
                  {order?.order_items?.length ? order?.order_items?.length : 0}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box className={classes.itemFlex}>
            <i
              className={`fa-regular fa-clock-rotate-left ${classes.styleIcon}`}
            ></i>
            <Box sx={{ width: '100%' }}>
              <Typography fontWeight={500}>Lịch sử đơn hàng</Typography>
              <OrderStatusLogs order={order} />
            </Box>
          </Box>

          <Box className={classes.itemFlex}>
            <i className={`fa-light fa-memo-pad ${classes.styleIcon}`}></i>
            <Box width="100%">
              <Typography fontWeight={500} mb={1}>
                Thêm ghi chú
              </Typography>
              {openNote && (
                <TextField
                  id="seller_note"
                  placeholder="Ghi chú không hiển thị cho người mua"
                  multiline
                  defaultValue={order.seller_note}
                  error={
                    formik.touched.seller_note && !!formik.errors.seller_note
                  }
                  helperText={
                    formik.touched.seller_note && formik.errors.seller_note
                  }
                  rows={6}
                  sx={{ width: '100%' }}
                  onChange={handleNoteChange}
                  onBlur={formik.handleBlur}
                />
              )}

              {order?.seller_note && !openNote ? (
                <Typography sx={{ wordBreak: 'break-word', color: '#666' }}>
                  {order?.seller_note}
                </Typography>
              ) : null}

              <Box className={classes.actionNote}>
                {openNote && (
                  <ButtonInherit
                    label="Hủy"
                    style={{ marginRight: 0, marginLeft: 5, minWidth: '80px' }}
                    action={() => {
                      setOpenNote(false);
                    }}
                  />
                )}
                <ButtonInherit
                  label={order?.seller_note ? 'Cập nhật' : 'Thêm'}
                  color={buttonColor.backgroundColor}
                  style={{
                    marginRight: '10px',
                    marginLeft: '20px',
                    minWidth: '80px'
                  }}
                  disabled={
                    formik.errors.seller_note ||
                    isLoadingBtn ||
                    (openNote && !hasChanged)
                  }
                  loading={isLoadingBtn}
                  action={() => {
                    handleSaveSellerNote();
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Grid>
    );
  };

  React.useEffect(() => {
    if (pageId && order?.id) {
      getShopListCancelReason();
    }
  }, [pageId, order?.id]);

  React.useEffect(() => {
    if (order?.shop_voucher) {
      getDetailVoucher();
    }
  }, [order?.shop_voucher]);

  React.useEffect(() => {
    if (order?.id) {
      getDetailTransport();
    }
  }, [order?.id]);

  React.useEffect(() => {
    if (id !== 'host' && id !== 'search' && pageId) {
      getOrderDetail(id);
    }
  }, [match, pageId]);

  React.useEffect(() => {
    if (cancelReasons?.length > 0) {
      setCancelReasonSelectedId(cancelReasons[0].id);
    }
  }, [cancelReasons]);

  if (isLoading) {
    return (
      <Box className={classes.loaderMarketShop}>
        <Box className="loader"></Box>
      </Box>
    );
  } else if (!accessGranted) {
    return (
      <SocialEmptyLayout
        icon="fa-light fa-link"
        primaryText="Trang này không hiển thị"
        secondaryText="Có thể bạn không có quyền truy cập trang hoặc trang đã bị gỡ. Hãy kiểm tra xem liên kết mà
        bạn đang cố mở có chính xác không."
      />
    );
  }

  return (
    <>
      <Grid
        container
        direction="row"
        alignItems="start"
        justifyContent="center"
        spacing={1}
        className={classes.root}
      >
        {renderColLeft()}
        {renderColRight()}
      </Grid>

      {openDialogConfirmOrder && (
        <DialogConfirmOrder
          title={`Xác nhận ${
            order?.status === 'pending' ? 'đơn hàng' : 'chuẩn bị đơn hàng'
          } #${order?.id}`}
          text={`Bạn có muốn xác nhận ${
            order?.status === 'pending'
              ? 'đơn hàng này'
              : 'chuẩn bị hàng cho đơn hàng này'
          } không?`}
          open={openDialogConfirmOrder}
          handleClose={() => setOpenDialogConfirmOrder(false)}
          action={handleChangeOrderStatus}
          loading={isLoadingBtnConfirmOrder}
          setLoading={setIsLoadingBtnConfirmOrder}
          labelButton="Xác nhận"
        />
      )}

      {openDialogCancelOrder && (
        <DialogCancelOrder
          title={`Huỷ đơn hàng #${order?.id}`}
          contentDialog={
            <Box>
              <Grid container spacing={3}>
                <Grid item sm={3}>
                  <Typography
                    color={theme.palette.text.secondary}
                    fontWeight={500}
                  >
                    Số tiền hoàn lại
                  </Typography>
                </Grid>
                <Grid item sm={9}>
                  <Typography>
                    {order?.shipping_method_id === 'COD'
                      ? handlePrice(0)
                      : handlePrice(order?.order_total)}
                  </Typography>
                </Grid>
                <Grid item sm={3} alignItems="center">
                  <Typography
                    color={theme.palette.text.secondary}
                    fontWeight={500}
                  >
                    Chọn lý do
                  </Typography>
                </Grid>
                <Grid item sm={9}>
                  <TextField
                    id="reason"
                    name="reason"
                    fullWidth
                    select
                    onChange={(e: any) => {
                      setCancelReasonSelectedId(e.target.value);
                    }}
                    size="small"
                    value={cancelReasonSelectedId?.id}
                    defaultValue={cancelReasons?.[0]?.id}
                  >
                    {cancelReasons?.map(reason => (
                      <MenuItem key={reason?.id} value={reason?.id}>
                        {reason?.text}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
              </Grid>
            </Box>
          }
          open={openDialogCancelOrder}
          handleClose={() => setOpenDialogCancelOrder(false)}
          labelButton="Huỷ đơn hàng này"
          loading={isLoadingBtnCancelOrder}
          setLoading={setIsLoadingBtnCancelOrder}
          action={handleCancelOrder}
        />
      )}
    </>
  );
}
