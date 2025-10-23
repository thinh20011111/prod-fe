import * as React from 'react';
import { CardMedia, Grid, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';

import { useHistory } from 'react-router-dom';

import { COLOR } from 'src/constants/styles';

import coinLeft from 'src/assets/images/marketPlace/coinLeft.png';
import coinRight from 'src/assets/images/marketPlace/coinRight.png';
import Banner_Default_Freeship from 'src/assets/images/marketPlace/Banner_Default_Freeship.png';

const useStyles = makeStyles((theme: any) => ({
  containerCard: {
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

const ContentDialogCreateSucces = props => {
  const { identity_verification, listVoucher, page_owner_id } = props;

  const history = useHistory();
  const classes = useStyles();

  const actionIdentityVerification = () => {
    return (
      <Typography
        fontWeight={500}
        component={'span'}
        color={COLOR.VIOLET}
        sx={{ cursor: 'pointer' }}
        onClick={() => {
          history.push('/settings/money');
          //Sửa đường dẫn
        }}
      >
        xác minh cửa hàng
      </Typography>
    );
  };

  const Voucher = voucher => {
    return (
      <Grid
        item
        sm={3.5}
        className={classes.containerCard}
        onClick={() =>
          history.push(
            `/marketplace/shop/campaign_detail/${voucher?.id}?page_id=${page_owner_id}&tab=voucher_of_emso`
          )
        }
      >
        <CardMedia
          component="img"
          width="100%"
          height={250}
          src={Banner_Default_Freeship}
          alt={voucher?.title}
        />
        {/* <Box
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
            {`${voucher?.title
              ?.charAt(0)
              ?.toUpperCase()}${voucher?.title?.slice(1)}`}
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
            color={!isRegistrationDate ? '' : buttonColor.backgroundColor}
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
        </Box> */}
      </Grid>
    );
  };

  return (
    <Grid>
      <Typography fontWeight={500} textAlign={'center'}>
        Sản phẩm của bạn đã được Upload thành công lên Emso Market
      </Typography>
      <Typography fontWeight={500} textAlign={'center'}>
        {identity_verification ? (
          'Tham gia ngay các chương trình kinh doanh hấp dẫn cùng EMSO bạn nhé!'
        ) : (
          <>
            Bạn vui lòng {actionIdentityVerification()} để sản phẩm sớm hiển thị
            cho người mua bạn nhé.
          </>
        )}
      </Typography>
      <Typography fontWeight={500} textAlign={'center'}>
        {identity_verification
          ? 'Tin tưởng EMSO sẽ giúp bạn làm giàu.'
          : 'Trân trọng cảm ơn!'}
      </Typography>
      {listVoucher.length > 0 && (
        <Grid
          display={'flex'}
          marginTop={2}
          marginBottom={1.5}
          justifyContent={'center'}
          alignItems={'center'}
        >
          <Grid>
            <CardMedia
              component="img"
              width="100%"
              height={20}
              src={coinLeft}
              alt="coinLeft"
            ></CardMedia>
          </Grid>
          <Typography
            variant="h5"
            textAlign={'center'}
            fontWeight={500}
            marginX={'8px'}
          >
            Dành riêng cho shop
          </Typography>
          <Grid>
            <CardMedia
              component="img"
              width="100%"
              height={20}
              src={coinRight}
              alt="coinRight"
            ></CardMedia>
          </Grid>
        </Grid>
      )}
      <Grid container display={'flex'} justifyContent={'space-around'}>
        {listVoucher && listVoucher.map(item => Voucher(item))}
      </Grid>
    </Grid>
  );
};

export default ContentDialogCreateSucces;
