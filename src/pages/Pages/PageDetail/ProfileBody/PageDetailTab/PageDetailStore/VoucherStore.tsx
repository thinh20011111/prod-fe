import React from 'react';
import moment from 'moment';
import {
  getListVoucherApi,
  saveVoucherApi
} from 'src/apis/socialMarketplace.api';
import {
  Box,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Skeleton,
  Typography
} from '@mui/material';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import { convertDiscountMoney } from 'src/helpers/string';
import { convertISO8086toLDate } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { useHistory } from 'react-router-dom';
import bgVoucher from 'src/assets/images/marketPlace/bgVoucher.png';
const useStyles = makeStyles((theme: any) =>
  createStyles({
    lineClamp: {
      display: '-webkit-box',
      WebkitLineClamp: '2',
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    },
    buttonSaved: {
      backgroundColor: 'transparent',
      borderRadius: '4px',
      border: '1px solid #D0011B',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '5px',
      cursor: 'pointer'
    }
  })
);

export default function VoucherStore(props) {
  const { setOpenSnackbar, setNoti, pageId, handleClickTab } = props;
  const theme: any = useTheme();
  const history = useHistory();
  const classes = useStyles();
  const [isLoading, setIsLoading] = React.useState(false);
  const [listVouchers, setListVouchers] = React.useState<any>([]);
  const fetchListVoucher = async params => {
    setIsLoading(true);
    try {
      const res = await getListVoucherApi(params);
      if (res.status === 200) {
        setListVouchers(
          res.data.data.filter(voucher =>
            moment(moment()).isBefore(voucher.end_time)
          )
        );
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error.response?.data?.error || 'Lấy danh sách voucher lỗi'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoading(false);
    }
  };

  const saveVoucher = async data => {
    try {
      const res = await saveVoucherApi(data);
      if (res.status === 200) {
        setListVouchers(prev =>
          prev.map(el =>
            el.code === data.voucher_code
              ? {
                  ...el,
                  voucher_relationships: {
                    ...el?.voucher_relationships,
                    saved_voucher: true
                  }
                }
              : el
          )
        );
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error.response?.data?.error || 'Lưu voucher thất bại'
      });
      setOpenSnackbar(true);
    }
  };

  const renderCardVoucher = voucher => {
    let compareSaveTime;
    let isTodayAfterCompareDate;
    const now = moment();
    if (voucher?.start_save_time) {
      compareSaveTime = moment(voucher.start_save_time);
      isTodayAfterCompareDate = now.isAfter(compareSaveTime);
    }
    return (
      <Card
        sx={{
          minWidth: '200px',
          display: 'flex',
          // border: '.0625rem dashed #F8D0D3',
          borderLeft: 'none',
          marginBottom: '15px',
          backgroundColor: 'unset',
            // theme.palette.mode === 'light' ? '#FCE2D5' : '#515354',
          borderRadius: '4px',
          boxShadow: '.125rem .125rem .3125rem rgba(0,0,0,.07)',
          backgroundImage: `url(${bgVoucher})`,
          backgroundSize: 'contain',
          // background:
          // 'linear-gradient(180deg,transparent calc(0.25rem * 2),#f8e9d0 0) 0 .0625rem /.0625rem calc(0.25rem * 2 + 0.125rem) repeat-y,radial-gradient(circle at 0 0.25rem,transparent 0,transparent calc(0.25rem - .0625rem),#F8D0D3 0,#F8D0D3 .25rem,#FFF4F4 0) 0 .0625rem /100% calc(0.25rem * 2 + 0.125rem) repeat-y'
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            width: '70%'
          }}
        >
          <CardContent
            sx={{
              flex: '1 0 auto',
              width: '100%',

              padding:
                voucher.applicable_products === 'specific_products'
                  ? '10px'
                  : '20px 10px 0px 15px'
              // borderRight: '.0625rem dashed #F8D0D3'
            }}
          >
            <Typography
              fontSize={16}
              color="rgb(255, 134, 20)"
              fontWeight={500}
              sx={{
                padding:
                  voucher.applicable_products === 'specific_products'
                    ? ' 0'
                    : '6px 0px 0px 0px'
              }}
            >
              Giảm{' '}
              {voucher.discount_type === 'fix_amount'
                ? convertDiscountMoney(voucher.amount)
                : `${voucher.amount}%`}
            </Typography>
            <Typography
              // className={classes.lineClamp}
              color="rgb(255, 134, 20)"
              fontSize={14}
            >
              Đơn Tối Thiểu{' '}
              {convertDiscountMoney(voucher?.minimum_basket_price)}{' '}
              {voucher?.maximum_discount_price
                ? `Giảm tối đa ${voucher?.maximum_discount_price}`
                : null}
            </Typography>
            {voucher.applicable_products === 'specific_products' ? (
              <Typography
                color="rgb(255, 134, 20)"
                fontSize={11}
                sx={{
                  border: '1px solid rgb(255, 134, 20)',
                  borderRadius: '2px',
                  padding: '0 2px',
                  marginBottom: '4px',
                  width: 'fit-content'
                }}
              >
                Sản phẩm nhất định
              </Typography>
            ) : null}
            {/* <LinearProgress
                variant="determinate"
                value={(voucher?.used_count / voucher?.usage_quantity) * 100}
                color="error"
              /> */}
            <Typography
              fontSize={14}
              fontWeight={500}
              // className={classes.lineClamp}
            >
              {/* Đã dùng{' '}
              {((voucher?.used_count / voucher?.usage_quantity) * 100).toFixed(
                0
              )}
              %, */}
              HSD: {convertISO8086toLDate(voucher?.end_time)}
            </Typography>
          </CardContent>
        </Box>
        <Box
          sx={{
            width: '30%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '10px'
          }}
        >
          {!voucher?.voucher_relationships?.saved_voucher &&
          isTodayAfterCompareDate !== undefined ? (
            <ButtonInherit
              label="Lưu"
              disabled={!isTodayAfterCompareDate}
              color="rgb(255, 134, 20)"
              style={{
                marginRight: '10px'
              }}
              styleHover={{ backgroundColor: 'rgb(255, 134, 20)' }}
              action={() => saveVoucher({ voucher_code: voucher.code })}
            />
          ) : (
            <Box
              onClick={() => {
                handleClickTab();
                history.push(`/page/${voucher?.page?.id}/store`);
              }}
            >
              <Typography
                fontSize={11}
                color="rgb(255, 134, 20)"
                sx={{ cursor: 'pointer' }}
              >
                Dùng Ngay
              </Typography>
            </Box>
          )}
        </Box>
      </Card>
    );
  };

  const renderLoadingVoucher = () => (
    <Grid container>
      <Grid item sm={12}>
        <Box display={'flex'} justifyContent={'space-between'}>
          <Skeleton variant="text" width={'50px'} sx={{ fontSize: '1rem' }} />
          <Skeleton variant="text" width={'50px'} sx={{ fontSize: '1rem' }} />
        </Box>
      </Grid>
      <Grid item sm={12}>
        <Grid container spacing={1}>
          <Grid item sm={4}>
            <Skeleton variant="rectangular" width={'100%'} height={150} />
          </Grid>
          <Grid item sm={4}>
            <Skeleton variant="rectangular" width={'100%'} height={150} />
          </Grid>
          <Grid item sm={4}>
            <Skeleton variant="rectangular" width={'100%'} height={150} />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
  React.useEffect(() => {
    if (pageId) {
      fetchListVoucher({
        page_id: pageId
      });
    }
  }, [pageId]);

  return (
    <Box>
      {isLoading ? (
        renderLoadingVoucher()
      ) : listVouchers.length > 0 ? (
        <Box>
          <CarouselV2
            // title={'MÃ GIẢM GIÁ CỦA SHOP'}
            data={listVouchers}
            component={renderCardVoucher}
            elOfPage={4}
            typeCarousel="detailProduct_market"
            styleButtonLeft={{
              top: '90px'
            }}
            styleButtonRight={{
              top: '90px'
            }}
            styleRoot={{
              minHeight: '140px'
            }}
          />
        </Box>
      ) : null}
    </Box>
  );
}
