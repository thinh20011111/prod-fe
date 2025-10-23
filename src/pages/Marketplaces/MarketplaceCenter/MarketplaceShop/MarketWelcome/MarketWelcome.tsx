import { Box, Chip, Container, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { styled } from '@mui/system';
import React from 'react';
import { useSelector } from 'react-redux';
import { getDetailPageApi } from 'src/apis/socialPages.api';
import { getListVerificationUser } from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogVerificationUser from 'src/components/Dialog/DialogVerificationUser';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor } from 'src/constants/styles';
import DialogVerifyAddress from './DialogVerifyAddress';
import MultiSteps from './MultiSteps/MultiSteps';
import DialogVerificationBusiness from 'src/components/Dialog/DialogVerificationBusiness';

const useStyles = makeStyles((theme: any) => ({
  container: {
    padding: ' 40px 90px',
    marginBottom: '38px',
    borderRadius: '8px',
    boxShadow: theme.palette.boxShadow.primary,
    background: theme.palette.background.primary
  },
  typeOfVerification: {
    marginTop: '24px',
    padding: ' 20px 28px',
    borderRadius: '8px',
    boxShadow: theme.palette.boxShadow.secondary
  },
  textDetailVeri: {
    color: theme.palette.text.secondary
  }
}));

const GradientText = styled(Typography)`
  background: linear-gradient(to right, #0063ff 0%, #f2960c 100%);
  -webkit-text-fill-color: transparent;
  -webkit-background-clip: text;
  width: fit-content;
  color: transparent;
  background-size: 200% 100%;
  background-position: -100%;
  display: inline-block;
  position: relative;
  -webkit-text-fill-color: transparent;
  transition: all 0.3s ease-in-out;
  &::before {
    content: '';
    background: #7d72df;
    display: block;
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 3px;
    transition: all 0.3s ease-in-out;
  }
  &:hover {
    background-position: 0;
  }
  &:hover::before {
    width: 100%;
  }
`;

