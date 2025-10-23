import {
  Box,
  Breadcrumbs,
  CardContent,
  Grid,
  Link,
  Skeleton,
  Typography,
  useMediaQuery
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useLocation } from 'react-router';
import { useHistory } from 'react-router-dom';
import { getProductApi } from 'src/apis/socialMarketplace.api';
import ButtonOptions from 'src/components/Button/ButtonOptions';
import CarouselV3 from 'src/components/Carousel/CarouselV3';
import { breadcrumbsStyle, buttonColor, lineClamp } from 'src/constants/styles';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Check } from '@mui/icons-material';
import offersBackground from 'src/assets/images/offers_background.png';

const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    justifyContent: 'start',
    alignItems: 'center',
    flexDirection: 'column',
    width: '100%'
  },
  rootDiv: {
    width: '100%',
    minWidth: '400px',
    margin: '0 0 20px',
    position: 'relative',
    display: 'flex',
    justifyContent: 'end'
  },
  wrapRecommend: {
    width: '100%',
    padding: '15px 30px',
    display: 'flex',
    justifyContent: 'center'
  },
  recommendTitle: {
    color: theme.palette.mode === 'dark' ? '#fff' : '#1a1919',
    fontWeight: '600 !important',
    textTransform: 'uppercase',
    fontSize: '22px !important'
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
  cardContent: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '14px',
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
    height: '120px'
  },
  secondaryText: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  wrapPrice: {
    display: 'flex',
    justifyContent: 'space-between'
  },
  filterByDate: {
    padding: '8px 15px',
    border:
      theme.palette.mode === 'dark' ? '1px solid #e2e2e2' : '1px solid #a6a6a6',
    borderRadius: '20px',
    cursor: 'pointer'
  },
  filterByDateSelected: {
    padding: '8px 15px',
    border: `2px solid ${buttonColor.newBackgroundColor}`,
    borderRadius: '20px',
    cursor: 'pointer'
  },
  wrapFilterBox: {
    padding: '15px 20px 20px 30px',
    width: '100%'
  },
  wrapFilterContent: {
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#ffffff',
    borderRadius: '3px',
    padding: '10px 10px 15px 10px'
  },
  wrapButton: {
    display: 'flex',
    maxWidth: '100%',
    height: '62px',
    padding: '10px 4px',
    backgroundColor: theme.palette.mode === 'dark' ? '#121212' : '#f1f2f5',
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  linkBread: {
    '&:hover': {
      cursor: 'pointer'
    }
  },
  wrapCategoryItem: {
    padding: '5px 10px',
    minHeight: '65px',
    margin: '10px 0',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '30px',
    cursor: 'pointer'
  }
}));
const MarketplaceFullStar = props => {
  const { renderCardProduct, listCategory } = props;

  const theme: any = useTheme();
  const classes = useStyles();
  const history = useHistory();

  function useQuery() {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
  }

  let query = useQuery();
  const initSortBy: any = query.get('sort_by');
  const productCategoryIdUrl: any = query.get('product_category_id');
  const matches = useMediaQuery('(min-width:1600px)');
  const listCategoryCarousel: any = [{ id: 'all', text: 'Tất cả' }].concat(
    listCategory
  );

  const [listProducts, setListProducts] = React.useState<any>([]);

  const [numberItem, setNumberItem] = React.useState<any>(4);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [paramsFilter, setParamsFilter] = React.useState<any>({
    product_category_id:
      productCategoryIdUrl === 'all' ? null : productCategoryIdUrl,
    sort_by: initSortBy || 'popular',
    offset: 0,
    full_star: true
  });
  const [hasMore, setHasMore] = React.useState<any>(true);

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 400) {
        setNumberItem(2);
      } else if (window.innerWidth > 400 && window.innerWidth < 900) {
        setNumberItem(3);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setNumberItem(4);
      } else if (window.innerWidth > 1200 && window.innerWidth < 1535) {
        setNumberItem(5);
      } else if (window.innerWidth > 1535) {
        setNumberItem(6);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  React.useEffect(() => {
    const params = {
      limit: 10,
      offset: paramsFilter.offset,
      product_category_id: paramsFilter.product_category_id,
      full_star: true
    };
    getListProducts(params);
  }, [JSON.stringify(paramsFilter)]);

  const getListProducts = async params => {
    try {
      if (isLoading) return;
      setIsLoading(true);
      setHasMore(true);

      const res = await getProductApi(params);
      if (res.status === 200) {
        const { data } = res;
        setHasMore(data?.length >= 10);
        setListProducts(prev => {
          if (data.length && Array.isArray(data)) {
            return [...prev, ...data];
          } else {
            return prev;
          }
        });
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const funcLoad = () => {
    setParamsFilter(prev => ({
      ...prev,
      offset: prev.offset + 10
    }));
  };

  const handleChangeCategory = category => {
    setListProducts([]);
    history.push(`/marketplace/full_star?product_category_id=${category.id}`);
    setParamsFilter({
      ...paramsFilter,
      product_category_id: category.id === 'all' ? null : category.id,
      offset: 0
    });
  };

  const renderLoaderCardProduct = () => {
    return (
      <div className={classes.divWrap}>
        <Box>
          <Skeleton animation="wave" variant="rectangular" height={258} />
        </Box>

        <CardContent className={classes.cardContent}>
          <div className={classes.wrapContent}>
            <div className={classes.secondaryText}>
              <Skeleton animation="wave" width="100%" />
              <Skeleton animation="wave" width="100%" />
            </div>
            <Skeleton animation="wave" width="33%" />
            <Box className={classes.wrapPrice}>
              <Skeleton animation="wave" width="50%" />
              <Skeleton animation="wave" width="30%" />
            </Box>
          </div>
        </CardContent>
      </div>
    );
  };

  const breadcrumbs = [
    <Link
      underline="hover"
      key="1"
      color={breadcrumbsStyle.color}
      onClick={() => history.push('/marketplace/home')}
      fontSize={13}
      className={classes.linkBread}
    >
      Market Space
    </Link>,
    <Link
      key="2"
      underline="none"
      color={
        theme.palette.mode === 'dark'
          ? breadcrumbsStyle.whiteColor
          : breadcrumbsStyle.blackColor
      }
      fontSize={13}
    >
      Đánh giá 5 sao
    </Link>
  ];

  const renderCategory = category => {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', margin: '0 10px' }}>
        <Box
          className={classes.wrapCategoryItem}
          sx={{
            border: theme.palette.border.light,
            cursor: isLoading ? 'initial' : 'pointer',
            transition: 'all 0.25s ease-in-out',
            '&:hover': {
              boxShadow: theme.palette.boxShadow.secondary,
              transform: 'translateY(-4px)'
            },
            background:
              category?.id === productCategoryIdUrl
                ? buttonColor.newBackgroundColor
                : theme.palette.mode === 'dark'
                ? '#4b4b4b'
                : '#fff',
            color:
              category?.id === productCategoryIdUrl
                ? '#fff'
                : theme.palette.mode === 'dark'
                ? '#fff'
                : '#000'
          }}
          onClick={() => {
            if (category.id === productCategoryIdUrl || isLoading) return;
            handleChangeCategory(category);
          }}
        >
          <Typography align="center" sx={{ width: '100%' }}>
            {category?.text}
          </Typography>
        </Box>
      </Box>
    );
  };

  return (
    <>
      <div style={{ margin: '20px 0 10px 0', width: '100%' }}>
        <Breadcrumbs
          separator={
            <i
              className="fa-solid fa-chevron-right"
              style={{ fontSize: '10px', marginTop: '5px' }}
            ></i>
          }
          aria-label="breadcrumb"
        >
          {breadcrumbs}
        </Breadcrumbs>
      </div>
      <div className={classes.root}>
        <Box sx={{ width: '100%' }}>
          <div className={classes.rootDiv}>
            <Box display="flex" gap={2} alignItems="center">
              <Typography fontSize={14} fontWeight={600}>
                Danh mục
              </Typography>
              <ButtonOptions
                label={
                  listCategory?.find(
                    el => el?.id === paramsFilter.product_category_id
                  )?.text || 'Thời trang Nữ'
                }
                endIcon={<ArrowDropDownIcon sx={{ fontSize: '25px' }} />}
                options={listCategory?.map(category => {
                  return {
                    id: category.id,
                    label: (
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontWeight:
                            productCategoryIdUrl === category.id ? 500 : 400
                        }}
                      >
                        <p>{category.text}</p>
                        {productCategoryIdUrl === category.id && (
                          <Check sx={{ fontSize: '16px' }} />
                        )}
                      </div>
                    ),
                    action: () => {
                      if (category.id === productCategoryIdUrl || isLoading)
                        return;
                      handleChangeCategory(category);
                    }
                  };
                })}
                style={{
                  width: '250px',
                  height: '40px',
                  border: '1px solid #000',
                  borderRadius: '20px',
                  margin: '0px 5px',
                  justifyContent: 'space-between',
                  backgroundColor:
                    theme.palette.mode === 'dark' ? '#515151' : '#ffffff',
                  color: theme.palette.mode === 'dark' ? '#e4e6eb' : '#050505',

                  '&:hover': {
                    backgroundColor: 'button.custom.hover'
                  }
                }}
                labelStyle={{ fontSize: '16px', ...lineClamp(1) }}
                popupStyle={{
                  minWidth: '180px',
                  placement: 'bottom',
                  maxHeight: '300px',
                  overflow: 'auto',
                  zIndex: 3
                }}
                popperClassName="boxScrollStyle"
                disabled={isLoading}
              />
            </Box>
            {/* <CarouselV3
              component={renderCategory}
              data={listCategoryCarousel}
              slidesToShow={numberItem}
              slidesToScroll={numberItem}
              styleNextButton={{
                zIndex: 1,
                [theme.breakpoints.down('lg')]: {
                  display: 'none'
                },
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff'
              }}
              stylePrevButton={{
                zIndex: 1,
                [theme.breakpoints.down('lg')]: {
                  display: 'none'
                },
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff'
              }}
              styleNextIcon={{
                color: theme.palette.mode === 'dark' ? '#fff' : '#000'
              }}
              stylePrevIcon={{
                color: theme.palette.mode === 'dark' ? '#fff' : '#000'
              }}
            /> */}
          </div>
          <InfiniteScroll
            dataLength={listProducts.length}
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
                    {renderLoaderCardProduct()}
                  </Grid>
                ))}
              </Grid>
            }
            style={{
              overflow: 'none'
            }}
            scrollThreshold={0.8}
          >
            <Grid container spacing={1} sx={{ height: '100%' }} columns={60}>
              {listProducts?.length > 0 ? (
                listProducts?.map((el: any) => (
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
                ))
              ) : (
                <Box
                  sx={{
                    backgroundColor: 'background.primary',
                    borderRadius: 10,
                    width: '100%',
                    padding: '10px',
                    margin: '20px 0px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <div style={{ marginRight: '20px' }}>
                    <Typography style={{ fontSize: 20 }}>
                      <b>Không có sản phẩm phù hợp</b>
                    </Typography>
                  </div>
                  <img
                    alt=""
                    src={offersBackground}
                    style={{ width: '50px' }}
                  ></img>
                </Box>
              )}
            </Grid>
          </InfiniteScroll>
        </Box>
      </div>
    </>
  );
};

export default MarketplaceFullStar;
