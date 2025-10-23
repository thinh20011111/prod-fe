import { Check } from '@mui/icons-material';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import {
  Alert,
  Box,
  CardContent,
  CardMedia,
  Divider,
  Grid,
  Pagination,
  Rating,
  Skeleton,
  Tooltip,
  Typography,
  useTheme
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import _ from 'lodash';
import queryString from 'querystring';
import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  getCategoriesOfPage,
  getDetailPageMarketApi,
  getDetailProductApi,
  getListCampaignsApi,
  getListProductApi,
  interesteProductApi,
  noInteresteProductApi,
  respondInvitationProduct
} from 'src/apis/socialMarketplace.api';
import productCoverDefault from 'src/assets/images/group_cover.png';
import noProduct from 'src/assets/images/marketPlace/box.png';
import ImageFlashSale from 'src/assets/images/marketPlace/flashSale.png';
import IconFlashSale from 'src/assets/images/marketPlace/icon_flashSale.png';
import IconCart from 'src/assets/images/marketPlace/icon_market_page/IconCart.svg';
import IconCart_dark from 'src/assets/images/marketPlace/icon_market_page/IconCart_dark.svg';
import follower from 'src/assets/images/marketPlace/icon_market_page/follower.svg';
import follower_dark from 'src/assets/images/marketPlace/icon_market_page/follower_dark.svg';
import product from 'src/assets/images/marketPlace/icon_market_page/product.svg';
import product_dark from 'src/assets/images/marketPlace/icon_market_page/product_dark.svg';
import rating from 'src/assets/images/marketPlace/icon_market_page/rating.svg';
import rating_dark from 'src/assets/images/marketPlace/icon_market_page/rating_dark.svg';
import response_message from 'src/assets/images/marketPlace/icon_market_page/response_message.svg';
import response_message_dark from 'src/assets/images/marketPlace/icon_market_page/response_message_dark.svg';
import type_page from 'src/assets/images/marketPlace/icon_market_page/type_page.svg';
import type_page_dark from 'src/assets/images/marketPlace/icon_market_page/type_page_dark.svg';
import clock from 'src/assets/images/marketPlace/icon_market_page/clock.svg';
import clock_dark from 'src/assets/images/marketPlace/icon_market_page/clock_dark.svg';
import mallTag from 'src/assets/images/marketPlace/mallTag.png';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import ButtonOptions from 'src/components/Button/ButtonOptions';
import DialogQuickLookProduct from 'src/components/Dialog/DialogQuickLookProduct';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { formatCurrencyVietNamDong } from 'src/helpers/convertNumberToMoney';
import { formatCountToKOrM, handleTimeShow } from 'src/helpers/string';
import { getProductDetailSuccess } from 'src/store/action/socialProductAction';
import ListProductStore from './ListProductStore';
import VoucherStore from './VoucherStore';
import CountDownFlashSale from 'src/pages/Marketplaces/MarketplaceCenter/CountDownFlashSale';

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%',
    height: '100%',
    ...boxShadow,
    border: '0',
    borderRadius: 10,
    margin: '20px 0px',
    padding: 16,
    minHeight: '500px'
  },
  wrapBody: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column'
  },
  wrapGrid: {
    padding: '20px 20px 0px 20px'
  },
  wrapItem: {
    width: '100%',
    // height: '225px',
    backgroundColor: theme.palette.background.primary,
    borderRadius: '1px',
    margin: '6px 0px 0px 1px',
    transition: '0.3s',
    '&:hover': {
      transform: 'translateY(-3px)'
    },
    '&:hover $quicklookWrap': {
      display: 'block'
    }
  },
  rootCard: {
    borderRadius: '10px !important',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    cursor: 'pointer'
  },
  divBox: {
    height: '100%'
  },
  divWrap: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  wrapBanner: {
    minHeight: 186,
    borderRadius: '1px 1px 0px 0px'
  },
  wrapContent: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: '100%',
    height: '100px'
  },
  wrapContentFilter: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'center',
    width: '100%',
    height: '60px'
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
  cardContent: {
    marginTop: '12px',
    padding: '8px 8px 16px 8px !important',
    width: '100%'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  wrapPagination: {
    margin: '25px auto'
  },
  titleCate: {
    fontSize: '20px !important',
    padding: '20px 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  wrapButton: {
    display: 'flex',
    maxWidth: '100%',
    height: '62px',
    padding: '10px 17px',
    backgroundColor: theme.palette.mode === 'dark' ? '#2A2A2A' : '#EAEAEA',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 'unset',
    margin: '10px 0px'
  },
  textFilter: {
    width: '100%',
    color: theme.palette.mode === 'dark' ? '#fff' : '#050505',
    fontWeight: '500 !important'
  },
  noProduct: {
    marginTop: '50px !important',
    textAlign: 'center'
  },
  iconTextFlashSale: {
    width: '100px !important'
  },
  flashSaleAndQuicklookWrap: {
    position: 'absolute',
    bottom: 0,
    width: '100%'
  },
  quicklookWrap: {
    marginLeft: '5px',
    display: 'none',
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
    fontSize: '10px !important',
    textAlign: 'center'
  },
  headerCategory: {
    fontSize: '22px !important',
    whiteSpace: 'nowrap',
    fontWeight: '500 !important'
  },
  titleCategory: {
    fontSize: '14px !important',
    whiteSpace: 'nowrap',
    fontWeight: '500 !important'
  },
  showMore: {
    fontSize: '14px !important',
    fontWeight: '500 !important'
  },
  titleLocation: {
    display: 'flex',
    alignItems: 'center',
    marginTop: '10px'
  },
  itemInfoPage: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  },
  mallTagImg: {
    width: '47px',
    height: '22px',
    position: 'absolute',
    zIndex: 99,
    top: '7px',
    left: '-10px'
  },
  pagination: {
    '& .MuiPaginationItem-root': {
      color: theme.palette.mode === 'dark' ? '#FFFFFF' : '#000000',
      '&.Mui-selected': {
        backgroundColor: '#F6942F',
        color: '#fff'
      },
      '&:hover': {
        color: '#F6942F'
      }
    }
  },
  '& .MuiRating-iconFilled': {
    color: 'black'
  }
}));

