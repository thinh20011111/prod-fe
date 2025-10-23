import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import StarIcon from '@mui/icons-material/Star';
import {
  Box,
  Checkbox,
  Divider,
  FormControlLabel,
  Grid,
  Skeleton,
  Stack,
  TextField,
  Tooltip,
  Typography,
  useTheme
} from '@mui/material';
import { CSSProperties, makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import { cloneDeep, isEqual, pickBy } from 'lodash';
import queryString from 'querystring';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import {
  getProductApi,
  searchProduct,
  searchShopRelatedProductsV2
} from 'src/apis/socialMarketplace.api';
import { getCityApiUpdate } from 'src/apis/socialPost.api';
import productCoverDefault from 'src/assets/images/group_cover.png';
import mallShop from 'src/assets/images/marketPlace/emsoMallTag.png';
import pageDefault from 'src/assets/images/page.svg';
import {
  convertObjectValuesToString,
  removeEmptyFields
} from 'src/common/dataConversion';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import ButtonOptions from 'src/components/Button/ButtonOptions';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { buttonColor, lineClamp } from 'src/constants/styles';
import { convertMoneyToVietnameseDongString } from 'src/helpers/string';
import * as yup from 'yup';
import offersBackground from 'src/assets/images/offers_background.png';

const useStyles = makeStyles((theme: any) => ({
  rootSearchProduct: {
    width: '100%',
    height: '100%',
    minWidth: '566px'
  },
  wrapContentShop: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '15px'
  },
  avatarShop: {
    borderRadius: '100%',
    width: '70px',
    height: '70px',
    objectFit: 'cover'
  },
  truncateText: {
    ...lineClamp(1)
  } as CSSProperties,
  wrapperShop: {
    backgroundColor: theme.palette.mode === 'dark' ? '#2a2a2a' : '#fff',
    paddingTop: '10px',
    borderRadius: '10px',
    margin: '0 15px',
    minHeight: '255px',
    display: 'flex',
    alignItems: 'center'
  },
  wrapContent: {
    width: '100%',
    borderRadius: '8px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    padding: '15px',
    marginBottom: '10px',
    border: theme.palette.borderColor.color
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
    border: `1px solid ${buttonColor.newBackgroundColor}`,
    color: buttonColor.newTextColor,
    minWidth: '140px',
    backgroundColor: theme.palette.background.primary,
    padding: '6px',
    transition: 'all 0.4s ease-in-out',
    '&:hover': {
      backgroundColor: buttonColor.newBackgroundColor,
      color: theme.palette.background.primary
    },
    cursor: 'pointer',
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
  showMore: {
    fontSize: '14px !important',
    fontWeight: '500 !important',
    color: theme.palette.text.primary
  },
  titleCategory: {
    fontSize: '18px !important',
    fontWeight: '500 !important',
    padding: '0px 10px'
  },
  titleLocation: {
    display: 'flex',
    alignItems: 'center',
    marginTop: '10px'
  },
  wrapPriceFilter: {
    '& > *': {
      margin: theme.spacing(1)
    }
  },
  noResultShop: {
    backgroundColor: theme.palette.mode === 'dark' ? '#2a2a2a' : '#fff',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '10px 0'
  }
}));

interface PriceRange {
  minPrice?: number;
  maxPrice?: number;
}

const validationSchema = yup.object().shape({
  minPrice: yup
    .number()
    .typeError('Phải là một số')
    .integer('Giá thấp nhất phải là số nguyên')
    .positive('Giá thấp nhất phải là số nguyên dương')
    .nullable(),
  maxPrice: yup
    .number()
    .typeError('Phải là một số')
    .integer('Giá cao nhất phải là số nguyên')
    .positive('Giá cao nhất phải là số nguyên dương')
    .when('minPrice', (minPrice, schema) => {
      if (minPrice !== undefined && minPrice !== null) {
        return schema.moreThan(
          minPrice,
          'Giá cao nhất phải lớn hơn giá thấp nhất'
        );
      }
      return schema.moreThan(0, 'Giá cao nhất phải lớn hơn 0');
    })
});

export default function MarketplaceSearchProduct(props: any) {
  const { renderLoadingItem, renderCardProduct } = props;
  const classes = useStyles();
  const dispatch = useDispatch();
  function useQuery() {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const history = useHistory();
  let query = useQuery();
  const theme = useTheme();
  const [showMoreLocation, setShowMoreLocation] = React.useState<any>(false);
  const [listLocation, setListLocation] = React.useState<any>([]);

  const [loadingShop, setLoadingShop] = React.useState(false);
  const [loadingProductShop, setLoadingProductShop] = React.useState(false);
  const [productShop, setProductShop] = React.useState<any>({});
  const [listProductOfShop, setListProductOfShop] = React.useState<any>([]);
  const [products, setProducts] = React.useState<any>([]);

  const [hasMore, setHasMore] = React.useState<any>(true);
  const qParam = query.get('q');
  const provinceIdParam = query.get('province_id');
  const minPriceParam = query.get('min_price');
  const maxPriceParam = query.get('max_price');
  const sortByParam: any = query.get('sort_by');

  const [paramsFilter, setParamsfilter] = React.useState<any>({
    offset: 0,
    q: qParam || '',
    province_id: provinceIdParam ? provinceIdParam?.split('+').map(Number) : [],
    min_price: !isNaN(minPriceParam ? +minPriceParam : NaN)
      ? Number(minPriceParam)
      : undefined,
    max_price: !isNaN(maxPriceParam ? +maxPriceParam : NaN)
      ? Number(maxPriceParam)
      : undefined,
    sort_by: sortByParam || 'popular'
  });

  const formik = useFormik<PriceRange>({
    initialValues: {
      minPrice: !isNaN(minPriceParam ? +minPriceParam : NaN)
        ? Number(minPriceParam)
        : undefined,
      maxPrice: !isNaN(maxPriceParam ? +maxPriceParam : NaN)
        ? Number(maxPriceParam)
        : undefined
    },
    validationSchema,
    onSubmit: values => {
      setParamsfilter({
        ...paramsFilter,
        offset: 0,
        min_price: values.minPrice,
        max_price: values.maxPrice
      });
    }
  });

  const fetchData = async () => {
    const params = {
      limit: 20,
      ...paramsFilter
    };
    let _params = pickBy(
      params,
      value =>
        value !== null &&
        value !== undefined &&
        (!Array.isArray(value) || value.length !== 0) &&
        (typeof value !== 'string' || value !== '')
    );
    if (_params.sort_by === 'popular') {
      _params = {
        ..._params,
        sort_by: ''
      };
    }
    const response = await searchProduct(_params);
    if (response.status === 200) {
      const { data } = response;
      if (data.length > 0 && paramsFilter.offset === 0) {
        setProducts(data);
        if (data?.length < 20) {
          setHasMore(false);
        }
      } else if (data?.length === 0 && paramsFilter.offset === 0) {
        setProducts([]);
        setHasMore(false);
      } else if (data?.length > 0 && paramsFilter.offset > 0) {
        if (data?.length < 20) {
          setHasMore(false);
        }
        setProducts(preValue => {
          let temp = cloneDeep(preValue);
          return temp.concat(data);
        });
      } else if (data?.length === 0 && paramsFilter.offset > 0) {
        setHasMore(false);
      }
    }
  };

  const funcLoad = () => {
    setParamsfilter(prev => ({
      ...prev,
      offset: prev.offset + 20
    }));
  };

  const fetchProductShop = async params => {
    try {
      setLoadingShop(true);
      const response = await searchShopRelatedProductsV2({
        ...params,
        offset: 0,
        limit: 1,
        'type[]': 'pages',
        page_purpose: 'sell_products'
      });
      if (response.status === 200 && response.data?.pages?.[0]) {
        setProductShop(response.data?.pages?.[0]);
      } else {
        setProductShop([]);
      }
    } catch (error) {
    } finally {
      setLoadingShop(false);
    }
  };

  const fetchListProduct = async params => {
    try {
      setLoadingProductShop(true);
      const res = await getProductApi({
        ...params,
        limit: 3,
        status: 'activated'
      });
      if (res.status === 200 && res.data.length > 0) {
        setListProductOfShop(res.data);
      }
    } catch (error) {
    } finally {
      setLoadingProductShop(false);
    }
  };

  const generateNewQueryUrl = () => {
    const queryParams = queryString.parse(
      history.location.search.replace('?', '')
    );
    const { offset, ..._paramsFilter } = paramsFilter;
    let newQueryParams = removeEmptyFields({
      ...queryParams,
      ..._paramsFilter
    });
    if (newQueryParams.province_id) {
      newQueryParams = {
        ...newQueryParams,
        province_id: [...newQueryParams.province_id]?.join('+')
      };
    }
    const newPagination = convertObjectValuesToString(newQueryParams);

    const queryUrl = '?' + queryString.stringify(newQueryParams);
    return !isEqual(queryParams, newPagination) ? queryUrl : undefined;
  };

  React.useEffect(() => {
    const queryUrl = generateNewQueryUrl();
    if (!!queryUrl) {
      history.push(queryUrl);
    }

    if (!hasMore) {
      setProducts([]);
    }
    setHasMore(true);
    fetchData();
  }, [JSON.stringify(paramsFilter)]);

  React.useEffect(() => {
    const queryUrl = generateNewQueryUrl();
    if (!!queryUrl) {
      setParamsfilter(prev => ({
        ...prev,
        q: qParam || '',
        offset: 0,
        province_id: provinceIdParam
          ? provinceIdParam?.split('+').map(Number)
          : [],
        min_price: !isNaN(minPriceParam ? +minPriceParam : NaN)
          ? Number(minPriceParam)
          : undefined,
        max_price: !isNaN(maxPriceParam ? +maxPriceParam : NaN)
          ? Number(maxPriceParam)
          : undefined,
        sort_by: sortByParam || 'popular'
      }));
      //set giá trị maxPrice dựa theo url nếu không có thì set chuỗi rỗng
      formik.setFieldValue(
        'maxPrice',
        !isNaN(maxPriceParam ? +maxPriceParam : NaN)
          ? Number(maxPriceParam)
          : ''
      );
      //set giá trị minPrice dựa theo url nếu không có thì set chuỗi rỗng
      formik.setFieldValue(
        'minPrice',
        !isNaN(minPriceParam ? +minPriceParam : NaN)
          ? Number(minPriceParam)
          : ''
      );
    }
  }, [useLocation().search]);

  const handleCheckbox = id => {
    if (paramsFilter?.province_id?.find(provinceId => provinceId === id)) {
      const _listSelectedProvince = paramsFilter?.province_id?.filter(
        provinceId => provinceId !== id
      );
      setParamsfilter({
        ...paramsFilter,
        province_id: _listSelectedProvince,
        offset: 0
      });
    } else {
      const _listSelectedProvince = [...paramsFilter?.province_id, id];
      setParamsfilter({
        ...paramsFilter,
        province_id: _listSelectedProvince,
        offset: 0
      });
    }
  };

  const handleReset = () => {
    formik.setFieldValue('maxPrice', '');
    formik.setFieldValue('minPrice', '');
    setParamsfilter({
      ...paramsFilter,
      offset: 0,
      province_id: [],
      min_price: undefined,
      max_price: undefined,
      sort_by: 'popular'
    });
  };

  const handleKeyPress = event => {
    const charCode = event.which || event.keyCode;
    // Kiểm tra xem phím được nhấn có phải là số không
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  };

  const renderCardShopProduct = product => {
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
          border={'1px solid  rgb(0 0 0 / 10%)'}
          height={180}
        >
          <img
            src={
              product?.product_image_attachments?.length
                ? product.product_image_attachments[0]?.attachment?.preview_url
                : productCoverDefault
            }
            alt="Name_product"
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
            fontSize={14}
            gutterBottom
            className={classes.priceCardShop}
            component={'span'}
          >
            {convertMoneyToVietnameseDongString(product.min_price)}
          </Typography>
          <Typography
            fontSize={14}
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

  const renderShopProduct = () => (
    <Grid container spacing={2} display={'flex'} justifyContent={'center'}>
      <Grid item sm={12} xs={12} display={'flex'} justifyContent={'center'}>
        <Stack alignItems="center">
          <Box position="relative">
            <img
              src={productShop?.avatar_media?.preview_url || pageDefault}
              alt="avatar_shop"
              className={classes.avatarShop}
            />
            {productShop?.shop_mall ? (
              <img
                src={mallShop}
                alt="mallShop"
                style={{
                  width: '63px',
                  position: 'absolute',
                  bottom: '5px',
                  left: '50%',
                  transform: 'translateX(-50%)'
                }}
              />
            ) : null}
          </Box>

          <NameSocial
            name={productShop?.title}
            isPopup
            object={productShop}
            style={{ ...lineClamp(1) }}
          />
        </Stack>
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

  const renderCardItem = (titleShop: any, title: any, type: any) => {
    return (
      <Grid container spacing={1}>
        <Grid item sm={12} xs={12}>
          <Grid container>
            <Grid item sm={12} xs={12}>
              {titleShop}
            </Grid>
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
                    : listProductOfShop.map((el: any, index: any) => {
                        if (type === 'product') {
                          return (
                            <Grid key={index} item xs={3} sm={3}>
                              {renderCardShopProduct(el)}
                            </Grid>
                          );
                        }
                      })}
                </Grid>
              </Grid>
            ) : (
              <Grid item sm={12} className={classes.noResultShop}>
                <Typography fontSize={22} fontWeight={500}>
                  Không có kết quả
                </Typography>
              </Grid>
            )}
          </Grid>
        </Grid>
        <Grid item sm={12} xs={12}>
          <Box
            className={classes.wrapContent}
            sx={{
              border:
                type === 'product' ? 'unset' : '1px solid rgba(0,0,0,0.1)',
              backgroundColor: 'transparent'
            }}
          >
            {title}
            <div className={classes.wrapButton}>
              <Typography className={classes.textFilter}>
                Sắp xếp theo
              </Typography>
              <ButtonCustom
                style={{
                  margin: '0px 5px',
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? sortByParam === 'popular'
                        ? '#263951'
                        : '#4B4B4B'
                      : sortByParam === 'popular'
                      ? '#E7F3FF'
                      : '#fff',
                  color:
                    sortByParam !== false
                      ? theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                      : buttonColor.backgroundColor,
                  borderRadius: 'unset',
                  height: '40px'
                }}
                label="Phổ biến"
                action={() => {
                  setParamsfilter({
                    ...paramsFilter,
                    sort_by: 'popular',
                    offset: 0
                  });
                }}
              />
              <ButtonCustom
                style={{
                  margin: '0px 5px',
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? sortByParam === 'latest'
                        ? '#263951'
                        : '#4B4B4B'
                      : sortByParam === 'latest'
                      ? '#E7F3FF'
                      : '#fff',
                  color:
                    sortByParam !== false
                      ? theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                      : buttonColor.backgroundColor,
                  borderRadius: 'unset',
                  height: '40px'
                }}
                label="Mới Nhất"
                action={() => {
                  setParamsfilter({
                    ...paramsFilter,
                    sort_by: 'latest',
                    offset: 0
                  });
                }}
              />
              <ButtonCustom
                style={{
                  margin: '0px 5px',
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? sortByParam === 'top_sales'
                        ? '#263951'
                        : '#4B4B4B'
                      : sortByParam === 'top_sales'
                      ? '#E7F3FF'
                      : '#fff',
                  color:
                    sortByParam !== true
                      ? theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                      : buttonColor.backgroundColor,
                  borderRadius: 'unset',
                  height: '40px'
                }}
                label="Bán chạy"
                action={() => {
                  setParamsfilter({
                    ...paramsFilter,
                    sort_by: 'top_sales',
                    offset: 0
                  });
                }}
              />
              <ButtonOptions
                label={
                  sortByParam
                    ? sortByParam === 'low_to_high'
                      ? 'Thấp đến Cao'
                      : sortByParam === 'high_to_low'
                      ? 'Cao đến Thấp'
                      : 'Giá'
                    : 'Giá'
                }
                endIcon={<ArrowDropDownIcon sx={{ fontSize: '25px' }} />}
                options={[
                  {
                    id: 'low_to_high',
                    label: 'Thấp đến Cao',
                    action: () => {
                      setParamsfilter({
                        ...paramsFilter,
                        sort_by: 'low_to_high',
                        offset: 0
                      });
                    }
                  },
                  {
                    id: 'high_to_low',
                    label: 'Cao đến Thấp',
                    action: () => {
                      setParamsfilter({
                        ...paramsFilter,
                        sort_by: 'high_to_low',
                        offset: 0
                      });
                    }
                  }
                ]}
                style={{
                  width: '160px',
                  height: '40px',
                  borderRadius: 'unset',
                  margin: '0px 5px',
                  justifyContent: 'space-between',
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? sortByParam === 'low_to_high' ||
                        sortByParam === 'high_to_low'
                        ? '#263951'
                        : '#4B4B4B'
                      : '#fff',
                  color:
                    theme.palette.mode === 'dark'
                      ? '#fff'
                      : sortByParam === 'low_to_high' ||
                        sortByParam === 'high_to_low'
                      ? '#ee4d2d'
                      : '#050505',

                  '&:hover': {
                    backgroundColor: 'button.custom.hover'
                  }
                }}
                labelStyle={{ fontSize: '16px', fontWeight: 500 }}
              />
            </div>
          </Box>
        </Grid>
      </Grid>
    );
  };

  const renderSeeMore = (type: any) => (
    <ButtonCustom
      label={
        (type === 'location' ? !showMoreLocation : null) ? (
          <Typography className={classes.showMore}>
            Xem thêm
            <i
              className="fa-light fa-chevron-down"
              style={{ paddingLeft: '10px' }}
            ></i>
          </Typography>
        ) : (
          <Typography className={classes.showMore}>
            Thu gọn
            <i
              className="fa-light fa-chevron-up"
              style={{ paddingLeft: '10px' }}
            ></i>
          </Typography>
        )
      }
      style={{
        backgroundColor: 'transparent',
        color: '#000',
        justifyContent: 'start',
        padding: '0px 2px'
      }}
      action={() =>
        type === 'location' ? setShowMoreLocation(!showMoreLocation) : null
      }
    />
  );

  const renderCategoryLeft = (data: any) => (
    <>
      {(!showMoreLocation ? data?.slice(0, 5) : data)?.map(item => (
        <FormControlLabel
          control={
            <Checkbox
              checked={
                !!paramsFilter?.province_id?.find(
                  provinceId => provinceId === item.id
                )
              }
              onChange={() => handleCheckbox(item.id)}
            />
          }
          label={item.province_name}
          sx={{ width: '100%', padding: '0px 10px' }}
        />
      ))}
      {renderSeeMore('location')}
    </>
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

  React.useEffect(() => {
    const getListCityProduct = async () => {
      let res = await getCityApiUpdate({ limit: 20 });
      if (res.status === 200) {
        setListLocation(res.data);
      }
    };
    getListCityProduct();
  }, []);

  React.useEffect(() => {
    if (qParam) {
      fetchProductShop({
        q: qParam
      });
    }
  }, [qParam]);

  React.useEffect(() => {
    if (productShop?.id && qParam) {
      fetchListProduct({
        page_id: productShop?.id
      });
    }
  }, [qParam, productShop?.id]);

  return (
    <Box className={classes.rootSearchProduct}>
      <Grid container>
        <Grid item sm={1}></Grid>
        <Grid item sm={10}>
          <Grid container spacing={2}>
            <Grid item sm={2}>
              <Box sx={{ padding: '16px 0px 0px 10px' }}>
                <Typography className={classes.titleCategory}>
                  <i
                    className="fa-thin fa-filter"
                    style={{ marginRight: '10px', fontSize: '12px' }}
                  ></i>
                  Bộ lọc tìm kiếm
                </Typography>
                <Divider style={{ marginTop: '10px' }} />
                {listLocation?.length
                  ? renderCategoryLeft(listLocation)
                  : renderLoadingLeft()}
                <Divider style={{ margin: '10px 0px' }} />
                <Box className={classes.wrapPriceFilter}>
                  <form onSubmit={formik.handleSubmit}>
                    <TextField
                      placeholder="Giá thấp nhất"
                      name="minPrice"
                      type="number"
                      value={formik.values.minPrice}
                      onKeyPress={handleKeyPress}
                      sx={{
                        'input::-webkit-outer-spin-button, input::-webkit-inner-spin-button':
                          {
                            WebkitAppearance: 'none',
                            margin: 0
                          },
                        'input[type=number]': {
                          MozAppearance: 'textfield'
                        }
                      }}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.minPrice &&
                        Boolean(formik.errors.minPrice)
                      }
                      helperText={
                        formik.touched.minPrice && formik.errors.minPrice
                      }
                      InputProps={{
                        style: {
                          fontSize: 16,
                          color: '#333',
                          backgroundColor: '#fff',
                          marginTop: '10px'
                        }
                      }}
                      InputLabelProps={{
                        style: {
                          fontSize: 16,
                          color: '#333',
                          marginTop: '10px'
                        }
                      }}
                    />
                    <TextField
                      placeholder="Giá cao nhất"
                      name="maxPrice"
                      type="number"
                      value={formik.values.maxPrice}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      onKeyPress={handleKeyPress}
                      error={
                        formik.touched.maxPrice &&
                        Boolean(formik.errors.maxPrice)
                      }
                      helperText={
                        formik.touched.maxPrice && formik.errors.maxPrice
                      }
                      sx={{
                        'input::-webkit-outer-spin-button, input::-webkit-inner-spin-button':
                          {
                            WebkitAppearance: 'none',
                            margin: 0
                          },
                        'input[type=number]': {
                          MozAppearance: 'textfield'
                        }
                      }}
                      InputProps={{
                        style: {
                          fontSize: 16,
                          color: '#333',
                          backgroundColor: '#fff',
                          marginTop: '10px'
                        }
                      }}
                      InputLabelProps={{
                        style: {
                          fontSize: 16,
                          color: '#333',
                          marginTop: '10px'
                        }
                      }}
                    />
                    <ButtonInherit
                      type={'submit'}
                      fullWidth
                      label="ÁP DỤNG"
                      style={{ marginTop: '10px' }}
                    />
                    <ButtonInherit
                      fullWidth
                      label="Xóa tất cả"
                      style={{ marginTop: '10px' }}
                      action={handleReset}
                    />
                  </form>
                </Box>
              </Box>
            </Grid>
            <Grid item sm={10}>
              <Grid container>
                <Grid item sm={12}>
                  {renderCardItem(
                    <Box className={classes.wrapContentShop}>
                      <Typography
                        fontSize={18}
                        fontWeight={500}
                        className={classes.truncateText}
                        component={'span'}
                      >
                        SHOP LIÊN QUAN ĐẾN "
                        <span style={{ color: '#ee4d2d' }}>{qParam}</span>"
                      </Typography>
                      <Typography
                        fontSize={16}
                        fontWeight={400}
                        className={classes.truncateText}
                        sx={{ color: '#ee4d2d', cursor: 'pointer' }}
                        component={'span'}
                        onClick={() =>
                          history.push(`search_page?q=${qParam}&offset=0`)
                        }
                      >
                        Thêm Kết Quả <i className="fa-solid fa-angle-right"></i>
                      </Typography>
                    </Box>,
                    <Typography
                      fontSize={18}
                      fontWeight={500}
                      className={classes.truncateText}
                    >
                      <i className="fa-light fa-lightbulb-exclamation"></i> Kết
                      quả tìm kiếm cho từ khóa '
                      <span style={{ color: '#ee4d2d' }}>{qParam}</span>'
                    </Typography>,
                    'product'
                  )}
                </Grid>
                <Grid item sm={12}>
                  <InfiniteScroll
                    dataLength={products.length}
                    next={funcLoad}
                    hasMore={hasMore}
                    loader={
                      <Grid
                        container
                        spacing={1}
                        columns={60}
                        sx={{ height: '100%', marginTop: '20px' }}
                      >
                        {Array.from(Array(10).keys()).map((el, index) => (
                          <Grid
                            key={index}
                            item
                            xs={30}
                            sm={20}
                            md={15}
                            lg={12}
                            xl={12}
                          >
                            {renderLoadingItem()}
                          </Grid>
                        ))}
                      </Grid>
                    }
                    style={{
                      overflow: 'none'
                    }}
                    scrollThreshold={0.8}
                    endMessage={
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
                            <b>
                              {products.length > 0
                                ? 'Không còn dữ liệu!'
                                : 'Không có sản phẩm phù hợp'}{' '}
                            </b>
                          </Typography>
                        </div>
                        <img
                          alt=""
                          src={offersBackground}
                          style={{ width: '50px' }}
                        ></img>
                      </Box>
                    }
                  >
                    <Grid
                      container
                      spacing={1}
                      sx={{ height: '100%' }}
                      columns={60}
                    >
                      {products?.length > 0
                        ? products?.map((el: any) => (
                            <Grid
                              item
                              key={el?.id}
                              xs={30}
                              sm={20}
                              md={15}
                              lg={12}
                              xl={12}
                            >
                              {renderCardProduct(el, null, true)}
                            </Grid>
                          ))
                        : null}
                    </Grid>
                  </InfiniteScroll>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
