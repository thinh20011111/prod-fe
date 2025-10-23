import {
  Box,
  Container,
  Divider,
  Grid,
  Stack,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import {
  convertISOToFormattedDate,
  formatTimeDifference
} from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor } from 'src/constants/styles';
import DialogSignUpVoucherSuccess from './DialogSignUpVoucherSuccess';
import { useSelector } from 'react-redux';
import { registerVoucherEMSOShopApi } from 'src/apis/socialMarketplace.api';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { handlePrice } from 'src/helpers/string';

const useStyles = makeStyles((theme: Theme) => ({
  wrapContainerDetailVoucher: {
    margin: '0 0 16px',
    maxWidth: '1330px !important'
  },
  boxBackground: {
    padding: '40px 30px',
    background: theme.palette.background.primary,
    borderRadius: '8px',
    marginTop: '16px',
    boxShadow: theme.palette.boxShadow.primary
  },
  textSpan: {
    color: theme.palette.text.primary
  },
  textSecondary: {
    color: theme.palette.text.secondary
  }
}));

interface EmsoVoucherDetailProps {
  detailVoucher: any;
  setDetailVoucher: any;
}

const EmsoVoucherDetail = ({
  detailVoucher,
  setDetailVoucher
}: EmsoVoucherDetailProps) => {
  const [openDialogSignUpVoucher, setOpenDialogSignUpVoucher] =
    React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [isLoadingButtonRegister, setIsLoadingButtonRegister] =
    React.useState(false);

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const {
    discount_type,
    title,
    minimum_basket_price,
    amount,
    maximum_discount_price,
    start_time,
    end_time,
    code,
    voucher_type,
    applicable_products,
    display_setting,
    max_distribution_per_buyer,
    usage_quantity,
    used_count,
    id,
    start_save_time,
    end_save_time,
    voucher_page_relationships: { page_register_voucher } = {}
  } = detailVoucher ?? {};

  const now = new Date();
  const startRegisDate = new Date(start_save_time);
  const endRegisDate = new Date(end_save_time);
  const isRegistrationDate = now >= startRegisDate && now <= endRegisDate;

  const classes = useStyles();

  const handleEndTimeText = (time: string, typeTime: string) => {
    const currentTime = new Date().getTime();
    const admissionTime = new Date(time).getTime();

    if (currentTime > admissionTime) {
      return typeTime === 'registration'
        ? 'Thời gian đăng ký đã kết thúc'
        : 'Thời gian diễn ra đã kết thúc';
    }

    return `Kết thúc sau ${formatTimeDifference(time)}`;
  };

  const handleRegisterVoucher = async () => {
    try {
      setIsLoadingButtonRegister(true);
      const res = await registerVoucherEMSOShopApi(
        id,
        {
          page_id: productOwner?.page_owner_id
        },
        productOwner?.page_owner_id
      );
      if (res.status === 200) {
        setDetailVoucher(res.data);
        setOpenDialogSignUpVoucher(true);
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error ?? 'Lỗi không thể đăng ký Voucher'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoadingButtonRegister(false);
    }
  };

  return (
    <Container className={classes.wrapContainerDetailVoucher}>
      <Box className={classes.boxBackground}>
        <Stack
          direction="row"
          alignItems="flex-end"
          justifyContent="space-between"
        >
          <Typography fontWeight={500} gutterBottom>
            Thông tin cơ bản{' '}
          </Typography>
          <ButtonInherit
            loading={isLoadingButtonRegister}
            disabled={
              ['pending', 'approved'].includes(page_register_voucher) ||
              !isRegistrationDate
            }
            label={
              page_register_voucher === 'pending'
                ? 'Đang chờ duyệt'
                : page_register_voucher === 'approved'
                ? 'Đã phê duyệt'
                : 'Đăng ký ngay'
            }
            action={() => {
              handleRegisterVoucher();
            }}
            color={buttonColor.backgroundColor}
            style={{ width: '180px' }}
            icon={
              page_register_voucher ? (
                <i className="fa-regular fa-check"></i>
              ) : (
                <i className="fa-regular fa-user-plus"></i>
              )
            }
          />
        </Stack>
        <Typography className={classes.textSecondary} gutterBottom>
          Thời gian đăng ký:{' '}
          <span className={classes.textSpan}>{`${convertISOToFormattedDate(
            start_save_time
          )} đến ${convertISOToFormattedDate(
            end_save_time
          )} ( ${handleEndTimeText(end_save_time, 'registration')} )`}</span>
        </Typography>
        {!isRegistrationDate && (
          <Typography my={1} fontSize={14} color={buttonColor.backgroundColor}>
            Bạn không thể đăng ký. Do thời gian hiện tại không nằm trong khoảng
            thời gian đăng ký chương trình
          </Typography>
        )}
        <Divider sx={{ mt: 2 }} />
        <Grid mt={0} container spacing={2}>
          <Grid item sm={4}>
            <Typography className={classes.textSecondary}>
              Tên chương trình giảm giá:
              <span className={classes.textSpan}>{title}</span>
            </Typography>
          </Grid>
          <Grid item sm={3}>
            <Typography className={classes.textSecondary}>
              Loại Voucher: <span className={classes.textSpan}>Khuyến mãi</span>
            </Typography>
          </Grid>
          <Grid item sm={5}>
            <Typography className={classes.textSecondary}>
              Giá trị đơn hàng tối thiểu:
              <span className={classes.textSpan}>
                {handlePrice(minimum_basket_price)}
              </span>
            </Typography>
          </Grid>
          <Grid item sm={4}>
            <Typography className={classes.textSecondary}>
              Giảm giá:
              <span className={classes.textSpan}>
                {discount_type === 'by_percentage'
                  ? `${amount}%`
                  : handlePrice(amount)}
              </span>
            </Typography>
          </Grid>
          <Grid item sm={3}>
            <Typography className={classes.textSecondary}>
              Mức giảm tối đa:{' '}
              <span className={classes.textSpan}>
                {handlePrice(maximum_discount_price)}
              </span>
            </Typography>
          </Grid>
          <Grid item sm={5}>
            <Typography className={classes.textSecondary}>
              Thời gian sử dụng:{' '}
              <span className={classes.textSpan}>{`${convertISOToFormattedDate(
                start_time
              )} đến ${convertISOToFormattedDate(end_time)}`}</span>
            </Typography>
          </Grid>
          <Grid item sm={4}>
            <Typography className={classes.textSecondary}>
              Mã voucher: <span className={classes.textSpan}>{code}</span>
            </Typography>
          </Grid>
          <Grid item sm={3}>
            <Typography className={classes.textSecondary}>
              Loại mã:{' '}
              <span className={classes.textSpan}>
                {' '}
                {voucher_type === 'emso_voucher'
                  ? 'Voucher Campaign'
                  : 'Free Ship'}
              </span>
            </Typography>
          </Grid>
          <Grid item sm={5}>
            <Typography className={classes.textSecondary}>
              Sản phẩm được áp dụng:{' '}
              <span className={classes.textSpan}>
                {applicable_products === 'all_products'
                  ? 'Tất cả sản phẩm'
                  : 'Một số sản phẩm'}
              </span>
            </Typography>
          </Grid>
          <Grid item sm={4}>
            <Typography className={classes.textSecondary}>
              Chế độ hiển thị Voucher:{' '}
              <span className={classes.textSpan}>
                {display_setting === 'display_on_all_pages'
                  ? 'Tất cả các trang'
                  : 'Hiển thị trên một số trang'}
              </span>
            </Typography>
          </Grid>
          <Grid item sm={3}>
            <Typography className={classes.textSecondary}>
              Tổng lượt sử dụng tối đa{' '}
              <Tooltip title="Số lượt dùng tối đa của một Voucher">
                <i className="fa-light fa-circle-question"></i>
              </Tooltip>{' '}
              : <span className={classes.textSpan}>{usage_quantity}</span>
            </Typography>
          </Grid>
          <Grid item sm={5}>
            <Typography className={classes.textSecondary}>
              Đã lưu{' '}
              <Tooltip title="Số người đã lưu Voucher">
                <i className="fa-light fa-circle-question"></i>
              </Tooltip>{' '}
              : <span className={classes.textSpan}>0</span>
            </Typography>
          </Grid>
          <Grid item sm={4}>
            <Typography className={classes.textSecondary}>
              Đã dùng{' '}
              <Tooltip title="Số người đã sử dụng Voucher">
                <i className="fa-light fa-circle-question"></i>
              </Tooltip>{' '}
              : <span className={classes.textSpan}>{used_count}</span>
            </Typography>
          </Grid>
        </Grid>
      </Box>

      {openDialogSignUpVoucher && (
        <DialogSignUpVoucherSuccess
          open={openDialogSignUpVoucher}
          setOpen={setOpenDialogSignUpVoucher}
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
    </Container>
  );
};

export default EmsoVoucherDetail;