const MarketWelcome = () => {
  const classes = useStyles();
  const theme: any = useTheme();

  const meInfo = useSelector((state: any) => state.meReducer.info);
  const pageId = useSelector(
    (state: any) => state.productReducer?.productOwner?.page_owner_id
  );

  const [detailPage, setDetailPage] = React.useState<any>(null);
  const [infoVerification, setInfoVerification] = React.useState<any>('');
  const [itemSelected, setItemSelected] = React.useState<any>(meInfo);
  const [openDialogVerify, setOpenDialogVerify] = React.useState(false);
  const [openDialogVerifyBusiness, setOpenDialogVerifyBusiness] =
    React.useState(false);
  const [openDialogVerifyAddress, setOpenDialogVerifyAddress] =
    React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const isVerifiedUser: boolean = meInfo?.identity_verification;
  const isSendVerifiedUser: string =
    meInfo?.status_identity_verification?.status || 'no data';
  const verifiedPageStatus = detailPage?.status_identity_verification?.status;
  const isVerifiedAddressPage: boolean =
    detailPage?.province?.id && detailPage?.district?.id && detailPage?.address;

  const getDetailPage = async () => {
    try {
      const res = await getDetailPageApi(pageId);
      if (res.status === 200) {
        setDetailPage(res.data);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    }
  };

  const getVerificationUser = async () => {
    try {
      if (!isVerifiedUser) {
        let res = await getListVerificationUser();
        if (res.status === 200) {
          setInfoVerification(res.data);
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  React.useEffect(() => {
    getDetailPage();
  }, [pageId]);

  React.useEffect(() => {
    getVerificationUser();
  }, []);

  return (
    <Container>
      <GradientText fontSize={40} mt={2} fontWeight={700}>
        Chào mừng đến với EMSO Shop
      </GradientText>{' '}
      <Typography display="inline-block" fontSize={40}>
        🎉
      </Typography>
      <Typography
        fontSize={18}
        gutterBottom
        color={theme.palette.text.secondary}
      >
        Bắt đầu kinh doanh sau 3 bước
      </Typography>
      <Box className={classes.container}>
        <MultiSteps />

        <Box display="flex" alignItems="center" mt={3}>
          <Typography fontSize={18} mr={1} fontWeight={500}>
            Xác minh năng lực
          </Typography>
          <Chip
            size="small"
            sx={{
              borderRadius: 'inherit',
              bgcolor: '#ffa023d7',
              color: '#fff'
            }}
            label={
              <Typography fontSize={12} fontWeight={500}>
                Bắt buộc
              </Typography>
            }
          />
        </Box>

        <Box className={classes.typeOfVerification}>
          <Typography fontWeight={500} gutterBottom>
            Xác minh giấy tờ cá nhân
          </Typography>
          <Typography
            className={classes.textDetailVeri}
          >{`Nếu bạn là người bán hàng cá nhân, vui lòng cung cấp CCCD hoặc hộ chiếu của bạn. (Ảnh màu, rõ nét, không mờ nhoè)`}</Typography>
          <Typography className={classes.textDetailVeri}>
            Cùng chúng tôi xây dựng 1 sàn thương mại điện tử vì người Việt.
          </Typography>
          <Typography className={classes.textDetailVeri}>
            Trân trọng cảm ơn!
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'end' }}>
            <ButtonInherit
              disabled={isVerifiedUser || isSendVerifiedUser === 'pending'}
              label={
                isVerifiedUser
                  ? 'Đã xác minh'
                  : isSendVerifiedUser === 'pending'
                  ? 'Chờ xác minh'
                  : 'Xác minh ngay'
              }
              action={() => {
                setItemSelected(meInfo);
                setOpenDialogVerify(true);
              }}
              color={buttonColor.backgroundColor}
              style={{
                width: '200px'
              }}
              icon={
                isVerifiedUser ? (
                  <i className="fa-light fa-user-check"></i>
                ) : isSendVerifiedUser === 'pending' ? null : (
                  <i className="far fa-plus"></i>
                )
              }
            />
          </Box>
        </Box>

        {detailPage?.page_type === 'business' && (
          <Box className={classes.typeOfVerification}>
            <Typography fontWeight={500} gutterBottom>
              Xác minh Doanh nghiệp
            </Typography>
            <Typography
              className={classes.textDetailVeri}
            >{`Nếu bạn là Doanh nghiệp, vui lòng cung cấp thêm Đăng ký Kinh doanh Doanh nghiệp của bạn. (Ảnh màu, rõ nét, không mờ nhoè)`}</Typography>
            <Typography className={classes.textDetailVeri}>
              Cùng chúng tôi xây dựng 1 sàn thương mại điện tử vì người Việt.
            </Typography>
            <Typography className={classes.textDetailVeri}>
              Trân trọng cảm ơn!
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'end' }}>
              <ButtonInherit
                disabled={['approved', 'pending'].includes(verifiedPageStatus)}
                label={
                  verifiedPageStatus === 'approved'
                    ? 'Đã xác minh'
                    : verifiedPageStatus === 'pending'
                    ? 'Đang chờ duyệt'
                    : verifiedPageStatus === 'rejected'
                    ? 'Xác minh lại'
                    : 'Xác minh ngay'
                }
                action={() => {
                  setOpenDialogVerifyBusiness(true);
                }}
                color={buttonColor.backgroundColor}
                style={{
                  width: '200px'
                }}
                icon={
                  verifiedPageStatus === 'approved' ? (
                    <i className="fa-light fa-building-circle-check"></i>
                  ) : (
                    <i className="far fa-plus"></i>
                  )
                }
              />
            </Box>
          </Box>
        )}

        <Box className={classes.typeOfVerification}>
          <Typography fontWeight={500} gutterBottom>
            Xác minh địa chỉ
          </Typography>
          <Typography className={classes.textDetailVeri}>
            Vui lòng xác minh địa chỉ trước khi bán hàng để thuận tiện cho việc
            giao vận. Chúng tôi tin tưởng việc sớm hoàn thành các thông tin đăng
            ký sẽ giúp bạn sớm Kinh doanh phát tài phát lộc cùng{' '}
            <b>Sàn thương mại điện tử EMSO</b>.
          </Typography>
          <Typography className={classes.textDetailVeri}>
            Trân trọng cảm ơn!
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'end' }}>
            <ButtonInherit
              disabled={isVerifiedAddressPage}
              label={isVerifiedAddressPage ? 'Đã xác minh' : 'Xác minh ngay'}
              action={() => {
                setOpenDialogVerifyAddress(true);
              }}
              color={buttonColor.backgroundColor}
              style={{
                width: '200px'
              }}
              icon={
                isVerifiedAddressPage ? (
                  <i className="fa-light fa-location-check"></i>
                ) : (
                  <i className="far fa-plus"></i>
                )
              }
            />
          </Box>
        </Box>
      </Box>
      {openDialogVerify && (
        <DialogVerificationUser
          open={openDialogVerify}
          setOpen={setOpenDialogVerify}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          itemSelected={itemSelected}
          infoVerification={infoVerification}
          getDetailPage={getDetailPage}
        />
      )}
      {openDialogVerifyAddress && (
        <DialogVerifyAddress
          getDetailPage={getDetailPage}
          open={setOpenDialogVerifyAddress}
          setOpen={setOpenDialogVerifyAddress}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
        />
      )}
      {openDialogVerifyBusiness && (
        <DialogVerificationBusiness
          pageId={pageId}
          getDetailPage={getDetailPage}
          detailPage={detailPage}
          open={openDialogVerifyBusiness}
          setOpen={setOpenDialogVerifyBusiness}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
        />
      )}
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </Container>
  );
};

export default MarketWelcome;
