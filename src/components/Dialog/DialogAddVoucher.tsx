import {
  Box,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Skeleton,
  Stack,
  TextField
} from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Typography from '@mui/material/Typography';
import { styled, useTheme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { totalPriceInCartApi } from 'src/apis/socialMarketplace.api';
import noProduct from 'src/assets/images/marketPlace/box.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, lineClamp } from 'src/constants/styles';
import Voucher from 'src/pages/Marketplaces/MarketComponents/Voucher';
import { updateListVoucher } from 'src/store/action/socialProductAction';
import useNoScrollBody from 'src/hooks/useNoScrollBody';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

const useStyles = makeStyles((theme: any) => ({
  loading: {
    width: '100%',
    height: '20vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },

  lineClamp: {
    ...(lineClamp(2) as any)
  },
  namePage: {
    margin: '20px 0',
    padding: '0 10px',
    textAlign: 'center',
    wordBreak: 'break-word'
  },
  blockChooseVoucher: {
    marginTop: '28px',
    maxHeight: '400px',
    width: '500px',
    overflow: 'auto',
    padding: '0 20px 0 10px'
  }
}));

const DialogAddVoucher = props => {
  const {
    open,
    handleClose,
    page,
    vouchers,
    setListVouchers,
    loading,
    getVouchers,
    voucherSelected,
    setVoucherSelected,
    setTotalPriceCart,
    listCartSelected,
    setNoti,
    setOpenSnackbar
  } = props;

  const theme = useTheme();
  const classes = useStyles();
  const [keywordVoucher, setKeywordVoucher] = useState<string>('');
  const dispatch = useDispatch();
  const [voucher, setVoucher] = useState<any>(
    voucherSelected?.find(el => el.pageId === page.page_id)?.voucher
  );
  const [selectedVoucher, setSelectedVoucher] = useState<string>('');
  useNoScrollBody(open);

  const cartsSelectedByPage = listCartSelected?.filter(
    el => el.page_id === page?.page_id
  );

  const handleSearchVoucher = () => {
    const params = {
      page: page,
      q: keywordVoucher ? keywordVoucher : null
    };
    getVouchers(params);
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter') {
      handleSearchVoucher();
    }
  };

  const handleTotalPriceInCart = async (listCartSelected, voucher) => {
    try {
      if (!Array.isArray(listCartSelected) || listCartSelected.length <= 0) {
        return;
      }
      const index = voucherSelected?.findIndex(
        el => el.pageId === page.page_id
      );
      let updatedItems: any = [];
      if (index !== -1) {
        updatedItems = voucherSelected?.map(item => {
          if (item.pageId === page.page_id) {
            return { ...item, voucher: voucher };
          }
          return item;
        });
      } else {
        updatedItems = [
          ...voucherSelected,
          { voucher: voucher, pageId: page.page_id }
        ];
      }

      const dataPostApi = listCartSelected.map(cart => ({
        page_id: cart.page_id,
        shop_voucher_id: updatedItems?.find(el => el.pageId === cart.page_id)
          ?.voucher.id,
        items: cart.items.map(item => ({
          product_variant_id: item.product_variant.id,
          quantity: item.quantity
        }))
      }));

      const res = await totalPriceInCartApi({
        order_items_attributes: dataPostApi,
        raise_exception: true
      });

      if (res.status === 200) {
        setTotalPriceCart(res.data);
        setVoucherSelected(updatedItems);
        dispatch(updateListVoucher({ voucher: voucher }));
      } else {
        setNoti({
          code: 400,
          message: 'Áp dụng mã giảm giá thất bại'
        });
        setOpenSnackbar(true);
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Áp dụng mã giảm giá thất bại'
      });
      setOpenSnackbar(true);
    } finally {
      handleClose();
    }
  };

  const handleAddVoucher = () => {
    handleTotalPriceInCart(listCartSelected, voucher);
  };

  const handleChangeVoucher = event => {
    const elSelected = vouchers?.find(el => el.code === event.target.value);
    setVoucher(elSelected);
  };
  const handleCheckedVoucher = code => {
    if (selectedVoucher === code) {
      setSelectedVoucher('');
      setVoucher('');
    } else {
      setSelectedVoucher(code);
    }
  };
  const renderCardVoucher = voucher => {
    return (
      <Grid item key={voucher.code}>
        <FormControlLabel
          value={voucher.code}
          disabled={
            !cartsSelectedByPage ||
            cartsSelectedByPage?.length <= 0 ||
            voucher?.is_apply !== true
          }
          control={
            <Radio
              checked={selectedVoucher === voucher.code}
              onClick={() => handleCheckedVoucher(voucher.code)}
              sx={{
                // color: buttonColor.newBackgroundColor,
                '&.Mui-checked': {
                  color: buttonColor.newBackgroundColor
                }
              }}
            />
          }
          label={
            <>
              <Voucher
                listVoucher={vouchers}
                setListVoucher={setListVouchers}
                voucher={voucher}
                styleContainerVoucher={{
                  height: '140px',
                  width: '420px'
                }}
              />
              {cartsSelectedByPage && cartsSelectedByPage?.length > 0 ? (
                voucher?.is_apply === true ? null : (
                  <Box sx={{ marginTop: '5px' }}>
                    <Typography fontSize={12} color={'red'}>
                      {voucher?.is_apply}
                    </Typography>
                  </Box>
                )
              ) : (
                <Box sx={{ marginTop: '5px' }}>
                  <Typography fontSize={12} color={'red'}>
                    Vui lòng chọn sản phẩm trong giỏ hàng để áp dụng voucher
                  </Typography>
                </Box>
              )}
            </>
          }
        />
      </Grid>
    );
  };
  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      maxWidth="md"
      open={open}
    >
      <DialogTitle
        id="customized-dialog-title"
        className={`${classes.lineClamp} ${classes.namePage}`}
      >
        {`${page.title} vouchers`}
      </DialogTitle>
      <DialogContent dividers>
        <Stack direction="row">
          <TextField
            size="small"
            id="voucherSearch"
            onChange={event => setKeywordVoucher(event.target.value)}
            fullWidth
            value={keywordVoucher}
            label="Nhập mã Voucher"
            onKeyDown={handleKeyDown}
            variant="outlined"
          />
          <ButtonInherit
            label={
              <Typography style={{ fontWeight: 500 }}>Tìm kiếm</Typography>
            }
            style={{
              width: '180px',
              margin: '0 10px',
              height: 'auto',
              backgroundColor: `${buttonColor.inheritBackground} !important`,
              color: '#1e1d1d'
            }}
            action={handleSearchVoucher}
          />
        </Stack>

        <Box className={`boxScrollStyle ${classes.blockChooseVoucher} `}>
          {loading ? (
            <Grid container spacing={2} direction="column">
              {Array.from({ length: 3 }, (_, index) => (
                <Grid item key={index}>
                  <Skeleton
                    variant="rectangular"
                    animation="wave"
                    width={420}
                    height={140}
                  />
                </Grid>
              ))}
            </Grid>
          ) : vouchers?.length > 0 ? (
            <RadioGroup
              onChange={event => handleChangeVoucher(event)}
              aria-labelledby="radio-buttons-voucher-label"
              defaultValue={
                voucherSelected?.find(el => el.pageId === page.page_id)?.voucher
                  ?.code
              }
              name="radio-vouchers"
            >
              <Grid
                container
                spacing={2}
                direction="column"
                justifyContent="center"
                alignItems="start"
              >
                {vouchers?.map(voucher => renderCardVoucher(voucher))}
              </Grid>
            </RadioGroup>
          ) : (
            <Stack alignItems="center" justifyContent="center" height="360px">
              <img src={noProduct} alt="noProduct" width={100} height="auto" />
              <Typography sx={{ padding: '20px 0px', color: '#ccc' }}>
                Chưa có mã giảm giá nào của Shop
              </Typography>
            </Stack>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <ButtonInherit
          label={<Typography style={{ fontWeight: 500 }}>Hủy</Typography>}
          style={{
            padding: '5px 35px',
            backgroundColor: `${buttonColor.inheritBackground} !important`,
            color: '#1e1d1d'
          }}
          action={handleClose}
        />
        <ButtonInherit
          label={<Typography style={{ fontWeight: 500 }}>Lưu</Typography>}
          style={{
            padding: '5px 35px',
            backgroundColor: `${buttonColor.newBackgroundColor} !important`,
            color: '#fff'
          }}
          action={handleAddVoucher}
        />
      </DialogActions>
    </BootstrapDialog>
  );
};

export default DialogAddVoucher;
