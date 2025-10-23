import StarIcon from '@mui/icons-material/Star';
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Divider,
  Grid,
  Skeleton,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  getDetailCampaignsApi,
  getListProductFlashSaleNow,
  getListProductInterested,
  getListVoucherApi,
  getListVoucherApiEmso,
  getProductApi
} from 'src/apis/socialMarketplace.api';
import productCoverDefault from 'src/assets/images/group_cover.png';
import ImageTextFlashSale from 'src/assets/images/marketPlace/ImageTextFlashSale.png';
import pageDefault from 'src/assets/images/page.svg';
import progressSale from 'src/assets/images/progress_sale.png';
import topSale from 'src/assets/images/top_sale.png';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { buttonColor, lineClamp } from 'src/constants/styles';
import {
  convertMoneyToVietnameseDongString,
  handlePrice
} from 'src/helpers/string';
import { resetProduct } from 'src/store/action/socialProductAction';
import Voucher from './Voucher';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: '100%',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0 16px'
  },
  banner: {
    '& img': {
      width: '100%',
      objectFit: 'cover'
    },
    marginTop: '30px'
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
  priceSale: {
    color: '#ee4d2d',
    fontSize: '16px !important',
    fontWeight: '500 !important',
    textAlign: 'center'
  },
  wrapSellingWell: {
    width: '100%',
    height: '16px',
    position: 'relative'
  },
  textSellingWell: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    left: 0,
    top: 0,
    height: 'inherit',
    width: 'inherit',
    color: ' #fff',
    fontSize: '12px !important',
    fontWeight: '700 !important',
    zIndex: 3,
    textShadow: '0 0 8px rgba(0,0,0,.12)'
  },
  progressSellingWell: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: '16px',
    borderRadius: '8px 0 0 8px',
    zIndex: '2',
    background: `url(${progressSale}) 0 100% no-repeat`,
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
  allHome: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center'
  },
  rootDiv: {
    width: '100%',
    minWidth: '400px',
    maxWidth: '1400px',
    borderRadius: '10px !important'
  },
  imageTextFlashSale: {
    userDrag: 'none',
    userSelect: 'none',
    width: '130px'
  },
  featuredStore: {
    padding: '20px 10px',
    backgroundColor: theme.palette.background.primary,
    color: '#EE4D2E',
    borderRadius: '10px',
    marginBottom: '20px !important'
  },
  wrapperShop: {
    backgroundColor: theme.palette.mode === 'dark' ? '#2a2a2a' : '#fff',
    paddingTop: '10px',
    paddingRight: '10px',
    borderRadius: '10px',
    minHeight: '255px',
    display: 'flex',
    alignItems: 'center',
    marginBottom: '20px !important'
  },
  noResultShop: {
    backgroundColor: theme.palette.mode === 'dark' ? '#2a2a2a' : '#fff',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '10px 0',
    marginBottom: '20px !important'
  },
  avatarShop: {
    borderRadius: '100%',
    width: '70px',
    height: '70px',
    objectFit: 'cover'
  },
  labelFavouriteShop: {
    background: '#ee4d2d',
    color: 'white',
    padding: '0 5px',
    borderRadius: '2px',
    fontSize: '14px',
    marginRight: '10px'
  },
  labelRatingShop: {
    padding: '0 5px',
    display: 'flex',
    alignItems: 'center'
  },
  starShop: {
    color: '#ffba1c',
    fontSize: '15px'
  },
  ratingShop: {
    fontWeight: '500',
    fontSize: '14px',
    lineHeight: '16px',
    color: '#ee4d2d'
  },
  labelFollower: {
    fontWeight: '400',
    fontSize: '14px',
    lineHeight: '16px',
    color: theme.palette.mode === 'dark' ? '#fff' : 'rgba(0,0,0,.54)',
    marginLeft: '8px'
  },
  buttonShop: {
    minWidth: '140px',
    padding: '6px',
    cursor: 'pointer',
    border: `1px solid ${buttonColor.newBackgroundColor}`,
    color: buttonColor.newTextColor,
    backgroundColor: theme.palette.background.primary,
    transition: 'all 0.4s ease-in-out',
    '&:hover': {
      backgroundColor: buttonColor.newBackgroundColor,
      color: theme.palette.background.primary
    },
    borderRadius: '2px'
  },
  imgCardShop: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  titleCardShop: {
    fontSize: '12px',
    fontWeight: 300,
    width: '100%',
    padding: '2px 4px',
    color: theme.palette.mode === 'dark' ? '#fff' : '#000',
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    wordBreak: 'break-all'
  },
  priceCardShop: {
    fontSize: '12px',
    color: '#ee4d2d',
    fontWeight: 400
  },
  soldCardShop: {
    fontSize: '13px',
    color: theme.palette.mode === 'dark' ? '#fff' : 'rgba(0,0,0,.54)',
    fontWeight: 500
  },
  titleProduct: {
    ...(lineClamp(2) as any)
  }
}));

