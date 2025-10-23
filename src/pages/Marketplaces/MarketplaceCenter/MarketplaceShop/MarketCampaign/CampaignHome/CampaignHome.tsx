import { Box, Divider, Grid, Stack, Theme } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  getListCampaignEmsoApi,
  getListVoucherShopApi
} from 'src/apis/socialMarketplace.api';
import ButtonCustom from 'src/components/Button/Button';
import CircularIndeterminate from 'src/components/Loading/Loading';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { buttonColor } from 'src/constants/styles';
import EndMessage from 'src/pages/Marketplaces/MarketComponents/EndMessage';
import CardVoucher from '../CampaignVoucher/CardVoucher';
import FlashSaleList from '../CampaignCarouselList/CarouselList';
import CardCampaign from './CardCampaign';

const useStyles = makeStyles((theme: Theme) => ({
  container: {
    borderRadius: '10px',
    padding: '16px',
    backgroundColor: theme.palette.background.primary
  }
}));

const listFilterCampaign = [
  {
    id: 1,
    title: 'Tất cả',
    type: 'all'
  },
  {
    id: 2,
    title: 'Flash Sale',
    type: 'flash_sale'
  },
  {
    id: 3,
    title: 'Emso Campaign',
    type: 'emso_campaign'
  },
  {
    id: 4,
    title: 'Voucher cho Shop',
    type: 'voucher_for_shop'
  },
  {
    id: 5,
    title: 'Đã đăng ký',
    type: 'registered'
  }
];

