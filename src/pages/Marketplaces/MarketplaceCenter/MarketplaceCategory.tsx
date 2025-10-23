import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Check, FilterAlt } from '@mui/icons-material';
import {
  Box,
  CardContent,
  CardMedia,
  Checkbox,
  Divider,
  FormControlLabel,
  Grid,
  Rating,
  Skeleton,
  TextField,
  Tooltip,
  Typography,
  useMediaQuery,
  Link,
  Breadcrumbs
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { cloneDeep, isEqual, pickBy } from 'lodash';
import * as React from 'react';
import { useRef } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  productCategories,
  productSubCategories,
  searchProduct
} from 'src/apis/socialMarketplace.api';
import { getCityApiUpdate } from 'src/apis/socialPost.api';
import productCoverDefault from 'src/assets/images/group_cover.png';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import ButtonOptions from 'src/components/Button/ButtonOptions';
import { buttonColor } from 'src/constants/styles';
import { convertMoneyToVietnameseDongString } from 'src/helpers/string';
import { resetProduct } from 'src/store/action/socialProductAction';
import queryString from 'querystring';
import { useFormik } from 'formik';
import * as yup from 'yup';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { convertObjectValuesToString } from 'src/common/dataConversion';
import offersBackground from 'src/assets/images/offers_background.png';

