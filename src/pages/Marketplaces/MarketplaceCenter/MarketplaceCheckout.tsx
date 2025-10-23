import {
  Box,
  Breadcrumbs,
  CardMedia,
  CircularProgress,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  Link,
  Paper,
  Radio,
  RadioGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from '@mui/material';
import { CSSProperties, makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  CRUDAddress,
  createServices,
  getListValidEmsoVoucherApi,
  getShippingFeeApi,
  leadTime,
  paymentOrder,
  totalPriceInCheckoutApi
} from 'src/apis/socialMarketplace.api';
import { convertISO8086toLDate } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogBackToCart from 'src/components/Dialog/DialogBackToCart';
import DialogCUAddress from 'src/components/Dialog/DialogCUAddress';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import DialogVouchersEmso from 'src/components/Dialog/DialogVouchersEmso';
import DialogTransport from 'src/components/Dialog/DiaqlogTransport';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { EnumPaymentMethod } from 'src/constants/enum/paymentMethod';
import { breadcrumbsStyle, buttonColor, lineClamp } from 'src/constants/styles';
import { handlePrice } from 'src/helpers/string';
import ButtonPopper from 'src/pages/Marketplaces/MarketplaceCenter/MarketplaceShop/MarketVoucher/ButtonPopper';
import {
  changePaymentMethod,
  getDetailCart
} from 'src/store/action/socialProductAction';
import Voucher from '../MarketComponents/Voucher';
import DialogBlockRegister from 'src/components/Dialog/DialogBlockRegister';
import Emso from 'src/assets/images/logoEmso/logoEmso.png';
import logo from 'src/assets/images/logoEmso/logo.png';
import { configs } from 'src/apis/user.api';
const useStyles = makeStyles((theme: any) => ({
  rootDiv: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'start',
    margin: '0px 8px',
    width: '100%'
    // height: '100%'
  },
  titleProduct: {
    ...lineClamp(2),
    wordBreak: 'break-word',
    marginLeft: '10px !important',
    flex: 1
  } as CSSProperties,
  textTotalPrice: {
    color: '#ee4d2d'
  },
  label: {
    '&:hover': {
      cursor: 'pointer'
    },
    color: theme.palette.text.primary
  },
  labelSelected: {
    '&:hover': {
      cursor: 'pointer'
    },
    color: `${buttonColor.backgroundColor} !important`
  },
  textContentTitle: {
    fontWeight: '600 !important',
    fontSize: '14px !important'
  },
  wrapContainer: {
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    marginBottom: '10px',
    borderRadius: '10px',
    padding: '10px'
  },
  wrapAddress: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '5px'
  },
  textAddress: {
    fontWeight: '600 !important',
    fontSize: '14px !important',
    color: `${buttonColor.backgroundColor} !important`
  },
  textUpdateAddress: {
    fontWeight: '500 !important',
    fontSize: '14px !important',
    color:
      theme.palette.mode === 'dark'
        ? `#f1f1f1 !important`
        : `${buttonColor.inheritText} !important`,
    cursor: 'pointer'
  },
  buttonUpdate: {
    color: buttonColor.backgroundColor,
    '&:hover': { cursor: 'pointer' }
  },
  tableContainer: {
    borderRadius: '10px',
    padding: '5px',
    marginBottom: '20px'
    // minHeight: '70vh'
  },
  headerPrice: {
    width: '150px'
  },
  tableRow: {
    '&:last-child td, &:last-child th': { border: 0 }
  },
  flexAlign: {
    display: 'flex !important',
    alignItems: 'center'
  },
  cardMedia: {
    width: '40px !important',
    height: '40px !important',
    borderRadius: '4px'
  },
  wrapBottom: {
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    padding: '10px',
    borderRadius: '10px',
    position: 'sticky',
    top: 125
  },
  rules: {
    color: buttonColor.newBackgroundColor,
    '&:hover': {
      cursor: 'pointer'
    }
  },
  wrapIconPayment: {
    width: '46px !important',
    height: '46px !important',
    marginRight: '10px',
    border: '1px solid #d2d2d2',
    borderRadius: '10px',
    backgroundColor: '#fff'
  },
  wrapLoadingAddress: {
    display: 'flex',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  wrapNote: {
    backgroundColor: theme.palette.mode === 'light' ? '#fafdff' : '#242526'
  },
  fontText: {
    fontSize: '14px !important'
  },
  selectOrEnterCode: {
    fontSize: '14px !important',
    color: theme.palette.mode === 'dark' ? '#f1f1f1' : '#05a',
    cursor: 'pointer'
  },
  linkBread: {
    '&:hover': {
      cursor: 'pointer'
    }
  },
  textNote: {
    fontSize: '13px !important',
    color:
      theme.palette.mode === 'dark'
        ? '#ffffff !important'
        : '#414141 !important'
  },
  boxAddressInfo: {
    border: '2px solid #9f9f9f',
    borderRadius: '5px',
    padding: '10px'
  },
  textInfo: {
    color: buttonColor.newCheckboxColor
  },
  boxOptionExpressChecked: {
    margin: '5px 0 !important',
    padding: '10px',
    backgroundColor: theme.palette.mode === 'dark' ? '#5c5c5c' : '#e6e6e6',
    borderRadius: '5px'
  },
  boxOptionExpress: {
    margin: '5px 0 !important',
    padding: '10px'
  },
  itemPrice: {
    marginTop: '10px !important'
  },
  wrapTitle: {
    margin: '20px 0 10px 0 !important',
    padding: '0 10px !important'
  },
  wrapContent: {
    margin: '20px 0 10px 0 !important',
    padding: '0 10px !important',
    width: 'auto'
  },
  voucherPrice: {
    color: buttonColor.newBackgroundColor,
    fontWeight: '600 !important'
  },
  lineClamp: {
    ...(lineClamp(2) as any)
  }
}));

