import {
  Box,
  CardMedia,
  Chip,
  LinearProgress,
  Stack,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import moment from 'moment';
import React from 'react';
import { useHistory } from 'react-router-dom';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import {
  convertISOToFormattedDate,
  formatDateTimeDetailCampaign
} from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import { buttonColor, lineClamp } from 'src/constants/styles';
import { formatNumberToKOrM } from 'src/helpers/convertNumberToMoney';
import iconCoin from 'src/assets/images/icon-coin.svg';
import { handleEcoin } from 'src/helpers/string';
import { saveVoucherApi } from 'src/apis/socialMarketplace.api';
import { notiSharePost } from 'src/store/action/socialPostAction';
import { useDispatch, useSelector } from 'react-redux';
import { getBalanceRequest } from 'src/store/action/socialProductAction';

const styleVoucher = makeStyles((theme: Theme) => ({
  containerVoucher: {
    display: 'flex',
    height: '150px',
    border: theme.palette.border.light,
    borderLeft: 0,
    position: 'relative',
    boxShadow: '4px 4px 6px 1px rgba(0, 0, 0, 0.2)'
  },
  blockLeft: {
    width: '150px',
    background: `repeating-linear-gradient(#c4c4c4, #c4c4c4 0px, transparent 0, transparent 0px, #c4c4c4 0px, #c4c4c4 0px) 0/0px 100% no-repeat, radial-gradient(circle at 0 9px, transparent, transparent 7px, #c4c4c4 0, #c4c4c4 8px, currentColor 0) 0px 0/100% 26px repeat-y`,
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
    width: '300px',
    display: 'flex',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    background: theme.palette.background.primary
  },
  lineClamp: {
    ...(lineClamp(2) as any)
  },
  tittleVoucher: {
    fontSize: '12px !important',
    fontWeight: '500 !important',
    ...(lineClamp(1) as any),
    color: '#fff'
  },
  priceEcoint: {
    fontWeight: '600 !important',
    color: buttonColor.newTextColor,
    marginLeft: '6px'
  }
}));

interface VoucherProps {
  voucher: any;
  showButtonDetail?: any;
  styleContainerVoucher?: any;
  listVoucher?: any;
  setListVoucher?: any;
}

export default function Voucher(props: VoucherProps) {
  const {
    voucher,
    showButtonDetail = true,
    styleContainerVoucher = {},
    listVoucher,
    setListVoucher
  } = props;

  const balance = useSelector(
    (state: any) => state.productReducer?.balance?.balance
  );

  const {
    voucher_type,
    discount_type,
    title,
    minimum_basket_price,
    amount,
    end_time,
    start_time,
    applicable_products,
    max_distribution_per_buyer,
    usage_quantity,
    used_count,
    payment_type,
    maximum_discount_price,
    coin_price,
    start_save_time,
    end_save_time,
    voucher_relationships
  } = voucher ?? {};

  const dispatch = useDispatch();

  const [openDialogDetailVoucher, setOpenDialogDetailVoucher] =
    React.useState(false);
  const [openDialogSaveVoucher, setOpenDialogSaveVoucher] =
    React.useState(false);
  const [openDialogRecharge, setOpenDialogRecharge] = React.useState(false);

  let isValidSaveTime;
  const now = moment();
  if (start_save_time && end_save_time) {
    const startTime = moment(start_save_time);
    const endTime = moment(end_save_time);
    isValidSaveTime = now.isAfter(startTime) && now.isBefore(endTime);
  }

  const theme: any = useTheme();
  const history = useHistory();
  const classes = styleVoucher();

  const handleOnClick = () => {
    if (voucher_type === 'product_voucher' || voucher_type === 'shop_voucher') {
      history.push(`/page/${voucher?.page?.id}/store`);
    }
  };

  const handleReloadData = voucherCode => {
    const listVoucherClone = [...listVoucher];
    const index = listVoucherClone.findIndex(el => el.code === voucherCode);
    if (index !== -1) {
      listVoucherClone[index] = {
        ...listVoucherClone[index],
        voucher_relationships: {
          ...listVoucherClone[index].voucher_relationships,
          saved_voucher: true
        }
      };
      setListVoucher(listVoucherClone);
    }
  };

  const handleSaveVoucher = async data => {
    try {
      const res = await saveVoucherApi(data);
      if (res.status === 200) {
        dispatch(getBalanceRequest(null));

        dispatch(
          notiSharePost({
            code: 200,
            msg: 'Lưu voucher thành công'
          })
        );
        data?.voucher_code && handleReloadData(data.voucher_code);
      }
    } catch (error: any) {
      dispatch(
        notiSharePost({
          code: 400,
          msg: error?.response?.data?.error || 'Lưu voucher không thành công'
        })
      );
    } finally {
      setOpenDialogSaveVoucher(false);
    }
  };

  return (
    <>
      <Box
        className={classes.containerVoucher}
        sx={{ ...styleContainerVoucher }}
      >
        <Box
          className={classes.blockLeft}
          color={
            ['shop_voucher', 'product_voucher'].includes(voucher_type)
              ? '#25a5b5'
              : voucher_type === 'shipping_voucher'
              ? buttonColor.backgroundColor
              : buttonColor.newBackgroundColor
          }
          onClick={() => handleOnClick()}
        >
          <Typography
            fontSize={12}
            fontWeight={500}
            color="#fff"
            sx={{ alignSelf: 'start', margin: '0 0 6px 12px' }}
          >
            Số lượng có hạn
          </Typography>
          {['shipping_voucher', 'emso_voucher'].includes(voucher_type) ? (
            <>
              <Typography color="#fff" fontWeight={700} fontSize={16}>
                {discount_type === 'fix_amount'
                  ? formatNumberToKOrM(amount)
                  : `${amount}%`}
              </Typography>
              <Typography color="#fff" fontWeight={700} fontSize={16}>
                {voucher_type === 'shipping_voucher'
                  ? 'MIỄN PHÍ VẬN CHUYỂN'
                  : 'GIẢM GIÁ SẢN PHẨM'}
              </Typography>
            </>
          ) : (
            <>
              <CardMedia
                component="img"
                alt="avatar-voucher"
                src={voucher?.page?.avatar_url ?? avatarDefault}
                sx={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50px',
                  border: theme.palette.background.light
                }}
              />
              <Typography className={classes.tittleVoucher}>
                {voucher?.page?.title}
              </Typography>
            </>
          )}
        </Box>
        <Box className={classes.blockRight}>
          {
            showButtonDetail && (
              <Typography
                sx={{ alignSelf: 'end', cursor: 'pointer' }}
                fontSize={12}
                fontWeight={600}
                color={buttonColor.backgroundColor}
                onClick={() => setOpenDialogDetailVoucher(true)}
              >
                Chi tiết
              </Typography>
            )

            // <Typography
            //   sx={{
            //     alignSelf: 'end',
            //     color: isTodayAfterStartTime
            //       ? buttonColor.backgroundColor
            //       : 'gray',
            //     cursor: isTodayAfterStartTime ? 'pointer' : 'default'
            //   }}
            //   fontSize={12}
            //   onClick={() => {
            //     isTodayAfterStartTime && handleOnClick();
            //   }}
            // >
            //   Dùng ngay
            // </Typography>
          }

          <Typography fontSize={12}>{title}</Typography>
          <Typography fontSize={12}>
            Đơn hàng tối thiểu {formatNumberToKOrM(minimum_basket_price)}, giảm{' '}
            {discount_type === 'fix_amount'
              ? formatNumberToKOrM(amount)
              : `${amount}%`}{' '}
            {maximum_discount_price
              ? `Giảm giá tối đa ${formatNumberToKOrM(maximum_discount_price)}`
              : null}
          </Typography>
          <Typography fontSize={12}>
            HSD: {convertISOToFormattedDate(end_time)}
          </Typography>

          {!showButtonDetail && (
            <Stack direction="row" alignItems="center">
              <Typography mr={1} fontSize={12}>
                Đã dùng:{' '}
                {Number(((used_count / usage_quantity) * 100).toFixed())}%
              </Typography>
              <LinearProgress
                sx={{
                  height: '6px',
                  flex: 1,
                  '& .MuiLinearProgress-bar': {
                    background: buttonColor.newBackgroundColor
                  }
                }}
                variant="determinate"
                value={Number(((used_count / usage_quantity) * 100).toFixed())}
              />
            </Stack>
          )}

          <Stack direction="row" alignItems="center">
            {['emso_voucher', 'shipping_voucher'].includes(voucher_type) ? (
              <>
                <SocialCutImage
                  image={iconCoin}
                  item={{
                    positionX: 0,
                    positionY: 3
                  }}
                  zoom={0.6}
                  style={{
                    height: '41px',
                    width: '41px'
                  }}
                />
                <Typography className={classes.priceEcoint} fontSize={14}>
                  {handleEcoin(coin_price)}
                </Typography>
              </>
            ) : (
              <Chip
                size="small"
                sx={{
                  borderRadius: '2px',
                  bgcolor: '#ff4600eb',
                  color: '#fff'
                }}
                label={
                  <Typography fontSize={12} fontWeight={500}>
                    Miễn phí
                  </Typography>
                }
              />
            )}

            {end_save_time && start_save_time ? (
              <Typography
                sx={{
                  ml: 'auto',
                  cursor:
                    isValidSaveTime && !voucher_relationships?.saved_voucher
                      ? 'pointer'
                      : 'default',
                  color:
                    isValidSaveTime && !voucher_relationships?.saved_voucher
                      ? buttonColor.newTextColor
                      : buttonColor.backgroundColor
                }}
                fontSize={12}
                fontWeight={600}
                onClick={() => {
                  if (voucher_relationships?.saved_voucher) {
                    return;
                  }
                  if (Number(balance) <= 0 && coin_price > 0) {
                    setOpenDialogRecharge(true);
                  } else if (
                    !voucher_relationships?.saved_voucher &&
                    isValidSaveTime
                  ) {
                    setOpenDialogSaveVoucher(true);
                  }
                }}
              >
                {!voucher_relationships?.saved_voucher ? 'Đổi ngay' : 'Đã đổi'}
              </Typography>
            ) : null}
          </Stack>
        </Box>
      </Box>

      {openDialogDetailVoucher && (
        <DialogConfirmDelete
          alignText="center"
          open={openDialogDetailVoucher}
          handleClose={() => setOpenDialogDetailVoucher(false)}
          title="Chi tiết voucher"
          hiddenButton
          contentDialog={
            <>
              <Box
                sx={{
                  height: '180px',
                  position: 'relative',
                  background: '#eee',
                  backgroundImage:
                    'linear-gradient(to right top, #7165e0, #d550c0, #ff4c8d, #ff7056, #ffa023);',
                  marginBottom: '50px'
                }}
              >
                <Voucher
                  showButtonDetail={false}
                  voucher={voucher}
                  styleContainerVoucher={{
                    width: '500px',
                    position: 'absolute',
                    top: '30%',
                    left: '50%',
                    transform: 'translateX(-50%)'
                  }}
                />
              </Box>

              <Stack gap="14px" px={4}>
                <Box>
                  <Typography fontWeight={500}>Có hiệu lực từ</Typography>

                  <Typography fontSize={14}>
                    {formatDateTimeDetailCampaign(start_time)}
                  </Typography>
                </Box>
                {start_save_time && end_save_time && (
                  <Box>
                    <Typography fontWeight={500}>Thời gian lưu mã</Typography>
                    <Typography fontSize={14}>
                      {formatDateTimeDetailCampaign(start_save_time)} -{' '}
                      {formatDateTimeDetailCampaign(end_save_time)}
                    </Typography>
                  </Box>
                )}
                <Box>
                  <Typography fontWeight={500}>Ưu đãi</Typography>
                  <Typography fontSize={14}>
                    Lượt sử dụng có hạn. Bạn hãy nhanh tay để sử dụng những
                    voucher tốt nhất và phù hợp với mình nhé.{' '}
                    <Typography component="span" fontSize={14}>
                      Đơn hàng tối thiểu{' '}
                      {formatNumberToKOrM(minimum_basket_price)}, giảm{' '}
                      {discount_type === 'fix_amount'
                        ? formatNumberToKOrM(amount)
                        : `${amount}%`}{' '}
                      .{' '}
                      {maximum_discount_price
                        ? `Giảm giá tối đa ${formatNumberToKOrM(
                            maximum_discount_price
                          )}`
                        : null}
                    </Typography>
                  </Typography>
                </Box>
                <Box>
                  <Typography fontWeight={500}>Áp dụng cho sản phẩm</Typography>

                  <Typography fontSize={14}>
                    {applicable_products === 'all_products'
                      ? 'Áp dụng cho tất cả sản phẩm.'
                      : 'áp dụng cho 1 số sản phẩm tham gia chương trình nhất định.'}
                  </Typography>
                </Box>
                <Box>
                  <Typography fontWeight={500}>Thanh toán</Typography>
                  <Typography fontSize={14}>
                    {payment_type?.length === 2
                      ? 'Tất cả các hình thức thanh toán'
                      : payment_type?.[0] === 'online_payment'
                      ? 'Thanh toán Online'
                      : payment_type?.[0] === 'cod'
                      ? 'Thanh toán khi nhận hàng'
                      : 'Tất cả các hình thức thanh toán'}
                  </Typography>
                </Box>
                <Box>
                  <Typography fontWeight={500}>Đơn vị vận chuyển</Typography>
                  <Typography fontSize={14}>Giao hàng nhanh</Typography>
                </Box>
                <Box>
                  <Typography fontWeight={500}>Lượt sử dụng tối đa</Typography>
                  <Typography fontSize={14}>
                    {coin_price > 0 ? '1' : max_distribution_per_buyer} lượt /1
                    Người mua
                  </Typography>
                </Box>

                <ButtonInherit
                  label="Đồng ý"
                  action={() => setOpenDialogDetailVoucher(false)}
                  color={buttonColor.backgroundColor}
                  style={{ margin: '4px 0 8px' }}
                />
              </Stack>
            </>
          }
        />
      )}

      {openDialogSaveVoucher && (
        <DialogConfirmDelete
          alignText="center"
          open={openDialogSaveVoucher}
          handleClose={() => setOpenDialogSaveVoucher(false)}
          title="Xác nhận đổi voucher"
          contentDialog={
            <>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                Bạn có muốn đổi voucher{' '}
                <b style={{ margin: '0 4px' }}>{title}</b> này với giá{' '}
                <SocialCutImage
                  image={iconCoin}
                  item={{
                    positionX: 0,
                    positionY: 3
                  }}
                  zoom={0.6}
                  style={{
                    height: '41px',
                    width: '41px'
                  }}
                />
                <Typography
                  className={classes.priceEcoint}
                  fontSize={16}
                  pr="6px"
                >
                  {handleEcoin(coin_price)}
                </Typography>{' '}
                không ?
              </Box>
              <Typography>
                Sau khi xác nhận thành công, voucher sẽ được lưu vào mục{' '}
                <b
                  onClick={() => {
                    history.push(
                      `/products/voucher_wallet?time=all&voucher_type=my_vouchers`
                    );
                  }}
                  style={{ textDecoration: 'underline', cursor: 'pointer' }}
                >
                  Voucher của tôi
                </b>
                .
              </Typography>
            </>
          }
          action={() => handleSaveVoucher({ voucher_code: voucher.code })}
          labelButton="Xác nhận"
        />
      )}

      {openDialogRecharge && (
        <DialogConfirmDelete
          alignText="center"
          open={openDialogRecharge}
          handleClose={() => setOpenDialogRecharge(false)}
          title="Bạn không đủ Coin để thực hiện giao dịch này!"
          contentDialog={
            <>
              <Typography>
                Vui lòng nạp thêm <b>Coin</b> vào tài khoản.
              </Typography>
            </>
          }
          labelButton="Nạp Coin"
          action={() => history.push(`/emso_payment/payment_coin`)}
        />
      )}
    </>
  );
}
