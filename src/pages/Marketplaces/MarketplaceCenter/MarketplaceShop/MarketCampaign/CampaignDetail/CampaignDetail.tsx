import {
  Box,
  CardMedia,
  CircularProgress,
  Divider,
  Skeleton,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  getDetailCampaignEmsoApi,
  getDetailVoucherShopApi
} from 'src/apis/socialMarketplace.api';
import { formatDateTimeDetailCampaign } from 'src/common/string';
import { useMatchMedia } from 'src/common/useMatchMedia';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import { boxShadow } from 'src/constants/styles';
import { getColorGradient } from 'src/helpers/common';
import InfoCampaign from './InfoCampaign';
import RegisterCampaign from './RegisterCampaign';
import { useTheme } from '@mui/material/styles';
import EmsoVoucherDetail from '../CampaignVoucher/EmsoVoucherDetail';
import Banner_Default_Freeship from 'src/assets/images/marketPlace/Banner_Default_Freeship.png';

const useStyles = makeStyles((theme: Theme) => ({
  headerContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.background.primary,
    ...boxShadow,
    position: 'relative'
  },
  textTabMenu: {
    fontSize: '15px !important',
    fontWeight: '500 !important'
  },
  wrapCalendar: {
    marginBottom: '10px',
    width: '86px',
    height: '86px',
    borderRadius: '8px',
    border: '1px solid rgba(0,0,0,0.10)',
    boxShadow: '0px 0px 8px rgba(176, 174, 174, 0.35)',
    overflow: 'hidden'
  },
  infoHeader: {
    padding: '10px',
    display: 'flex',
    flexDirection: 'column',
    marginTop: '-50px'
  },
  isLoadingDetailCam: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}));

type TabCampaignURL = 'info_campaign' | 'register_campaign' | 'voucher_of_emso';

interface CampaignDetailProps {
  setOpenSnackbar: any;
  setNoti: any;
}