const MarketplaceCheckout = props => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const {
    listCartSelected,
    setListCartSelected,
    setLabelSelected,
    labelSelected,
    fetchListOrders,
    setOrders
  } = props;

  const [openDialogBackToCart, setOpenDialogBackToCart] =
    React.useState<boolean>(false);
  const [openNoted, setOpenNoted] = React.useState<boolean>(false);
  const theme: any = useTheme();
  const [listAddress, setListAddress] = React.useState<any>([]);
  const [chooseAddress, setChooseAddress] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState<any>(false);
  const [isLoadingAddress, setIsLoadingAddress] = React.useState<any>(false);
  const [openDialogConfirm, setOpenDialogConfirm] = React.useState<any>(false);
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 400,
    message: ''
  });
  const [openDialog, setOpenDialog] = React.useState<boolean>(false);
  const [isOpenDialogTransport, setIsOpenDialogTransport] = React.useState<any>(
    {}
  );
  let cartItems: any = [];

  for (const listCart of listCartSelected) {
    cartItems.push({
      data: [],
      shop_voucher_id: listCart?.shop_voucher?.id,
      page_id: listCart.page_id
    });
    for (const el of listCart.items) {
      cartItems[cartItems.length - 1].data.push({
        product_variant_id: el.product_variant?.id,
        quantity: el.quantity
      });
    }
  }

  const [emsoVoucherList, setEmsoVoucherList] = React.useState<any>([]);
  const [emsoShippingVoucherList, setEmsoShippingVoucherList] =
    React.useState<any>([]);
  const [openDialogCUAddress, setOpenDialogCUAddress] =
    React.useState<any>(null);
  const [openDialogVouchersEmso, setOpenDialogVouchersEmso] =
    React.useState<Boolean>(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [rowSelected, setRowSelected] = React.useState(null);
  const [vouchersSelected, setVouchersSelected] = React.useState<any>(null);
  const [valueVouchersEmso, setValueVouchersEmso] = React.useState('');
  const [overWeight, setOverWeight] = React.useState(false);

  const [isShowAll, setIsShowAll] = React.useState({
    shippingVoucher: false,
    emsoVoucher: false
  });

  const [totalPrice, setTotalPrice] = React.useState<any>(null);
  const [getTotalPricePayload, setGetTotalPricePayload] =
    React.useState<any>(null);

  const paymentMethod = useSelector(
    (state: any) => state.productReducer.paymentMethod
  );
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const detailCart = useSelector(
    (state: any) => state.productReducer?.detailCart
  );

  const history = useHistory();

  const getTotalPayments = async params => {
    try {
      const res = await totalPriceInCheckoutApi(params);
      if (res.status === 200) {
        setTotalPrice(res?.data);
      }
    } catch (error) {}
  };

  const isNoteInvalid = !!listCartSelected.find(
    item => item?.note?.length > 250
  );

  React.useEffect(() => {
    if (listCartSelected && listCartSelected?.length > 0 && chooseAddress?.id) {
      const addressSelected = chooseAddress?.id;
      const productSelected = listCartSelected?.map(el => ({
        page_id: el.page_id,
        shop_voucher_id: el?.shop_voucher?.id,
        items: el?.items?.map(item => ({
          product_variant_id: item?.product_variant?.id,
          quantity: item?.quantity
        }))
      }));
      const data = {
        order: {
          delivery_address_id: addressSelected,
          shipping_method_id: labelSelected,
          shipping_voucher_id: vouchersSelected?.shippingVoucher?.id,
          emso_voucher_id: vouchersSelected?.emsoVoucher?.id
        },
        order_items_attributes: productSelected
      };
      setGetTotalPricePayload(data);
      getTotalPayments(data);
    }
  }, [JSON.stringify(chooseAddress), labelSelected]);

  React.useEffect(() => {
    listCartSelected?.length > 0
      ? setOpenDialogBackToCart(false)
      : setOpenDialogBackToCart(true);
  }, [JSON.stringify(listCartSelected)]);

  const handleVoucherClear = (voucherKey, paymentType) => {
    if (
      vouchersSelected?.[voucherKey]?.id &&
      !vouchersSelected[voucherKey]?.payment_type.includes(paymentType)
    ) {
      console.log(vouchersSelected[voucherKey]?.payment_type, paymentType);
      setVouchersSelected(prev => ({
        ...prev,
        [voucherKey]: null
      }));
    }
  };

  const handleChangeValuePayment = value => {
    if (value === 'cod') {
      handleVoucherClear('emsoVoucher', 'cod');
      handleVoucherClear('shippingVoucher', 'cod');
      setLabelSelected(0);
    } else {
      handleVoucherClear('emsoVoucher', 'online_payment');
      handleVoucherClear('shippingVoucher', 'online_payment');

      setLabelSelected(1);
    }
    dispatch(changePaymentMethod(value));
  };

  const open = Boolean(anchorEl);
  const id = open ? 'button-popper' : undefined;

  const [voucherLoading, setVoucherLoading] = React.useState(false);
  const getEmsoVouchersList = async payload => {
    setVoucherLoading(true);
    try {
      const res = await getListValidEmsoVoucherApi(payload);

      if (res.status === 200) {
        const emsoVoucherListFiltered = res.data?.data.filter(item =>
          item.payment_type.includes(
            !paymentMethod || paymentMethod == 'cod' ? 'cod' : 'online_payment'
          )
        );
        const emsoPriceVouchers = emsoVoucherListFiltered.filter(
          el => el.voucher_type === 'emso_voucher'
        );
        const emsoShippingVouchers = emsoVoucherListFiltered.filter(
          el => el.voucher_type === 'shipping_voucher'
        );
        setEmsoVoucherList(emsoPriceVouchers);
        setEmsoShippingVoucherList(emsoShippingVouchers);
      }
    } catch (error) {
    } finally {
      setVoucherLoading(false);
    }
  };

  // React.useEffect(() => {
  //   if (paymentMethod) {
  //     const emsoVoucherListFiltered = emsoVoucherList.filter(item =>
  //       item.payment_type.includes(paymentMethod ?? 'cod')
  //     );
  //     setEmsoVoucherList(emsoVoucherListFiltered);
  //   }
  // }, [paymentMethod]);

  React.useEffect(() => {
    if (cartItems?.length > 0) {
      getEmsoVouchersList({
        shipping_method_id: labelSelected,
        items: cartItems
      });
    }
  }, [JSON.stringify(cartItems), labelSelected]);

  const getShippingFee = async params => {
    try {
      let res: any = await getShippingFeeApi(params);
      if (res.status === 200) {
        setListCartSelected(prev =>
          prev.map(page => {
            const total = res.data.find(item => item?.page_id === page?.page_id)
              ?.data?.total;

            return {
              ...page,
              shipping_fee: total
            };
          })
        );
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message:
          error?.response?.data?.error ||
          'Không thể tính toán phí giao hàng, vui lòng cập nhật lại địa chỉ'
      });
      setOpenSnackbar(true);
    }
  };

  const getLeadTime = async params => {
    try {
      let res: any = await leadTime(params);
      if (res.status === 200) {
        setListCartSelected(prev =>
          prev.map(page => {
            const leadTime = res.data.find(
              item => item?.page_id === page?.page_id
            )?.leadtime;

            return {
              ...page,
              lead_time: convertISO8086toLDate(leadTime)
            };
          })
        );
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message:
          error?.response?.data?.error ||
          'Không thể tính toán thời gian giao hàng, vui lòng cập nhật lại địa chỉ'
      });
      setOpenSnackbar(true);
    }
  };

  const getService = async data => {
    try {
      let res: any = await createServices({
        page_ids: data.page_id,
        delivery_address_id: data.delivery_address_id
      });
      if (res.status === 200) {
        const shipping_fee_param = listCartSelected.map((element, index) => {
          return {
            delivery_address_id: data.delivery_address_id,
            page_id: element.page_id,
            service_id: res.data[index].data[0].service_id, // Hiện tại đang lấy của Chuyển phát thương mai điện tử
            product_variant_ids: element.items?.map(item => ({
              id: Number(item?.product_variant?.id),
              quantity: item?.quantity
            }))
          };
        });

        const param_lead_time = shipping_fee_param.map(item => {
          const { product_variant_ids, ...rest } = item;
          return rest;
        });

        getShippingFee({
          shipping_fee: shipping_fee_param
        });

        getLeadTime({ leadtime: param_lead_time });
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message:
          error?.response?.data?.error || 'Không thể tính toán dịch vụ có sẵn'
      });
      setOpenSnackbar(true);
    }
  };

  const getListAddress = async () => {
    try {
      let res: any = await CRUDAddress('get', null, null, null);
      if (res.status === 200) {
        setListAddress(res.data);

        const addDefault = res.data?.find(el => el?.address_default);

        if (addDefault) {
          setChooseAddress(addDefault);
        } else {
          setNoti({
            code: 400,
            message: 'Vui lòng chọn địa chỉ mặc định'
          });
          setOpenSnackbar(true);
          setOpenDialogCUAddress(1);
        }
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Không lấy được địa chỉ'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoadingAddress(false);
    }
  };

  React.useEffect(() => {
    if (listCartSelected?.length > 0 && chooseAddress) {
      getService({
        page_id: listCartSelected.map(item => item?.page_id),
        delivery_address_id: chooseAddress.id
      });
    }
  }, [chooseAddress, listAddress]);

  React.useEffect(() => {
    if (meInfo?.id) {
      setIsLoadingAddress(true);
      getListAddress();
    }
  }, [meInfo?.id]);

  const handleButtonClick = async () => {
    try {
      const response = await configs();

      if (response.status === 200 && response.data?.buy == 'false') {
        setOpenDialog(true);
        return;
      }

      if (!listCartSelected || listCartSelected.length === 0) {
        setOpenDialogConfirm(true);
        return;
      }

      if (!chooseAddress) {
        setOpenDialogCUAddress(true);
        return;
      }

      handleOrder();
    } catch (error) {
      console.log(error);
    }
  };
  const totalProductSelected = listCartSelected?.reduce(
    (accumulator, currentValue) => accumulator + currentValue?.items?.length,
    0
  );

  const totalShippingFeeInitial = listCartSelected?.reduce(
    (acc, curr) => acc + curr?.shipping_fee,
    0
  );

  const handleOrder = async () => {
    setIsLoading(true);
    try {
      let data = {
        order: {
          delivery_address_id: chooseAddress?.id,
          shipping_method_id:
            labelSelected === 1 ? EnumPaymentMethod[paymentMethod] : 0,
          note: '',
          emso_voucher_id: vouchersSelected?.emsoVoucher?.id || null,
          shipping_voucher_id: vouchersSelected?.shippingVoucher?.id || null
        },
        order_items_attributes: listCartSelected?.map(item => ({
          delivery_fee: item.shipping_fee,
          page_id: item?.page_id,
          shop_voucher_id: item?.shop_voucher?.id,
          items: item?.items?.map(el => ({
            product_variant_id: el?.product_variant?.id,
            quantity: el?.quantity
          })),
          note: item?.note ? item?.note : ''
        }))
      };

      setOrders([]);

      let res = await paymentOrder(data);

      if (res.status === 200) {
        fetchListOrders({
          limit: 10
        });
        const listCart = [...detailCart.listCart]; // Copy để không thay đổi trực tiếp detailCart.listCart
        listCartSelected.forEach(cart => {
          const index = listCart.findIndex(
            item => item.page_id === cart.page_id
          );
          if (index !== -1) {
            listCart[index].items = listCart[index].items.filter(el =>
              cart.items.some(item => item.id !== el.id)
            );
          }
        });
        dispatch(
          getDetailCart({
            ...detailCart,
            listCart: listCart,
            countChildProduct:
              detailCart?.countChildProduct - totalProductSelected,
            variantChecked: []
          })
        );

        if (labelSelected === 0) {
          history.push('/products/past');
        } else {
          const orderIds = res.data?.order_items
            ?.map(order => order.order_id)
            ?.join(',');
          history.push(`/products/payment?order_ids=${orderIds}`);
        }
        sessionStorage.removeItem('order_detail');
        setListCartSelected([]);
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Không tạo được đơn hàng'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoading(false);
    }
  };

  const breadcrumbs = [
    <Link
      underline="hover"
      key="1"
      color={breadcrumbsStyle.color}
      onClick={() => history.push('/marketplace/home')}
      fontSize={13}
      className={classes.linkBread}
    >
      Market Space
    </Link>,
    <Link
      key="2"
      underline="none"
      color={
        theme.palette.mode === 'dark'
          ? breadcrumbsStyle.whiteColor
          : breadcrumbsStyle.blackColor
      }
      fontSize={13}
    >
      Thanh toán
    </Link>
  ];

  return (
    <Box className={classes.rootDiv}>
      <div style={{ margin: '10px 0' }}>
        <Breadcrumbs
          separator={
            <i
              className="fa-solid fa-chevron-right"
              style={{ fontSize: '10px', marginTop: '5px' }}
            ></i>
          }
          aria-label="breadcrumb"
        >
          {breadcrumbs}
        </Breadcrumbs>
      </div>
      <Grid container direction="row" justifyContent="center" spacing={1}>
        <Grid item md={7} xs={12}>
          <Box className={classes.wrapContainer}>
            <Box className={classes.wrapTitle}>
              <Typography sx={{ fontSize: '16px', fontWeight: 600 }}>
                Thông tin giao vận
              </Typography>
            </Box>
            <Divider sx={{ marginBottom: '20px' }} />
            <Grid container direction="row" spacing={2} justifyContent="center">
              <Grid item container direction="column" xs={12}>
                <Grid
                  item
                  container
                  spacing={1}
                  direction="row"
                  justifyContent="space-between"
                >
                  <Grid item xs={8}>
                    <Box className={classes.wrapAddress}>
                      <i
                        className="fa-solid fa-location-dot"
                        style={{
                          marginRight: '10px',
                          fontSize: '18px',
                          color: buttonColor.backgroundColor
                        }}
                      ></i>{' '}
                      <Typography className={classes.textAddress}>
                        Địa chỉ nhận hàng
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid
                    item
                    container
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    justifyContent="end"
                    xs={4}
                  >
                    <Grid item>
                      <Typography
                        className={classes.textUpdateAddress}
                        onClick={() => setOpenDialogCUAddress(1)}
                      >
                        Cập nhật địa chỉ
                      </Typography>
                    </Grid>
                    <Grid item>
                      <i className="fas fa-chevron-right fa-xs"></i>
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item sx={{ width: '100% !important' }}>
                  <Box className={classes.boxAddressInfo}>
                    {isLoadingAddress ? (
                      <Box className={classes.wrapLoadingAddress}>
                        <CircularProgress />
                      </Box>
                    ) : listAddress?.length > 0 ? (
                      <Grid
                        container
                        direction="row"
                        justifyContent="space-between"
                        spacing={2}
                      >
                        <Grid item container direction="column" xs={8}>
                          <Grid
                            item
                            container
                            direction="row"
                            justifyContent="start"
                            spacing={3}
                            alignItems="end"
                          >
                            <Grid item>
                              <Typography fontSize={16} fontWeight={700}>
                                {chooseAddress?.name ?? listAddress[0]?.name}
                              </Typography>
                            </Grid>
                            <Grid item>
                              <Typography
                                className={classes.textNote}
                                fontSize={13}
                                fontWeight={500}
                              >
                                {chooseAddress?.phone_number ??
                                  listAddress[0]?.phone_number}
                              </Typography>
                            </Grid>
                          </Grid>
                          <Grid item sx={{ width: '100% !important' }}>
                            <Typography
                              fontSize={14}
                              fontWeight={600}
                              className="max-2-line-text"
                              sx={{
                                color: buttonColor.newCheckboxColor
                              }}
                            >
                              {chooseAddress &&
                                `${chooseAddress?.detail_addresses}, ${chooseAddress?.addresses}`}
                            </Typography>
                          </Grid>
                        </Grid>
                        <Grid
                          item
                          container
                          xs={2}
                          justifyContent="center"
                          alignItems="center"
                        >
                          {chooseAddress?.address_default ? (
                            <Typography
                              fontSize={14}
                              fontWeight={600}
                              className={classes.textInfo}
                            >
                              Mặc định
                            </Typography>
                          ) : null}
                        </Grid>
                        <Grid
                          container
                          justifyContent="center"
                          alignItems="center"
                          item
                          xs={2}
                        >
                          <Grid item>
                            <Typography
                              className={classes.buttonUpdate}
                              onClick={() => setOpenDialogCUAddress(1)}
                            >
                              <i
                                style={{ fontSize: '24px' }}
                                className="far fa-edit"
                              ></i>
                            </Typography>
                          </Grid>
                        </Grid>
                      </Grid>
                    ) : (
                      <ButtonInherit
                        label="Thêm địa chỉ"
                        color={buttonColor.backgroundColor}
                        action={() => setOpenDialogCUAddress(1)}
                      />
                    )}
                  </Box>
                </Grid>
              </Grid>
            </Grid>
            <Divider sx={{ margin: '20px 0' }} />
            <TableContainer
              component={Paper}
              className={classes.tableContainer}
            >
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <Typography fontSize={18}>Sản phẩm</Typography>
                    </TableCell>
                    <TableCell width="15%">
                      <Typography fontSize={14} color="#bbb">
                        Phân loại
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography fontSize={14} color="#bbb">
                        Đơn giá
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Typography fontSize={14} color="#bbb">
                        Số lượng
                      </Typography>
                    </TableCell>
                    <TableCell align="right" className={classes.headerPrice}>
                      <Typography fontSize={14} color="#bbb">
                        Thành tiền
                      </Typography>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {listCartSelected?.map(store => {
                    const noteBuyer = store?.note?.length;

                    const totalPrice =
                      store?.items?.reduce((total, current) => {
                        return (
                          total + current?.current_price * current?.quantity
                        );
                      }, 0) + store.shipping_fee;

                    const totalWeight: number =
                      store.items?.reduce(
                        (acc, current) =>
                          acc +
                          (current?.weight_package * current?.quantity) / 1000,
                        0
                      ) || 0;

                    if (!overWeight && totalWeight > 100) {
                      setOverWeight(true);
                    }
                    const discountedPrice = store?.shop_voucher
                      ? store.shop_voucher?.discount_type === 'fix_amount'
                        ? totalPrice - store?.shop_voucher?.amount
                        : totalPrice -
                          (totalPrice * store?.shop_voucher?.amount) / 100 +
                          store.shipping_fee
                      : totalPrice;
                    return (
                      <>
                        <TableRow
                          key={store?.page_id}
                          className={classes.tableRow}
                        >
                          <TableCell component="th" scope="row" colSpan={4}>
                            <Typography
                              className={classes.lineClamp}
                              onClick={() =>
                                history.push(`/page/${store?.page_id}/store`)
                              }
                              sx={{
                                wordBreak: 'break-word',
                                display: 'flex',
                                alignItems: 'baseline',
                                cursor: 'pointer'
                              }}
                            >
                              <i className="fa-light fa-store"></i>&nbsp;
                              {store?.title}
                            </Typography>
                          </TableCell>
                          <TableCell component="th" scope="row" align="right">
                            {store?.shop_voucher?.amount && (
                              <Typography className={classes.voucherPrice}>
                                -
                                {store?.shop_voucher?.discount_type ===
                                'fix_amount'
                                  ? handlePrice(store?.shop_voucher?.amount)
                                  : `${store?.shop_voucher?.amount}%`}
                              </Typography>
                            )}
                          </TableCell>
                        </TableRow>
                        {store?.items
                          ?.filter(row => row?.quantity > 0)
                          ?.map(row => (
                            <TableRow key={row?.product_variant?.id}>
                              <TableCell className={classes.flexAlign}>
                                <CardMedia
                                  className={classes.cardMedia}
                                  component="img"
                                  onClick={() =>
                                    history.push(
                                      `/product/${row?.product_variant?.product_id}/about`
                                    )
                                  }
                                  sx={{ cursor: 'pointer' }}
                                  src={
                                    row?.product_variant?.image?.url ??
                                    row?.product_variant?.image?.preview_url
                                  }
                                />
                                <Typography
                                  fontSize={14}
                                  className={classes.titleProduct}
                                  onClick={() =>
                                    history.push(
                                      `/product/${row?.product_variant?.product_id}/about`
                                    )
                                  }
                                  sx={{ cursor: 'pointer' }}
                                >
                                  {row?.product_variant?.title}
                                </Typography>
                              </TableCell>
                              <TableCell className={classes.fontText}>
                                {row?.product_variant?.option1
                                  ? `${row?.product_variant?.option1} ${
                                      row?.product_variant?.option2
                                        ? `- ${row?.product_variant?.option2}`
                                        : ''
                                    }`
                                  : ''}
                              </TableCell>
                              <TableCell
                                className={classes.fontText}
                                align="right"
                              >
                                {handlePrice(row?.current_price)}
                              </TableCell>
                              <TableCell
                                className={classes.fontText}
                                align="center"
                              >
                                {row?.quantity}
                              </TableCell>
                              <TableCell
                                className={classes.fontText}
                                align="right"
                              >
                                {handlePrice(
                                  row?.current_price * row?.quantity
                                )}
                              </TableCell>
                            </TableRow>
                          ))}
                        <TableRow className={classes.wrapNote}>
                          <TableCell colSpan={2} sx={{ verticalAlign: 'top' }}>
                            <Grid
                              item
                              container
                              xs={12}
                              direction="column"
                              alignItems="start"
                            >
                              <Box className={classes.wrapAddress}>
                                <Typography
                                  className={classes.textContentTitle}
                                >
                                  Lời nhắn:
                                </Typography>
                              </Box>
                              <Grid item width="100%">
                                <TextField
                                  fullWidth
                                  multiline={true}
                                  rows={5}
                                  placeholder="Lưu ý cho Người bán."
                                  onChange={e =>
                                    setListCartSelected(prev =>
                                      prev.map(el =>
                                        el?.page_id === store?.page_id
                                          ? {
                                              ...el,
                                              note: e.target.value
                                            }
                                          : el
                                      )
                                    )
                                  }
                                  error={noteBuyer > 250}
                                  helperText={
                                    noteBuyer > 250 && 'Tối đa 250 ký tự.'
                                  }
                                />
                              </Grid>
                            </Grid>
                          </TableCell>
                          <TableCell colSpan={3}>
                            <Grid
                              item
                              container
                              xs={12}
                              direction="column"
                              alignItems="start"
                            >
                              <Box className={classes.wrapAddress}>
                                <Typography
                                  className={classes.textContentTitle}
                                >
                                  Chọn đơn vị vận chuyển
                                </Typography>
                              </Box>
                              {totalWeight > 100 && (
                                <Box sx={{ maxWidth: '290px' }}>
                                  <Typography
                                    sx={{ width: '100%', color: 'red' }}
                                    fontSize={12}
                                  >
                                    Quá giới hạn cân nặng/kích thước. Không có
                                    đơn vị vận chuyển khả dụng với đơn hàng
                                  </Typography>
                                </Box>
                              )}
                              <Grid item>
                                <FormControl sx={{ marginLeft: '0px' }}>
                                  <RadioGroup
                                    name="expresses"
                                    defaultValue="fast"
                                    // value={value}
                                    // onChange={handleChange}
                                  >
                                    <FormControlLabel
                                      className={
                                        classes.boxOptionExpressChecked
                                      }
                                      value="fast"
                                      disabled={totalWeight > 100}
                                      control={
                                        <Radio
                                          sx={{
                                            '&.Mui-checked': {
                                              color:
                                                totalWeight > 100
                                                  ? 'gray'
                                                  : buttonColor.newBackgroundColor
                                            }
                                          }}
                                        />
                                      }
                                      label={
                                        <Box>
                                          <Grid
                                            container
                                            direction="row"
                                            spacing={2}
                                          >
                                            <Grid item>
                                              <Typography
                                                fontSize={16}
                                                fontWeight={600}
                                              >
                                                Nhanh
                                              </Typography>
                                            </Grid>
                                            <Grid item>
                                              <Typography
                                                fontSize={16}
                                                fontWeight={600}
                                                className={classes.textInfo}
                                              >
                                                {store.shipping_fee ? (
                                                  handlePrice(
                                                    store.shipping_fee
                                                  )
                                                ) : (
                                                  <CircularProgress size={20} />
                                                )}
                                              </Typography>
                                            </Grid>
                                          </Grid>
                                          <Grid>
                                            <Typography
                                              className={classes.textNote}
                                            >
                                              Nhận hàng trước ngày{' '}
                                              {store.lead_time
                                                ? store.lead_time
                                                : '-'}
                                            </Typography>
                                          </Grid>
                                        </Box>
                                      }
                                    />
                                    <FormControlLabel
                                      className={classes.boxOptionExpress}
                                      value="express"
                                      disabled
                                      control={
                                        <Radio
                                          sx={{
                                            '&.Mui-checked': {
                                              color:
                                                buttonColor.newBackgroundColor
                                            }
                                          }}
                                        />
                                      }
                                      label={
                                        <Box>
                                          <Grid
                                            container
                                            direction="row"
                                            spacing={2}
                                          >
                                            <Grid item>
                                              <Typography
                                                fontSize={16}
                                                fontWeight={600}
                                              >
                                                Hỏa tốc
                                              </Typography>
                                            </Grid>
                                          </Grid>
                                          <Grid>
                                            <Typography
                                              className={classes.textNote}
                                            >
                                              Nằm ngoài khu vực hỗ trợ giao hàng
                                            </Typography>
                                          </Grid>
                                        </Box>
                                      }
                                    />
                                  </RadioGroup>
                                </FormControl>
                              </Grid>
                            </Grid>
                          </TableCell>
                        </TableRow>
                        <TableRow className={classes.wrapNote}>
                          <TableCell align="right" colSpan={4}>
                            <Typography fontSize={14} color="#929292">
                              Tổng số tiền ({store?.items?.length} sản phẩm):{' '}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            {store.shipping_fee ? (
                              <Typography
                                fontSize={20}
                                fontWeight={500}
                                className={classes.textTotalPrice}
                              >
                                {handlePrice(discountedPrice)}{' '}
                              </Typography>
                            ) : (
                              <CircularProgress size={20} />
                            )}
                          </TableCell>
                        </TableRow>
                      </>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
            <Divider sx={{ margin: '20px 0' }} />
            <Grid container spacing={2} direction="row">
              <Grid item xs={12} sm={6}>
                <Box className={classes.wrapAddress}>
                  <Typography className={classes.textContentTitle}>
                    Chọn phương thức thanh toán
                  </Typography>
                </Box>
                <Grid item>
                  <FormControl sx={{ marginLeft: '0px' }}>
                    <RadioGroup
                      name="expresses"
                      // value={value}
                      // onChange={handleChange}
                    >
                      <FormControlLabel
                        className={classes.boxOptionExpress}
                        value="cod"
                        onChange={() => handleChangeValuePayment('cod')}
                        checked={'cod' === paymentMethod}
                        control={
                          <Radio
                            sx={{
                              '&.Mui-checked': {
                                color: buttonColor.newBackgroundColor
                              }
                            }}
                          />
                        }
                        label={
                          <Box>
                            <Typography>Thanh toán khi nhận hàng</Typography>
                          </Box>
                        }
                      />
                      <Box>
                        <Typography className={classes.textNote}>
                          Kênh thanh toán liên kết với EMSO
                        </Typography>
                      </Box>
                      <Grid container direction="row" spacing={1}>
                        <Grid item xs={6} md={6}>
                          <FormControlLabel
                            className={classes.boxOptionExpress}
                            value="vnpay"
                            onChange={() => handleChangeValuePayment('vnpay')}
                            checked={'vnpay' === paymentMethod}
                            control={
                              <Radio
                                sx={{
                                  '&.Mui-checked': {
                                    color: buttonColor.newBackgroundColor
                                  }
                                }}
                              />
                            }
                            label={
                              <Box>
                                <CardMedia
                                  component="img"
                                  alt=""
                                  className={classes.wrapIconPayment}
                                  image={
                                    'https://web.venusagency.vn/uploads/public/2017/04/27/1493267750016_apps-icon-vnpay.png'
                                  }
                                />
                              </Box>
                            }
                          />
                        </Grid>
                        <Grid item xs={6} md={6}>
                          <FormControlLabel
                            className={classes.boxOptionExpress}
                            value="vtcpay"
                            onChange={() => handleChangeValuePayment('vtcpay')}
                            checked={'vtcpay' === paymentMethod}
                            control={
                              <Radio
                                sx={{
                                  '&.Mui-checked': {
                                    color: buttonColor.newBackgroundColor
                                  }
                                }}
                              />
                            }
                            label={
                              <Box>
                                <Box>
                                  <CardMedia
                                    component="img"
                                    alt=""
                                    className={classes.wrapIconPayment}
                                    image={
                                      'https://downloadlogomienphi.com/sites/default/files/logos/download-logo-vector-vtcpay-mien-phi.jpg'
                                    }
                                  />
                                </Box>
                              </Box>
                            }
                          />
                        </Grid>
                      </Grid>
                    </RadioGroup>
                  </FormControl>
                </Grid>
              </Grid>
              <Grid
                item
                xs={12}
                sm={6}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <Grid
                  container
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Grid item>
                    <Typography fontWeight={500} fontSize="16px">
                      <i
                        className="fa-light fa-gift"
                        style={{ marginRight: '6px', color: '#ee4d2d' }}
                      ></i>{' '}
                      Emso Voucher
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Typography
                      className={classes.selectOrEnterCode}
                      onClick={() => setOpenDialogVouchersEmso(true)}
                    >
                      Chọn hoặc nhập mã
                    </Typography>{' '}
                  </Grid>
                </Grid>
                {vouchersSelected?.shippingVoucher && (
                  <Voucher voucher={vouchersSelected?.shippingVoucher} />
                )}
                {vouchersSelected?.emsoVoucher && (
                  <Voucher voucher={vouchersSelected?.emsoVoucher} />
                )}
              </Grid>
            </Grid>
          </Box>
        </Grid>
        <Grid item md={5} xs={12} sx={{ position: 'relative' }}>
          <Box className={classes.wrapBottom}>
            <Box sx={{ margin: '20px 0 10px 0', padding: '0 10px' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: 600 }}>
                Tóm tắt đơn hàng:
              </Typography>
            </Box>
            <Divider />
            <Grid container direction="column" className={classes.wrapContent}>
              <Grid
                item
                container
                spacing={1}
                justifyContent="space-between"
                direction="row"
              >
                <Grid item>
                  <Typography fontWeight={600}>Tổng tiền sản phẩm:</Typography>
                </Grid>
                <Grid item>
                  {totalPrice ? (
                    <Typography>
                      {handlePrice(totalPrice?.cost_after_sale_total)}
                    </Typography>
                  ) : (
                    <CircularProgress size={20} />
                  )}
                </Grid>
              </Grid>

              <Grid
                item
                container
                direction="row"
                justifyContent="space-between"
                alignItems="end"
                spacing={1}
                className={classes.itemPrice}
              >
                <Grid item>
                  <Typography>Khuyến mãi của Shop:</Typography>
                </Grid>
                <Grid item>
                  <Typography>
                    {handlePrice(totalPrice?.shop_voucher_discount || 0)}
                  </Typography>
                </Grid>
              </Grid>

              <Grid
                item
                container
                direction="row"
                justifyContent="space-between"
                alignItems="end"
                spacing={1}
                className={classes.itemPrice}
              >
                <Grid item>
                  <Typography>Khuyến mãi của EMSO:</Typography>
                </Grid>
                <Grid item>
                  <Typography>
                    {handlePrice(-totalPrice?.discount_subtotal || 0)}
                  </Typography>
                </Grid>
              </Grid>

              <Grid
                item
                container
                spacing={1}
                justifyContent="space-between"
                direction="row"
                className={classes.itemPrice}
              >
                <Grid item>
                  <Typography fontWeight={600}>Phí vận chuyển:</Typography>
                </Grid>
                <Grid item>
                  {totalPrice ? (
                    <Typography>
                      {handlePrice(totalPrice?.shipping_fee_total)}
                    </Typography>
                  ) : (
                    <CircularProgress size={20} />
                  )}
                </Grid>
              </Grid>

              <Grid
                item
                container
                spacing={1}
                justifyContent="space-between"
                direction="row"
                className={classes.itemPrice}
              >
                <Grid item>
                  <Typography>Phí vận chuyển hỗ trợ:</Typography>
                </Grid>
                <Grid item>
                  <Typography>
                    {handlePrice(-totalPrice?.discount_shipping_fee_total || 0)}
                  </Typography>
                </Grid>
              </Grid>

              <Grid
                item
                container
                direction="row"
                justifyContent="space-between"
                alignItems="end"
                spacing={1}
                className={classes.itemPrice}
              >
                <Grid item>
                  <Typography fontSize={24} fontWeight={600}>
                    Tổng thanh toán
                  </Typography>
                </Grid>
                <Grid item>
                  {totalPrice ? (
                    <Typography
                      fontSize={28}
                      fontWeight={500}
                      sx={{ color: '#ee4d2d' }}
                    >
                      {handlePrice(totalPrice.order_total)}
                    </Typography>
                  ) : (
                    <CircularProgress size={20} />
                  )}
                </Grid>
              </Grid>
            </Grid>
            <Grid
              container
              direction="column"
              alignItems="center"
              sx={{ margin: '20px 0 10px 0', width: '100%' }}
            >
              <Grid
                item
                container
                xs={12}
                sx={{ width: '100%' }}
                justifyContent="center"
                alignItems="center"
              >
                <ButtonInherit
                  loading={isLoading}
                  disabled={overWeight || !totalPrice || isNoteInvalid}
                  label={
                    <Typography style={{ fontWeight: 500 }}>
                      Đặt hàng
                    </Typography>
                  }
                  style={{
                    height: '48px',
                    backgroundColor: buttonColor.newCheckboxColor,
                    color: '#fff',
                    width: '70%'
                  }}
                  action={handleButtonClick}
                />
              </Grid>
              <Grid item xs={12} className={classes.itemPrice}>
                <Typography align="center" fontSize={12}>
                  Nhấn "Đặt hàng" đồng nghĩa với việc bạn tạo ra đơn hàng cho
                  người bán, đồng thời đồng nghĩa với việc bạn tuân theo{' '}
                  <span
                    onClick={() => history.push(`/user_emso/terms_policy`)}
                    className={classes.rules}
                  >
                    Điều khoản EMSO.
                  </span>
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>

      {openNoted && (
        <DialogConfirm
          open={openNoted}
          handleClose={() => setOpenNoted(false)}
          action={() => setOpenNoted(false)}
          title="Thông báo hệ thống"
          text="Hiện bạn chưa mua được sản phẩm do EMSO chưa mở bán, Rất mong bạn quay lại mua sắm trên EMSO sau ngày 15/9/2024 để nhận được những ưu đãi lớn nhất nhân dịp EMSO ra mắt chính thức. Trân trọng cảm ơn"
          labelButton="Quay lại"
          notCancel
        />
      )}
      {openDialogConfirm && (
        <DialogConfirm
          open={openDialogConfirm}
          handleClose={() => setOpenDialogConfirm(false)}
          action={() => {
            history.go(-1);
            setOpenDialogConfirm(false);
          }}
          title="Chưa chọn sản phẩm"
          text="Bạn vẫn chưa chọn sản phẩm nào để mua"
          labelButton="Quay lại"
          notCancel
        />
      )}
      {openDialog && (
        <DialogBlockRegister
          title="Cảm ơn bạn vì đã trải nghiệm hành trình mua sản phẩm trên EMSO - Mạng xã hội vì người Việt!"
          text={`Hiện tại, chúng tôi đang trong giai đoạn thử nghiệm hệ thống nhằm tối ưu trải nghiệm người dùng trước <br />
            thời điểm chính thức triển khai các hoạt động thương mại trên nền tảng. <br />
            Nếu bạn là người bán hàng, vui lòng Mở gian hàng và bắt đầu có thể đẩy sản phẩm lên để chuẩn bị khai  <br />
            trương gian hàng tại EMSO. <br />
            Nếu bạn là người mua, rất mong bạn sớm quay trở lại mua sản phẩm, để sớm có được những ưu đãi <br />
            tuyệt vời nhất, để cùng xây dựng nên một nền tảng Thương mại điện tử của người Việt và vì người Việt! <br /><br />
            Với mục tiêu <strong>Hời cho người mua - Lợi cho người bán</strong>, chúng tôi tin tưởng sẽ là nền tảng Thương mại  <br />
            điện tử mang lại nhiều giá trị lợi ích nhất cho người tiêu dùng Việt Nam`}
          open={openDialog}
          handleClose={() => setOpenDialog(false)}
          icon={[Emso, logo]}
        />
      )}
      {openDialogCUAddress && (
        <DialogCUAddress
          open={openDialogCUAddress}
          handleClose={() => {
            setOpenDialogCUAddress(null);
          }}
          setOpen={setOpenDialogCUAddress}
          listAddress={listAddress}
          setListAddress={setListAddress}
          chooseAddress={chooseAddress}
          setChooseAddress={setChooseAddress}
          getListAddress={getListAddress}
        />
      )}
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
      {anchorEl && (
        <ButtonPopper
          id={id}
          open={open}
          anchorEl={anchorEl}
          setAnchorEl={setAnchorEl}
          rowSelected={rowSelected}
          listCartSelected={listCartSelected}
          setListCartSelected={setListCartSelected}
        />
      )}
      {isOpenDialogTransport && (
        <DialogTransport
          open={isOpenDialogTransport}
          setOpen={setIsOpenDialogTransport}
          handleClose={() =>
            setIsOpenDialogTransport({
              open: false,
              lead_time: null,
              shipping_fee: null
            })
          }
        />
      )}
      {openDialogVouchersEmso && (
        <DialogVouchersEmso
          listCartSelected={listCartSelected}
          rowSelected={rowSelected}
          open={openDialogVouchersEmso}
          setOpen={setOpenDialogVouchersEmso}
          setListCartSelected={setListCartSelected}
          setVouchersSelected={setVouchersSelected}
          vouchersSelected={vouchersSelected}
          emsoVoucherList={emsoVoucherList}
          setEmsoVoucherList={setEmsoVoucherList}
          emsoShippingVoucherList={emsoShippingVoucherList}
          setEmsoShippingVoucherList={setEmsoShippingVoucherList}
          voucherLoading={voucherLoading}
          isShowAll={isShowAll}
          setIsShowAll={setIsShowAll}
          getTotalPricePayload={getTotalPricePayload}
          setTotalPrice={setTotalPrice}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          getEmsoVouchersList={getEmsoVouchersList}
          setValueVouchersEmso={setValueVouchersEmso}
          valueVouchersEmso={valueVouchersEmso}
          cartItems={cartItems}
          shipping_method_id={labelSelected}
        />
      )}
      {openDialogBackToCart && (
        <DialogBackToCart
          open={openDialogBackToCart}
          setOpen={setOpenDialogBackToCart}
        />
      )}
    </Box>
  );
};

export default MarketplaceCheckout;