interface SaleProps {
  renderCardProduct: (product: any) => void;
  listProductFlashSale: [];
}

export default function Sale(props: SaleProps) {
  const { renderCardProduct } = props;

  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const match: any = useRouteMatch();

  const [value, setValue] = React.useState<number>(0);
  const [numberItemCard, setNumberItemCard] = React.useState<any>(0);
  const [numberItemImageSale, setNumberItemImageSale] = React.useState<any>(0);
  const [listProductFlashSale, setListProductFlashSale] = React.useState([]);
  const [saleInfo, setSaleInfo] = React.useState<any>(null);
  const [loadingShop, setLoadingShop] = React.useState(false);
  const [productShop, setProductShop] = React.useState<any>({});
  const [loadingProductShop, setLoadingProductShop] = React.useState(false);
  const [listProductOfShop, setListProductOfShop] = React.useState<any>([]);
  const [listBestSellingProduct, setListBestSellingProduct] = React.useState(
    []
  );
  const [listVoucherSale, setListVoucherSale] = React.useState([]);
  const [listVoucherEmso, setListVoucherEmso] = React.useState([]);

  const getDetailCampaign = async id => {
    setLoadingShop(true);
    let res = await getDetailCampaignsApi(id);
    if (res.status === 200) {
      setLoadingShop(false);
      setSaleInfo(res.data);
      setProductShop(res.data?.flash_sales?.[0].page);
    }
  };

  const getListVoucherSale = async () => {
    try {
      const res = await getListVoucherApiEmso({ time: 'now', limit: 10 });
      if (res.status === 200) {
        setListVoucherSale(res.data?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getListVoucherEmso = async () => {
    try {
      const res = await getListVoucherApi({
        voucher_type: 'emso_voucher'
      });

      if (res.status === 200) {
        setListVoucherEmso(res?.data?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getListProductFlashSale = async () => {
    try {
      const res = await getListProductFlashSaleNow();
      if (res.status === 200) {
        setListProductFlashSale(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchListProduct = async params => {
    try {
      setLoadingProductShop(true);
      const res = await getListProductInterested({
        ...params,
        limit: 3
      });
      if (res.status === 200 && res.data.length > 0) {
        setListProductOfShop(res.data);
      }
    } catch (error) {
    } finally {
      setLoadingProductShop(false);
    }
  };

  React.useEffect(() => {
    if (productShop?.id) {
      fetchListProduct({
        page_id: productShop?.id
      });
      getListVoucherEmso();
    }
  }, [productShop?.id]);

  React.useEffect(() => {
    getListProductFlashSale();
    getListVoucherSale();
    getListVoucherEmso();
  }, []);

  React.useEffect(() => {
    let { key } = match.params;
    if (key) {
      getDetailCampaign(key);
    }
    return () => {
      setSaleInfo(null);
    };
  }, [match.params.key]);

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 400) {
        setNumberItemCard(1);
        setNumberItemImageSale(4);
      } else if (window.innerWidth > 400 && window.innerWidth < 650) {
        setNumberItemCard(2);
        setNumberItemImageSale(4);
      } else if (window.innerWidth > 650 && window.innerWidth < 900) {
        setNumberItemCard(3);
        setNumberItemImageSale(6);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setNumberItemCard(4);
        setNumberItemImageSale(8);
      } else if (window.innerWidth > 1200) {
        setNumberItemCard(6);
        setNumberItemImageSale(8);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  function Banner({ img }) {
    return (
      <Box className={classes.banner}>
        <img src={img} alt="" />
      </Box>
    );
  }

  const getListProductBestSellingProduct = async () => {
    try {
      const res = await getProductApi({
        limit: 30,
        sold: true
      });

      if (res.status === 200) {
        setListBestSellingProduct(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    getListProductBestSellingProduct();
  }, []);

  const renderCardFlashSale = (card: any, idx) => {
    const price = card?.product_variants?.[0]?.price;
    const sale_price = card?.product_variants?.[0]?.sale_price;

    const percentDiscount = (((price - sale_price) * 100) / price).toFixed(0);
    const newCard = card.product_variants?.filter(
      variant => variant.sale_price
    );
    const rangePercentDiscount = newCard?.map((item: any) =>
      Number((((item.price - item.sale_price) * 100) / item.price).toFixed(0))
    );
    let salePriceMin;
    let salePriceMax;
    if (newCard?.length) {
      salePriceMin = Math.min(...newCard.map(item => Number(item.sale_price)));
      salePriceMax = Math.max(...newCard.map(item => Number(item.sale_price)));
    }
    let percentDiscountMin;
    let percentDiscountMax;
    if (rangePercentDiscount?.length) {
      percentDiscountMin = Math.min(...rangePercentDiscount);
      percentDiscountMax = Math.max(...rangePercentDiscount);
    }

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
      <Card
        sx={{ maxWidth: 345, borderRadius: 'unset', boxShadow: 'unset' }}
        key={idx}
        onClick={() => {
          dispatch(resetProduct());
          history.push(`/product/${card?.id}/about`);
        }}
      >
        <CardActionArea>
          <CardMedia
            component="img"
            height="170"
            image={
              card?.product_image_attachments?.[0]?.attachment?.preview_url ??
              card?.product_image_attachments?.[0]?.attachment?.url ??
              card?.product_image_attachments?.[0]?.attachment?.remote_url ??
              card?.product_image_attachments?.[0]?.attachment
                ?.preview_remote_url
            }
            className={classes.image}
          />
          <Box className={classes.topSale}>
            <Typography
              color="#ee4d2d"
              fontSize={
                percentDiscountMin === percentDiscountMax ? '12px' : '10px'
              }
              fontWeight={500}
            >
              {percentDiscountMin === percentDiscountMax
                ? `${percentDiscountMin}%`
                : `${percentDiscountMin}-${percentDiscountMax}%`}
            </Typography>
            <Typography color="#ffffff" fontSize="12px" fontWeight={600}>
              GIẢM
            </Typography>
          </Box>
          <CardContent>
            <Typography gutterBottom className={classes.priceSale}>
              {salePriceMin === salePriceMax
                ? handlePrice(sale_price)
                : `${handlePrice(salePriceMin)} - ${handlePrice(salePriceMax)}`}
            </Typography>
            <Box className={classes.wrapSellingWell}>
              <Typography className={classes.textSellingWell}>
                ĐANG BÁN CHẠY
              </Typography>
              <Box className={classes.progressSellingWell} width="50%"></Box>
              <Box className={classes.remainingProcess}></Box>
            </Box>
          </CardContent>
        </CardActionArea>
      </Card>
    );
  };

  const renderShopProduct = () => (
    <Grid container spacing={2} display={'flex'} justifyContent={'center'}>
      <Grid item sm={12} xs={12} display={'flex'} justifyContent={'center'}>
        <img
          src={
            productShop?.avatar_media?.url ||
            productShop?.avatar_media?.preview_url ||
            productShop?.avatar_media?.show_url ||
            pageDefault
          }
          alt="avatar_shop"
          className={classes.avatarShop}
        />
      </Grid>
      <Grid item sm={12} xs={12} textAlign={'center'}>
        <NameSocial
          name={productShop?.title}
          isPopup
          object={productShop}
          style={{ ...lineClamp(1) }}
        />
      </Grid>
      <Grid
        item
        sm={12}
        xs={12}
        display={'flex'}
        justifyContent={'center'}
        alignItems={'center'}
      >
        <span className={classes.labelFavouriteShop}>Yêu thích</span>
        <Divider orientation="vertical" flexItem />
        <span className={classes.labelRatingShop}>
          <StarIcon className={classes.starShop} />
          <span className={classes.ratingShop}>
            {Number.parseFloat(productShop?.rating).toFixed(2)}
          </span>
        </span>
        <Divider orientation="vertical" flexItem />
        <span className={classes.labelFollower}>
          {productShop?.follow_count} Followers
        </span>
      </Grid>
      <Grid item sm={12} xs={12} display={'flex'} justifyContent={'center'}>
        <button
          className={classes.buttonShop}
          onClick={() =>
            history.push(
              `/page/${productShop.username ?? productShop.id}/store`
            )
          }
        >
          Xem shop
        </button>
      </Grid>
    </Grid>
  );

  const renderCardShopProduct = product => {
    const priceRange: any = product.product_variants?.map(item => item.price);
    return (
      <Grid
        container
        sx={{ cursor: 'pointer' }}
        onClick={() => {
          history.push(`/product/${product.id}/about`);
        }}
      >
        <Grid
          item
          sm={12}
          xs={12}
          sx={{
            border: '1px solid #ccc',
            borderRadius: '10px',
            overflow: 'hidden'
          }}
          height={180}
        >
          <img
            src={
              product?.product_image_attachments?.length
                ? product.product_image_attachments[0]?.attachment?.preview_url
                : productCoverDefault
            }
            alt="title_product"
            className={classes.imgCardShop}
          />
        </Grid>
        <Grid item sm={12} xs={12}>
          <Tooltip title={product?.title}>
            <Typography
              gutterBottom
              component="div"
              className={classes.titleCardShop}
            >
              {product?.title.charAt(0).toUpperCase() + product?.title.slice(1)}
            </Typography>
          </Tooltip>
        </Grid>
        <Grid
          item
          sm={12}
          xs={12}
          display={'flex'}
          justifyContent={'space-between'}
          paddingX={'3px'}
        >
          <Typography
            gutterBottom
            className={classes.priceCardShop}
            component={'span'}
          >
            {convertMoneyToVietnameseDongString(Math.min(...priceRange))}
          </Typography>
          <Typography
            gutterBottom
            className={classes.soldCardShop}
            component={'span'}
          >
            Đã bán {product?.sold}
          </Typography>
        </Grid>
      </Grid>
    );
  };

  return (
    <Box
      className={classes.root}
      sx={{
        backgroundColor:
          saleInfo?.first_banner.meta.original.average_color ??
          'background.primary'
      }}
    >
      <Grid container sx={{ maxWidth: '1200px' }}>
        <Grid item xs={12}>
          <Banner
            img={saleInfo?.first_banner.show_url ?? saleInfo?.first_banner.url}
          />

          {listProductFlashSale?.length > 0 && (
            <Grid
              md={12}
              className={classes.allHome}
              style={{ position: 'relative' }}
              container
              item
            >
              <div
                className={classes.rootDiv}
                style={{
                  position: 'relative'
                }}
              >
                <CarouselV2
                  title={
                    <img
                      src={ImageTextFlashSale}
                      className={classes.imageTextFlashSale}
                      alt="flashSale"
                    />
                  }
                  component={renderCardFlashSale}
                  data={listProductFlashSale}
                  actionChildren={() => history.push(`/marketplace/flash_sale`)}
                  elOfPage={numberItemCard}
                  styleButtonLeft={{
                    width: '30px',
                    height: '30px'
                  }}
                  styleButtonRight={{
                    width: '30px',
                    height: '30px'
                  }}
                  styleIcon={{
                    fontSize: '16px'
                  }}
                  typeCarousel="topSearch_market"
                  typeShowAll={true}
                />
              </div>
            </Grid>
          )}

          <Typography
            className={classes.featuredStore}
            fontSize={24}
            fontWeight={600}
          >
            Cửa Hàng Nổi Bật
          </Typography>

          {loadingShop ? (
            <Grid
              item
              sm={12}
              xs={12}
              className={classes.wrapperShop}
              padding={'0 10px'}
            >
              <Grid container spacing={2} columns={15}>
                <Grid
                  item
                  xs={6}
                  sm={6}
                  display={'flex'}
                  flexDirection={'column'}
                  justifyContent={'center'}
                  alignItems={'center'}
                >
                  <Skeleton variant="circular" width={60} height={60} />
                  <Skeleton
                    variant="text"
                    width={50}
                    sx={{ fontSize: '1rem' }}
                  />
                  <Skeleton
                    variant="text"
                    width={180}
                    sx={{ fontSize: '1rem' }}
                  />
                  <Skeleton variant="rectangular" width={100} height={40} />
                </Grid>
                {Array.from(Array(3)).map((item, index) => (
                  <Grid item xs={3} sm={3}>
                    <Skeleton
                      variant="rectangular"
                      width={'100%'}
                      height={'100%'}
                    />
                  </Grid>
                ))}
              </Grid>
            </Grid>
          ) : productShop?.id ? (
            <Grid item sm={12} xs={12} className={classes.wrapperShop}>
              <Grid container spacing={1} columns={15}>
                <Grid
                  item
                  xs={6}
                  sm={6}
                  display={'flex'}
                  flexDirection={'column'}
                  justifyContent={'center'}
                >
                  {renderShopProduct()}
                </Grid>
                {loadingProductShop
                  ? Array.from(Array(3)).map((item, index) => (
                      <Grid item xs={3} sm={3}>
                        <Skeleton
                          variant="rectangular"
                          width={'100%'}
                          height={'100%'}
                        />
                      </Grid>
                    ))
                  : listProductOfShop?.map((el: any, index: any) => {
                      return (
                        <Grid key={index} item xs={3} sm={3}>
                          {renderCardShopProduct(el)}
                        </Grid>
                      );
                    })}
              </Grid>
            </Grid>
          ) : (
            <Grid item sm={12} className={classes.noResultShop}>
              <Typography fontSize={22} fontWeight={500}>
                Không có cửa hàng nổi bật nào trong chiến dịch này
              </Typography>
            </Grid>
          )}

          <Typography
            className={classes.featuredStore}
            fontSize={24}
            fontWeight={600}
          >
            Top các sản phầm bán chạy
          </Typography>

          <Grid container spacing={2}>
            {listBestSellingProduct.length > 0 &&
              listBestSellingProduct.map((product: any) => (
                <Grid item xs={2} key={product.id}>
                  {renderCardProduct(product)}
                </Grid>
              ))}
          </Grid>

          <Banner img="https://down-vn.img.susercontent.com/file/vn-50009109-efefb58d9f61de300a20b52b94472e37" />

          <Grid container spacing={4} mb="20px">
            {listVoucherSale.length > 0 &&
              listVoucherSale?.map((item: any) => (
                <Grid item xs={6} key={item?.id}>
                  <Voucher
                    type="saleDouble"
                    voucher={item}
                    getListVoucherSale={getListVoucherSale}
                  />
                </Grid>
              ))}
          </Grid>

          <Banner img="https://down-vn.img.susercontent.com/file/vn-50009109-5e894edd5f710161409471860ca1c056" />

          <Grid container spacing={4} mb="20px">
            {listVoucherEmso.length > 0 &&
              listVoucherEmso?.map((item: any) => (
                <Grid item xs={6} key={item?.id}>
                  <Voucher
                    type="saleDouble"
                    voucher={item}
                    getListVoucherSale={getListVoucherEmso}
                  />
                </Grid>
              ))}
          </Grid>

          <Banner img="https://down-vn.img.susercontent.com/file/vn-50009109-e02f29b88466e8a0d3172bb1a592e905" />
          <Banner img="https://down-vn.img.susercontent.com/file/vn-50009109-4b949056288b62199a611b431d27df2b" />
        </Grid>
      </Grid>
    </Box>
  );
}
