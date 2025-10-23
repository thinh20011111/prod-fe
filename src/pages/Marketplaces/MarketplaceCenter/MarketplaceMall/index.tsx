import {
  Box,
  CardContent,
  CardMedia,
  Grid,
  Skeleton,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { getProductApi } from 'src/apis/socialMarketplace.api';
import shieldImage from 'src/assets/images/marketPlace/shield.png';
import shieldImageDM from 'src/assets/images/marketPlace/shieldDM.png';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import truckImage from 'src/assets/images/marketPlace/truck.png';
import truckImageDM from 'src/assets/images/marketPlace/truckDM.png';
import truckBackImage from 'src/assets/images/marketPlace/truckBack.png';
import truckBackImageDM from 'src/assets/images/marketPlace/truckBackDM.png';
import mallBanner from 'src/assets/images/marketPlace/mallHeaderBanner.png';
import CarouselV3 from 'src/components/Carousel/CarouselV3';
import { breadcrumbsStyle } from 'src/constants/styles';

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
    borderRadius: '10px !important',
    [theme.breakpoints.up('xl')]: {
      maxWidth: '1800px'
    },
    [theme.breakpoints.up('lg')]: {
      padding: '0px 100px'
    },
    [theme.breakpoints.down('lg')]: {
      padding: '0px 10px'
    }
  },
  allHome: {
    width: '100%',
    marginTop: '20px',
    display: 'flex',
    justifyContent: 'center'
  },
  imageCategory: {
    display: 'block',
    width: '80px',
    height: '80px',
    margin: '0px auto'
  },
  divWrap: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: theme.palette.background.primary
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
  wrapMallSecondBannerRoot: {
    width: '100%',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : 'white',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center'
  },
  wrapItemLoading: {
    padding: '20px 10px',
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    height: '142px'
  },
  wrapMallSecondBanner: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    gap: '10px',
    alignItems: 'center',
    justifyContent: 'space-between',
    [theme.breakpoints.up('xl')]: {
      maxWidth: '1800px'
    },
    [theme.breakpoints.up('lg')]: {
      padding: '15px 105px'
    },
    [theme.breakpoints.down('lg')]: {
      padding: '15px 10px'
    },
    [theme.breakpoints.down('md')]: {
      display: 'none'
    }
  },
  mallSecondBannerItem: {
    display: 'flex',
    flexDirection: 'row',
    gap: '10px',
    alignItems: 'center'
  },
  iconMall: {
    width: '28px !important'
  },
  iconShipping: {
    width: '35px !important'
  },
  iconShippingReturn: {
    width: '35px !important'
  },
  responsiveHiddenText: {
    [theme.breakpoints.down('lg')]: {
      display: 'none'
    }
  }
}));

const MarketplaceMall = props => {
  const { setAllDataInfinity, renderCardProduct, listCategory } = props;
  const theme: any = useTheme();
  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();

  const history = useHistory();
  const classes = useStyles();
  const [offset, setOffset] = React.useState<any>(0);
  const [categoryPerPage, setCategoryPerPage] = React.useState<number>(6);
  // dữ liệu id categories trả về là string
  const [productCategoryId, setProductCategoryId] = React.useState<
    null | string
  >(query.get('category'));

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 400) {
        setCategoryPerPage(2);
      } else if (window.innerWidth > 400 && window.innerWidth < 900) {
        setCategoryPerPage(3);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setCategoryPerPage(4);
      } else if (window.innerWidth > 1200 && window.innerWidth < 1535) {
        setCategoryPerPage(6);
      } else if (window.innerWidth > 1535) {
        setCategoryPerPage(8);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                margin: '10px',
                height: '142px'
              }}
              onClick={() => {
                if (productCategoryId === el.id) {
                  history.push(`/marketplace/mall`);
                  setProductCategoryId(null);
                } else {
                  history.push(`/marketplace/mall?category=${el.id}`);
                  setProductCategoryId(el.id);
                }
              }}
            >
              <img
                src={el.icon}
                alt="category"
                className={classes.imageCategory}
                style={{
                  borderRadius: '50%',
                  border:
                    productCategoryId === el.id
                      ? `4px solid ${breadcrumbsStyle.color}`
                      : '',
                  cursor: 'pointer'
                }}
              />
              <Typography
                sx={{
                  color:
                    productCategoryId === el.id ? breadcrumbsStyle.color : '',
                  cursor: 'pointer',
                  textAlign: 'center',
                  fontSize: '14px',
                  fontWeight: '600'
                }}
              >
                {el.text}
              </Typography>
            </Box>
          ))}
        </Box>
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
    <Box className={classes.root} sx={{ width: '100%' }}>
      <Box sx={{ width: '100%' }}>
        <CardMedia
          alt="banner mall"
          image={mallBanner}
          component="img"
          sx={{ width: '100%', maxHeight: '250px', objectFit: 'cover' }}
        />
      </Box>
      <Box className={classes.wrapMallSecondBannerRoot}>
        <Box className={classes.wrapMallSecondBanner}>
          <Box className={classes.mallSecondBannerItem}>
            <CardMedia
              alt="Truck"
              image={
                theme.palette.mode === 'dark'
                  ? truckBackImageDM
                  : truckBackImage
              }
              component="img"
              className={classes.iconShippingReturn}
            />
            <Box>
              <Typography fontSize={18} fontWeight={500}>
                7 ngày miễn phí trả hàng{' '}
              </Typography>
              <Typography
                fontSize={13}
                className={classes.responsiveHiddenText}
              >
                Trả hàng miễn phí trong 7 ngày
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              gap: '10px',
              alignItems: 'center'
            }}
          >
            <CardMedia
              alt="Shield"
              image={
                theme.palette.mode === 'dark' ? shieldImageDM : shieldImage
              }
              component="img"
              className={classes.iconMall}
            />
            <Box>
              <Typography fontSize={18} fontWeight={500}>
                Hàng chính hãng 100%{' '}
              </Typography>
              <Typography
                fontSize={13}
                className={classes.responsiveHiddenText}
              >
                Đảm bảo hàng chính hãng hoặc hoàn tiền 100% giá trị đơn hàng
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              gap: '10px',
              alignItems: 'center'
            }}
          >
            <CardMedia
              alt="Truck"
              image={theme.palette.mode === 'dark' ? truckImageDM : truckImage}
              component="img"
              className={classes.iconShipping}
            />
            <Box>
              <Typography fontSize={18} fontWeight={500}>
                Miễn phí vận chuyển
              </Typography>
              <Typography
                fontSize={13}
                className={classes.responsiveHiddenText}
              >
                Giao hàng miễn phí toàn quốc
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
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
      <Grid md={12} lg={12} xl={12} className={classes.allHome} container>
        <Box className={classes.rootDiv}>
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
            apiGetData={getProductApi}
            params={{
              shop_mall: true,
              product_category_id: productCategoryId
            }}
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
        </Box>
      </Grid>
    </Box>
  );
};

export default MarketplaceMall;