const CampaignHome = () => {
  const classes = useStyles();
  const match = useRouteMatch();
  const theme: any = useTheme();
  const history = useHistory();

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const queryURL = new URLSearchParams(useLocation().search);
  const typeCampaignURL = queryURL.get('type');
  const typeCampaign =
    typeCampaignURL === 'flash_sale'
      ? 'flash_sale'
      : typeCampaignURL === 'emso_campaign'
      ? 'emso_campaign'
      : null;

  const limitGetListCampaign = 6;
  const limitGetListVoucher = 6;

  const [offsetGetApi, setOffsetGetApi] = React.useState(0);
  const [pageGetListVoucher, setPageGetListVoucher] = React.useState(1);
  const [listCampaign, setListCampaign] = React.useState<any>([]);
  const [listVoucher, setListVoucher] = React.useState<any>([]);
  const [listRegister, setListRegister] = React.useState<any>([]);
  const [hasMoreListCamp, setHasMoreListCamp] = React.useState<any>(true);
  const [isLoader, setIsLoader] = React.useState<any>(false);
  const [hasMoreListVoucher, setHasMoreListVoucher] = React.useState<any>(true);

  React.useEffect(() => {
    setOffsetGetApi(0);
    setListCampaign([]);
    setListRegister([]);
    setHasMoreListCamp(true);
    if (typeCampaignURL !== 'all' && typeCampaignURL !== 'voucher_for_shop') {
      getListCampaign({
        offset: 0,
        limit: limitGetListCampaign,
        campaign_type: typeCampaign,
        approval_status: 'approved',
        campaign_participants: typeCampaignURL === 'registered' ? true : null,
        page_id: typeCampaignURL === 'registered' ? productOwner?.id : null
      });
    }
  }, [typeCampaignURL]);

  React.useEffect(() => {
    setListVoucher([]);
    setListRegister([]);
    setHasMoreListVoucher(true);
    if (
      typeCampaignURL === 'voucher_for_shop' ||
      typeCampaignURL === 'registered'
    ) {
      getListVoucherEmso({
        page: 1,
        admin_vouchers: true,
        limit: limitGetListVoucher,
        applicable_object: 'seller',
        registered_voucher: typeCampaignURL === 'registered' ? true : null
      });
    }
    return () => setListVoucher([]);
  }, [typeCampaignURL]);

  const funcLoadCamp = () => {
    let params = {
      offset: offsetGetApi,
      limit: limitGetListCampaign,
      campaign_type: typeCampaign,
      approval_status: 'approved',
      campaign_participants: typeCampaignURL === 'registered' ? true : null,
      page_id: typeCampaignURL === 'registered' ? productOwner?.id : null
    };

    getListCampaign(params);
  };

  const funcLoadListVoucher = () => {
    let params = {
      page: pageGetListVoucher,
      admin_vouchers: true,
      limit: limitGetListVoucher,
      applicable_object: 'seller',
      registered_voucher: typeCampaignURL === 'registered' ? true : null
    };
    getListVoucherEmso(params);
  };

  const funcLoadRegister = () => {
    getListRegister();
  };

  const getListCampaign = async params => {
    if (isLoader) return;

    try {
      setIsLoader(true);
      const res = await getListCampaignEmsoApi(params);
      if (res.status === 200) {
        const newData = res?.data?.data;

        setListCampaign(prev => {
          if (newData && Array.isArray(newData)) {
            return [...prev, ...newData];
          } else {
            return prev;
          }
        });

        setListRegister(prev => {
          if (newData && Array.isArray(newData)) {
            return [...prev, ...newData];
          } else {
            return prev;
          }
        });

        setHasMoreListCamp(res?.data?.data?.length >= limitGetListCampaign);
        setOffsetGetApi(prev => prev + limitGetListCampaign);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoader(false);
    }
  };

  const getListVoucherEmso = async params => {
    if (isLoader) return;

    try {
      setIsLoader(true);

      const res = await getListVoucherShopApi(productOwner.id, params);
      if (res.status === 200) {
        const newData = res.data.data;

        setListVoucher(prev => {
          if (newData && Array.isArray(newData)) {
            return [...prev, ...newData];
          } else {
            return prev;
          }
        });

        setListRegister(prev => {
          if (newData && Array.isArray(newData)) {
            return [...prev, ...newData];
          } else {
            return prev;
          }
        });

        setHasMoreListVoucher(res?.data?.data?.length >= limitGetListVoucher);
        setPageGetListVoucher(prev => prev + 1);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    } finally {
      setIsLoader(false);
    }
  };

  const getListRegister = async () => {
    try {
      if (hasMoreListCamp) {
        await funcLoadCamp();
      }

      if (hasMoreListVoucher) {
        await funcLoadListVoucher();
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    }
  };

  const renderFilterCampaign = () => {
    switch (typeCampaignURL) {
      case 'all':
        return (
          <>
            <FlashSaleList typeCard="flash_sale" />
            <FlashSaleList typeCard="emso_campaign" />
            <FlashSaleList typeCard="voucher_emso" />
          </>
        );

      case 'flash_sale':
      case 'emso_campaign':
        return (
          <Box mt={4}>
            <InfiniteScroll
              dataLength={listCampaign?.length}
              next={funcLoadCamp}
              hasMore={hasMoreListCamp}
              loader={isLoader && <CircularIndeterminate style={{ my: 3 }} />}
              scrollThreshold={0.85}
              style={{ overflow: 'initial' }}
              endMessage={listCampaign?.length < 1 && <EndMessage />}
            >
              <Grid container spacing={2}>
                {listCampaign.map(campaign => (
                  <Grid item xs={6} lg={4}>
                    <CardCampaign campaign={campaign} />
                  </Grid>
                ))}
              </Grid>
            </InfiniteScroll>
          </Box>
        );

      case 'registered':
        return (
          <Box mt={4}>
            <InfiniteScroll
              dataLength={listRegister?.length}
              next={funcLoadRegister}
              hasMore={hasMoreListCamp || hasMoreListVoucher}
              loader={isLoader && <CircularIndeterminate style={{ my: 3 }} />}
              scrollThreshold={0.85}
              style={{ overflow: 'initial' }}
              endMessage={listRegister?.length < 1 && <EndMessage />}
            >
              <Grid container spacing={2}>
                {listRegister.map(item => (
                  <Grid item xs={6} lg={4}>
                    {item?.voucher_type ? (
                      <CardVoucher voucher={item} />
                    ) : (
                      <CardCampaign campaign={item} />
                    )}
                  </Grid>
                ))}
              </Grid>
            </InfiniteScroll>
          </Box>
        );

      case 'voucher_for_shop':
        return (
          <Box mt={4}>
            <InfiniteScroll
              dataLength={listVoucher?.length}
              next={funcLoadListVoucher}
              hasMore={hasMoreListVoucher}
              loader={isLoader && <CircularIndeterminate style={{ my: 3 }} />}
              scrollThreshold={0.85}
              style={{ overflow: 'initial' }}
              endMessage={listVoucher?.length < 1 && <EndMessage />}
            >
              <Grid container spacing={2}>
                {listVoucher.map(voucher => (
                  <Grid item xs={6} lg={4}>
                    <CardVoucher voucher={voucher} />
                  </Grid>
                ))}
              </Grid>
            </InfiniteScroll>
          </Box>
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

  return (
    <>
      <Box className={classes.container}>
        <Stack direction="row" spacing={1} mb={1}>
          {listFilterCampaign.map(filter => (
            <ButtonCustom
              key={filter.title}
              style={{
                margin: '0px 5px',
                width: 'fit-content',
                padding: '0px 16px',
                borderRadius: '50px',
                color:
                  typeCampaignURL === filter.type
                    ? buttonColor.backgroundColor
                    : theme.palette.text
              }}
              label={filter.title}
              action={() =>
                history.push(
                  `/marketplace/shop/campaign?page_id=${productOwner?.page_owner_id}&type=${filter.type}`
                )
              }
              disabled={isLoader}
            />
          ))}
        </Stack>

        <Divider />

        {renderFilterCampaign()}
      </Box>
    </>
  );
};

export default CampaignHome;
