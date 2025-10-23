import {
  Box,
  Breadcrumbs,
  CardContent,
  Grid,
  Link,
  Skeleton,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useState } from 'react';
import {
  getProductApi,
  getSuggestionsProductApi
} from 'src/apis/socialMarketplace.api';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ButtonOptions from 'src/components/Button/ButtonOptions';
import { useLocation } from 'react-router';
import { Check } from '@mui/icons-material';
import { breadcrumbsStyle, buttonColor, lineClamp } from 'src/constants/styles';
import { useHistory } from 'react-router-dom';
import InfiniteScroll from 'react-infinite-scroll-component';

const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    justifyContent: 'start',
    alignItems: 'center',
    flexDirection: 'column',
    width: '100%'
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

  wrapFilterContent: {
    borderRadius: '3px'
  },

  linkBread: {
    '&:hover': {
      cursor: 'pointer'
    }
  }
}));

const MarketPlaceBestSeller = props => {
  const { renderCardProduct, listCategory } = props;

  const theme: any = useTheme();
  const classes = useStyles();
  const history = useHistory();

  function useQuery() {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  let query = useQuery();

  const sortByParam: any = query.get('sort_by') || 'popular';

  const initProductCategoryId: any =
    query.get('product_category_id') || listCategory[0]?.id;

  const [filterByDate, setFilterByDate] = useState<string>('all');
  const [listProducts, setListProducts] = React.useState<any>([]);

  const [isLoading, setIsLoading] = React.useState(false);
  const [hasMore, setHasMore] = React.useState<any>(true);
  const [viewId, setViewId] = React.useState<any>(null);
  const [paramsFilter, setParamsFilter] = React.useState<any>({
    product_category_id: initProductCategoryId || null,
    sort_by: sortByParam,
    limit: 10,
    offset: 0,
    most_in_days: ''
  });

  // random view_Id
  React.useEffect(() => {
    const randomViewId = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, '0');
    setViewId(randomViewId);

    setParamsFilter(prev => ({
      ...prev,
      view_id: randomViewId
    }));
  }, []);

  const filtersByDate = [
    { id: 'all', value: 'Tất cả' },
    { id: '30', value: '30 ngày qua' },
    { id: '7', value: '7 ngày qua' }
  ];

  const getListProducts = async params => {
    setIsLoading(true);

    try {
      const res = await getSuggestionsProductApi(params);
      if (res.status === 200) {
        const { data }: any = res ?? {};

        setListProducts(prev => {
          if (data && Array.isArray(data)) {
            return [...prev, ...data];
          } else {
            return prev;
          }
        });

        setHasMore(data?.length >= 10);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (viewId) {
      getListProducts(paramsFilter);
    }
  }, [JSON.stringify(paramsFilter), viewId]);

  const funcLoad = () => {
    setParamsFilter(prev => ({
      ...prev,
      view_id: viewId,
      offset: prev.offset + 10
    }));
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
      Mua nhiều nhất
    </Link>
  ];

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

      <Box className={classes.root}>
        <Box width="100%" mb="20px">
          <Grid
            container
            direction="row"
            justifyContent="space-between"
            alignItems="start"
            className={classes.wrapFilterContent}
          >
            <Grid
              item
              container
              direction="row"
              xs={7}
              spacing={1}
              alignItems="center"
              justifyContent="left"
            >
              <Grid item>
                <Typography fontSize={14} fontWeight={600}>
                  Mua nhiều nhất
                </Typography>
              </Grid>
              {filtersByDate.map(el => (
                <Grid key={el.id} item>
                  <Box
                    className={
                      filterByDate === el.id
                        ? classes.filterByDateSelected
                        : classes.filterByDate
                    }
                    onClick={() => {
                      if (filterByDate === el.id) return;
                      setListProducts([]);
                      setFilterByDate(el.id);
                      setParamsFilter(prev => ({
                        ...prev,
                        most_in_days: el.id !== 'all' ? el.id : null
                      }));
                    }}
                  >
                    <Typography fontSize={14} fontWeight={600}>
                      {el.value}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
            <Grid
              item
              container
              direction="row"
              xs={5}
              alignItems="center"
              justifyContent="right"
              spacing={1}
            >
              <Grid item>
                <Typography fontSize={14} fontWeight={600}>
                  Danh mục
                </Typography>
              </Grid>
              <Grid item>
                <ButtonOptions
                  label={
                    listCategory?.find(
                      el => el?.id === paramsFilter.product_category_id
                    )?.text || 'Thời trang Nữ'
                  }
                  endIcon={<ArrowDropDownIcon sx={{ fontSize: '25px' }} />}
                  options={listCategory?.map(data => {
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
                          <p>{data.text}</p>
                          {sortByParam === data.id && (
                            <Check sx={{ fontSize: '16px' }} />
                          )}
                        </div>
                      ),
                      action: () => {
                        if (paramsFilter.product_category_id !== data.id) {
                          setListProducts([]);
                          history.push(
                            `/marketplace/best_seller?sort_by=top_sales&product_category_id=${data.id}`
                          );
                          setHasMore(true);
                          setParamsFilter({
                            ...paramsFilter,
                            product_category_id: data.id,
                            sort_by:
                              paramsFilter?.sort_by === '1'
                                ? 'all'
                                : paramsFilter?.sort_by,
                            offset: 0
                          });
                        }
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
                    color:
                      theme.palette.mode === 'dark' ? '#e4e6eb' : '#050505',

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
              </Grid>
            </Grid>
          </Grid>
        </Box>

        <Box width="100%">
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
              {listProducts?.length > 0
                ? listProducts?.map((el: any) => (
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
                : null}
            </Grid>
          </InfiniteScroll>
        </Box>
      </Box>
    </>
  );
};

export default MarketPlaceBestSeller;