const useStyles = makeStyles((theme: any) => ({
  rootDiv: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    width: '100%',
    height: '100%'
  },
  breadcrumbs: {
    marginBottom: '10px !important',
    height: '24px'
  },
  linkBread: {
    '&:hover': {
      cursor: 'pointer'
    }
  },
  titleBread: {
    marginTop: '2px !important'
  },
  bottomBreadCum: {
    display: 'flex',
    padding: '0.5rem 2rem',
    backgroundColor: theme.palette.mode === 'dark' ? '#4b4b4b' : '#e4e6eb',
    color: theme.palette.mode === 'dark' ? '#e4e6eb' : '#050505',
    fontWeight: '500 !important',
    marginBottom: '10px !important'
  },
  categoryLeft: {},
  headerCategory: {
    fontSize: '22px !important',
    [theme.breakpoints.down('lg')]: {
      fontSize: '16px !important'
    },
    whiteSpace: 'nowrap',
    fontWeight: '500 !important'
  },
  titleCategory: {
    fontSize: '14px !important',
    whiteSpace: 'nowrap',
    fontWeight: '500 !important'
  },
  listProduct: {
    marginLeft: '30px !important'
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
  wrapButton: {
    display: 'flex',
    maxWidth: '100%',
    height: '62px',
    padding: '10px 4px',
    backgroundColor: theme.palette.mode === 'dark' ? '#121212' : '#f1f2f5',
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  textFilter: {
    width: '100%',
    color: theme.palette.mode === 'dark' ? '#fff' : '#050505',
    fontWeight: '500 !important'
  },
  wrapItem: {
    width: '100%',
    backgroundColor: theme.palette.background.primary,
    borderRadius: '8px',
    margin: '6px 0px 0px 1px',
    transition: '0.3s',
    '&:hover': {
      transform: 'translateY(-3px)'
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
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: theme.palette.background.primary
  },
  wrapBanner: {
    // maxHeight: '180px',
    // height: '180px',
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
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  wrapPrice: {
    display: 'flex',
    justifyContent: 'space-between'
  },
  alertProduct: {
    width: '100%',
    backgroundColor: '#fff !important',
    fontWeight: '500 !important'
  },
  wrapPriceFilter: {
    '& > *': {
      margin: theme.spacing(1)
    }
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
const MarketplaceCategory = props => {
  const { renderCardProduct, optionShare } = props;
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const theme: any = useTheme();
  const match: any = useRouteMatch();
  const itemWidth: any = useRef();
  const itemMedia: any = useRef();
  const [listSubCategory, setListSubCategory] = React.useState<any>([]);
  const [listLocation, setListLocation] = React.useState<any>([]);
  const [showMore, setShowMore] = React.useState<any>(false);
  const [showMoreLocation, setShowMoreLocation] = React.useState<any>(false);
  const [parentCategory, setParentCategory] = React.useState<any>(null);
  const [childCategory, setChildCategory] = React.useState<any>(null);
  const matchesScreenMd = useMediaQuery('(min-width: 785px)');

  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  let query = useQuery();

  const [listProducts, setListProducts] = React.useState<any>([]);
  const [hasMore, setHasMore] = React.useState<any>(true);

  const provinceIdParam = query.get('province_id');
  const minPriceParam = query.get('min_price');
  const maxPriceParam = query.get('max_price');
  const sortByParam: any = query.get('sort_by');
  const [paramsFilter, setParamsfilter] = React.useState({
    offset: 0,
    province_id: provinceIdParam ? provinceIdParam?.split('+').map(Number) : [],
    min_price: !isNaN(minPriceParam ? +minPriceParam : NaN)
      ? Number(minPriceParam)
      : undefined,
    max_price: !isNaN(maxPriceParam ? +maxPriceParam : NaN)
      ? Number(maxPriceParam)
      : undefined,
    sort_by: sortByParam || 'popular',
    parentCategory: match.params?.idParent,
    childCategory: match.params?.idChild
  });

  const fetchData = async () => {
    const params = {
      limit: 20,
      product_category_id: paramsFilter?.childCategory
        ? paramsFilter?.childCategory
        : paramsFilter?.parentCategory,
      ...paramsFilter,
      parentCategory: null,
      childCategory: null,
      sort_by: paramsFilter.sort_by === 'popular' ? null : paramsFilter.sort_by
    };
    let _params = pickBy(
      params,
      value =>
        value !== null &&
        value !== undefined &&
        (!Array.isArray(value) || value.length !== 0) &&
        (typeof value !== 'string' || value !== '')
    );
    const response = await searchProduct(_params);
    if (response.status === 200) {
      const { data } = response;
      if (data.length > 0 && paramsFilter.offset === 0) {
        setListProducts(data);
        if (data?.length < 20) {
          setHasMore(false);
        }
      } else if (data?.length === 0 && paramsFilter.offset === 0) {
        setListProducts([]);
        setHasMore(false);
      } else if (data?.length > 0 && paramsFilter.offset > 0) {
        if (data?.length < 20) {
          setHasMore(false);
        }
        setListProducts(preValue => {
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
  const handleReset = () => {
    formik.setFieldValue('maxPrice', '');
    formik.setFieldValue('minPrice', '');
    setParamsfilter({
      ...paramsFilter,
      offset: 0,
      province_id: [],
      min_price: undefined,
      max_price: undefined,
      sort_by: 'popular',
      childCategory: null
    });
  };
  const handleKeyPress = event => {
    const charCode = event.which || event.keyCode;
    // Kiểm tra xem phím được nhấn có phải là số không
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  };
  const generateNewQueryUrl = () => {
    const queryParams = queryString.parse(
      history.location.search.replace('?', '')
    );
    const { offset, childCategory, parentCategory, ..._paramsFilter } =
      paramsFilter;
    let newQueryParams = pickBy(
      { ...queryParams, ..._paramsFilter },
      value =>
        value !== null &&
        value !== undefined &&
        (!Array.isArray(value) || value.length !== 0) &&
        (typeof value !== 'string' || value !== '')
    );
    if (newQueryParams.province_id) {
      newQueryParams = {
        ...newQueryParams,
        province_id: [...newQueryParams.province_id]?.join('+')
      };
    }
    const queryUrl = `/marketplace/categories/${paramsFilter?.parentCategory}${
      paramsFilter?.childCategory ? '/' + paramsFilter?.childCategory : ''
    }?${queryString.stringify(newQueryParams)}`;
    const newPagination = convertObjectValuesToString(newQueryParams);

    return match?.url !==
      `/marketplace/categories/${paramsFilter?.parentCategory}${
        paramsFilter?.childCategory ? '/' + paramsFilter?.childCategory : ''
      }` || !isEqual(queryParams, newPagination)
      ? queryUrl
      : undefined;
  };
  React.useEffect(() => {
    const queryUrl = generateNewQueryUrl();
    if (!!queryUrl) {
      history.push(queryUrl);
    }

    if (!hasMore) {
      setListProducts([]);
    }
    setHasMore(true);
    fetchData();
  }, [JSON.stringify(paramsFilter)]);

  React.useEffect(() => {
    const queryUrl1 = generateNewQueryUrl();
    if (!!queryUrl1) {
      setParamsfilter(prev => ({
        ...prev,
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
        sort_by: sortByParam || 'popular',
        parentCategory: match.params?.idParent,
        childCategory: match.params?.idChild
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
  }, [location.pathname, location.search]);

  const breadcrumbs = () => {
    if (match.params?.idChild) {
      return [
        <Link
          underline="hover"
          key="1"
          color={'#ffa023'}
          onClick={() => history.push('/marketplace/home')}
          fontSize={13}
          fontWeight={500}
          className={classes.linkBread}
        >
          Marketspace
        </Link>,
        <Link
          underline="hover"
          key="2"
          color={'#ffa023'}
          onClick={() =>
            history.push(`/marketplace/categories/${parentCategory?.id}`)
          }
          fontSize={13}
          fontWeight={500}
          className={classes.linkBread}
        >
          {parentCategory?.text}
        </Link>,
        <Typography
          key="3"
          color="text.primary"
          fontSize={13}
          fontWeight={500}
          className={classes.titleBread}
        >
          {childCategory?.text}
        </Typography>
      ];
    } else {
      return [
        <Link
          underline="hover"
          key="1"
          color={'#ffa023'}
          onClick={() => history.push('/marketplace/home')}
          fontSize={13}
          fontWeight={500}
          className={classes.linkBread}
        >
          Marketspace
        </Link>,
        <Typography
          key="2"
          color="text.primary"
          fontSize={13}
          fontWeight={500}
          className={classes.titleBread}
        >
          {parentCategory?.text}
        </Typography>
      ];
    }
  };

  const getListSubCategory = async () => {
    try {
      const res = await productCategories(match.params?.idParent, {
        subcategories: true
      });
      if (res.status === 200) {
        setListSubCategory(res.data);
      }
    } catch (error) {}
  };
  const getInfoParentCategory = async () => {
    try {
      const res = await productSubCategories(match.params?.idParent);
      if (res.status === 200) {
        setParentCategory(res.data);
      }
    } catch (error) {}
  };

  const getListCityProduct = async () => {
    const res = await getCityApiUpdate({ limit: 20 });
    if (res.status === 200) {
      setListLocation(res.data);
    }
  };

  React.useEffect(() => {
    if (match.params?.idParent) {
      getListSubCategory();
      getInfoParentCategory();
    }
    return () => {
      setListSubCategory([]);
    };
  }, [match.params?.idParent]);

  React.useEffect(() => {
    const getId = async () => {
      try {
        const res = await productSubCategories(match.params?.idChild);
        if (res.status === 200) {
          setChildCategory(res.data);
        }
      } catch (error) {}
    };
    if (match.params?.idChild) {
      getId();
    }
  }, [match.params?.idChild]);

  React.useEffect(() => {
    if (match.path.includes('categories')) {
      getListCityProduct();
    }
  }, []);

  const handleCheckbox = id => {
    let _listSelectedProvince: any;
    if (paramsFilter?.province_id?.find(provinceId => provinceId === id)) {
      _listSelectedProvince = paramsFilter?.province_id?.filter(
        provinceId => provinceId !== id
      );
    } else {
      _listSelectedProvince = [...paramsFilter?.province_id, id];
    }
    setParamsfilter({
      ...paramsFilter,
      province_id: _listSelectedProvince,
      offset: 0
    });
  };
  const renderSeeMore = (type: any) => (
    <ButtonCustom
      label={
        (type === 'location' ? !showMoreLocation : !showMore) ? (
          <Typography className={classes.showMore}>Xem thêm</Typography>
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
        marginTop: '10px',
        backgroundColor: theme.palette.mode === 'dark' ? '#4b4b4b' : '#e4e6eb',
        color: theme.palette.mode === 'dark' ? '#e4e6eb' : '#050505',
        justifyContent: 'center',
        padding: '0px 2px'
      }}
      action={() =>
        type === 'location'
          ? setShowMoreLocation(!showMoreLocation)
          : setShowMore(!showMore)
      }
    />
  );
  const renderCategoryLeft = (data: any, type: any) => {
    if (data[0].id && type != 'location')
      data.unshift({ text: 'Mặc định', id: undefined });
    //check call api with param idChild is undefiend
    return (
      <>
        {((type === 'location' ? !showMoreLocation : !showMore)
          ? data?.slice(0, 5)
          : data
        )?.map(item =>
          type === 'location' ? (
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
              label={item?.province_name}
              sx={{
                width: '100%',
                padding: '0px 10px',
                color: theme.palette.mode === 'dark' ? '#fff' : '#616060'
              }}
            />
          ) : (
            <ButtonCustom
              label={
                <Typography
                  sx={{
                    display: '-webkit-box',
                    overflow: 'hidden',
                    WebkitLineClamp: 1,
                    WebkitBoxOrient: 'vertical',
                    fontWeight:
                      item?.id?.toString() === match.params.idChild ? 500 : 400,
                    color:
                      item?.id?.toString() === match.params.idChild
                        ? '#f38434'
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#616060'
                  }}
                >
                  {item.text}
                </Typography>
              }
              style={{
                backgroundColor: 'transparent',
                // item?.id?.toString() === match.params.idChild
                //   ? 'transparent'
                //   : 'transparent',
                color: 'text.primary',
                justifyContent: 'start',
                padding: '0px 10px'
              }}
              action={() => {
                setParamsfilter({
                  ...paramsFilter,
                  childCategory: item?.id?.toString(),
                  offset: 0
                });
              }}
            />
          )
        )}
        {renderSeeMore(type)}
      </>
    );
  };

  const dataCategoryRight = () => {
    return [
      { id: 'popular', title: 'Phổ biến' },
      { id: 'latest', title: 'Mới nhất' },
      { id: 'top_sales', title: 'Bán chạy' },
      { id: 'low_to_high', title: 'Giá Thấp đến Cao' },
      { id: 'high_to_low', title: 'Giá Cao đến Thấp' }
    ];
  };

  const renderLoadingItem = () => {
    return (
      <div className={classes.divWrap} ref={itemWidth}>
        <Box sx={{ width: '100%', height: itemWidth.current?.clientWidth }}>
          <Skeleton height={itemWidth.current?.clientWidth} width="100%" />
        </Box>

        <CardContent className={classes.cardContent}>
          <div className={classes.wrapContent}>
            <div className={classes.secondaryText}>
              <Skeleton width="100%" />
              <Skeleton width="100%" />
            </div>
            <Skeleton width="33%" />
            <Box className={classes.wrapPrice}>
              <Skeleton width="50%" />
              <Skeleton width="30%" />
            </Box>
          </div>
        </CardContent>
      </div>
    );
  };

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

  const responsiveProductScreenMd = {
    fontSize: matchesScreenMd ? '15px' : '14px'
  };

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

  const renderListProducts = () => (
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
          {Array.from(Array(10).keys()).map((el, index) => (
            <Grid key={index} item xs={60} sm={30} md={20} lg={15} xl={15}>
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
                {listProducts.length > 0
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
      <Grid container spacing={1} sx={{ height: '100%' }} columns={60}>
        {listProducts?.length > 0
          ? listProducts?.map((el: any) => (
              <Grid item key={el?.id} xs={60} sm={30} md={20} lg={15} xl={15}>
                {renderCardProduct(el)}
              </Grid>
            ))
          : null}
      </Grid>
    </InfiniteScroll>
  );

  return (
    <Box className={classes.rootDiv}>
      <Breadcrumbs
        className={classes.breadcrumbs}
        separator={
          <i
            className="fa-solid fa-chevron-right"
            style={{
              fontSize: '10px',
              marginTop: '3px',
              color: theme.palette.mode === 'dark' ? '#b8b8b8' : '#666666'
            }}
          ></i>
        }
        aria-label="breadcrumb"
      >
        {breadcrumbs()}
      </Breadcrumbs>
      <Typography className={classes.bottomBreadCum}>
        <FilterAlt sx={{ fontSize: '25px', color: '#616060' }} />
        Tìm kiếm theo sở thích của bạn
      </Typography>
      <Box style={{ display: 'flex' }}>
        <Grid item lg={2.5} md={2.5} sm={2.5} className={classes.categoryLeft}>
          <div style={{ marginTop: '10px' }}>
            <Typography className={classes.headerCategory}>
              Danh mục sản phẩm
            </Typography>
            <Typography className={classes.titleCategory}>
              {parentCategory?.text}
            </Typography>
            <Divider style={{ marginTop: '10px', marginBottom: '10px' }} />
            {listSubCategory?.length
              ? renderCategoryLeft(listSubCategory, 'product')
              : renderLoadingLeft()}
          </div>
          <div>
            <Typography
              className={classes.titleCategory}
              style={{ marginTop: '10px' }}
            >
              Tìm theo địa điểm
            </Typography>
            <Divider style={{ marginTop: '10px' }} />
            {listLocation?.length
              ? renderCategoryLeft(listLocation, 'location')
              : renderLoadingLeft()}
          </div>
          <div style={{ marginTop: '10px', width: '100%' }}>
            <Typography className={classes.titleCategory}>
              Tìm theo giá
            </Typography>
            <Divider style={{ margin: '10px 0px' }} />
            <Box className={classes.wrapPriceFilter}>
              <form onSubmit={formik.handleSubmit}>
                <div
                  style={{
                    color: theme.palette.mode === 'dark' ? '#fff' : '#616060'
                  }}
                >
                  Từ
                </div>
                <TextField
                  name="minPrice"
                  type="number"
                  size="small"
                  value={formik.values.minPrice}
                  sx={{
                    width: '100%',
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
                  onKeyPress={handleKeyPress}
                  error={
                    formik.touched.minPrice && Boolean(formik.errors.minPrice)
                  }
                  helperText={formik.touched.minPrice && formik.errors.minPrice}
                  InputProps={{
                    style: {
                      fontSize: 16,
                      color: theme.palette.mode === 'dark' ? '#fff' : '#333',
                      borderColor: '#000',
                      marginTop: '10px'
                    }
                  }}
                  InputLabelProps={{
                    style: {
                      fontSize: 16,
                      color: theme.palette.mode === 'dark' ? '#fff' : '#333',
                      marginTop: '10px'
                    }
                  }}
                />
                <div
                  style={{
                    color: theme.palette.mode === 'dark' ? '#fff' : '#616060'
                  }}
                >
                  Đến
                </div>
                <TextField
                  name="maxPrice"
                  type="number"
                  size="small"
                  value={formik.values.maxPrice}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  onKeyPress={handleKeyPress}
                  error={
                    formik.touched.maxPrice && Boolean(formik.errors.maxPrice)
                  }
                  helperText={formik.touched.maxPrice && formik.errors.maxPrice}
                  sx={{
                    width: '100%',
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
                      color: theme.palette.mode === 'dark' ? '#fff' : '#333',
                      marginTop: '10px'
                    }
                  }}
                  InputLabelProps={{
                    style: {
                      fontSize: 16,
                      color: theme.palette.mode === 'dark' ? '#fff' : '#333',
                      marginTop: '10px'
                    }
                  }}
                />
                <div style={{ display: 'flex' }}>
                  <ButtonInherit
                    type={'submit'}
                    fullWidth
                    label="Áp dụng"
                    style={{
                      marginTop: '10px',
                      order: 2,
                      fontSizeText: '14px',
                      lineHeightText: 'normal'
                    }}
                  />
                  <ButtonInherit
                    fullWidth
                    label="Hủy"
                    style={{
                      marginTop: '10px',
                      fontSizeText: '14px',
                      lineHeightText: 'normal'
                    }}
                    action={handleReset}
                  />
                </div>
              </form>
            </Box>
          </div>
        </Grid>
        <Grid item lg={9.5} md={9.5} sm={9.5} className={classes.listProduct}>
          <div className={classes.wrapButton}>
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
                        fontWeight: sortByParam === data.id ? 500 : 300
                      }}
                    >
                      <p>{data.title}</p>
                      {sortByParam === data.id && (
                        <Check sx={{ fontSize: '16px' }} />
                      )}
                    </div>
                  ),
                  action: () => {
                    setParamsfilter({
                      ...paramsFilter,
                      sort_by: data.id,
                      offset: 0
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
                  theme.palette.mode === 'dark' ? '#4B4B4B' : '#f1f2f5',
                color: theme.palette.mode === 'dark' ? '#e4e6eb' : '#050505',

                '&:hover': {
                  backgroundColor: 'button.custom.hover'
                }
              }}
              labelStyle={{ fontSize: '16px' }}
              popupStyle={{ minWidth: '180px', placement: 'bottom' }}
            />
          </div>
          {renderListProducts()}
        </Grid>
      </Box>
    </Box>
  );
};

export default MarketplaceCategory;
