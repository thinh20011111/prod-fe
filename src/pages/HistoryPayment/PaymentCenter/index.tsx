import { Alert, Avatar, Box, Divider, Grid, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { createStyles, makeStyles } from '@mui/styles';
import CurrencyTextField from '@unicef/material-ui-currency-textfield';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import { getBalance } from 'src/apis/socialPayment.api';
import iconCoin from 'src/assets/images/icon-coin.svg';
import { handlePrice } from 'src/helpers/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirmClose from 'src/components/Dialog/DialogConfirmDelete';
import DialogPayment from 'src/components/Dialog/DialogPayment';
import DialogPaymentDetail from 'src/components/Dialog/DialogPaymentDetail';
import DialogRechargeCoin from 'src/components/Dialog/DialogRechargeCoin';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import { discountData } from 'src/constants/common';
import { PATHS } from 'src/constants/paths';
import { buttonColor } from 'src/constants/styles';
import { handleNumber } from 'src/helpers/string';
import useWindowDimensions from 'src/hooks/useSizeScreen';
import AccountBanks from './AccountBanks';
import HistoryPayment from './HistoryPayment';
import { loginPayment } from 'src/store/action/socialPaymentAction';
import PaymentComponent from './PaymentComponent';
import iconVNPay from 'src/assets/images/marketPlace/iconVNPay.jpg';
import iconVTCPay from 'src/assets/images/marketPlace/iconVTCPay.jpg';
import HistoryPaymentMoney from './HistoryPaymentMoney';
const useStyles = makeStyles((theme: any) =>
  createStyles({
    root: {
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      marginLeft: '30px'
    },

    textBold: {
      fontSize: '20px !important',
      fontWeight: '700 !important',
      color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
    },

    methodPayment: {
      width: '400px',
      height: 'auto',
      backgroundColor: theme.palette.mode === 'dark' ? '#4D4D4D' : '#fff',
      padding: '10px 20px',
      marginLeft: '15px',
      borderRadius: '10px'
    },
    buttonAdd: {
      display: 'block !important',
      width: '100%',
      height: '40px',
      textAlign: 'left',
      fontSize: '15px !important',
      fontWeight: 'normal !important',
      padding: '0px !important',
      marginTop: '10px !important',
      '&:hover': {
        backgroundColor:
          theme.palette.mode === 'dark' ? '#4d4d4d' : '#ebebeb !important'
      },
      color:
        theme.palette.mode === 'dark' ? '#fff !important' : '#4599ff !important'
    },
    surplusPayment: {
      width: '400px',
      height: 'auto',
      backgroundColor: theme.palette.mode === 'dark' ? '#4D4D4D' : '#fff',
      padding: '10px 20px',
      marginBottom: '20px',
      marginLeft: '15px',
      borderRadius: '10px'
    },
    ecointPayment: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    titleEcoint: {
      fontSize: '16px !important',
      fontWeight: '600 !important',
      color: theme.palette.mode === 'dark' ? '#fff ' : '#050505'
    },
    alertPayment: {
      paddingLeft: '4px !important',
      '& .MuiAlert-icon': {
        'padding-right': '5px',
        margin: '0px'
      }
    },
    boxCoin: {
      maxWidth: '1100px',
      width: '100%',
      maxHeight: '600px',
      height: '100%',
      backgroundColor: theme.palette.background.primary,
      borderRadius: '4px',
      padding: '10px 20px'
    },
    refundPayment: {
      width: '100%',
      maxHeight: '600px',
      height: '100%',
      backgroundColor: theme.palette.background.primary,
      borderRadius: '4px'
    },
    topCoin: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    infoUser: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      maxWidth: '250px',
      width: '100%',
      marginTop: '20px',
      padding: '10px',
      backgroundColor: 'rgba(22, 24, 35, .03)',
      borderRadius: '4px'
    },
    avatarImage: {
      width: '50px !important',
      height: '50px !important'
    },
    itemFlex: {
      display: 'flex',
      alignItems: 'center'
    },
    numberPrice: {
      paddingLeft: '20px',
      fontWeight: '500 !important',
      color: theme.palette.mode === 'dark' ? '#fff' : 'rgb(35 40 47 / 44%)'
    },
    allPrice: {
      maxWidth: '240px',
      width: '100%',
      height: '100px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      textAlign: 'center',
      marginTop: '24px',
      padding: '18px',
      cursor: 'pointer'
    },
    textBoldPrice: {
      fontSize: '18px !important',
      fontWeight: 'bold !important',
      paddingLeft: '10px'
    },
    titleEcoinOptions: {
      fontSize: '22px !important',
      fontWeight: 'bold !important',
      color: theme.palette.mode === 'dark' ? '#fff' : '#000'
    },
    styleValidate: {
      fontSize: '14px !important',
      fontWeight: 'bold !important',
      color: '#F44336'
    },
    styleInput: {
      '& .MuiInputBase-input ': {
        textAlign: 'start',
        fontSize: '22px !important',
        fontWeight: 'bold !important',
        color: theme.palette.text.customColor
      }
    },
    boxReturnPayment: {
      backgroundColor: theme.palette.background.primary,
      maxHeight: '500px'
    },
    watingPayment: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#673AB7',
      borderTopLeftRadius: '4px',
      borderTopRightRadius: '4px'
    },
    boxInfo: {
      padding: '60px 20px 0px',
      backgroundColor: theme.palette.background.primary,
      maxHeight: '352px',
      height: '100%'
    },
    itemBoxInfo: {
      backgroundColor: theme.palette.background.secondary,
      borderRadius: '4px',
      padding: '20px'
    },
    loadingPayment: {
      width: '20px !important',
      height: '20px !important',
      marginRight: '10px'
    },
    loadingPaymentInfo: {
      display: 'block !important',
      margin: '20px auto',
      width: '32px !important',
      height: '32px !important'
    },
    titleReturn: {
      color: '#fff',
      fontSize: '18px !important'
    }
  })
);
const PaymentCenter = () => {
  const match: any = useRouteMatch();
  const history = useHistory();
  const dispatch = useDispatch();
  const theme = useTheme();
  const classes = useStyles();
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const statusLoginPayment = useSelector(
    (state: any) => state.paymentReducer.status
  );
  const [balance, setBalance] = useState<any>('');
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );
  const [exchangeSelected, setExchangeSelected] = React.useState<any>(
    discountData[0]
  );
  const [openDialogPaymentDetail, setOpenDialogPaymentDetail] =
    useState<any>(false);
  const [openDialogClose, setOpenDialogClose] = useState<any>(false);
  const [openInput, setOpenInput] = useState<any>(false);
  const [openDialogRecharge, setOpenDialogRecharge] = useState<any>(false);
  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();
  const statusPayment = query.get('status');
  const orderId = query.get('order_id');
  const { width } = useWindowDimensions();

  const listEcoins = [
    {
      id: 1,
      ecoin: '70',
      subcoin: '19100'
    },
    {
      id: 2,
      ecoin: '350',
      subcoin: '95500'
    },
    {
      id: 3,
      ecoin: '700',
      subcoin: '191000'
    },
    {
      id: 4,
      ecoin: '1400',
      subcoin: '382000'
    },
    {
      id: 5,
      ecoin: '3500',
      subcoin: '955000'
    },
    {
      id: 6,
      ecoin: '7000',
      subcoin: '1910000'
    },
    {
      id: 7,
      ecoin: '17500',
      subcoin: '4775000'
    },
    {
      id: 8,
      ecoin: '',
      subcoin: '',
      type: 'options_coint'
    }
  ];
  const [ecoinSelected, setEcoinSelected] = useState<any>(listEcoins[0]);

  const getBalanceUser = async () => {
    let res = await getBalance();
    if (res.status === 200) {
      setBalance(() => res.data);
    }
  };

  useEffect(() => {
    if (meInfo?.id) {
      getBalanceUser();
    }
  }, [meInfo?.id]);

  React.useEffect(() => {
    return () => {
      dispatch(loginPayment('faild'));
    };
  }, []);

  const renderBoxCoin = price => {
    return (
      <>
        <Grid
          item
          xs={3}
          sx={{
            flexDirection: 'column',
            padding: '0px !important'
          }}
        >
          <Box
            className={classes.allPrice}
            onClick={() => {
              if (price?.type !== 'options_coint') {
                setEcoinSelected(price);
                setOpenInput(false);
              } else {
                setOpenInput(true);
                setEcoinSelected(price);
              }
            }}
            sx={{
              border:
                price?.id === ecoinSelected?.id
                  ? '2px solid #FFC107'
                  : '1px solid #ccc'
            }}
          >
            <Box className={classes.itemFlex} sx={{ justifyContent: 'center' }}>
              <SocialCutImage
                image={iconCoin}
                item={{
                  positionX: 0,
                  positionY: 3
                }}
                zoom={0.8}
                style={{
                  height: '41px',
                  width: '41px'
                }}
              />
              {openInput && price.type === 'options_coint' ? (
                <CurrencyTextField
                  currencySymbol=""
                  decimalCharacter=","
                  digitGroupSeparator="."
                  value={ecoinSelected?.ecoin}
                  onChange={(event, value) =>
                    setEcoinSelected({
                      id: price.id,
                      ecoin: value,
                      subcoin: value * 271
                    })
                  }
                  className={classes.styleInput}
                />
              ) : (
                <Typography className={classes.titleEcoinOptions}>
                  {price.ecoin > 0 ? handleNumber(price.ecoin) : 'Tùy chỉnh'}
                </Typography>
              )}
            </Box>
            <Typography className={classes.numberPrice}>
              {price.subcoin > 0 ? (
                handlePrice(price.subcoin)
              ) : ecoinSelected?.subcoin &&
                price.type === 'options_coint' &&
                openInput &&
                Number(ecoinSelected?.ecoin) <= 2500000 &&
                Number(ecoinSelected?.ecoin) >= 70 ? (
                handlePrice(ecoinSelected?.subcoin)
              ) : Number(ecoinSelected?.ecoin) < 70 ? (
                <Typography className={classes.styleValidate}>
                  Tối thiểu: 70
                </Typography>
              ) : Number(ecoinSelected?.ecoin) > 2500000 ? (
                <Typography className={classes.styleValidate}>
                  Tối đa: 2.500.000
                </Typography>
              ) : openInput && !ecoinSelected?.ecoin ? (
                '30-2.500.000'
              ) : (
                'Hỗ trợ số lượng lớn'
              )}
            </Typography>
          </Box>
        </Grid>
      </>
    );
  };

  const renderMethodPayload = () => {
    return (
      <Box sx={{ margin: '0 auto' }}>
        <Box className={classes.surplusPayment}>
          <Typography className={classes.textBold}>Số dư</Typography>
          <Box className={classes.ecointPayment}>
            <Box className={classes.ecointPayment}>
              <SocialCutImage
                image={iconCoin}
                item={{
                  positionX: 0,
                  positionY: 2
                }}
                zoom={1.5}
                style={{
                  height: '41px',
                  width: '41px'
                }}
              />
              <Typography className={classes.titleEcoint}>E-XU Emso</Typography>
            </Box>
            <Box className={classes.ecointPayment}>
              <Typography className={classes.titleEcoint}>
                {balance?.balance >= 0 ? handleNumber(balance?.balance) : null}
              </Typography>
              <SocialCutImage
                image={iconCoin}
                item={{
                  positionX: 0,
                  positionY: 3
                }}
                zoom={0.8}
                style={{
                  height: '41px',
                  width: '41px'
                }}
              />
            </Box>
          </Box>
          <Box>
            {balance?.balance === 0 ? (
              <Box sx={{ marginBottom: '20px' }}>
                <div
                  className={classes.ecointPayment}
                  style={{
                    justifyContent: 'initial',
                    paddingLeft: '5px'
                  }}
                >
                  <i
                    className="fa-sharp fa-solid fa-do-not-enter"
                    style={{ color: '#D33115' }}
                  ></i>
                  <Typography
                    className={classes.textBold}
                    sx={{ paddingLeft: '10px' }}
                  >
                    Thông báo
                  </Typography>
                </div>
                <Alert severity="error" className={classes.alertPayment}>
                  Số dư của bạn không đủ điều kiện để thực hiện chức năng thanh
                  toán.Vui lòng nạp thêm E-XU!
                </Alert>
              </Box>
            ) : null}
            <ButtonInherit
              label="Nạp E-XU"
              style={{
                color: '#e7f3ff',
                backgroundColor: buttonColor.backgroundColor
              }}
              fullWidth={true}
              action={() => history.push('/emso_payment/payment_coin/')}
            />
          </Box>
        </Box>
      </Box>
    );
  };

  const renderPaymentCenter = () => {
    switch (match.path) {
      case PATHS.PAYMENT_MONEY:
        return (
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              flexDirection: width > 1400 ? 'inherit' : 'column'
            }}
          >
            <HistoryPaymentMoney type="home_payment" />
          </Box>
        );
      case PATHS.PAYMENT:
        return (
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              flexDirection: width > 1400 ? 'inherit' : 'column'
            }}
          >
            <HistoryPayment type="home_payment" />
            {match.path === PATHS.PAYMENT && renderMethodPayload()}
            {anchorEl && (
              <DialogPayment
                anchorEl={anchorEl}
                handleClosePayment={() => {
                  setAnchorEl(null);
                }}
                discountData={discountData}
                exchangeSelected={exchangeSelected}
                setExchangeSelected={setExchangeSelected}
                setOpenDialogPaymentDetail={setOpenDialogPaymentDetail}
                type="history_payment"
              />
            )}
            {openDialogPaymentDetail && (
              <DialogPaymentDetail
                open={openDialogPaymentDetail}
                setOpenDialogPaymentDetail={setOpenDialogPaymentDetail}
                handleClose={() => setOpenDialogClose(true)}
                exchangeSelected={exchangeSelected}
                setOpenSnackbar={setOpenSnackbar}
                setNoti={setNoti}
                setBalance={setBalance}
              />
            )}
            <DialogConfirmClose
              title="Thoát khỏi phần thanh toán?"
              text="Nếu thoát, bạn sẽ mất hết những gì đã thực hiện"
              open={openDialogClose}
              handleClose={() => setOpenDialogClose(false)}
              action={() => setOpenDialogPaymentDetail(false)}
              labelButton="Thoát"
            />
            {openSnackbar && (
              <SnackbarNotification
                open={openSnackbar}
                setOpen={setOpenSnackbar}
                code={noti?.code}
                message={noti?.message}
              />
            )}
          </Box>
        );

      case PATHS.PAYMENT_HISTORY: {
        return (
          <Box className={classes.refundPayment}>
            <PaymentComponent typePayment="merchant_payment" />
          </Box>
        );
      }
      case PATHS.PAYMENT_COIN: {
        return (
          <Box className={classes.boxCoin}>
            <Grid className={classes.topCoin}>
              <Typography sx={{ fontSize: '24px', fontWeight: 'bold' }}>
                Nhận Xu
              </Typography>
              <ButtonInherit
                label="Xem lịch sử giao dịch"
                style={{
                  backgroundColor: 'transparent',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#333',
                  fontWeight: 'bold !important'
                }}
                textColor="#fff"
                action={() => history.push('/emso_payment/home')}
              />
            </Grid>
            <Box className={classes.infoUser}>
              <Grid>
                <Avatar
                  alt="Remy Sharp"
                  src={meInfo?.avatar_media?.preview_url}
                  className={classes.avatarImage}
                />
              </Grid>
              <Grid>
                <Typography sx={{ fontWeight: '500', paddingLeft: '8px' }}>
                  {meInfo?.display_name}
                </Typography>
                <Grid
                  className={classes.ecointPayment}
                  sx={{ justifyContent: 'start' }}
                >
                  <SocialCutImage
                    image={iconCoin}
                    item={{
                      positionX: 0,
                      positionY: 3
                    }}
                    zoom={0.8}
                    style={{
                      height: '41px',
                      width: '41px'
                    }}
                  />
                  <Typography className={classes.titleEcoint}>
                    {balance?.balance >= 0
                      ? handleNumber(balance?.balance / 1000)
                      : null}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
            <Box>
              <Typography
                className={classes.itemFlex}
                sx={{ fontSize: '18px', fontWeight: 'bold' }}
              >
                Nạp Xu:
                <Typography
                  className={classes.textBoldPrice}
                  sx={{ color: '#F44336' }}
                >
                  Tiết kiệm tới 24% so với mua hàng trong ứng dụng
                </Typography>
              </Typography>
              <Grid
                container
                sx={{ margin: '0px', width: '100%' }}
                spacing={12}
              >
                {listEcoins?.map((item: any, index) => renderBoxCoin(item))}
              </Grid>
            </Box>
            <Grid className={classes.itemFlex} sx={{ marginTop: '10px' }}>
              <Typography>Phương thức thanh toán</Typography>
              <Avatar
                alt="VNPay"
                src={iconVNPay}
                sx={{
                  height: '40px',
                  borderRadius: 'unset',
                  marginLeft: '10px'
                }}
              />
              <Avatar
                alt="VTCPay"
                src={iconVTCPay}
                sx={{
                  height: '40px',
                  borderRadius: 'unset',
                  marginLeft: '10px'
                }}
              />
            </Grid>
            <Typography sx={{ marginTop: '10px' }} className={classes.itemFlex}>
              Tổng
              <Typography sx={{ marginLeft: '8px', fontWeight: 'bold' }}>
                {handlePrice(ecoinSelected?.subcoin)}
              </Typography>
            </Typography>
            <ButtonInherit
              label="Nạp E-XU"
              style={{
                margin: '20px 0px 4px',
                width: '200px',
                backgroundColor:
                  Number(ecoinSelected?.ecoin) < 70 ||
                  Number(ecoinSelected?.ecoin) > 2500000
                    ? '#ccc'
                    : buttonColor.backgroundColor,
                color: '#fff'
              }}
              action={() => {
                setOpenDialogRecharge(true);
              }}
              disabled={Number(ecoinSelected?.ecoin) < 70 ? true : false}
            />
          </Box>
        );
      }
      case PATHS.PAYMENT_BUY:
      case PATHS.PAYMENT_VTV_PAY: {
        return (
          <Box className={classes.boxReturnPayment}>
            <Box
              className={classes.watingPayment}
              sx={{
                display: 'block',
                padding: '12px 170px'
              }}
            >
              <Typography className={classes.titleReturn}>
                Thông tin thanh toán
              </Typography>
            </Box>
            <>
              <Box
                className={classes.itemFlex}
                sx={{
                  justifyContent: 'space-between',
                  padding: '20px',
                  backgroundColor: 'background.primary'
                }}
              >
                <Box className={classes.itemFlex}>
                  <Grid>
                    <Avatar
                      alt="Remy Sharp"
                      src={meInfo?.avatar_media?.preview_url}
                      className={classes.avatarImage}
                    />
                  </Grid>
                  <Grid sx={{ marginLeft: '10px' }}>
                    <Typography
                      sx={{ fontSize: '16px !important' }}
                      className={classes.textBold}
                    >
                      {meInfo?.display_name}
                    </Typography>
                    <Grid
                      className={classes.ecointPayment}
                      sx={{ justifyContent: 'start' }}
                    >
                      <SocialCutImage
                        image={iconCoin}
                        item={{
                          positionX: 0,
                          positionY: 3
                        }}
                        zoom={0.8}
                        style={{
                          height: '41px',
                          width: '41px'
                        }}
                      />
                      <Typography className={classes.titleEcoint}>
                        {balance?.balance >= 0
                          ? handleNumber(balance?.balance / 1000)
                          : null}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Box>
              <Divider />
              <Box className={classes.boxInfo}>
                <Box className={classes.itemBoxInfo}>
                  <div style={{ textAlign: 'center' }}>
                    <i
                      className={
                        statusPayment === 'success'
                          ? 'fa-light fa-circle-check'
                          : 'fa-light fa-circle-xmark'
                      }
                      style={{
                        fontSize: '50px',
                        color:
                          statusPayment === 'success' ? '#4CAF50' : '#D0021B'
                      }}
                    ></i>
                    <div style={{ margin: '14px 0px' }}>
                      <Typography className={classes.textBold}>
                        {statusPayment === 'success'
                          ? ' Thanh toán thành công!'
                          : 'Thanh toán thất bại!'}
                      </Typography>
                      <Typography
                        sx={{ marginTop: '10px' }}
                        color="text.secondary"
                      >
                        {statusPayment === 'success'
                          ? orderId
                            ? `Thanh toán đơn hàng #${orderId} thành công.`
                            : 'Tài khoản của bạn đã được nạp thành công.'
                          : 'Vui lòng thử lại sau.'}
                      </Typography>
                    </div>
                    <ButtonInherit
                      label={orderId ? 'Đi đến Đơn mua' : 'Quay lại trang chủ'}
                      style={{
                        borderRadius: '20px',
                        backgroundColor: buttonColor.backgroundColor,
                        color: '#fff'
                      }}
                      action={() => {
                        if (orderId) {
                          history.push('/products/past');
                        } else {
                          history.push('/');
                        }
                      }}
                    />
                  </div>
                </Box>
              </Box>
            </>
          </Box>
        );
      }
      case PATHS.PAYMENT_BANK: {
        return <AccountBanks />;
      }
    }
  };
  return (
    <div className={classes.root}>
      {statusLoginPayment ? renderPaymentCenter() : null}
      {openDialogRecharge && (
        <DialogRechargeCoin
          open={openDialogRecharge}
          setOpen={setOpenDialogRecharge}
          handleClose={() => setOpenDialogRecharge(false)}
          meInfo={meInfo}
          ecoinSelected={ecoinSelected}
        />
      )}
    </div>
  );
};
export default PaymentCenter;
