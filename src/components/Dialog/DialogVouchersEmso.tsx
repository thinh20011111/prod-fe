import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  CircularProgress,
  Divider,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Stack
} from '@mui/material';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import InputText from '../Input/SocialInput/InputText';
import {
  convertISO8086toLDate,
  convertISOToFormattedDate
} from 'src/common/string';
import { convertDiscountMoney } from 'src/helpers/string';
import { makeStyles } from '@mui/styles';
import { buttonColor, lineClamp } from 'src/constants/styles';
import { totalPriceInCheckoutApi } from 'src/apis/socialMarketplace.api';
import { formatNumberToKOrM } from 'src/helpers/convertNumberToMoney';
import Voucher from 'src/pages/Marketplaces/MarketComponents/Voucher';
import noProduct from 'src/assets/images/marketPlace/box.png';

const useStyles = makeStyles((theme: any) => ({
  loading: {
    width: '100%',
    height: '20vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  wrapShowMore: {
    textAlign: 'center',
    margin: '10px 0',
    cursor: 'pointer'
  },
  containerVoucher: {
    display: 'flex',
    height: '120px',
    border: theme.palette.border.light,
    borderLeft: 0,
    position: 'relative',
    boxShadow: '4px 4px 6px 1px rgba(0, 0, 0, 0.2)'
  },
  blockLeft: {
    width: '150px',
    background: `repeating-linear-gradient(#c4c4c4, #c4c4c4 0px, transparent 0, transparent 0px, #c4c4c4 0px, #c4c4c4 0px) 0/0px 100% no-repeat, radial-gradient(circle at 0 7px, transparent, transparent 5px, #c4c4c4 0, #c4c4c4 6px, currentColor 0) 0px 0/100% 20px repeat-y`,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    gap: 10,
    cursor: 'pointer'
  },
  blockRight: {
    padding: '10px',
    width: '220px',
    display: 'flex',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  lineClamp: {
    ...(lineClamp(2) as any)
  },
  tittleVoucher: {
    fontSize: '12px !important',
    fontWeight: '500 !important',
    ...(lineClamp(1) as any),
    color: '#fff'
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

function BootstrapDialogTitle(props: DialogTitleProps) {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other} align="center">
      {children}
    </DialogTitle>
  );
}

export default function DialogVouchersEmso(props) {
  const {
    open,
    setOpen,
    vouchersSelected,
    setVouchersSelected,
    emsoVoucherList,
    setEmsoVoucherList,
    emsoShippingVoucherList,
    setEmsoShippingVoucherList,
    voucherLoading,
    isShowAll,
    setIsShowAll,
    getTotalPricePayload,
    setTotalPrice,
    setNoti,
    setOpenSnackbar,
    getEmsoVouchersList,
    setValueVouchersEmso,
    valueVouchersEmso,
    cartItems,
    shipping_method_id
  } = props;

  const theme: any = useTheme();
  const classes = useStyles();
  const [vouchersChanged, setVouchersChanged] =
    React.useState<any>(vouchersSelected);

  const handleShowAll = type => {
    if (type === 'shippingVoucher') {
      setIsShowAll(el => ({ ...el, shippingVoucher: true }));
    } else {
      setIsShowAll(el => ({ ...el, emsoVoucher: true }));
    }
  };

  let sliceEmsoVoucherList = isShowAll?.emsoVoucher
    ? emsoVoucherList
    : emsoVoucherList?.slice(0, 2);
  let sliceEmsoShippingVoucherList = isShowAll?.shippingVoucher
    ? emsoShippingVoucherList
    : emsoShippingVoucherList?.slice(0, 2);

  const handleClose = () => {
    setOpen(false);
  };

  const getTotalPayments = async params => {
    try {
      const res = await totalPriceInCheckoutApi(params);
      if (res.status === 200) {
        setVouchersSelected(vouchersChanged);
        setTotalPrice(res?.data);
      } else {
        setNoti({
          code: 400,
          message: 'Mã giảm giá của emso không hợp lệ'
        });
        setOpenSnackbar(true);
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Mã giảm giá của emso không hợp lệ'
      });
      setOpenSnackbar(true);
    }
  };

  const handleSelectedVouchers = () => {
    getTotalPayments({
      ...getTotalPricePayload,
      order: {
        ...getTotalPricePayload?.order,
        shipping_voucher_id: vouchersChanged?.shippingVoucher?.id,
        emso_voucher_id: vouchersChanged?.emsoVoucher?.id
      }
    });
    handleClose();
  };

  const handleSearchVoucher = () => {
    getEmsoVouchersList({
      q: valueVouchersEmso ? valueVouchersEmso : null,
      shipping_method_id: shipping_method_id,
      items: cartItems
    });
  };

  const handleChangeVoucher = (event: React.ChangeEvent<HTMLInputElement>) => {
    const voucher = emsoVoucherList?.find(el => el.code === event.target.value);
    setVouchersChanged(el => ({ ...el, emsoVoucher: voucher }));
  };

  const handleChangeShippingVoucher = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const voucher = emsoShippingVoucherList?.find(
      el => el.code === event.target.value
    );
    setVouchersChanged(el => ({ ...el, shippingVoucher: voucher }));
  };

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        maxWidth="sm"
        open={open}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          Chọn Emso Voucher
        </BootstrapDialogTitle>
        <Divider />
        <DialogContent
          dividers
          sx={{ height: '500px', overflow: 'auto', width: '470px' }}
          className="boxScrollStyle"
        >
          <Grid
            container
            spacing={1}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ padding: '10px 0' }}
          >
            <Grid item xs={9}>
              <InputText
                action={value => setValueVouchersEmso(value)}
                value={valueVouchersEmso}
                placeholder="Mã Emso Voucher"
                style={{ width: '100%' }}
              />
            </Grid>
            <Grid item xs={3} container justifyContent="right">
              <ButtonInherit action={handleSearchVoucher} label="Áp dụng" />
            </Grid>
          </Grid>

          <Box>
            <Typography fontSize={16}>Mã miễn phí vận chuyển</Typography>
            <Typography fontSize={14} color="#8e8e8e">
              Có thể chọn 1 Voucher
            </Typography>
            {/* Map list voucher Emso */}
            <Box sx={{ width: '100%', marginTop: '10px' }}>
              {voucherLoading ? (
                <Box className={classes.loading}>
                  <CircularProgress size={20} />
                </Box>
              ) : emsoShippingVoucherList.length > 0 ? (
                <>
                  <RadioGroup
                    aria-labelledby="demo-radio-buttons-group-label"
                    name="shipping-voucher-group"
                    defaultValue={vouchersSelected?.shippingVoucher?.code}
                  >
                    {sliceEmsoShippingVoucherList?.map(item => (
                      <FormControlLabel
                        value={item.code}
                        disabled={
                          item.is_apply !== true ||
                          !item?.voucher_relationships.saved_voucher
                        } // Vì data trả ra 2 data type là boolean và string
                        sx={{ marginBottom: '10px' }}
                        onClick={(e: any) => handleChangeShippingVoucher(e)}
                        control={
                          <Radio
                            sx={{
                              '&.Mui-checked': {
                                color: buttonColor.newBackgroundColor
                              }
                            }}
                          />
                        }
                        key={item.id}
                        label={
                          <>
                            <Voucher
                              listVoucher={emsoShippingVoucherList}
                              setListVoucher={setEmsoShippingVoucherList}
                              voucher={item}
                              styleContainerVoucher={{
                                height: '140px',
                                width: '375px'
                              }}
                            />
                            <Typography fontSize={14} sx={{ color: 'red' }}>
                              {item?.is_apply}
                            </Typography>
                          </>
                        }
                      />
                    ))}
                  </RadioGroup>
                  {!isShowAll?.shippingVoucher &&
                    emsoShippingVoucherList?.length > 2 && (
                      <Box
                        className={classes.wrapShowMore}
                        onClick={() => handleShowAll('shippingVoucher')}
                      >
                        <Typography fontSize={16}>
                          xem thêm{' '}
                          <i
                            style={{ fontWeight: 400 }}
                            className="fas fa-angle-down"
                          ></i>
                        </Typography>
                      </Box>
                    )}
                </>
              ) : (
                <Stack mt={4} alignItems="center">
                  <img
                    src={noProduct}
                    alt="noProduct"
                    width={100}
                    height="auto"
                  />
                  <Typography sx={{ padding: '20px 0px', color: '#ccc' }}>
                    Chưa có mã miễn phí vận chuyển nào của EMSO Shop
                  </Typography>
                </Stack>
              )}
            </Box>
          </Box>
          <Box>
            <Typography fontSize={16}>Mã Giảm giá</Typography>
            <Typography fontSize={14} color="#8e8e8e">
              Có thể chọn 1 Voucher
            </Typography>
            {/* Map list voucher Emso */}
            <Box sx={{ width: '100%', marginTop: '10px' }}>
              {voucherLoading ? (
                <Box className={classes.loading}>
                  <CircularProgress size={20} />
                </Box>
              ) : emsoVoucherList.length > 0 ? (
                <>
                  <RadioGroup
                    aria-labelledby="price-vouchers-label"
                    name="price-vouchers"
                    defaultValue={vouchersSelected?.emsoVoucher?.code}
                  >
                    {sliceEmsoVoucherList?.map(item => (
                      <FormControlLabel
                        value={item.code}
                        key={item.id}
                        sx={{ marginBottom: '10px' }}
                        disabled={
                          item.is_apply !== true ||
                          !item?.voucher_relationships.saved_voucher
                        } // Vì data trả ra 2 data type là boolean và string
                        onClick={(e: any) => handleChangeVoucher(e)}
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
                          <>
                            <Voucher
                              listVoucher={emsoVoucherList}
                              setListVoucher={setEmsoVoucherList}
                              voucher={item}
                              styleContainerVoucher={{
                                height: '140px',
                                width: '375px'
                              }}
                            />
                            <Typography fontSize={14} sx={{ color: 'red' }}>
                              {item?.is_apply}
                            </Typography>
                          </>
                        }
                      />
                    ))}
                  </RadioGroup>
                  {!isShowAll?.emsoVoucher && emsoVoucherList?.length > 2 && (
                    <Box
                      className={classes.wrapShowMore}
                      onClick={() => handleShowAll('emsoVoucher')}
                    >
                      <Typography fontSize={16}>
                        xem thêm{' '}
                        <i
                          style={{ fontWeight: 400 }}
                          className="fas fa-angle-down"
                        ></i>
                      </Typography>
                    </Box>
                  )}
                </>
              ) : (
                <Stack mt={4} alignItems="center">
                  <img
                    src={noProduct}
                    alt="noProduct"
                    width={100}
                    height="auto"
                  />
                  <Typography sx={{ padding: '20px 0px', color: '#ccc' }}>
                    Chưa có mã giảm giá nào của EMSO Shop
                  </Typography>
                </Stack>
              )}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <ButtonInherit label="Hủy" action={handleClose} />
          <ButtonInherit
            style={{
              backgroundColor: buttonColor.newBackgroundColor,
              color: '#fff'
            }}
            label="Lưu"
            action={handleSelectedVouchers}
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
