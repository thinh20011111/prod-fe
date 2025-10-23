import {
  Box,
  CardContent,
  CardMedia,
  CircularProgress,
  Container,
  Grid,
  Skeleton,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import moment from 'moment';
import React from 'react';
import { useHistory, useParams } from 'react-router-dom';
import ImageFlashSale from 'src/assets/images/marketPlace/flashSale.png';
import {
  getCampaignProductsApi,
  getDetailCampaignsApi,
  getSuggestionsProductApi
} from 'src/apis/socialMarketplace.api';
import TabSocial from 'src/components/Tabs/TabSocial';
import InfiniteScroll from 'react-infinite-scroll-component';
import { buttonColor } from 'src/constants/styles';
import TabsMoreCampaign from 'src/components/Tabs/TabMoreCampaign';
import noProduct from 'src/assets/images/marketPlace/box.png';

const useStyles = makeStyles((theme: Theme) => ({
  wrapItem: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.palette.background.primary,
    borderRadius: '2px',
    margin: '6px 0px 0px 1px',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-3px)',
      borderRadius: '2px'
    }
  },
  divBox: {
    height: '100%'
  },
  divWrap: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: theme.palette.background.primary
  },
  rootCard: {
    borderRadius: '10px !important',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    cursor: 'pointer'
  },
  wrapBanner: {
    minHeight: '186px',
    border: '1px solid rgb(0 0 0 / 10%)'
  },
  flashSaleAndQuicklookWrap: {
    position: 'absolute',
    bottom: '-1px',
    left: '-1px',
    width: '100%',
    borderLeft: '1px solid white',
    borderRight: '1px solid white',
    borderBottom: '1px solid white'
  },
  quicklookWrap: {
    marginLeft: '5px',
    marginBottom: '5px',
    width: '120px',
    backgroundColor: 'white',
    opacity: 0.8,
    padding: '0 5px',
    borderRadius: '30px',
    [theme.breakpoints.down('sm')]: {
      display: 'none !important'
    }
  },
  quicklookContent: {
    display: 'flex',
    gap: '5px',
    flexDirection: 'row',
    alignItems: 'center'
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 8px 8px 8px !important',
    '&:hover': {
      backgroundColor: theme.palette.background.hover
    },
    '& .MuiCardContent-root': {
      height: '100%'
    },
    height: '100%',
    width: '100%'
  },
  iconTextFlashSale: {
    width: '100px !important'
  },
  wrapContent: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    // padding: '0px 0px 0px 8px',
    width: '100%',
    height: '120px'
  },
  secondaryText: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  priceText: {
    textDecorationLine: 'line-through',
    fontSize: '14px !important'
  },
  salePriceText: {
    fontWeight: '600 !important',
    fontSize: '18px !important',
    color: buttonColor.newTextColor
  },
  salePercentText: {
    color: buttonColor.newTextColor,
    fontSize: '10px !important'
  },
  wrapPrice: {
    display: 'flex',
    justifyContent: 'space-between'
  },
  wrapBoxShowMore: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '30px'
  },
  wrapButtonShowMore: {
    backgroundColor: theme.palette.mode === 'dark' ? '#464646' : 'white',
    padding: '5px 10px',
    border: '2px solid black',
    borderRadius: '25px',
    cursor: 'pointer'
  },
  rootBanner: {
    width: '100%',
    minWidth: '400px'
  },
  bannerCampaign: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    cursor: 'pointer'
  },
  wrapperBanner: {
    width: '100%',
    display: 'flex',
    height: '250px',
    justifyContent: 'center',
    cursor: 'pointer'
  },
  BannerImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center'
  },
  paddingRoot: {
    width: '100%',
    [theme.breakpoints.up('xl')]: {
      maxWidth: '1800px'
    },
    [theme.breakpoints.up('lg')]: {
      padding: '0px 100px'
    },
    [theme.breakpoints.down('lg')]: {
      padding: '0px 10px'
    }
  }
})) as any;

