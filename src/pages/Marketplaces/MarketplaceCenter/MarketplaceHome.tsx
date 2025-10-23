import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Grid,
  Rating,
  Skeleton,
  Tooltip,
  Typography,
  useMediaQuery
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  fetchLandingPages,
  getListShopMallApi,
  getShopMallBanners,
  getSuggestionsProductApi
} from 'src/apis/socialMarketplace.api';
import defaultAvatar from 'src/assets/images/avatar_default.jpg';
import iconTop from 'src/assets/images/iconTop.png';
import ImageEmsoMall from 'src/assets/images/marketPlace/emsoMall.png';
import ImageFlashSale from 'src/assets/images/marketPlace/flashSale.png';
import mallBanner from 'src/assets/images/marketPlace/mallBanner.png';
import mallTag from 'src/assets/images/marketPlace/mallTag.png';
import shieldImage from 'src/assets/images/marketPlace/shield.png';
import shieldImageDM from 'src/assets/images/marketPlace/shieldDM.png';
import truckImage from 'src/assets/images/marketPlace/truck.png';
import truckBackImage from 'src/assets/images/marketPlace/truckBack.png';
import truckBackImageDM from 'src/assets/images/marketPlace/truckBackDM.png';
import truckImageDM from 'src/assets/images/marketPlace/truckDM.png';
import topSale from 'src/assets/images/top_sale.png';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import CarouselV3 from 'src/components/Carousel/CarouselV3';
import DialogLandingPage from 'src/components/Dialog/DialogLandingPage';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import { buttonColor } from 'src/constants/styles';
import { formatCurrencyVietNamDong } from 'src/helpers/convertNumberToMoney';
import { formatCountToKOrM } from 'src/helpers/string';
import CountDownFlashSale from './CountDownFlashSale';