const CampaignDetail = ({ setOpenSnackbar, setNoti }: CampaignDetailProps) => {
  const classes = useStyles();
  const history = useHistory();
  const match: any = useRouteMatch();
  const theme = useTheme();

  const queryURL = new URLSearchParams(useLocation().search);
  const tabCampaignParam = queryURL.get('tab');
  const tabCampaignURL: TabCampaignURL =
    tabCampaignParam === null
      ? 'info_campaign'
      : (tabCampaignParam as TabCampaignURL);

  const [keyTab, setKeyTab] = React.useState({
    id: tabCampaignURL
  });
  const [detailCampaign, setDetailCampaign] = useState<any>(null);
  const [detailVoucher, setDetailVoucher] = useState<any>(null);
  const [isLoadingDetailCam, setIsLoadingDetailCam] = useState(true);
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: '#fff'
  });

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const idCampaign = match?.params?.id;
  const dayOfMonth = new Date(
    tabCampaignURL === 'voucher_of_emso'
      ? detailVoucher?.start_time
      : detailCampaign?.start_date
  )
    .getDate()
    .toString()
    .padStart(2, '0');

  const listButtonFlashSale: any = [
    {
      id: 'info_campaign',
      label: 'Thông tin chi tiết',
      action: () => {
        setKeyTab({ id: 'info_campaign' });
        history.push(
          `/marketplace/shop/campaign_detail/${match.params.id}?page_id=${productOwner.page_owner_id}&tab=info_campaign`
        );
      },
      minWidthShowTab: useMatchMedia('(min-width:1100px)', true)
    },

    {
      id: 'register_campaign',
      label: 'Đăng ký chiến dịch',
      action: () => {
        setKeyTab({ id: 'register_campaign' });
        history.push(
          `/marketplace/shop/campaign_detail/${match.params.id}?page_id=${productOwner.page_owner_id}&tab=register_campaign`
        );
      },
      minWidthShowTab: useMatchMedia('(min-width:1200px)', true)
    }
  ];

  const listButtonVoucher = [
    {
      id: 'voucher_of_emso',
      label: 'Thông tin chi tiết',
      action: () => {
        setKeyTab({ id: 'voucher_of_emso' });
        history.push(
          `/marketplace/shop/campaign_detail/${match.params.id}?page_id=${productOwner.page_owner_id}&tab=voucher_of_emso`
        );
      },
      minWidthShowTab: useMatchMedia('(min-width:1100px)', true)
    }
  ];

  const listButtonSocialHeaderTab =
    keyTab.id === 'voucher_of_emso' ? listButtonVoucher : listButtonFlashSale;

  const srcCardMedia =
    tabCampaignURL === 'voucher_of_emso'
      ? Banner_Default_Freeship
      : detailCampaign?.first_banner?.preview_url ??
        detailCampaign?.first_banner?.remote_url ??
        detailCampaign?.first_banner?.url;

  const handlePeriod = () => {
    const startTime =
      tabCampaignURL === 'voucher_of_emso'
        ? detailVoucher?.start_time
        : detailCampaign?.start_date;
    const endTime =
      tabCampaignURL === 'voucher_of_emso'
        ? detailVoucher?.end_time
        : detailCampaign?.due_date;

    return `${formatDateTimeDetailCampaign(startTime)} - 
    ${formatDateTimeDetailCampaign(endTime)}`;
  };

  const handleTitle = () => {
    const detail =
      tabCampaignURL === 'voucher_of_emso' ? detailVoucher : detailCampaign;

    return `${detail?.title?.charAt(0)?.toUpperCase()}${detail?.title?.slice(
      1
    )}`;
  };

  const getDetailCampaignEmso = async id => {
    try {
      if (!id) return;
      const res = await getDetailCampaignEmsoApi(id);

      if (res.status === 200) {
        setIsLoadingDetailCam(false);
        if (res?.data?.campaign_type === 'shop_flash_sale') {
          setNoti({
            code: 400,
            message: 'Đã có lỗi xảy ra, vui lòng thử lại sau'
          });
          setOpenSnackbar(true);
          history.push(
            `/marketplace/shop/campaign?page_id=${productOwner.page_owner_id}&type=all`
          );
          return;
        }

        setDetailCampaign(res?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getDetailVoucherEmso = async id => {
    try {
      const res = await getDetailVoucherShopApi(id, {}, productOwner?.id);
      if (res.status === 200) {
        setIsLoadingDetailCam(false);
        setDetailVoucher(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const renderBodyCampaignDetail = () => {
    switch (tabCampaignURL) {
      case 'info_campaign':
        return <InfoCampaign detailCampaign={detailCampaign} />;

      case 'register_campaign':
        return <RegisterCampaign detailCampaign={detailCampaign} />;

      case 'voucher_of_emso':
        return (
          <EmsoVoucherDetail
            detailVoucher={detailVoucher}
            setDetailVoucher={setDetailVoucher}
          />
        );

      default:
        return (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
            bạn đang cố mở có chính xác không."
          />
        );
    }
  };

  React.useEffect(() => {
    let colorObj = getColorGradient(
      detailCampaign?.first_banner?.meta?.original?.average_color || '#f0b141',
      theme
    );
    setBgColor(colorObj);
  }, [JSON.stringify(detailCampaign), JSON.stringify(theme)]);

  React.useEffect(() => {
    if (tabCampaignURL === 'voucher_of_emso') {
      getDetailVoucherEmso(idCampaign);
    }

    return () => setDetailVoucher(null);
  }, [idCampaign, tabCampaignURL]);

  React.useEffect(() => {
    if (tabCampaignURL !== 'voucher_of_emso') {
      getDetailCampaignEmso(idCampaign);
    }
    return () => {
      setDetailCampaign(null);
    };
  }, [match.params.id]);

  React.useEffect(() => {
    setKeyTab({ id: tabCampaignURL ? tabCampaignURL : 'info_campaign' });
  }, [tabCampaignURL]);

  if (isLoadingDetailCam) {
    return (
      <Box className={classes.isLoadingDetailCam}>
        <Box className="loader"></Box>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', mb: 6 }}>
      <Box className={classes.headerContainer}>
        <Box
          width="100%"
          height={300}
          sx={{
            background: bgColor?.background
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <CardMedia
              loading="lazy"
              src={srcCardMedia}
              component="img"
              sx={{
                maxWidth: '900px',
                height: 300,
                borderRadius: '0 0 10px 10px'
              }}
              alt="banner_campaign"
            />
          </Box>
        </Box>

        <Box sx={{ maxWidth: '1280px', width: '100%' }}>
          <Box className={classes.infoHeader}>
            <Box className={classes.wrapCalendar}>
              <Box sx={{ height: '20px', bgcolor: '#f3425f' }}></Box>
              <Box sx={{ height: '66px', bgcolor: 'background.primary' }}>
                {!!dayOfMonth && dayOfMonth !== 'NaN' ? (
                  <Typography fontSize={38} fontWeight={700} textAlign="center">
                    {dayOfMonth}
                  </Typography>
                ) : (
                  <Skeleton
                    variant="rectangular"
                    animation="wave"
                    height="100%"
                  />
                )}
              </Box>
            </Box>

            {detailCampaign?.start_date || detailVoucher?.start_time ? (
              <Typography gutterBottom fontWeight={700} color="#f3425f">
                {handlePeriod()}
              </Typography>
            ) : (
              <Skeleton animation="wave" width="30%" height={40} />
            )}

            {detailCampaign?.title || detailVoucher?.title ? (
              <Typography fontWeight={700} fontSize={34}>
                {handleTitle()}
              </Typography>
            ) : (
              <Skeleton animation="wave" width="30%" height={40} />
            )}
          </Box>

          <Divider />

          <SocialHeaderTab
            keyTab={keyTab}
            setKeyTab={setKeyTab}
            listButton={listButtonSocialHeaderTab}
          />
        </Box>
      </Box>

      {renderBodyCampaignDetail()}
    </Box>
  );
};

export default CampaignDetail;
