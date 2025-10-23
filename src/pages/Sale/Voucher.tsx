import {
  Box,
  Button,
  CardContent,
  CardMedia,
  Link,
  Typography
} from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { useHistory } from 'react-router-dom';
import { saveVoucherApi } from 'src/apis/socialMarketplace.api';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import { convertISO8086toLDate } from 'src/common/string';
import { lineClamp } from 'src/constants/styles';
import { convertMoneyToVietnameseDongString } from 'src/helpers/string';

import logoEmso from 'src/assets/images/logoEmso/logoEmso.png';

export default function Voucher(props) {
  const {
    title,
    timeActive,
    nameVoucher,
    type,
    saleOf,
    unlimited,
    voucher,
    getListVoucherSale
  } = props;
  const matches = useMediaQuery('(max-width:900px)');
  const theme: any = useTheme();
  const history = useHistory();

  const styleVoucher = makeStyles({
    freeShipBox: {
      display: 'flex',
      height: type === 'saleDouble' ? '340px' : '270px',
      border: '1px solid #C4C4C4',
      position: 'relative'
    },
    freeShipText: {
      width: type === 'saleDouble' ? '12rem' : '20rem',
      background: `repeating-linear-gradient(#c4c4c4, #c4c4c4 8px, transparent 0, transparent 28px, #c4c4c4 0, #c4c4c4 42px) 0/1px 100% no-repeat, radial-gradient(circle at 0 18px, transparent, transparent 10px, #c4c4c4 0, #c4c4c4 11px, currentColor 0) 1px 0/100% 42px repeat-y`,
      color:
        type === 'saleDouble' || type === 'sale'
          ? 'rgb(238, 77, 45)'
          : 'rgb(38, 170, 153)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      cursor: 'pointer',
      '& span': {
        color: '#fff',
        padding: '0px 20px',
        fontWeight: type === 'saleDouble' ? 'unset' : 500,
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: 2,
        fontSize: type === 'saleDouble' ? '1.5rem' : '2.8rem',
        wordBreak: type === 'saleDouble' ? 'break-word' : 'unset'
      },
      '& img': {
        width: type === 'saleDouble' ? '6.25rem' : '9.375rem',
        height: type === 'saleDouble' ? '6.25rem' : '9.375rem',
        margin: '0px 8px'
      }
    },
    checkFreeShip: {
      background: '#fff',
      display: 'flex',
      flexDirection: matches || type === 'saleDouble' ? 'column' : 'row',
      width: '100%',
      justifyContent: 'space-between'
    },
    BoxButton: {
      display: 'flex',
      justifyContent: 'start',
      alignItems: matches || type === 'saleDouble' ? 'start' : 'center',
      height: '100%'
    },
    lineClamp: {
      ...(lineClamp(2) as any)
    }
  });
  const classes = styleVoucher();

  const handleSavedVoucher = async voucher => {
    try {
      const res = await saveVoucherApi({
        voucher_code: voucher.code
      });

      if (res.status === 200) {
        getListVoucherSale();
      }
    } catch (error) {}
  };

  return (
    <Box className={classes.freeShipBox}>
      <Box
        className={classes.freeShipText}
        onClick={() => history.push(`/page/${voucher?.page?.id}/store`)}
      >
        <CardMedia
          component="img"
          alt="avatar-page"
          src={
            voucher?.page?.avatar_media?.show_url ??
            voucher?.page?.avatar_media?.preview_url ??
            voucher?.page?.avatar_media?.url ??
            voucher?.page
              ? avatarDefault
              : logoEmso
          }
          width="100px"
          sx={{
            width: '70px',
            height: '70px',
            borderRadius: '50px',
            border: theme.palette.background.light
          }}
        />
        <Typography component="span">{voucher?.page?.title}</Typography>
      </Box>
      <Box className={classes.checkFreeShip}>
        <Box
          sx={{
            padding: '0px 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            height: '100%'
          }}
        >
          <CardContent>
            <Typography fontSize={34} color="#ee4d2d" fontWeight={500}>
              Giảm{' '}
              {voucher?.discount_type === 'fix_amount'
                ? convertMoneyToVietnameseDongString(voucher?.amount)
                : `${voucher?.amount}%`}
            </Typography>

            <Typography
              className={classes.lineClamp}
              color="#d0011b"
              fontSize={22}
            >
              Đơn Tối Thiểu{' '}
              {convertMoneyToVietnameseDongString(
                voucher?.minimum_basket_price
              )}{' '}
              {voucher?.maximum_discount_price
                ? `Giảm tối đa ${voucher?.maximum_discount_price}`
                : null}
            </Typography>
            <Typography
              fontSize={22}
              color="rgba(0,0,0,.54)"
              className={classes.lineClamp}
            >
              Đã dùng{' '}
              {voucher?.usage_quantity
                ? (
                    (voucher?.used_count / voucher?.usage_quantity) *
                    100
                  ).toFixed(0)
                : 0}
              %, <span>HSD: {convertISO8086toLDate(voucher?.end_time)}</span>
            </Typography>
          </CardContent>
        </Box>{' '}
        <Box className={classes.BoxButton}>
          <Button
            sx={{
              whiteSpace: 'nowrap',
              width: type === 'saleDouble' ? '100%' : '210px',
              height: '77px',
              border: '3px solid #ee4d2d',
              color: '#ee4d2d',
              fontSize: '26px',
              margin: '15px 20px 0px 20px'
            }}
            onClick={() => handleSavedVoucher(voucher)}
            disabled={voucher?.voucher_relationships?.saved_voucher}
          >
            {voucher?.voucher_relationships?.saved_voucher ? 'Đã lưu' : 'Lưu'}
          </Button>
        </Box>
        <Box
          sx={{
            position: 'absolute',
            bottom: '1.25rem',
            right: '2.5rem'
          }}
        >
          <Link
            underline="none"
            noWrap
            sx={{
              fontSize: '1.5rem',
              fontWeight: 400,
              color: '#08f',
              cursor: 'pointer'
            }}
            onClick={() => history.push(`/page/${voucher?.page?.id}/store`)}
          >
            Xem ngay
          </Link>
        </Box>
      </Box>
    </Box>
  );
}