const PageDetailStore = (props: any) => {
  const classes = useStyles();
  const theme = useTheme();
  const history = useHistory();
  const dispatch = useDispatch();
  const match: any = useRouteMatch();

  const meInfo = useSelector((state: any) => state.meReducer);
  const pageId = useSelector((state: any) => state.pageReducer.info.id);
  const pageInfo = useSelector((state: any) => state.pageReducer.info);
  const [productsCountActivated, setProductsCountActivated] =
    React.useState<number>(0);
  function useQuery() {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
  }

  let query = useQuery();
  const initSortBy: any = query.get('sort_by');
  const initProductCategoryId: any = query.get('product_category_id');
  const initPage = query.get('page');
  const initLimit = query.get('limit');
  const sortByParam: any = query.get('sort_by') || 'popular';

  const itemWidth: any = React.useRef();
  const cateRef: any = useRef(null);

  const [productList, setProductList] = React.useState<any[]>([]);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [paramsFilter, setParamsFilter] = React.useState<any>({
    product_category_id: initProductCategoryId || '1',
    sort_by: initSortBy || 'popular',
    page: !isNaN(initPage ? +initPage : NaN) ? Number(initPage) : 1,
    limit: !isNaN(initLimit ? +initLimit : NaN) ? Number(initLimit) : 8
  });
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [totalProduct, setTotalProduct] = React.useState<number>(0);
  const [data, setData] = React.useState([
    {
      id: '1',
      title: 'Dạo'
    },
    {
      id: 'all',
      title: 'Tất cả sản phẩm'
    }
  ]);
  const [happeningCampaigns, setHappeningCampaigns] = React.useState<any>([]);
  const [listJoinProduct, setListJoinProduct] = React.useState<any>([]);
  const [showMore, setShowMore] = React.useState<any>(false);
  const [openQuickLook, setOpenQuickLook] = React.useState<boolean>(false);
  const [quickLookProduct, setQuickLookProduct] = React.useState<any>(null);
  const [isQuickLookLoading, setIsQuickLookLoading] =
    React.useState<boolean>(false);
  const [cardWidth, setCardWidth] = React.useState<number>(0);

  React.useEffect(() => {
    if (pageId) {
      fetchCategoriesOfPage({
        page_id: pageId
      });
      fetchDataPageFromServerMarket(pageId);
    }
  }, [pageId]);

  React.useEffect(() => {
    const queryParams = queryString.parse(
      history.location.search.replace('?', '')
    );
    const newQueryParams = {
      ...queryParams,
      ...paramsFilter,
      product_category_id: paramsFilter.product_category_id
    };
    let _newQueryParams = _.pickBy(
      newQueryParams,
      value =>
        value !== null &&
        value !== undefined &&
        (!Array.isArray(value) || value.length !== 0) &&
        (typeof value !== 'string' || value !== '')
    );
    let queryUrl;
    if (_newQueryParams.product_category_id === '1') {
      queryUrl = history.location.pathname;
      _newQueryParams = {
        page: newQueryParams.page,
        limit: newQueryParams.limit,
        sort_by: newQueryParams.sort_by
      };
    } else if (_newQueryParams.product_category_id === 'all') {
      const { product_category_id, ...__newQueryParams } = _newQueryParams;
      queryUrl =
        '?' +
        queryString.stringify({
          ..._newQueryParams
        });
      _newQueryParams = __newQueryParams;
    } else {
      queryUrl = '?' + queryString.stringify(_newQueryParams);
    }
    if (queryUrl !== match?.url) {
      history.push(queryUrl);
    }
    getProductList({ ..._newQueryParams, page_id: pageId });
  }, [JSON.stringify(paramsFilter), pageId]);

  React.useEffect(() => {
    if (pageId) {
      const params = {
        page_id: pageId,
        status: 'now',
        campaign_type: ['shop_flash_sale']
      };
      fetchListHappeningCampaigns(params);
    }
  }, [pageId]);

  const dataCategoryRight = () => {
    return [
      { id: 'popular', title: 'Phổ biến' },
      { id: 'latest', title: 'Mới nhất' },
      { id: 'top_sales', title: 'Bán chạy' },
      { id: 'low_to_high', title: 'Giá Thấp đến Cao' },
      { id: 'high_to_low', title: 'Giá Cao đến Thấp' }
    ];
  };

  const fetchListHappeningCampaigns = async params => {
    try {
      const res = await getListCampaignsApi(params);
      if (res.status === 200) {
        setHappeningCampaigns(res.data);
      }
    } catch (error) {}
  };

  const fetchCategoriesOfPage = async params => {
    try {
      const res = await getCategoriesOfPage(params);
      if (res.status === 200) {
        setData(() => [
          ...data,
          ...res.data.map(item => ({
            id: item.product_category?.id,
            title: item.product_category?.text
          }))
        ]);
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Đã có lỗi xảy ra, vui lòng thử lại'
      });
      setOpenSnackbar(true);
    }
  };

  const fetchDataPageFromServerMarket = React.useCallback(
    async (id: string | number) => {
      try {
        const res = await getDetailPageMarketApi(id);
        if (res.status === 200) {
          setProductsCountActivated(res.data.products_count_activated);
        }
      } catch (error) {
        setNoti({
          code: 400,
          message: 'Đã có lỗi xảy ra, vui lòng thử lại'
        });
        setOpenSnackbar(true);
      }
    },
    []
  );

  const getProductList = async (params: any) => {
    setIsLoading(true);
    try {
      const { page, ..._params } = params;
      const res = await getListProductApi({
        ..._params,
        sort_by: _params.sort_by === 'popular' ? null : _params.sort_by,
        offset: (parseInt(params.page) - 1) * parseInt(params.limit),
        status: 'activated'
      });
      if (res.status === 200) {
        setProductList(res.data.data);
        setTotalProduct(res.data.meta.total);
        setIsLoading(false);
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Đã có lỗi xảy ra, vui lòng thử lại'
      });
      setOpenSnackbar(true);
      setParamsFilter({
        product_category_id: '1',
        sort_by: 'popular',
        page: 1,
        limit: 8
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getQuickLookProduct = async product => {
    setIsQuickLookLoading(true);
    try {
      const res = await getDetailProductApi(product.id);
      if (res.status === 200) {
        dispatch(getProductDetailSuccess(res.data));
        setQuickLookProduct(res.data);
      }
    } catch (error) {
    } finally {
      setIsQuickLookLoading(false);
    }
  };

  const handleJoinProduct = async (
    idProduct: any,
    idProductFollower: any,
    typeJoin: any
  ) => {
    let response;
    let { key } = match.params;
    if (key === 'invites') {
      if (typeJoin === 'interested' && idProduct) {
        response = await respondInvitationProduct(idProduct, {
          status: 'approved'
        });
      } else if (typeJoin === 'no_interested' && idProduct) {
        response = await respondInvitationProduct(idProduct, {
          status: 'rejected'
        });
      }
    } else {
      if (typeJoin === 'interested' && idProduct) {
        response = await interesteProductApi(idProduct);
      } else if (typeJoin === 'no_interested' && idProduct) {
        response = await noInteresteProductApi(idProduct, idProductFollower);
      }
    }

    if (response.status === 200) {
      setListJoinProduct(
        [{ id: idProduct, typeJoin: typeJoin }].concat(listJoinProduct)
      );
    }
  };

  const handleChangePagination = (e: any, value: number) => {
    setParamsFilter({
      ...paramsFilter,
      product_category_id:
        paramsFilter?.product_category_id === '1'
          ? 'all'
          : paramsFilter?.product_category_id,
      page: value
    });
    cateRef.current.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const handleClickTab = newValue => {
    if (newValue !== 'more') {
      setParamsFilter({
        ...paramsFilter,
        product_category_id: newValue?.toString(),
        page: 1
      });
      if (newValue !== '1') {
        cateRef.current.scrollIntoView({
          behavior: 'smooth'
        });
      }
    }
  };

  const renderFilter = () => (
    <Grid item sm={12} xs={12}>
      <Box
        className={classes.wrapContentFilter}
        sx={{
          border: 'unset',
          backgroundColor: 'transparent'
        }}
      >
        <ButtonOptions
          label={(() => {
            switch (sortByParam) {
              case 'popular':
                return 'Phổ biến';
              case 'latest':
                return 'Mới Nhất';
              case 'top_sales':
                return 'Bán chạy';
              case 'low_to_high':
                return 'Giá Thấp đến Cao';
              case 'high_to_low':
                return 'Giá Cao đến Thấp';
              default:
                return;
            }
          })()}
          endIcon={<ArrowDropDownIcon sx={{ fontSize: '25px' }} />}
          options={dataCategoryRight().map(data => {
            return {
              id: data.id,
              label: (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontWeight: sortByParam === data.id ? 500 : 400
                  }}
                >
                  <Typography>{data.title}</Typography>
                  {sortByParam === data.id && (
                    <Check sx={{ fontSize: '16px' }} />
                  )}
                </div>
              ),
              action: () => {
                setParamsFilter({
                  ...paramsFilter,
                  sort_by: data.id,
                  product_category_id:
                    paramsFilter?.product_category_id === '1'
                      ? 'all'
                      : paramsFilter?.product_category_id,
                  page: 1
                });
              }
            };
          })}
          style={{
            width: '200px',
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
          labelStyle={{ fontSize: '16px' }}
          popupStyle={{ minWidth: '180px', placement: 'bottom' }}
        />
      </Box>
    </Grid>
  );

  const renderLoadingLeft = () =>
    Array.from(Array(5))?.map(item => (
      <div className={classes.titleLocation}>
        <Skeleton
          width="30px"
          height="20px"
          variant="circular"
          animation="wave"
          sx={{ borderRadius: 'unset', marginRight: '10px' }}
        />
        <Skeleton width="70%" animation="wave" />
      </div>
    ));

  const renderCategoryLeft = (data: any) => {
    return (
      <>
        {(!showMore ? data?.slice(0, 5) : data)?.map(item => (
          <ButtonCustom
            key={item?.id}
            label={
              <Typography
                sx={{
                  display: '-webkit-box',
                  overflow: 'hidden',
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: 'vertical',
                  fontWeight:
                    item?.id?.toString() === paramsFilter?.product_category_id
                      ? 500
                      : 400,
                  color:
                    item?.id?.toString() === paramsFilter?.product_category_id
                      ? '#f38434'
                      : theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#616060'
                }}
              >
                {item.title}
              </Typography>
            }
            style={{
              backgroundColor: 'transparent',
              color: 'text.primary',
              justifyContent: 'start',
              padding: '0px 10px'
            }}
            action={() => {
              setParamsFilter({
                ...paramsFilter,
                product_category_id: item?.id?.toString(),
                page: 1
              });
            }}
          />
        ))}
        <ButtonCustom
          label={
            !showMore ? (
              <Typography className={classes.showMore}>Xem thêm</Typography>
            ) : (
              <Typography className={classes.showMore}>Thu gọn</Typography>
            )
          }
          style={{
            marginTop: '10px',
            backgroundColor:
              theme.palette.mode === 'dark' ? '#4b4b4b' : '#e4e6eb',
            color: theme.palette.mode === 'dark' ? '#e4e6eb' : '#050505',
            justifyContent: 'center',
            padding: '0px 2px'
          }}
          action={() => setShowMore(!showMore)}
        />
      </>
    );
  };

  const renderCardProduct = (product: any) => {
    let priceMin = product.min_price || 0;
    let priceMax = product.max_price || 0;
    let salePriceMin = product.min_sale_price;
    let salePriceMax = product.max_sale_price;
    let percentPrice = product?.max_discount_percent?.toFixed(0) || 0;

    const handleShow = product => {
      setOpenQuickLook(true);
      getQuickLookProduct(product);
    };
    return (
      <div className={classes.wrapItem} ref={itemWidth} key={product.id}>
        <div className={classes.rootCard}>
          <Box className={classes.divBox}>
            <div className={classes.divWrap}>
              <Box sx={{ width: '100%', position: 'relative' }}>
                {product?.page?.shop_mall ? (
                  <img
                    src={mallTag}
                    alt="mallTag"
                    className={classes.mallTagImg}
                  />
                ) : null}
                <CardMedia
                  onClick={() => {
                    history.push(`/product/${product.id}/about`);
                  }}
                  component="img"
                  height={itemWidth.current?.clientWidth}
                  image={
                    product?.product_image_attachments?.length
                      ? product.product_image_attachments[0]?.attachment
                          ?.preview_url
                      : productCoverDefault
                  }
                  className={classes.wrapBanner}
                  sx={{
                    height: '186px',
                    objectFit: 'cover',
                    width: '100%'
                  }}
                />
                <div className={classes.flashSaleAndQuicklookWrap}>
                  <div
                    className={classes.quicklookWrap}
                    onClick={() => handleShow(product)}
                  >
                    <div className={classes.quicklookContent}>
                      <div style={{ marginTop: '5px' }}>
                        <RemoveRedEyeIcon
                          sx={{ fontSize: '16px', color: 'black' }}
                        />
                      </div>
                      <div style={{ fontSize: '14px', color: 'black' }}>
                        {' '}
                        Xem nhanh
                      </div>
                    </div>
                  </div>
                  {product?.flash_sales &&
                    product.flash_sales?.status === 'now' && (
                      <div
                        style={{
                          width: '100%'
                        }}
                      >
                        <CardMedia
                          component="img"
                          height={'40px'}
                          width={'100%'}
                          image={
                            'https://down-vn.img.susercontent.com/file/1ad6ed217fcc1d4605c24ec2b64ed030'
                          }
                        />
                      </div>
                    )}
                </div>
              </Box>

              <CardContent
                onClick={() => {
                  history.push(`/product/${product.id}/about`);
                }}
                className={classes.cardContent}
              >
                <div className={classes.wrapContent}>
                  <div className={classes.secondaryText}>
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      color="text.secondary"
                    >
                      {!!product?.start_time &&
                        formatDateTimeToStringDateTime(
                          product?.start_time,
                          true
                        )}
                    </Typography>
                    <Tooltip title={product?.title}>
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
                        {product?.title.charAt(0).toUpperCase() +
                          product?.title.slice(1)}
                      </Typography>
                    </Tooltip>
                  </div>
                  <Grid
                    container
                    direction="row"
                    justifyContent={salePriceMin ? 'space-between' : 'left'}
                    alignItems="end"
                  >
                    {salePriceMax !== 0 && (
                      <Grid item>
                        <Typography className={classes.salePriceText}>
                          {salePriceMin === salePriceMax
                            ? `${formatCurrencyVietNamDong(salePriceMax)}`
                            : `${formatCurrencyVietNamDong(
                                salePriceMin
                              )} - ${formatCurrencyVietNamDong(salePriceMax)}`}
                        </Typography>
                      </Grid>
                    )}
                    {salePriceMin !== 0 && (
                      <Grid item sx={{ marginBottom: '4px' }}>
                        <Box
                          sx={{
                            border: `1px solid ${buttonColor.newTextColor}`,
                            padding: '1px 3px',
                            borderRadius: '3px',
                            width: '40px'
                          }}
                        >
                          <Typography className={classes.salePercentText}>
                            {`-${percentPrice}%`}
                          </Typography>
                        </Box>
                      </Grid>
                    )}
                    <Grid item sx={{ marginBottom: '3px' }}>
                      <Typography
                        className={
                          salePriceMin
                            ? classes.priceText
                            : classes.salePriceText
                        }
                      >
                        {(priceMin !== 0 || priceMax !== 0) &&
                        priceMin === priceMax
                          ? `${formatCurrencyVietNamDong(priceMax)}`
                          : salePriceMax
                          ? `${formatCurrencyVietNamDong(priceMax)}`
                          : `${formatCurrencyVietNamDong(
                              priceMin
                            )} - ${formatCurrencyVietNamDong(priceMax)}`}
                      </Typography>
                    </Grid>
                  </Grid>
                  <Box
                    className={classes.wrapPrice}
                    sx={{
                      flexDirection: cardWidth > 165 ? 'row' : 'column'
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between'
                      }}
                    >
                      <div style={{ display: 'flex' }}>
                        <Rating
                          name="read-only"
                          value={product?.rating}
                          size="small"
                          readOnly
                          precision={0.5}
                        />
                        <Typography
                          variant="body2"
                          gutterBottom
                          sx={{
                            fontSize: '13px',
                            fontWeight: 400
                          }}
                        >
                          {' '}
                          {`(${formatCountToKOrM(product?.rating_count || 0)})`}
                        </Typography>
                      </div>
                      <div>
                        <CardMedia
                          alt="icon flash sale"
                          image={
                            theme.palette.mode === 'dark'
                              ? IconCart_dark
                              : IconCart
                          }
                          component="img"
                          style={{ width: 'auto' }}
                        />
                      </div>
                    </Box>
                    {product && product.sold >= 100 && (
                      <Typography
                        variant="body2"
                        gutterBottom
                        sx={{
                          fontSize: '13px',
                          fontWeight: 400
                        }}
                      >
                        Đã bán {formatCountToKOrM(product?.sold || 0)}
                      </Typography>
                    )}
                  </Box>
                </div>
              </CardContent>
            </div>
          </Box>
        </div>
      </div>
    );
  };

  const renderLoading = () => {
    return (
      <div className={classes.wrapItem} ref={itemWidth}>
        <div className={classes.rootCard}>
          <Box className={classes.divBox}>
            <div className={classes.divWrap}>
              <Box
                sx={{
                  width: '100%',
                  height: itemWidth.current?.clientWidth
                    ? itemWidth.current?.clientWidth
                    : 'auto'
                }}
              >
                <Skeleton
                  animation="wave"
                  variant="rectangular"
                  height={itemWidth.current?.clientWidth || 183}
                />
              </Box>

              <CardContent className={classes.cardContent}>
                <div className={classes.wrapContent}>
                  <div className={classes.secondaryText}>
                    <Skeleton
                      animation="wave"
                      sx={{ fontSize: '14px', fontWeight: 500 }}
                    />
                  </div>
                  <Skeleton
                    animation="wave"
                    sx={{ fontSize: '16px', fontWeight: 400 }}
                  />
                  <Box className={classes.wrapPrice}>
                    <Skeleton
                      animation="wave"
                      sx={{ fontSize: '13px', fontWeight: '400' }}
                      width="100%"
                    />
                  </Box>
                </div>
              </CardContent>
            </div>
          </Box>
        </div>
      </div>
    );
  };

  const infoPageList = [
    {
      icon: theme.palette.mode === 'dark' ? product_dark : product,
      title: 'Sản Phẩm',
      value: productsCountActivated
    },
    {
      icon: theme.palette.mode === 'dark' ? rating_dark : rating,
      title: 'Đánh giá',
      value: `${pageInfo?.rating?.toFixed(1)} (${
        pageInfo.review_count
      } Đánh Giá) `
    },
    {
      icon: theme.palette.mode === 'dark' ? follower_dark : follower,
      title: 'Lượt Theo dõi',
      value: pageInfo.follow_count
    },
    {
      icon:
        theme.palette.mode === 'dark'
          ? response_message_dark
          : response_message,
      title: 'Tỉ lệ Phản hồi chat',
      value: '100%'
    },
    {
      icon: theme.palette.mode === 'dark' ? type_page_dark : type_page,
      title: 'Loại hình kinh doanh',
      value: pageInfo.page_type === 'personal' ? 'Cá Nhân' : 'Doanh Nghiệp'
    },
    {
      icon: theme.palette.mode === 'dark' ? clock_dark : clock,
      title: 'Tham Gia',
      value: handleTimeShow(pageInfo.created_at) + ' trước'
    }
  ];

  const flashSaleCampaign = happeningCampaigns?.[0];

  return (
    <>
      <Box
        className={classes.root}
        sx={{ backgroundColor: 'background.primary' }}
      >
        <div
          style={{
            width: '100%',
            marginTop: '20px'
          }}
        >
          {flashSaleCampaign ? (
            <div
              style={{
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
              onClick={() => history.push(`/marketplace/flash_sale/${pageId}`)}
            >
              <div
                style={{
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
                {true && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      gap: '10px',
                      alignItems: 'center'
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        cursor: 'pointer',
                        color: 'white',
                        fontSize: '14px'
                      }}
                    >
                      Ends in
                    </Typography>{' '}
                    {/* <CountDownFlashSale flashSaleCampaign={flashSaleCampaign} /> */}
                  </div>
                )}
              </div>
              <div style={{ position: 'absolute', right: 30 }}>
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
                  <i>Xem tất cả</i>
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {pageInfo?.status !== 'active' ? (
          <Alert severity="warning">Cửa hàng đang tạm nghỉ bán</Alert>
        ) : (
          <>
            {flashSaleCampaign && (
              <Box
                sx={{
                  width: '100%',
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
                      gap: '25px'
                    }}
                  >
                    <CardMedia
                      alt="icon flash sale"
                      image={IconFlashSale}
                      component="img"
                      style={{ width: 'auto' }}
                    />
                    <CardMedia
                      alt="Logo flash sale"
                      image={ImageFlashSale}
                      component="img"
                      className={classes.iconTextFlashSale}
                    />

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
                        sx={{
                          cursor: 'pointer',
                          color: 'white',
                          fontSize: '14px'
                        }}
                      >
                        Ends in
                      </Typography>{' '}
                      <CountDownFlashSale
                        flashSaleCampaign={flashSaleCampaign}
                      />
                    </Box>
                  </Box>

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
                  ></Box>
                </Box>
              </Box>
            )}

            <VoucherStore
              setOpenSnackbar={setOpenSnackbar}
              setNoti={setOpenSnackbar}
              pageId={pageId}
              handleClickTab={handleClickTab}
            />

            <Grid sx={{ width: '100%', ml: 0, p: 2 }} container spacing={2}>
              {infoPageList.map((item, idx) => (
                <Grid
                  key={item.title}
                  className={classes.itemInfoPage}
                  item
                  sm={4}
                >
                  <CardMedia
                    component="img"
                    src={item.icon}
                    sx={{
                      width: '26px',
                      height: 'auto'
                    }}
                  />
                  <Typography>
                    {`${item.title}`}:{' '}
                    <span style={{ color: buttonColor.newTextColor }}>
                      {item.value}
                    </span>
                  </Typography>
                </Grid>
              ))}
            </Grid>

            <Divider />
            <ListProductStore
              setOpenSnackbar={setOpenSnackbar}
              setNoti={setNoti}
              pageId={pageId}
              renderCardProduct={renderCardProduct}
            />

            <Box className={classes.wrapBody} ref={cateRef}>
              <Grid container spacing={1}>
                <Grid item sm={2} sx={{ height: '90vh', overflow: 'auto' }}>
                  <div style={{ marginTop: '24px' }}>
                    <Typography className={classes.headerCategory}>
                      Danh mục
                    </Typography>
                    <Divider
                      style={{ marginTop: '10px', marginBottom: '10px' }}
                    />
                    {data?.length
                      ? renderCategoryLeft(data)
                      : renderLoadingLeft()}
                  </div>
                </Grid>
                <Grid item sm={10}>
                  {renderFilter()}
                  <Grid container item sm={12} spacing={1}>
                    {isLoading ? (
                      Array.from(Array(paramsFilter.limit).keys()).map(
                        (el, idx) => (
                          <Grid key={`${el}-${idx}`} item sm={3}>
                            {renderLoading()}
                          </Grid>
                        )
                      )
                    ) : productList?.length > 0 ? (
                      productList.map(product => (
                        <Grid item sm={3}>
                          {renderCardProduct(product)}
                        </Grid>
                      ))
                    ) : (
                      <Grid item sm={12} className={classes.noProduct}>
                        <img src={noProduct} alt="noProduct" />
                        <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                          Không có sản phẩm phù hợp
                        </Typography>
                      </Grid>
                    )}
                  </Grid>
                  <Box className={classes.wrapPagination}>
                    {totalProduct !== 0 ? (
                      <Pagination
                        className={classes.pagination}
                        size="large"
                        count={
                          Math.ceil(totalProduct / paramsFilter.limit) || 1
                        }
                        page={paramsFilter.page}
                        onChange={handleChangePagination}
                        style={{
                          display: 'flex',
                          justifyContent: 'center'
                        }}
                      />
                    ) : null}
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </>
        )}

        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      </Box>
      {openQuickLook && (
        <DialogQuickLookProduct
          open={openQuickLook}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          noti={noti}
          meInfo={meInfo}
          setOpen={setOpenQuickLook}
          handleJoinProduct={handleJoinProduct}
          loading={isQuickLookLoading}
          product={quickLookProduct}
        />
      )}
    </>
  );
};

export default PageDetailStore;
