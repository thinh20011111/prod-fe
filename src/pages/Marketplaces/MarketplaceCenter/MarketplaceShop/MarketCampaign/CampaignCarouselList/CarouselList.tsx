import { Box, CardContent, Skeleton, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  getListCampaignEmsoApi,
  getListVoucherShopApi
} from 'src/apis/socialMarketplace.api';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import CardCampaign from '../CampaignHome/CardCampaign';
import CardVoucher from '../CampaignVoucher/CardVoucher';

const useStyles = makeStyles((theme: Theme) => ({
  wrapProduct: {
    width: '100%',
    marginBottom: '8px',
    marginTop: '30px',
    paddingBottom: '20px',
    borderRadius: '10px',
    backgroundColor: theme.palette.background.primary,
    padding: '24px'
  },
  skeletonItem: {
    border: theme.palette.border.light,
    boxShadow: theme.palette.boxShadow.primary,
    borderRadius: '8px'
  }
}));

interface CarouselListProps {
  typeCard: 'flash_sale' | 'voucher_emso' | 'emso_campaign';
}

const CarouselList = ({ typeCard }: CarouselListProps) => {
  const classes = useStyles();

  const [listData, setListData] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const getListCampaign = async () => {
    try {
      let res;
      setLoading(true);

      if (typeCard === 'flash_sale') {
        res = await getListCampaignEmsoApi({
          campaign_type: 'flash_sale',
          approval_status: 'approved',
          limit: 10
        });
      } else if (typeCard === 'emso_campaign') {
        res = await getListCampaignEmsoApi({
          campaign_type: 'emso_campaign',
          approval_status: 'approved',
          limit: 10
        });
      } else {
        res = await getListVoucherShopApi(productOwner.id, {
          admin_vouchers: true,
          limit: 10,
          applicable_object: 'seller',
          voucher_page_id: productOwner.id
        });
      }

      if (res.status === 200) {
        setListData(res.data?.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    getListCampaign();
  }, []);

  const renderItemCarousel = (itemData, index) => {
    if (typeCard === 'flash_sale' || typeCard === 'emso_campaign') {
      return <CardCampaign campaign={itemData} />;
    } else {
      return <CardVoucher voucher={itemData} />;
    }
  };

  const skeletonItemMarket = () => {
    return (
      <Box className={classes.skeletonItem}>
        <Skeleton variant="rectangular" height={200} />

        <CardContent>
          <Skeleton sx={{ marginTop: '10px' }} width="100%" />
          <Skeleton sx={{ marginTop: '10px' }} width="100%" />
          <Skeleton sx={{ marginTop: '10px' }} width="50%" />
          <Skeleton sx={{ marginTop: '10px' }} width="30%" />
        </CardContent>
      </Box>
    );
  };

  return (
    <>
      <CarouselV2
        title={
          <Typography fontWeight={500} fontSize={18}>
            Chương trình{' '}
            {typeCard === 'flash_sale'
              ? 'Flash Sale'
              : typeCard === 'emso_campaign'
              ? 'Khuyến mãi'
              : 'Voucher'}{' '}
            cùng EMSO
          </Typography>
        }
        component={loading ? skeletonItemMarket : renderItemCarousel}
        data={loading ? Array.from(Array(4).keys()) : listData}
        styleButtonLeft={{
          width: '36px',
          height: '36px'
        }}
        styleButtonRight={{
          width: '36px',
          height: '36px'
        }}
        styleIcon={{
          fontSize: '18px'
        }}
        itemComponentStyle={{ height: '386px', overflow: 'initial' }}
        elOfPage={3}
        styleRoot={{ minHeight: '460px' }}
      />
    </>
  );
};

export default CarouselList;
