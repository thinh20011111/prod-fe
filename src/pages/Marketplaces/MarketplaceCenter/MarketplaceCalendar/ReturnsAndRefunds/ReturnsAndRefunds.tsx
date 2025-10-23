import { TableContainer } from '@material-ui/core';
import {
  Box,
  CardMedia,
  Grid,
  ListItemText,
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
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  approveOrRejectRefundRequestApi,
  getDetailRefundRequestApi,
  getListVoucherShopApi,
  updateRefundRequestAdmin
} from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import {
  default as DialogAcceptRefund,
  default as DialogConfirmDelete,
  default as DialogInstantRefund
} from 'src/components/Dialog/DialogConfirmDelete';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';

import { buttonColor } from 'src/constants/styles';
import { handlePrice } from 'src/helpers/string';

import DialogComplain from '../../MarketplaceShop/ManageOrders/DialogComplain';

import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import DirectSupport from './DirectSupport';
import OrderStatusLogs from 'src/pages/Marketplaces/MarketComponents/OrderStatusLogs';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import moment from 'moment';
import CarouselV3 from 'src/components/Carousel/CarouselV3';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import DialogPreviewProduct from 'src/components/Dialog/DialogPreviewProduct';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { isEmpty } from 'lodash';

// Note: status shop_waiting, received_product_refund dành cho seller.

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      rootRefund: {
        width: '100%',
        position: 'relative',
        [theme.breakpoints.down('md')]: {
          flexDirection: 'column'
        },
        margin: '20px 0',
        display: 'flex',
        alignItems: 'start',
        gap: '8px',
        // backgroundColor: theme.palette.background.primary,
        borderRadius: '8px'
      },
      wrapContainerLeft: {
        display: 'flex',
        alignItems: 'start',
        flexDirection: 'column',
        gap: '16px'
      },
      containerDirect: {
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
        borderRadius: '8px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        justifyContent: 'space-between',
        '& > *': {
          width: 'calc(50% - 8px)'
        }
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
        borderRadius: '4px',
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
        width: '100%',
        backgroundColor: theme.palette.background.primary,
        padding: '20px',
        borderRadius: '8px'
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
      },
      containerFeedback: {
        backgroundColor: theme.palette.background.primary,
        padding: '20px',
        borderRadius: '8px',
        gap: '30px'
      },
      flexEnd: {
        display: 'flex',
        alignItems: 'end',
        justifyContent: 'space-between'
      },
      mediaFeedback: {
        width: '100px !important',
        height: 100,
        borderRadius: 4,
        transition: 'all 0.25s ease-in-out',
        cursor: 'pointer'
      },
      boxPlayArrowIcon: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        zIndex: 100,
        top: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#00000080',
        cursor: 'pointer',
        borderRadius: 4
      }
    }),
  { index: 1 }
);

interface ReturnsAndRefundsProps {
  setNoti: any;
  setOpenSnackbar: any;
}

