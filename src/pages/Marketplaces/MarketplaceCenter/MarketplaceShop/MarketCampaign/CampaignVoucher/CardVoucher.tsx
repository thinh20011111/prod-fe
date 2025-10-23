import { Box, CardMedia, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React, { CSSProperties } from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import Banner_Default_Freeship from 'src/assets/images/marketPlace/Banner_Default_Freeship.png';
import { convertISOToFormattedDate } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, lineClamp } from 'src/constants/styles';
import { formatCurrencyVietNamDong } from 'src/helpers/convertNumberToMoney';

const useStyles = makeStyles((theme: Theme) => ({
  containerCard: {
    height: '380px',
    width: '100%',
    borderRadius: '8px',
    border: theme.palette.border.light,
    boxShadow: theme.palette.boxShadow.primary,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer'
  }
}));

interface CardVoucherProps {
  voucher: any;
}

const CardVoucher = ({ voucher }: CardVoucherProps) => {
  const classes = useStyles();
  const history = useHistory();
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const now = new Date();
  const startRegisDate = new Date(voucher?.start_save_time);
  const endRegisDate = new Date(voucher?.end_save_time);
  const isRegistrationDate = now >= startRegisDate && now <= endRegisDate;

  const start_time = convertISOToFormattedDate(voucher.start_time);
  const end_time = convertISOToFormattedDate(voucher.end_time);
  const pageRegisterVoucher =
    voucher?.voucher_page_relationships?.page_register_voucher;

  const handleTextDiscount = () => {
    const { voucher_type, discount_type, amount, minimum_basket_price } =
      voucher;
    const voucherTypeDescription =
      voucher_type === 'shipping_voucher' ? 'phí ship' : '';

    let discountDescription = '';

    if (discount_type === 'fix_amount') {
      discountDescription = `Giảm ${voucherTypeDescription} tối đa ${formatCurrencyVietNamDong(
        amount
      )} cho đơn hàng tối thiểu ${formatCurrencyVietNamDong(
        minimum_basket_price
      )}`;
    } else {
      discountDescription = `Giảm ${voucherTypeDescription} tối đa ${amount}% cho đơn hàng tối thiểu ${formatCurrencyVietNamDong(
        minimum_basket_price
      )}`;
    }

    return discountDescription;
  };

  return (
    <Box
      className={classes.containerCard}
      onClick={() =>
        history.push(
          `/marketplace/shop/campaign_detail/${voucher?.id}?page_id=${productOwner?.page_owner_id}&tab=voucher_of_emso`
        )
      }
    >
      <CardMedia
        component="img"
        width="100%"
        height={180}
        src={Banner_Default_Freeship}
        alt={voucher?.title}
      />
      <Box
        sx={{
          height: 'calc(100% - 180px)',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: '16px'
        }}
      >
        <Typography
          fontSize={18}
          fontWeight={500}
          sx={{ ...(lineClamp(1) as CSSProperties) }}
        >
          {`${voucher?.title?.charAt(0)?.toUpperCase()}${voucher?.title?.slice(
            1
          )}`}
        </Typography>
        <Typography fontSize={14} fontWeight={500}>
          {`${start_time} - ${end_time}`}
        </Typography>
        <Typography
          fontWeight={500}
          // mt={'4px'}
          fontSize={14}
          color="#999"
          sx={{ ...(lineClamp(2) as CSSProperties) }}
        >
          Áp dụng cho{' '}
          {voucher?.applicable_products === 'all_products'
            ? 'tất cả sản phẩm'
            : 'một số sản phẩm'}
        </Typography>

        <Typography fontWeight={500} fontSize={14} color="#999">
          {handleTextDiscount()}
        </Typography>

        <Typography fontWeight={500} fontSize={14} color="#999" gutterBottom>
          Tổng lượt dùng tối đa: {voucher?.usage_quantity}
        </Typography>
        <ButtonInherit
          style={{ margin: 'auto 0 0' }}
          color={
            !isRegistrationDate || pageRegisterVoucher === 'approved'
              ? ''
              : buttonColor.backgroundColor
          }
          label={
            pageRegisterVoucher === 'pending'
              ? 'Đang chờ duyệt'
              : pageRegisterVoucher === 'approved'
              ? 'Đã phê duyệt'
              : !isRegistrationDate
              ? 'Xem chi tiết'
              : 'Đăng ký ngay'
          }
          action={() =>
            history.push(
              `/marketplace/shop/campaign_detail/${voucher?.id}?page_id=${productOwner?.page_owner_id}&tab=voucher_of_emso`
            )
          }
        />
      </Box>
    </Box>
  );
};

export default CardVoucher;