const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    justifyContent: 'start',
    alignItems: 'center',
    flexDirection: 'column'
  },
  rootDiv: {
    width: '100%',
    minWidth: '400px',
    borderRadius: '10px !important'
  },
  rootBanner: {
    width: '100%',
    minWidth: '400px'
  },
  secondNavbar: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: theme.palette.mode === 'dark' ? '#303030' : '#fafafa',
    padding: '0px 20px',
    height: '40px',
    marginTop: '20px'
  },
  secondNavbarLeft: {
    display: 'flex',
    flexDirection: 'row',
    gap: '30px'
  },
  secondNavbarLeftText: {
    [theme.breakpoints.up('md')]: {
      color: theme.palette.mode === 'dark' ? 'white' : 'black'
    },
    [theme.breakpoints.down('md')]: {
      display: 'none',
      color: theme.palette.mode === 'dark' ? 'white' : 'black'
    }
  },
  secondNavbarLeftItem: {
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '10px'
  },
  wrapRecommend: {
    width: '100%',
    marginTop: '20px',
    display: 'flex',
    justifyContent: 'center'
  },
  recommendTitle: {
    color: theme.palette.mode === 'dark' ? '#fff' : '#1a1919',
    fontWeight: '600 !important',
    textTransform: 'uppercase',
    fontSize: '22px !important'
  },

  imageCategory: {
    display: 'block',
    width: '80px',
    height: '80px',
    margin: '0px auto'
  },

  wrapMallBanner: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: '#f4a30d',
    padding: '0px 20px',
    height: '50px',
    position: 'relative'
  },
  allHome: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center'
  },
  divWrap: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: theme.palette.background.primary
  },
  wrapBanner: {
    minHeight: 186,
    border: '1px solid rgb(0 0 0 / 10%)'
  },
  wrapThirdBanner: {
    minHeight: 40,
    position: 'absolute',
    bottom: '0px',
    left: '0px',
    border: '1px solid rgb(0 0 0 / 10%)',
    width: '100% !important'
  },
  buttonBannerShowAll: {
    cursor: 'pointer',
    backgroundColor: 'white',
    color: '#f4a30d',
    borderRadius: '30px',
    fontSize: '14px',
    padding: '5px 15px'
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
  wrapContent: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    // padding: '0px 0px 0px 8px',
    width: '100%',
    height: '140px'
  },
  secondaryText: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  wrapPrice: {
    display: 'flex',
    marginTop: '5px',
    justifyContent: 'space-between'
  },
  image: {
    position: 'relative',
    objectFit: 'cover'
  },
  nameProduct: {
    position: 'absolute',
    top: '150px',
    fontSize: '14px',
    background: 'rgba(0, 0, 0, 0.25)',
    color: '#fff',
    padding: '5px 0px',
    width: '100%',
    textAlign: 'center'
  },
  topSearch: {
    position: 'absolute',
    top: '10px',
    left: 0
  },
  topSale: {
    position: 'absolute',
    top: '0',
    right: 0,
    width: '36px',
    height: '40px',
    backgroundImage: `url(${topSale})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: '36px 40px',
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'center'
  },
  wrapSellingWell: {
    width: '100%',
    height: '10px',
    position: 'relative'
  },
  progressSellingWell: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: '10px',
    borderRadius: '5px',
    zIndex: '2',
    background: buttonColor.newBackgroundColor,
    backgroundSize: 'cover'
  },
  remainingProcess: {
    borderRadius: '8px',
    width: 'inherit',
    height: 'inherit',
    background: '#ffbda6',
    position: 'absolute',
    left: 0,
    top: 0,
    zIndex: 1
  },
  iconCampaign: {
    width: '25px !important'
  },
  iconTextFlashSale: {
    width: '100px !important'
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
  wrapItem: {
    width: '100%',
    height: '100%',
    padding: '0 5px',
    borderRadius: '2px',
    margin: '6px 0px 0px 1px',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-3px)',
      borderRadius: '2px'
    }
  },
  rootCard: {
    borderRadius: '10px !important',
    backgroundColor: theme.palette.background.primary,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    cursor: 'pointer',
    position: 'relative'
  },
  mallTagImg: {
    width: '55px',
    height: '25px',
    position: 'absolute',
    zIndex: 98,
    top: '7px',
    left: '-9px'
  },
  divBox: {
    height: '100%'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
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
  wrapItemLoading: {
    padding: '20px 10px',
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    height: '142px'
  },
  wrapMallItemLoading: {
    padding: '20px 10px',
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    height: '250px'
  },
  mallItemBanner: {
    padding: '10px',
    margin: '10px 10px',
    cursor: 'pointer',
    backgroundColor: theme.palette.mode === 'dark' ? '#2e2e2e' : '#fff',
    borderRadius: '10px',
    boxShadow:
      theme.palette.mode === 'dark'
        ? '2px 2px 8px 0px #00000019'
        : '#00000019 1px 0px 5px 0.4px'
  },
  mallItemTitle: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '25px',
    padding: '10px 5px',
    marginTop: '10px',
    boxShadow:
      theme.palette.mode === 'dark'
        ? '#94949461 0px 0px 1px 1px'
        : '#00000019 0px 0px 1px 1px'
  },
  imageMallCategory: {
    display: 'block',
    objectFit: 'cover',
    objectPosition: 'center',
    [theme.breakpoints.up('md')]: {
      width: '110px !important',
      height: '110px !important'
    },
    [theme.breakpoints.down('md')]: {
      width: '90px !important',
      height: '90px !important'
    },
    margin: '0px auto',
    borderRadius: '50%'
  },
  mallItemDiscount: {
    textAlign: 'center',
    marginTop: '20px !important',
    fontSize: '16px',
    fontWeight: '500',
    [theme.breakpoints.down('xl')]: {
      display: 'none !important'
    }
  },
  boxBannerCampaign: {
    position: 'relative',
    width: '100%',
    paddingTop: '50%'
  }
}));

const MarketplaceHome = props => {
  const theme: any = useTheme();
  const {
    renderCardProduct,
    setAllDataInfinity,
    listCategory,
    runningCampaigns,
    listProductFlashSale
  } = props;

  const history = useHistory();
  const dispatch = useDispatch();
  const [numberItem, setNumberItem] = React.useState<any>(0);
  const classes = useStyles();
  const matches = useMediaQuery('(min-width:1600px)');
  const [offset, setOffset] = React.useState<any>(0);
  const [viewId, setViewId] = React.useState<any>(null);
  const [mallPages, setMallPages] = React.useState<any>(null);
  const [landingPage, setLandingPage] = React.useState<any>(null);
  const visited = sessionStorage.getItem('visited');
  const [openAn, setOpenAn] = React.useState(false);
  const [mallShopNumber, setMallShopNumber] = React.useState<number>(4);
  const [categoryPerPage, setCategoryPerPage] = React.useState<number>(6);
  const [shopMallBanners, setShopMallBanners] = React.useState<any>([
    {
      id: 1,
      banner: {
        url: mallBanner
      },
      link_url: '/marketplace/mall'
    }
  ]);

  React.useEffect(() => {
    if (landingPage?.id) {
      setOpenAn(true);
      if (!visited) {
        sessionStorage.setItem('visited', '2');
      } else {
        sessionStorage.setItem('visited', (Number(visited) + 1).toString());
      }
    }
  }, [JSON.stringify(landingPage)]);

  const fetchLandingPage = async params => {
    try {
      const res = await fetchLandingPages(params);
      if (res.status === 200) {
        const data = res?.data?.data;
        if (data && data.length > 0) {
          setLandingPage(data[0]);
        }
      }
    } catch (error) {}
  };

  React.useEffect(() => {
    const randomNumber = Math.floor(Math.random() * 9999) + 1;
    const formattedNumber = randomNumber.toString().padStart(4, '0');
    setViewId(formattedNumber);
  }, []);

  const fetchListPages = async params => {
    try {
      const res = await getListShopMallApi(params);
      if (res.status === 200) {
        setMallPages(res.data);
      }
    } catch (error) {}
  };

  const fetchShopMallBanners = async params => {
    try {
      const res: any = await getShopMallBanners(params);
      if (res.status === 200) {
        const data = res?.data?.data;
        if (data && data?.length > 0) {
          setShopMallBanners(data);
        }
      }
    } catch (error) {}
  };

  React.useEffect(() => {
    fetchListPages(null);
    fetchShopMallBanners({});
    if (visited) {
      fetchLandingPage({ page: visited, limit: 1 });
    } else {
      fetchLandingPage({ page: 1, limit: 1 });
    }
  }, []);

  const flashSaleCampaign = runningCampaigns?.find(
    campaign =>
      campaign?.campaign_type === 'flash_sale' && campaign?.status === 'now'
  );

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

  function transformArray(arr) {
    return arr.reduce((result, currentValue, index) => {
      if (index % 2 === 0) {
        result.push([currentValue]);
      } else {
        result[result.length - 1].push(currentValue);
      }
      return result;
    }, []);
  }

  const listCate = listCategory?.length ? transformArray(listCategory) : [];
  const listMallShop = mallPages?.length ? transformArray(mallPages) : [];

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 400) {
        setNumberItem(1);
        setMallShopNumber(1);
        setCategoryPerPage(2);
      } else if (window.innerWidth > 400 && window.innerWidth < 900) {
        setNumberItem(2);
        setMallShopNumber(2);
        setCategoryPerPage(3);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setNumberItem(3);
        setMallShopNumber(3);
        setCategoryPerPage(4);
      } else if (window.innerWidth > 1200 && window.innerWidth < 1535) {
        setNumberItem(4);
        setMallShopNumber(4);
        setCategoryPerPage(6);
      } else if (window.innerWidth > 1535) {
        setNumberItem(5);
        setMallShopNumber(5);
        setCategoryPerPage(8);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderItem = (item: any, index) => {
    if (!item[0]?.text) {
      return (
        <Box
          key={index}
          sx={{
            borderColor: 'divider',
            height: '284px'
          }}
        >
          {Array.from(Array(2).keys()).map(el => (
            <Box className={classes.wrapItemLoading}>
              <Skeleton
                width="60px"
                height="60px"
                variant="circular"
                animation="wave"
              />
              <Skeleton width="70%" animation="wave" />
            </Box>
          ))}
        </Box>
      );
    } else {
      return (
        <Box key={index} sx={{ display: 'flex', flexDirection: 'column' }}>
          {item?.map(el => (
            <Box
              key={el.id}
              sx={{
                padding: '10px',
                height: '142px'
              }}
            >
              <img
                src={el.icon}
                alt="category"
                className={classes.imageCategory}
                style={{
                  cursor: 'pointer'
                }}
                onClick={() =>
                  history.push(
                    `/marketplace/categories/${el?.id}?sort_by=popular`
                  )
                }
              />
              <Typography
                sx={{
                  textAlign: 'center',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
                onClick={() =>
                  history.push(
                    `/marketplace/categories/${el?.id}?sort_by=popular`
                  )
                }
              >
                {el.text}
              </Typography>
            </Box>
          ))}
        </Box>
      );
    }
  };

  const renderMallBanner = (item: any, type, index) => {
    return (
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          paddingTop: matches ? '80%' : '100%'
        }}
        onClick={() => window.open(item?.link_url, '_blank')}
      >
        <CardMedia
          alt="Logo mall"
          image={item.banner?.url || item.banner?.preview_url}
          component="img"
          className={classes.bannerCampaign}
        />
      </Box>
    );
  };

  const renderMallItem = (item: any, type, index) => {
    if (!item[0]?.title) {
      return (
        <Box
          key={index}
          sx={{
            borderColor: 'divider',
            height: '284px'
          }}
        >
          {Array.from(Array(2).keys()).map(el => (
            <Box className={classes.wrapMallItemLoading}>
              <Skeleton
                width="60px"
                height="60px"
                variant="circular"
                animation="wave"
              />
              <Skeleton width="70%" animation="wave" />
            </Box>
          ))}
        </Box>
      );
    } else {
      return (
        <Box key={index} sx={{ display: 'flex', flexDirection: 'column' }}>
          {item?.map(el => (
            <Box
              key={el.id}
              className={classes.mallItemBanner}
              onClick={() => history.push(`/page/${el?.id}/store`)}
            >
              <img
                src={el?.avatar_media?.url || el?.avatar_url || defaultAvatar}
                alt="category"
                className={classes.imageMallCategory}
              />
              <Box className={classes.mallItemTitle}>
                <Typography noWrap>{el?.title}</Typography>
              </Box>
              <Typography className={classes.mallItemDiscount} color="red">
                GIẢM ĐẾN 50%
              </Typography>
            </Box>
          ))}
        </Box>
      );
    }
  };

  const renderCardFlashSale = (card: any, idx) => {
    let salePriceMin = card?.min_sale_price ?? card?.min_price;
    let salePriceMax = card?.max_sale_price ?? card?.max_price;

    if (card?.id === '') {
      return (
        <Card sx={{ maxWidth: 345, borderRadius: 'unset' }} key={idx}>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Skeleton width="140px" height="200px" animation="wave" />
          </Box>

          <CardContent sx={{ padding: '0px 16px' }}>
            <Skeleton width="100%" animation="wave" />
            <Skeleton width="100%" animation="wave" />
          </CardContent>
        </Card>
      );
    }

    return (
      <Box
        className={classes.wrapItem}
        key={idx}
        onClick={() => {
          history.push(`/product/${card?.id}/about`);
        }}
      >
        <Box className={classes.rootCard}>
          {card?.page?.shop_mall ? (
            <img src={mallTag} alt="mallTag" className={classes.mallTagImg} />
          ) : null}
          <Box className={classes.divBox}>
            <Box className={classes.divWrap}>
              <Box
                sx={{
                  width: '100%',
                  position: 'relative'
                }}
              >
                <CardMedia
                  component="img"
                  height="255"
                  image={
                    card?.product_image_attachments?.[0]?.attachment
                      ?.preview_url ??
                    card?.product_image_attachments?.[0]?.attachment?.url ??
                    card?.product_image_attachments?.[0]?.attachment
                      ?.remote_url ??
                    card?.product_image_attachments?.[0]?.attachment
                      ?.preview_remote_url
                  }
                  className={classes.wrapBanner}
                />
                {card?.flash_sales?.status === 'now' &&
                  card.third_banner?.preview_url && (
                    <CardMedia
                      component="img"
                      height="40"
                      image={card.third_banner?.preview_url}
                      className={classes.wrapThirdBanner}
                    />
                  )}
              </Box>

              <CardContent className={classes.cardContent}>
                <Box className={classes.wrapContent}>
                  <Box className={classes.secondaryText}>
                    <Tooltip title={card?.title}>
                      <Typography
                        gutterBottom
                        component="div"
                        className={classes.lineClamp}
                        style={{
                          fontSize: '14px',
                          fontWeight: '400',
                          width: '100%',
                          height: '42px',
                          color:
                            theme.palette.mode === 'dark' ? '#fff' : '#050505',
                          wordBreak: 'break-word'
                        }}
                      >
                        {card?.title.charAt(0).toUpperCase() +
                          card?.title.slice(1)}
                      </Typography>
                    </Tooltip>
                  </Box>
                  <Grid
                    container
                    direction="row"
                    spacing={1}
                    justifyContent={'space-between'}
                    alignItems="end"
                  >
                    <Grid item>
                      <Box
                        sx={{
                          border: `1px solid ${buttonColor.newTextColor}`,
                          padding: '1px 3px',
                          borderRadius: '3px'
                        }}
                      >
                        <Typography className={classes.salePercentText}>
                          {`${card?.max_discount_percent?.toFixed(0) || 0}%`}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item>
                      <Typography className={classes.salePriceText}>
                        {salePriceMin === salePriceMax
                          ? `${formatCurrencyVietNamDong(salePriceMin)}`
                          : `${formatCurrencyVietNamDong(
                              salePriceMin
                            )} - ${formatCurrencyVietNamDong(salePriceMax)}`}
                      </Typography>
                    </Grid>
                  </Grid>
                  <Box
                    sx={{
                      marginTop: '10px'
                    }}
                  >
                    <Box className={classes.wrapSellingWell}>
                      <Box
                        className={classes.progressSellingWell}
                        width="80%"
                      ></Box>
                      <Box className={classes.remainingProcess}></Box>
                    </Box>
                    <Typography fontSize={12} fontWeight={500}>
                      Đang bán chạy
                    </Typography>
                  </Box>
                  <Grid
                    container
                    direction="row"
                    spacing={1}
                    justifyContent="space-between"
                    sx={{
                      marginTop: '-3px'
                    }}
                  >
                    <Grid item container xs={12}>
                      <Grid item>
                        <Rating
                          name="read-only"
                          value={card?.rating}
                          size="small"
                          readOnly
                        />
                      </Grid>
                      <Grid item>
                        <Typography
                          variant="body2"
                          gutterBottom
                          sx={{
                            fontSize: '13px',
                            fontWeight: 400
                          }}
                        >
                          {`(${formatCountToKOrM(card?.rating_count || 0)})`}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                </Box>
              </CardContent>
            </Box>
          </Box>
        </Box>
      </Box>
    );
  };

  const renderCardTopSearch = (item: any, index) => {
    if (item?.id === '') {
      return (
        <Card sx={{ maxWidth: 345, borderRadius: 'unset' }} key={index}>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Skeleton width="140px" height="200px" animation="wave" />
          </Box>

          <CardContent sx={{ padding: '0px 16px' }}>
            <Skeleton width="100%" animation="wave" />
            <Skeleton width="100%" animation="wave" />
          </CardContent>
        </Card>
      );
    } else {
      return (
        <Card
          sx={{ maxWidth: 345, borderRadius: 'unset', boxShadow: 'unset' }}
          key={index}
        >
          <CardActionArea>
            <CardMedia
              component="img"
              height="170"
              image={item.icon}
              className={classes.image}
            />
            <Box className={classes.nameProduct}>Bán 2k +/ tháng</Box>
            <Box className={classes.topSearch}>
              <img
                src={iconTop}
                alt=""
                style={{ width: '32px', height: '40px' }}
              />
            </Box>
            <CardContent>
              <Typography
                gutterBottom
                variant="h5"
                component="p"
                sx={{
                  color: '#757575',
                  fontSize: '1rem',
                  height: '45px',
                  textAlign: 'center',
                  marginBottom: '0px',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}
              >
                {item.text}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      );
    }
  };

  const renderLoaderCardProduct = () => {
    return (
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
  };

  return (
    <Box className={classes.root}>
      <DialogLandingPage
        open={openAn}
        setOpen={setOpenAn}
        landingPage={landingPage}
      />
      <Box className={classes.rootBanner}>
        <Box className={classes.secondNavbar}>
          <Box className={classes.secondNavbarLeft}>
            <Box className={classes.secondNavbarLeftItem}>
              <CardMedia
                alt="Shield"
                image={
                  theme.palette.mode === 'dark' ? shieldImageDM : shieldImage
                }
                component="img"
                className={classes.iconCampaign}
              />
              <Typography
                variant="subtitle2"
                className={classes.secondNavbarLeftText}
              >
                Mua sắm tiết kiệm
              </Typography>
            </Box>
            <Box className={classes.secondNavbarLeftItem}>
              <CardMedia
                alt="Truck"
                image={
                  theme.palette.mode === 'dark' ? truckImageDM : truckImage
                }
                component="img"
                className={classes.iconCampaign}
              />
              <Typography
                variant="subtitle2"
                className={classes.secondNavbarLeftText}
              >
                Giao hàng nhanh chóng/ An toàn
              </Typography>
            </Box>
          </Box>
          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                cursor: 'pointer',
                color: theme.palette.mode === 'dark' ? 'white' : 'black'
              }}
              onClick={() => history.push('/marketplace/emso_commit')}
            >
              Kinh doanh vì người tiêu dùng Việt
            </Typography>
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
              position: 'relative'
            }}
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
              {flashSaleCampaign && (
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: '10px',
                    alignItems: 'center'
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ cursor: 'pointer', color: 'white', fontSize: '14px' }}
                  >
                    Ends in
                  </Typography>{' '}
                  <CountDownFlashSale flashSaleCampaign={flashSaleCampaign} />
                </Box>
              )}
            </Box>
            {listProductFlashSale?.length > 0 && (
              <Box
                sx={{
                  position: 'absolute',
                  right: 30,
                  [theme.breakpoints.down('sm')]: {
                    display: 'none'
                  }
                }}
                onClick={() => {
                  flashSaleCampaign?.id &&
                    history.push(
                      `/marketplace/flash_sale/${flashSaleCampaign.id}`
                    );
                }}
              >
                <button className={classes.buttonBannerShowAll}>
                  Xem tất cả
                </button>
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* Flash Sale */}
      {listProductFlashSale?.length > 0 && (
        <Grid
          md={12}
          className={classes.allHome}
          sx={{ position: 'relative' }}
          container
          item
        >
          <Box
            className={classes.rootDiv}
            sx={{
              position: 'relative'
            }}
          >
            <CarouselV2
              component={renderCardFlashSale}
              data={listProductFlashSale}
              actionChildren={() => history.push(`/marketplace/flash_sale`)}
              elOfPage={numberItem}
              styleButtonLeft={{
                width: '43px',
                height: '43px',
                top: '44%',
                left: '-16px !important',
                cursor: 'pointer',
                zIndex: '10'
              }}
              styleRoot={{
                backgroundColor: 'transparent',
                padding: '0px',
                borderRadius: 'unset',
                [theme.breakpoints.up('xl')]: {
                  minHeight: '450px !important'
                },
                [theme.breakpoints.down('xl')]: {
                  minHeight: '430px !important'
                }
              }}
              itemComponentStyle={{ overflow: 'initial' }}
              styleButtonRight={{
                width: '43px',
                height: '43px',
                top: '44%',
                right: '-20px !important',
                cursor: 'pointer',
                zIndex: '10'
              }}
              styleIcon={{
                fontSize: '16px'
              }}
              matches={matches}
              typeCarousel="topSearch_market"
              typeButton="out_box"
              typeShowAll={false}
            />
          </Box>
        </Grid>
      )}

      {/* Banner Campaign List */}
      <Box className={classes.rootBanner}>
        <Box width="100%" marginTop="20px">
          <Grid
            container
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
          >
            {ignoreFirstCampaigns?.map((campaign, index) => (
              <Grid
                key={campaign?.id}
                item
                xs={campaignLayout[index]}
                sx={{ overflow: 'hidden' }}
              >
                <Box className={classes.boxBannerCampaign}>
                  <CardMedia
                    component="img"
                    onClick={() =>
                      history.push(`/marketplace/campaign/${campaign.id}`)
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

      {/* Category List*/}
      {listCategory?.length && (
        <Grid md={12} mt="40px" className={classes.allHome} container item>
          <Box
            className={classes.rootDiv}
            sx={{
              position: 'relative'
            }}
          >
            <CarouselV3
              component={renderItem}
              slidesToShow={categoryPerPage}
              slidesToScroll={categoryPerPage}
              data={
                listCategory?.length ? listCate : Array.from(Array(8).keys())
              }
              styleNextIcon={{
                color: theme.palette.mode === 'dark' ? '#fff' : '#000'
              }}
              stylePrevIcon={{
                color: theme.palette.mode === 'dark' ? '#fff' : '#000'
              }}
              styleNextButton={{
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff',
                right: '-20px',
                zIndex: 1
              }}
              stylePrevButton={{
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff',
                left: '-20px',
                zIndex: 1
              }}
            />
          </Box>
        </Grid>
      )}

      <Box className={classes.rootBanner}>
        <Box width="100%" marginTop="20px">
          <Box className={classes.wrapMallBanner}>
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
                image={ImageEmsoMall}
                component="img"
                className={classes.iconTextFlashSale}
              />
            </Box>
            <Box sx={{ position: 'absolute', right: 30 }}>
              <button
                className={classes.buttonBannerShowAll}
                onClick={() => {
                  window.scrollTo({
                    top: 0
                  });
                  history.push('/marketplace/mall');
                }}
              >
                Xem tất cả
              </button>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box className={classes.secondNavbar}>
        <Box className={classes.secondNavbarLeft}>
          <Box className={classes.secondNavbarLeftItem}>
            <CardMedia
              alt="Shield"
              image={
                theme.palette.mode === 'dark' ? shieldImageDM : shieldImage
              }
              component="img"
              className={classes.iconCampaign}
            />
            <Typography
              variant="subtitle2"
              className={classes.secondNavbarLeftText}
            >
              Hàng chính hãng 100%
            </Typography>
          </Box>
          <Box className={classes.secondNavbarLeftItem}>
            <CardMedia
              alt="Truck"
              image={
                theme.palette.mode === 'dark'
                  ? truckBackImageDM
                  : truckBackImage
              }
              component="img"
              className={classes.iconCampaign}
            />
            <Typography
              variant="subtitle2"
              className={classes.secondNavbarLeftText}
            >
              7 ngày miễn phí trả hàng
            </Typography>
          </Box>
          <Box className={classes.secondNavbarLeftItem}>
            <CardMedia
              alt="Truck"
              image={theme.palette.mode === 'dark' ? truckImageDM : truckImage}
              component="img"
              className={classes.iconCampaign}
            />
            <Typography
              variant="subtitle2"
              className={classes.secondNavbarLeftText}
            >
              Miễn phí vận chuyển
            </Typography>
          </Box>
        </Box>
        <Box>
          <Typography
            onClick={() => {
              window.scrollTo({
                top: 0
              });
              history.push('/marketplace/mall');
            }}
            variant="subtitle2"
            sx={{
              cursor: 'pointer',
              color: theme.palette.mode === 'dark' ? 'white' : 'black'
            }}
          >
            Xem tất cả <i className="fas fa-chevron-right"></i>
          </Typography>
        </Box>
      </Box>

      {mallPages?.length > 0 && (
        <Grid
          container
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={1}
          sx={{ marginTop: '10px' }}
        >
          <Grid item xs={12} md={4.5} lg={4.4}>
            <CarouselV3
              component={renderMallBanner}
              autoplay
              slidesToShow={1}
              infinite
              autoplaySpeed={3000}
              slidesToScroll={1}
              dots={true}
              data={shopMallBanners}
              styleNextButton={{
                display: 'none'
              }}
              stylePrevButton={{
                display: 'none'
              }}
            />
          </Grid>
          <Grid item xs={12} md={7.5} lg={7.6}>
            <Box
              className={classes.rootDiv}
              sx={{
                position: 'relative'
              }}
            >
              <CarouselV3
                component={renderMallItem}
                slidesToShow={mallShopNumber}
                slidesToScroll={mallShopNumber}
                data={mallPages?.length ? listMallShop : []}
                styleNextIcon={{
                  color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                }}
                stylePrevIcon={{
                  color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                }}
                styleNextButton={{
                  backgroundColor:
                    theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff',
                  right: '-16px',
                  zIndex: 1
                }}
                stylePrevButton={{
                  backgroundColor:
                    theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff',
                  left: '-16px',
                  zIndex: 1
                }}
              />
            </Box>
          </Grid>
        </Grid>
      )}

      <Grid md={12} lg={12} xl={12} className={classes.allHome} container item>
        <Box className={classes.rootDiv}>
          <Box className={classes.wrapRecommend}>
            <Typography className={classes.recommendTitle}>
              Gợi ý hôm nay
            </Typography>
          </Box>
          {viewId ? (
            <SocialInfinityScroll
              firstLoad={true}
              setAllDataInfinity={setAllDataInfinity}
              renderItem={(product: any) => renderCardProduct(product)}
              typeLoadMore="offset"
              offset={offset}
              setOffset={setOffset}
              limit={10}
              loaderLength={5}
              scrollThreshold="45%"
              apiGetData={getSuggestionsProductApi}
              params={{ view_id: viewId }}
              xs={6}
              sm={4}
              md={3}
              lg={2.4}
              xl={2.4}
              styleRoot={{
                boxSizing: 'border-box',
                backgroundColor: 'transparent',
                boxShadow: 'unset !important',
                border: 'unset'
              }}
              loader={renderLoaderCardProduct()}
            />
          ) : null}
        </Box>
      </Grid>
    </Box>
  );
};

export default MarketplaceHome;