const MarketplaceCampaign = props => {
  const classes = useStyles();
  const params: any = useParams();
  const history = useHistory();
  const theme = useTheme() as any;
  const { runningCampaigns, renderCardProduct } = props;
  const [isLoading, setIsLoading] = React.useState(false);
  const [listChildCampaigns, setListChildCampaigns] = React.useState<any>([]);
  const [childCampaignSelected, setChildCampaignSelected] =
    React.useState<any>(null);
  const [reLoadData, setReLoadData] = React.useState<any>({
    keyTab: null,
    isReload: false
  });
  const [listCampaignProducts, setListCampaignProducts] = React.useState<any>(
    []
  );
  const [listSuggestionProducts, setListSuggestionProducts] =
    React.useState<any>([]);

  const [hasMore, setHasMore] = React.useState<any>(true);
  const [hasMoreSuggestion, setHasMoreSuggestion] = React.useState<any>(true);
  const [loadingCampaignProduct, setLoadingCampaignProduct] =
    React.useState<any>(true);
  const [isShowMoreButton, setIsShowMoreButton] = React.useState<any>(false);
  const [isShowProductSuggestion, setIsShowProductSuggestion] =
    React.useState<any>(false);

  const [paramsFilter, setParamsFilter] = React.useState<any>({
    promotionTimeId: null,
    page: 1
  });
  const [paramsFilterSuggestion, setParamsFilterSuggestion] =
    React.useState<any>({
      promotionTimeId: null,
      offset: 0
    });

  const [viewId, setViewId] = React.useState<any>(null);

  React.useEffect(() => {
    const randomNumber = Math.floor(Math.random() * 9999) + 1;
    const formattedNumber = randomNumber.toString().padStart(4, '0');
    setViewId(formattedNumber);
  }, [params.id]);

  const funcLoad = () => {
    setParamsFilter(prev => ({
      ...prev,
      page: prev.page + 1
    }));
  };

  const funcLoadSuggestion = () => {
    setParamsFilterSuggestion(prev => ({
      ...prev,
      offset: prev.offset + 10
    }));
  };

  React.useEffect(() => {
    if (listChildCampaigns?.length > 0) {
      setChildCampaignSelected(listChildCampaigns[0]);
    }
  }, [JSON.stringify(listChildCampaigns)]);

  const ignoreFirstCampaigns =
    runningCampaigns
      ?.filter(campaign => campaign.position !== 1)
      ?.slice(0, 5) || [];

  let campaignLayout: number[] = [];

  switch (ignoreFirstCampaigns.length) {
    case 1:
      campaignLayout = [12];
      break;
    case 2:
      campaignLayout = [6, 6];
      break;
    case 3:
      campaignLayout = [4, 4, 4];
      break;
    case 4:
      campaignLayout = [4, 4, 4, 12];
      break;
    case 5:
      campaignLayout = [4, 4, 4, 6, 6];
      break;
    default:
      campaignLayout = [];
  }

  const [dataSelected, setDataSelected] = React.useState<any>([]);
  const [campaignInfo, setCampaignInfo] = React.useState<any>(null);

  const getDetailCampaign = async id => {
    try {
      const res = await getDetailCampaignsApi(id);
      if (res.status === 200) {
        setCampaignInfo(res.data);
      }
    } catch (error) {}
  };

  React.useEffect(() => {
    getDetailCampaign(params.id);
  }, [params.id]);

  React.useEffect(() => {
    setDataSelected(childCampaignSelected?.child_campaign_promotions);
  }, [JSON.stringify(childCampaignSelected)]);

  React.useEffect(() => {
    if (dataSelected?.length > 0) {
      setValue(dataSelected[0]?.id);
    }
  }, [JSON.stringify(dataSelected)]);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [value, setValue] = React.useState<any>(null);

  const resetComponent = () => {
    setListSuggestionProducts([]);
    setListCampaignProducts([]);
    setIsLoading(false);
    setReLoadData({
      keyTab: null,
      isReload: false
    });
    setHasMore(true);
    setHasMoreSuggestion(true);
    setLoadingCampaignProduct(true);
    setIsShowMoreButton(false);
    setIsShowProductSuggestion(false);
    setParamsFilter({
      promotionTimeId: null,
      page: 1
    });
    setParamsFilterSuggestion({
      promotionTimeId: null,
      offset: 0
    });
    setValue(null);
    setAnchorEl(null);
    setDataSelected([]);
  };

  React.useEffect(() => {
    resetComponent();
  }, [params.id]);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleClickTab = newValue => {
    if (value === newValue) return;
    setParamsFilter({ ...paramsFilter, page: 1 });
    setLoadingCampaignProduct(true);
    if (newValue !== 'more') {
      setValue(newValue);
    }
    handleClose();
  };

  const handleClickMenu = value => {
    setValue(value.id);
    setParamsFilter({ ...paramsFilter, page: 1 });
    const index = dataSelected.findIndex(item => item.id === value.id);
    let _dataSelected = [...dataSelected];
    if (index !== -1) {
      _dataSelected.splice(index, 1);
      _dataSelected.unshift(value);
    }
    setLoadingCampaignProduct(true);
    setDataSelected(_dataSelected);
    handleClose();
  };

  const fetchListChildCampaigns = async id => {
    try {
      const res = await getDetailCampaignsApi(id);
      if (res.status === 200) {
        setListChildCampaigns(res.data?.child_campaigns?.reverse());
      }
    } catch (error) {}
  };

  const fetchListCampaignProducts = async (id, params) => {
    try {
      const res = await getCampaignProductsApi(id, params);
      if (res.status === 200) {
        const { data, meta } = res.data;
        if (data.length > 0 && paramsFilter.page === 1) {
          setListCampaignProducts(data);
          if (meta?.total <= data.length) {
            setHasMore(false);
            setIsShowProductSuggestion(true);
            setIsShowMoreButton(false);
          } else {
            setHasMore(false);
            setIsShowMoreButton(true);
            setIsShowProductSuggestion(false);
          }
        } else if (
          data?.length === 0 &&
          paramsFilter.page === 1 &&
          !isShowMoreButton
        ) {
          setListCampaignProducts([]);
          setHasMore(false);
        } else if (
          data?.length > 0 &&
          paramsFilter.page > 1 &&
          !isShowMoreButton
        ) {
          if (meta?.total <= data.length * paramsFilter.page) {
            setHasMore(false);
          }
          setListCampaignProducts(preValue => [...preValue, ...data]);
        } else if (
          data?.length === 0 &&
          paramsFilter.page > 1 &&
          !isShowMoreButton
        ) {
          setHasMore(false);
        }
      }
    } catch (error) {
      setLoadingCampaignProduct(false);
      console.log(error);
    } finally {
      setLoadingCampaignProduct(false);
    }
  };

  const fetchListSuggestionProducts = async params => {
    try {
      const res = await getSuggestionsProductApi(params);
      if (res.status === 200) {
        const { data } = res;
        if (data.length > 0 && paramsFilterSuggestion.offset === 0) {
          setListSuggestionProducts(data);
          if (data?.length < 10) {
            setHasMoreSuggestion(false);
          }
        } else if (data?.length === 0 && paramsFilterSuggestion.offset === 0) {
          setListSuggestionProducts([]);
          setHasMoreSuggestion(false);
        } else if (data?.length > 0 && paramsFilterSuggestion.offset > 0) {
          if (data?.length < 10) {
            setHasMoreSuggestion(false);
          }
          setListSuggestionProducts(preValue => [...preValue, ...data]);
        } else if (data?.length === 0 && paramsFilterSuggestion.offset > 0) {
          setHasMoreSuggestion(false);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleShowMoreProducts = () => {
    setHasMore(true);
    setIsShowMoreButton(false);
    setParamsFilter({ ...paramsFilter, page: 2 });
  };
  const renderLoadingProduct = () => (
    <Box className={classes.divWrap}>
      <Box>
        <Skeleton animation="wave" variant="rectangular" height={258} />
      </Box>

      <CardContent className={classes.cardContent}>
        <Box className={classes.wrapContent}>
          <Box className={classes.secondaryText}>
            <Skeleton animation="wave" width="100%" />
            <Skeleton animation="wave" width="100%" />
          </Box>
          <Skeleton animation="wave" width="33%" />
          <Box className={classes.wrapPrice}>
            <Skeleton animation="wave" width="50%" />
            <Skeleton animation="wave" width="30%" />
          </Box>
        </Box>
      </CardContent>
    </Box>
  );

  React.useEffect(() => {
    if (params?.id && reLoadData.keyTab && value) {
      fetchListCampaignProducts(params?.id || 1, {
        limit: 25,
        page: paramsFilter.page,
        child_campaign_id: reLoadData.keyTab,
        child_campaign_promotion_id: value
      });
    }
  }, [JSON.stringify(paramsFilter), params?.id, value, reLoadData.keyTab]);

  React.useEffect(() => {
    if (params?.id) {
      fetchListChildCampaigns(params?.id);
    }
  }, [params?.id]);

  React.useEffect(() => {
    fetchListSuggestionProducts({
      limit: 10,
      offset: paramsFilterSuggestion.offset,
      view_id: viewId
    });
  }, [JSON.stringify(paramsFilterSuggestion), params.id]);

  React.useEffect(() => {
    setReLoadData({ ...reLoadData, keyTab: listChildCampaigns[0]?.id });
    if (listChildCampaigns?.length > 0) {
      setParamsFilter({
        ...paramsFilter,
        promotionTimeId: listChildCampaigns[0]
      });
    }
  }, [JSON.stringify(listChildCampaigns), params.id]);

  return (
    <>
      {isLoading ? (
        <Box
          display={'flex'}
          alignItems={'center'}
          justifyContent={'center'}
          marginTop={'30px'}
        >
          <CircularProgress color="inherit" />
        </Box>
      ) : (
        <Box sx={{ width: '100%' }}>
          {campaignInfo?.second_banner?.url ||
          campaignInfo?.first_banner?.url ? (
            <Box className={classes.wrapperBanner}>
              <img
                onClick={() => {
                  campaignInfo?.campaign_type === 'flash_sale'
                    ? history.push(`/marketplace/flash_sale/${campaignInfo.id}`)
                    : history.push(`/marketplace/campaign/${campaignInfo.id}`);
                }}
                src={
                  campaignInfo?.first_banner?.url ||
                  campaignInfo?.second_banner?.url
                }
                alt="banner MK"
                className={classes.BannerImage}
              />
            </Box>
          ) : null}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                background: theme.palette.mode === 'dark' ? '#000' : '#fff'
              }}
            >
              <TabsMoreCampaign
                data={childCampaignSelected?.child_campaign_promotions}
                dataSelected={dataSelected}
                value={value}
                handleClickMenu={handleClickMenu}
                anchorEl={anchorEl}
                setAnchorEl={setAnchorEl}
                handleClick={handleClick}
                handleClose={handleClose}
                handleClickTab={handleClickTab}
                textTabColor={buttonColor.newBackgroundColor}
                lineTabColor={buttonColor.newBackgroundColor}
              />
            </Box>
            <Box className={classes.paddingRoot}>
              {loadingCampaignProduct ? (
                <Grid
                  container
                  spacing={1}
                  columns={60}
                  sx={{ height: '100%', marginTop: '20px' }}
                >
                  {Array.from(Array(5).keys()).map((el, index) => (
                    <Grid
                      key={index}
                      item
                      xs={30}
                      sm={20}
                      md={15}
                      lg={12}
                      xl={12}
                    >
                      {renderLoadingProduct()}
                    </Grid>
                  ))}
                </Grid>
              ) : listCampaignProducts?.length > 0 ? (
                <Box sx={{ width: '100%' }}>
                  <InfiniteScroll
                    dataLength={listCampaignProducts.length}
                    next={funcLoad}
                    hasMore={hasMore}
                    loader={
                      <Grid
                        container
                        spacing={1}
                        columns={60}
                        sx={{ height: '100%', marginTop: '20px' }}
                      >
                        {Array.from(Array(5).keys()).map((el, index) => (
                          <Grid
                            key={index}
                            item
                            xs={30}
                            sm={20}
                            md={15}
                            lg={12}
                            xl={12}
                          >
                            {renderLoadingProduct()}
                          </Grid>
                        ))}
                      </Grid>
                    }
                    style={{
                      overflow: 'none'
                    }}
                    scrollThreshold={0.8}
                  >
                    <Grid
                      container
                      spacing={1}
                      sx={{ height: '100%' }}
                      columns={60}
                    >
                      {listCampaignProducts.map((el: any) => (
                        <Grid
                          item
                          key={el?.id}
                          xs={30}
                          sm={20}
                          md={15}
                          lg={12}
                          xl={12}
                        >
                          {renderCardProduct(el)}
                        </Grid>
                      ))}
                    </Grid>
                  </InfiniteScroll>
                  {isShowMoreButton && (
                    <Box className={classes.wrapBoxShowMore}>
                      <Box
                        className={classes.wrapButtonShowMore}
                        onClick={handleShowMoreProducts}
                      >
                        <Typography fontSize={13} fontWeight={400}>
                          {'Xem thêm'} <i className="far fa-chevron-right"></i>
                        </Typography>
                      </Box>
                    </Box>
                  )}
                  {isShowProductSuggestion ? (
                    <>
                      <Box className={classes.rootBanner}>
                        <Box
                          sx={{
                            width: '100%',
                            // padding: '0px 153px',
                            marginTop: '20px'
                          }}
                        >
                          <Grid
                            container
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            spacing={2}
                          >
                            {ignoreFirstCampaigns?.map((campaign, index) => (
                              <Grid
                                item
                                xs={campaignLayout[index]}
                                sx={{ overflow: 'hidden' }}
                              >
                                <Box
                                  sx={{
                                    position: 'relative',
                                    width: '100%',
                                    paddingTop: '50%'
                                  }}
                                >
                                  <img
                                    onClick={() =>
                                      history.push(
                                        `/marketplace/campaign/${campaign.id}`
                                      )
                                    }
                                    className={classes.bannerCampaign}
                                    src={campaign?.first_banner?.url}
                                    alt={campaign?.title}
                                  />
                                </Box>
                              </Grid>
                            ))}
                          </Grid>
                        </Box>
                      </Box>
                      <Box
                        sx={{
                          width: '100%',
                          // padding: '0px 153px',
                          marginTop: '20px'
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '100%',
                            backgroundColor: '#f4a30d',
                            padding: '0px 20px',
                            height: '50px',
                            cursor: 'pointer',
                            position: 'relative'
                          }}
                          onClick={() =>
                            history.push('/marketplace/flash_sale')
                          }
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '40px'
                            }}
                          >
                            <CardMedia
                              alt="Logo flash sale"
                              image={ImageFlashSale}
                              component="img"
                              className={classes.iconTextFlashSale}
                            />
                          </Box>
                          <Box
                            sx={{
                              position: 'absolute',
                              right: 30,
                              [theme.breakpoints.down('sm')]: {
                                display: 'none'
                              }
                            }}
                          >
                            <button
                              style={{
                                cursor: 'pointer',
                                backgroundColor: 'white',
                                color: '#f4a30d',
                                borderRadius: '30px',
                                fontSize: '14px',
                                padding: '5px 15px'
                              }}
                            >
                              Xem tất cả
                            </button>
                          </Box>
                        </Box>
                      </Box>
                      <Box sx={{ marginTop: '30px' }}>
                        <Typography
                          align="center"
                          fontSize={28}
                          fontWeight={600}
                        >
                          Khám phá sở thích của bạn
                        </Typography>
                        <InfiniteScroll
                          dataLength={listSuggestionProducts.length}
                          next={funcLoadSuggestion}
                          hasMore={hasMoreSuggestion}
                          loader={
                            <Grid
                              container
                              spacing={1}
                              columns={60}
                              sx={{ height: '100%', marginTop: '20px' }}
                            >
                              {Array.from(Array(5).keys()).map((el, index) => (
                                <Grid
                                  key={index}
                                  item
                                  xs={30}
                                  sm={20}
                                  md={15}
                                  lg={12}
                                  xl={12}
                                >
                                  {renderLoadingProduct()}
                                </Grid>
                              ))}
                            </Grid>
                          }
                          style={{
                            overflow: 'none'
                          }}
                          scrollThreshold={0.4}
                        >
                          <Grid
                            container
                            spacing={1}
                            sx={{ height: '100%' }}
                            columns={60}
                          >
                            {listSuggestionProducts.map((el: any) => (
                              <Grid
                                item
                                key={el?.id}
                                xs={30}
                                sm={20}
                                md={15}
                                lg={12}
                                xl={12}
                              >
                                {renderCardProduct(el)}
                              </Grid>
                            ))}
                          </Grid>
                        </InfiniteScroll>
                      </Box>
                    </>
                  ) : null}
                </Box>
              ) : (
                <Grid item sm={12}>
                  <Box style={{ textAlign: 'center', margin: '40px 0' }}>
                    <img src={noProduct} alt="noProduct" />
                    <Typography sx={{ fontSize: '20px', color: '#333' }}>
                      Chưa có sản phẩm được thêm vào chương trình này
                    </Typography>
                  </Box>
                </Grid>
              )}
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
};

export default MarketplaceCampaign;