const ReturnsAndRefunds: React.FC<ReturnsAndRefundsProps> = ({
  setNoti,
  setOpenSnackbar
}) => {
  const theme: any = useTheme();
  const history = useHistory();
  const classes = useStyles();
  const match: any = useRouteMatch();
  let { id } = match.params;

  const formik = useFormik({
    initialValues: {
      reject_reason: '',
      status: ''
    },
    validationSchema: Yup.object({
      reject_reason: Yup.string()
        .trim()
        .max(100, 'Lý do không quá 100 ký tự!')
        .required('Lý do không được để trống!')
    }),
    onSubmit: values => {
      if (values) {
        handleActionForAdmin(values);
      }
    }
  });

  const meInfo = useSelector((state: any) => state?.meReducer?.info) || {};

  const [detailVoucher, setDetailVoucher] = React.useState<any>(null);
  const [isLoadingPage, setIsLoadingPage] = React.useState(false);
  const [isLoadingButton, setIsLoadingButton] = React.useState(false);
  const [accessGranted, setAccessGranted] = React.useState(false);
  const [detailRefundRequest, setDetailRefundRequest] = React.useState<any>({});
  const [openDialogSuccess, setOpenDialogSuccess] = React.useState(false);
  const [openDialogForAdmin, setOpenDialogForAdmin] = React.useState('');
  const [openDialogComplain, setOpenDialogComplain] = React.useState(false);
  const [openDialogAcceptRefund, setOpenDialogAcceptRefund] =
    React.useState(false);
  const [openDialogInstantRefund, setOpenDialogInstantRefund] =
    React.useState(false);

  const [openMediaDeniedReason, setOpenMediaDeniedReason] = React.useState<
    'sellerDeniedReason' | 'buyerDeniedReason' | null
  >(null);
  const [mediaSelected, setMediaSelected] = React.useState<any>(null);

  const {
    account,
    buyer_description,
    complain_reason,
    delivery_address,
    id: idRefund,
    order,
    order_items,
    refund_type,
    return_date,
    status,
    created_at,
    total_amount,
    seller_refund_denied_reason,
    buyer_refund_denied_reason,
    reject_reason
  } = detailRefundRequest;
  const dispatch = useDispatch();
  const listMediaDeniedReason =
    openMediaDeniedReason === 'sellerDeniedReason'
      ? seller_refund_denied_reason?.media_attachments
      : buyer_refund_denied_reason?.media_attachments;

  const isBuyerUser =
    (match.params?.key === 'return_for_refund' && meInfo?.id === account?.id) ||
    match?.path.includes('/order');

  const isShowButtonInstantRefund =
    status === 'shop_waiting' && refund_type === 'return_and_refund';

  const isRefund = refund_type === 'refund';

  // shop waiting => shop_rejected hoặc shop_approval(Đồng ý trả hàng hoàn tiền) hoặc second_shop_approval( hoàn tiền ngay) => received_product_refund(Đã nhận hàng từ người mua) => second_shop_approval/second_shop_rejected
  const complainType =
    status === 'shop_waiting'
      ? 'shop_rejected'
      : status === 'received_product_refund'
      ? 'second_shop_rejected'
      : 'buyer_rejected';

  const isShowActionSeller =
    meInfo?.id !== account?.id &&
    ['shop_waiting', 'received_product_refund'].includes(status) &&
    !meInfo?.admin;

  const isShowActionBuyer =
    meInfo?.id === account?.id && status === 'shop_rejected';

  const isNotificationBuyer =
    meInfo?.id === account?.id && status === 'second_shop_rejected';

  const textRefundType =
    refund_type === 'refund' ? 'hoàn tiền' : 'trả hàng và hoàn tiền';
  const refundDeadline = moment(created_at).add(2, 'days').format('DD-MM-YYYY'); // 2 là hạn ngày mà người bán phải xử lý khi người mua gửi yêu cầu.

  const getDetailVoucher = async () => {
    try {
      const res: any = await getListVoucherShopApi(order?.page.id, {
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

  const getDetailRefundRequest = async id => {
    try {
      setIsLoadingPage(true);
      const res = await getDetailRefundRequestApi(id);
      if (res.status === 200) {
        setAccessGranted(true);
        setDetailRefundRequest(res.data);
      }
    } catch (error: any) {
      setAccessGranted(false);
    } finally {
      setIsLoadingPage(false);
    }
  };

  const handleApproveRefundRequest = async (status, params) => {
    try {
      setIsLoadingButton(true);

      const isShowSnackBar = [
        'buyer_approval',
        'shop_approval',
        'second_shop_approval'
      ].includes(status);

      const res = await approveOrRejectRefundRequestApi(
        idRefund,
        status,
        null,
        { status }
      );

      if (res.status === 200) {
        setDetailRefundRequest(res?.data);
        setOpenDialogSuccess(!isShowSnackBar);
        setNoti({
          code: 200,
          message: 'Gửi yêu cầu thành công'
        });

        setOpenSnackbar(isShowSnackBar);
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Gửi yêu cầu thất bại'
      });

      setOpenSnackbar(true);
    } finally {
      setOpenDialogAcceptRefund(false);
      setOpenDialogInstantRefund(false);
      setIsLoadingButton(false);
    }
  };

  const handleRejectRefundRequest = async (
    idRefund: string,
    newStatus: string,
    data: Object
  ) => {
    try {
      setIsLoadingButton(false);

      const res = await approveOrRejectRefundRequestApi(
        idRefund,
        newStatus,
        null,
        data
      );
      if (res.status === 200) {
        setOpenDialogComplain(false);
        setOpenDialogSuccess(true);
        setDetailRefundRequest(res?.data);
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Gửi yêu cầu thất bại'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoadingButton(false);
    }
  };

  const renderRequestStatus = () => {
    return (
      <Grid item xs={12}>
        <Box className={classes.itemFlex}>
          <Typography fontWeight={500}>Tình trạng đơn hàng</Typography>
          <OrderStatusLogs order={order} idBuyerAccount={account?.id} />
        </Box>
      </Grid>
    );
  };

  const renderDeniedReason = () => {
    return (
      <Grid item xs={12}>
        <Stack className={classes.containerFeedback}>
          {!!seller_refund_denied_reason && (
            <Box className={classes.flexEnd}>
              <Box width="48%">
                <Typography gutterBottom fontWeight={500}>
                  Lý do shop từ chối yêu cầu trả hàng hoàn tiền
                </Typography>
                <TextField
                  fullWidth
                  inputProps={{ readOnly: true }}
                  rows={3}
                  multiline
                  defaultValue={seller_refund_denied_reason?.description}
                />
              </Box>
              <Box width="48%">
                <CarouselV3
                  data={seller_refund_denied_reason?.media_attachments}
                  typeItem="sellerDeniedReason"
                  slidesToShow={3}
                  slidesToScroll={3}
                  component={renderItemCardMedia}
                  styleNextButton={{
                    backgroundColor:
                      theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff',
                    right: '-20px',
                    zIndex: 1
                  }}
                  stylePrevButton={{
                    backgroundColor:
                      theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff',
                    left: '-20px',
                    zIndex: 1
                  }}
                  styleSlider={{
                    '& .slick-track': {
                      display: 'flex',
                      width: '100% !important'
                    },
                    '& .slick-slide': {
                      width: '100px !important',
                      margin: '0px 4px'
                    }
                  }}
                />
              </Box>
            </Box>
          )}

          {!!buyer_refund_denied_reason && (
            <Box className={classes.flexEnd}>
              <Box width="48%">
                <Typography gutterBottom fontWeight={500}>
                  Lý do người mua khiếu nại
                </Typography>
                <TextField
                  fullWidth
                  inputProps={{ readOnly: true }}
                  rows={3}
                  multiline
                  defaultValue={buyer_refund_denied_reason?.description}
                />
              </Box>
              <Box width="48%">
                <CarouselV3
                  data={buyer_refund_denied_reason?.media_attachments}
                  typeItem="buyerDeniedReason"
                  slidesToShow={3}
                  slidesToScroll={3}
                  component={renderItemCardMedia}
                  styleNextButton={{
                    backgroundColor:
                      theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff',
                    right: '-20px',
                    zIndex: 1
                  }}
                  stylePrevButton={{
                    backgroundColor:
                      theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff',
                    left: '-20px',
                    zIndex: 1
                  }}
                  styleSlider={{
                    '& .slick-track': {
                      display: 'flex',
                      width: '100% !important'
                    },
                    '& .slick-slide': {
                      width: '100px !important',
                      margin: '0px 4px'
                    }
                  }}
                />
              </Box>
            </Box>
          )}
          {reject_reason ? (
            <Box width="48%">
              <Typography gutterBottom fontWeight={500}>
                {status === 'emso_rejected'
                  ? `Lý do từ chối ${
                      buyer_refund_denied_reason === null
                        ? 'quyết định người bán'
                        : 'khiếu nại của người mua'
                    }`
                  : `Lý do đồng ý ${
                      buyer_refund_denied_reason === null
                        ? 'quyết định người bán'
                        : 'khiếu nại của người mua'
                    }`}
              </Typography>
              <TextField
                fullWidth
                inputProps={{ readOnly: true }}
                rows={3}
                multiline
                value={reject_reason}
              />
            </Box>
          ) : null}

          {/* Action for Admin EMSO */}
          {(status === 'buyer_rejected' || status === 'second_shop_rejected') &&
            meInfo?.admin && (
              <Box sx={{ display: 'flex' }}>
                <ButtonInherit
                  style={{ width: '100%', marginRight: '7px' }}
                  label={'Từ chối hoàn tiền'}
                  action={() => {
                    setOpenDialogForAdmin('emso_rejected');
                    formik.setFieldValue('status', 'emso_rejected');
                  }}
                />
                <ButtonInherit
                  style={{ width: '100%', marginRight: 0 }}
                  color={buttonColor.backgroundColor}
                  label={'Đồng ý hoàn tiền'}
                  action={() => {
                    setOpenDialogForAdmin('emso_approved');
                    formik.setFieldValue('status', 'emso_approved');
                  }}
                />
              </Box>
            )}
        </Stack>
      </Grid>
    );
  };

  const renderBillInformation = () => {
    return (
      <Grid item xs={12}>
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
                  <TableCell width="300px">Sản phẩm</TableCell>
                  <TableCell>Đơn giá</TableCell>
                  <TableCell align="center">Số lượng</TableCell>
                  <TableCell align="right">Thành tiền</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {order_items?.map((item, index) => (
                  <TableRow>
                    <TableCell align="center">{index + 1}</TableCell>
                    <TableCell
                      onClick={() => {
                        history.push(
                          `/product/${item?.product_variant?.product_id}/about`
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
                          <Tooltip title={item?.title}>
                            <ListItemText
                              primary={item?.title}
                              className={classes.listItemText}
                            />
                          </Tooltip>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{handlePrice(item?.price)}</TableCell>
                    <TableCell align="center">{item?.quantity}</TableCell>
                    <TableCell align="right">
                      {handlePrice(item?.price * item?.quantity)}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell colSpan={4} align="right">
                    Tổng tiền sản phẩm
                  </TableCell>
                  <TableCell colSpan={1} align="right">
                    {order?.subtotal
                      ? handlePrice(order?.subtotal)
                      : handlePrice(0)}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell colSpan={4} align="right">
                    Phí vận chuyển
                  </TableCell>
                  <TableCell colSpan={1} align="right">
                    {order?.delivery_fee
                      ? handlePrice(order?.delivery_fee)
                      : handlePrice(0)}
                  </TableCell>
                </TableRow>
                {order?.shop_voucher_discount ? (
                  <TableRow>
                    <TableCell colSpan={4} align="right">
                      Giảm giá từ voucher của Shop
                    </TableCell>
                    <TableCell colSpan={1} align="right">
                      {handlePrice(order?.shop_voucher_discount) ||
                        handlePrice(0)}
                    </TableCell>
                  </TableRow>
                ) : null}
                {order?.shipping_voucher_discount ? (
                  <TableRow>
                    <TableCell colSpan={4} align="right">
                      Giảm giá vận chuyển
                    </TableCell>
                    <TableCell colSpan={1} align="right">
                      {handlePrice(order?.shipping_voucher_discount) ||
                        handlePrice(0)}
                    </TableCell>
                  </TableRow>
                ) : null}
                <TableRow>
                  <TableCell colSpan={4} align="right">
                    <Typography fontWeight={500}>Số tiền hoàn lại</Typography>
                  </TableCell>
                  <TableCell colSpan={1} align="right">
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
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Grid>
    );
  };

  const handleOpenDialogMediaDeniedReason = (item, typeDenied) => {
    setMediaSelected(() => item);
    setOpenMediaDeniedReason(typeDenied);
  };

  const handleActionForAdmin = async (values: {
    reject_reason: string;
    status: string;
  }) => {
    try {
      const res = await updateRefundRequestAdmin(id, values);
      if (res.status === 200) {
        setDetailRefundRequest(prev => ({
          ...prev,
          reject_reason: res?.data?.reject_reason,
          status: res?.data?.status
        }));

        setNoti({
          code: 200,
          message: 'Gửi yêu cầu thành công'
        });
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Gửi yêu cầu thất bại'
      });
    } finally {
      setOpenSnackbar(true);
      setOpenDialogForAdmin('');
    }
  };

  const renderItemCardMedia = (item, typeDenied) => {
    return (
      <Box
        position="relative"
        width={100}
        onClick={() => handleOpenDialogMediaDeniedReason(item, typeDenied)}
      >
        <CardMedia
          key={item?.id}
          component="img"
          src={item?.preview_url}
          className={classes.mediaFeedback}
        />

        {item?.type === 'video' && (
          <Box className={classes.boxPlayArrowIcon}>
            <PlayArrowIcon sx={{ color: '#fff' }} />
          </Box>
        )}
      </Box>
    );
  };

  React.useEffect(() => {
    if (order?.shop_voucher) {
      getDetailVoucher();
    }
  }, [order?.shop_voucher]);

  React.useEffect(() => {
    if (id) {
      getDetailRefundRequest(id);
    }
  }, [id]);

  if (isLoadingPage) {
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
      <Box className={classes.rootRefund}>
        <Box className={classes.containerDirect}>
          <Stack direction="row" gap={2} alignItems="center">
            <AvatarSocial
              type="feed"
              avatarObj={
                account?.avatar_url ||
                account?.avatar_media ||
                account?.avatar_static
              }
              style={{
                width: '60px',
                height: '60px'
              }}
              isPopup
              object={account}
            />
            <Stack>
              <NameSocial
                name={account?.display_name}
                object={account}
                isPopup
                post={true}
              />
              <Typography>
                Xử lý trước {return_date?.split('-')?.reverse()?.join('-')},
                trước khi EMSO ra quyết định cuối cùng
              </Typography>
            </Stack>
          </Stack>
          <Box className={classes.wrapInfoOrder}>
            <Box display="flex">
              <i
                className={`fa-regular fa-circle-dollar ${classes.styleIcon}`}
              ></i>
              <Box>
                <Typography fontWeight={500}>Số tiền hoàn</Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  {handlePrice(total_amount)}
                </Typography>
              </Box>
            </Box>
            <Box display="flex">
              <i className={`fa-regular fa-message ${classes.styleIcon}`}></i>
              <Box flex={1}>
                <Typography fontWeight={500}>Mô tả của người mua</Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  {buyer_description}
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
                    avatarObj={order?.page?.avatar_url}
                    style={{
                      width: '30px',
                      height: '30px',
                      marginRight: '10px'
                    }}
                    isPopup
                    object={{ ...order?.page, page_categories: [] }}
                  />
                  <NameSocial
                    name={order?.page?.title}
                    object={{ ...order?.page, page_categories: [] }}
                    isPopup
                    post={true}
                  />
                </Box>
              </Box>
            </Box>
            <Box display="flex">
              <i className={`fa-regular fa-user ${classes.styleIcon}`}></i>
              <Box>
                <Typography fontWeight={500}>Khách hàng yêu cầu</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', my: 1 }}>
                  <AvatarSocial
                    type="feed"
                    avatarObj={
                      account?.avatar_url ||
                      account?.avatar_media ||
                      account?.avatar_static
                    }
                    style={{
                      width: '30px',
                      height: '30px',
                      marginRight: '10px'
                    }}
                    isPopup
                    object={account}
                  />
                  <NameSocial
                    name={account?.display_name}
                    object={account}
                    isPopup
                    post={true}
                  />
                </Box>
              </Box>
            </Box>
            <Box display="flex">
              <i
                className={`fa-regular fa-location-dot ${classes.styleIcon}`}
              ></i>
              <Box sx={{ overflow: 'hidden' }}>
                <Typography fontWeight={500}>Địa chỉ trả hàng</Typography>
                <Typography
                  sx={{ color: theme.palette.text.secondary }}
                  className="max-2-line-text"
                >
                  Họ và tên: {!!order?.page?.title ? order?.page?.title : ''}
                </Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  Số điện thoại:{' '}
                  {order?.page?.phone_number
                    ? order.page.phone_number
                    : 'Không có số điện thoại nhận hàng'}
                </Typography>
                <Typography
                  sx={{
                    color: theme.palette.text.secondary,
                    wordBreak: 'break-word',
                    width: '100%'
                  }}
                  className="max-4-line-text"
                >
                  Địa chỉ:{' '}
                  {delivery_address?.detail_addresses
                    ? delivery_address.detail_addresses
                    : 'Không có địa chỉ nhận hàng'}
                  {!!delivery_address?.addresses &&
                    `, ${delivery_address?.addresses}`}
                </Typography>
              </Box>
            </Box>
            <Box display="flex">
              <i
                className={`fa-regular fa-location-dot ${classes.styleIcon}`}
              ></i>
              <Box sx={{ overflow: 'hidden' }}>
                <Typography fontWeight={500}>Địa chỉ nhận hàng</Typography>
                <Typography
                  sx={{ color: theme.palette.text.secondary, width: '100%' }}
                  className="max-2-line-text"
                >
                  Họ và tên:{' '}
                  {!!delivery_address?.name ? delivery_address.name : ''}
                </Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  Số điện thoại:{' '}
                  {delivery_address?.phone_number
                    ? delivery_address.phone_number
                    : 'Không có số điện thoại nhận hàng'}
                </Typography>
                <Typography
                  sx={{
                    color: theme.palette.text.secondary,
                    wordBreak: 'break-word',
                    width: '100%'
                  }}
                  className="max-4-line-text"
                >
                  Địa chỉ:{' '}
                  {delivery_address?.detail_addresses
                    ? delivery_address.detail_addresses
                    : 'Không có địa chỉ nhận hàng'}
                  {!!delivery_address?.addresses &&
                    `, ${delivery_address?.addresses}`}
                </Typography>
              </Box>
            </Box>
            <Box display="flex">
              <i
                className={`fa-regular fa-truck-fast ${classes.styleIcon}`}
              ></i>
              <Box flex={1}>
                <Typography fontWeight={500}>Đơn vị giao vận</Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  Tiết kiệm | Giao hàng nhanh
                </Typography>
              </Box>
            </Box>
            <Box display="flex">
              <i
                className={`fa-regular fa-circle-exclamation ${classes.styleIcon}`}
              ></i>
              <Box flex={1}>
                <Typography fontWeight={500}>
                  Lý do trả hàng hoàn tiền
                </Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>
                  {complain_reason?.text}
                </Typography>
              </Box>
            </Box>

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

            {/* Action for Seller */}
            {isShowActionSeller && (
              <Stack direction="row" gap={2} width="100%">
                <ButtonInherit
                  label={`Từ chối ${
                    status === 'shop_waiting'
                      ? textRefundType
                      : 'yêu cầu hoàn tiền'
                  }`}
                  action={() => setOpenDialogComplain(true)}
                  style={{
                    width: '50%',
                    height: 'auto',
                    margin: '0'
                  }}
                />

                {isShowButtonInstantRefund && (
                  <Stack direction="row" gap={2} width="30%">
                    <ButtonInherit
                      color={buttonColor.backgroundColor}
                      label={`Hoàn tiền ngay`}
                      action={() => setOpenDialogInstantRefund(true)}
                      style={{
                        margin: '0',
                        height: 'auto',
                        width: '100%'
                      }}
                    />
                  </Stack>
                )}

                <Stack direction="row" gap={2} width="50%">
                  <ButtonInherit
                    color={buttonColor.backgroundColor}
                    label={`Đồng ý ${
                      status === 'shop_waiting' ? textRefundType : 'hoàn tiền'
                    }`}
                    action={() => setOpenDialogAcceptRefund(true)}
                    style={{
                      flex: 1,
                      height: 'auto',
                      margin: '0'
                    }}
                  />
                </Stack>
              </Stack>
            )}

            {/* Action for Buyer */}
            {isShowActionBuyer && (
              <Stack direction="row" gap={2} width="100%">
                <ButtonInherit
                  label="Không đồng ý với quyết định từ chối của Shop"
                  action={() => setOpenDialogComplain(true)}
                  style={{
                    width: '50%',
                    margin: '0'
                  }}
                />
                <ButtonInherit
                  color={buttonColor.backgroundColor}
                  label="Đồng ý với quyết định từ chối của Shop"
                  action={() => setOpenDialogAcceptRefund(true)}
                  style={{
                    width: '50%',
                    margin: '0'
                  }}
                />
              </Stack>
            )}
          </Box>

          {isNotificationBuyer && (
            <Box width={'100%'}>
              <Typography
                textAlign="center"
                fontWeight={500}
                color={buttonColor.newTextColor}
              >
                Cửa hàng đã từ chối hoàn tiền. Đơn hàng đang được EMSO xử lý!
              </Typography>
            </Box>
          )}

          {!isBuyerUser && (
            <>
              <Typography mt={3} fontWeight={500}>
                Chi tiết yêu cầu
              </Typography>
              <Typography>
                Đang chờ bạn phải hồi. Người mua đã gửi yêu cầu {textRefundType}{' '}
                cho bạn Vui lòng kiểm tra yêu cầu và phản hồi trước
                <Typography
                  component="span"
                  fontStyle="italic"
                  fontWeight={500}
                >
                  "{refundDeadline}"
                </Typography>
                . Nếu không, số tiền sẽ được tự động hoàn về cho người mua.
                {isRefund &&
                  ' Nếu sản phẩm nhận về không còn ở trạng thái như mong đợi, bạn có thể chọn khiếu nại đến EMSO.'}
              </Typography>
            </>
          )}
          <DirectSupport detailRefundRequest={detailRefundRequest} />
        </Box>

        <Grid container spacing={1}>
          {renderBillInformation()}
          {(!!seller_refund_denied_reason || !!buyer_refund_denied_reason) &&
            renderDeniedReason()}
          {renderRequestStatus()}
        </Grid>
      </Box>

      {openDialogComplain && (
        <DialogComplain
          order={order}
          idRefund={idRefund}
          open={openDialogComplain}
          setOpen={setOpenDialogComplain}
          complainType={complainType}
          handleRejectRefundRequest={handleRejectRefundRequest}
          textRefundType={textRefundType}
        />
      )}

      {openDialogInstantRefund && (
        <DialogInstantRefund
          open={openDialogInstantRefund}
          title="Hoàn tiền ngay cho người mua"
          contentDialog="Bạn có chắc chắc muốn hoàn tiền luôn cho người mua mà không cần nhận lại hàng không ?"
          labelButton="Chấp nhận"
          action={() =>
            handleApproveRefundRequest('second_shop_approval', null)
          }
          handleClose={() => setOpenDialogInstantRefund(false)}
          loading={isLoadingButton}
        />
      )}

      {!!openDialogForAdmin && (
        <DialogConfirmDelete
          title={`${
            openDialogForAdmin === 'emso_rejected' ? 'Từ chối' : 'Đồng ý'
          } hoàn tiền`}
          contentDialog={
            <>
              <Typography sx={{ marginBottom: 2 }}>
                {openDialogForAdmin === 'emso_rejected'
                  ? 'Lý do từ chối khiếu nại người mua'
                  : 'Lý do từ chối khiếu nại người bán'}
              </Typography>
              {openDialogForAdmin === 'emso_rejected' ? (
                <TextField
                  fullWidth
                  rows={3}
                  multiline
                  label="Nhập lý do"
                  value={formik.values.reject_reason}
                  onChange={formik.handleChange('reject_reason')}
                />
              ) : (
                <TextField
                  fullWidth
                  rows={3}
                  multiline
                  label="Nhập lý do"
                  value={formik.values.reject_reason}
                  onChange={formik.handleChange('reject_reason')}
                />
              )}
              <Typography
                style={{ color: '#cc0000', width: '100%', textAlign: 'left' }}
                variant="caption"
              >
                {formik.errors.reject_reason}
              </Typography>
            </>
          }
          action={() => formik.submitForm()}
          labelButton="Đồng ý"
          setOpen={setOpenDialogForAdmin}
          handleClose={() => {
            setOpenDialogForAdmin('');
          }}
          open={!!openDialogForAdmin}
          disabledSubmit={!isEmpty(formik.errors)}
        />
      )}

      {openDialogSuccess && (
        <DialogConfirmDelete
          title={
            status === 'shop_rejected'
              ? `Từ chối ${textRefundType} thành công`
              : 'Gửi khiếu nại thành công'
          }
          contentDialog={
            <Stack direction="row" alignItems="center" gap="24px">
              {status === 'shop_rejected' ? (
                `Từ chối  ${textRefundType} thành công. Vui lòng chờ người mua phản hồi quyết định của bạn sau thời gian tối đa là 2 ngày.`
              ) : (
                <>
                  EMSO sẽ tiếp nhận thông tin khiếu nại của bạn và xử lý trong
                  thời gian sớm nhất. <br />
                  Kết quả sẽ được gửi tới bạn trong thời gian tối đa 3 ngày.
                </>
              )}
            </Stack>
          }
          action={() => {
            setOpenDialogSuccess(false);
          }}
          labelButton="Đóng"
          notCancel={true}
          open={openDialogSuccess}
        />
      )}

      {openDialogAcceptRefund && (
        <DialogAcceptRefund
          open={openDialogAcceptRefund}
          title={`Chấp nhận yêu cầu của ${
            ['shop_waiting', 'received_product_refund'].includes(status)
              ? 'người mua'
              : 'người bán'
          } `}
          text={
            status === 'shop_waiting'
              ? `Bạn có muốn ${
                  refund_type === 'refund'
                    ? ''
                    : 'nhận lại hàng và xem xét việc'
                } ${textRefundType} cho đơn hàng này không?`
              : status === 'received_product_refund'
              ? 'Bạn có chắc chắn muốn hoàn tiền cho đơn hàng này không?'
              : `Shop đã từ chối yêu cầu ${textRefundType} của bạn. Bạn có đồng ý với quyết định này không?`
          }
          action={() =>
            handleApproveRefundRequest(
              status === 'shop_waiting' && refund_type !== 'refund'
                ? 'shop_approval'
                : status === 'shop_rejected'
                ? 'buyer_approval'
                : 'second_shop_approval',
              null
            )
          }
          labelButton="Chấp nhận"
          handleClose={() => setOpenDialogAcceptRefund(false)}
        />
      )}

      {openMediaDeniedReason && (
        <DialogPreviewProduct
          open={openMediaDeniedReason}
          handleClose={() => setOpenMediaDeniedReason(null)}
          productInfo={{
            title: 'Ảnh và video'
          }}
          mediaSelected={mediaSelected}
          listImage={
            listMediaDeniedReason?.map(item => ({
              ...item,
              id: item?.id,
              attachment: {
                url: item.url,
                preview_url: item.preview_url,
                type: item.type
              }
            })) || []
          }
        />
      )}
    </>
  );
};

export default ReturnsAndRefunds;
