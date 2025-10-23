import { Box, CardMedia, Grid, Skeleton, Typography } from '@mui/material';
import { CSSProperties, makeStyles } from '@mui/styles';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useHistory, useLocation } from 'react-router-dom';
import { searchShopRelatedProductsV2 } from 'src/apis/socialMarketplace.api';
import { likeFollowPage } from 'src/apis/socialPages.api';
import mallShop from 'src/assets/images/marketPlace/emsoMallTag.png';
import noResult from 'src/assets/images/marketPlace/noResult.png';
import pageDefault from 'src/assets/images/page.svg';
import { buttonColor, lineClamp } from 'src/constants/styles';

const useStyles = makeStyles((theme: any) => ({
  title: {
    margin: '20px 0 !important',
    fontSize: '20px !important',
    fontWeight: '500 !important'
  },
  wrapperShop: {
    backgroundColor: theme.palette.mode === 'dark' ? '#000' : '#fff',
    margin: '15px 0',
    padding: '10px',
    display: 'flex'
  },
  wrapperInfo: {
    display: 'flex',
    width: '50%'
  },
  wrapperImg: {
    minWidth: '80px',
    maxWidth: '80px',
    height: '80px',
    position: 'relative'
  },
  imgShop: {
    borderRadius: '100%',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    padding: '10px'
  },
  wrapperMoreInfo: {
    width: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end'
  },
  wrapperInfoShop: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center'
  },
  titleShop: {
    maxWidth: '90%',
    fontSize: '18px !important',
    fontWeight: '500 !important',
    ...(lineClamp(1) as CSSProperties)
  },
  infoShop: {
    fontSize: '15px !important',
    fontWeight: '400 !important',
    color: theme.palette.mode === 'dark' ? '#ffffff' : 'rgba(0,0,0,.54)'
  },
  wrapperSubInfo: {
    borderLeft: '1px #ccc solid',
    padding: '0 10px'
  },
  wrapperButtonShop: {
    display: 'flex',
    flexDirection: 'column'
  },
  buttonShop: {
    padding: '5px 25px',
    margin: '2px 0',
    borderColor: theme.palette.mode === 'dark' ? '#ffffff' : 'rgb(0 0 0 / 9%)',
    fontSize: '15px',
    fontWeight: 400,
    cursor: 'pointer',
    width: '100%',
    border: `1px solid ${buttonColor.newBackgroundColor}`,
    color: buttonColor.newTextColor,
    minWidth: '140px',
    backgroundColor: theme.palette.background.primary,
    transition: 'all 0.4s ease-in-out',
    '&:hover': {
      backgroundColor: buttonColor.newBackgroundColor,
      color: theme.palette.background.primary
    },
    borderRadius: '2px'
  },
  subInfo: {
    color: buttonColor.backgroundColor,
    fontSize: '14px !important'
  },
  wrapperNoResult: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column'
  },
  imgNoResult: {
    width: '20%'
  },
  titleNoResult: {
    fontSize: '20px !important',
    fontWeight: '500 !important'
  },
  subTitleNoResult: {
    fontSize: '18px !important',
    fontWeight: '400 !important',
    color: '#0000008a'
  }
}));

export default function MarketplaceSearchProductShop() {
  const classes = useStyles();
  const { search } = useLocation();
  const history = useHistory();

  const useQuery = () => {
    return React.useMemo(() => new URLSearchParams(search), [search]);
  };
  const query = useQuery();
  const qParam = query.get('q');

  const [params, setParams] = React.useState<any>({
    limit: 10,
    offset: 0,
    q: qParam,
    'type[]': 'pages',
    page_purpose: 'sell_products'
  });
  const [pageSearchList, setPageSearchList] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [hasMore, setHasMore] = React.useState<any>(true);

  const handleLikePage = async (id, action) => {
    try {
      const response = await likeFollowPage(id, action);
      if (response.status === 200) {
        const newData = pageSearchList.map(item => {
          if (item.id === id) {
            return {
              ...item,
              like_count:
                action === 'unlikes'
                  ? item?.like_count - 1
                  : item?.like_count + 1,
              follow_count:
                action === 'unlikes'
                  ? item?.follow_count - 1
                  : item?.follow_count + 1,
              page_relationship: {
                ...item.page_relationship,
                like: !item.page_relationship?.like
              }
            };
          }
          return item;
        });
        setPageSearchList(newData);
      }
    } catch (error) {}
  };

  const renderLoadingItem = () => (
    <Skeleton variant="rectangular" width={'100%'} height={'100px'} />
  );

  const getPageSearchList = async param => {
    try {
      const res = await searchShopRelatedProductsV2(param);
      if (res.status === 200) {
        setPageSearchList(prev => {
          const newData = res.data.pages;

          if (newData && Array.isArray(newData)) {
            return [...prev, ...newData];
          } else {
            return prev;
          }
        });
      }
      setHasMore(res?.data?.pages?.length >= 10);
    } catch (error) {
      console.log('🚀 - error:', error);
    } finally {
    }
  };

  const funcLoad = () => {
    setParams(prev => ({
      ...prev,
      limit: 10,
      offset: prev.offset + 10,
      q: qParam
    }));
  };

  React.useEffect(() => {
    getPageSearchList(params);
  }, [JSON.stringify(params)]);

  return (
    <Grid container>
      <Grid item sm={2}></Grid>
      <Grid item sm={8}>
        <Typography
          className={classes.title}
        >{`Shop liên quan đến "${qParam}"`}</Typography>
        <Grid item sm={12} spacing={1}>
          <InfiniteScroll
            scrollThreshold={0.8}
            dataLength={pageSearchList?.length}
            hasMore={hasMore}
            next={funcLoad}
            loader={
              <Grid container item sm={12} spacing={1}>
                {Array.from(Array(6).keys()).map((el, index) => (
                  <Grid key={index} item sm={12} spacing={2}>
                    {renderLoadingItem()}
                  </Grid>
                ))}
              </Grid>
            }
          >
            {pageSearchList?.map(item => (
              <Box className={classes.wrapperShop}>
                <Box className={classes.wrapperInfo}>
                  <Box className={classes.wrapperImg}>
                    <CardMedia
                      component="img"
                      src={item?.avatar_media?.preview_url || pageDefault}
                      alt={item?.title}
                      className={classes.imgShop}
                    />
                    {item?.shop_mall ? (
                      <img
                        src={mallShop}
                        alt="mallShop"
                        style={{
                          width: '63px',
                          position: 'absolute',
                          bottom: '5px',
                          left: '9px',
                          opacity: 1
                        }}
                      />
                    ) : null}
                  </Box>
                  <Box className={classes.wrapperInfoShop}>
                    <Typography className={classes.titleShop}>
                      {item?.title}
                    </Typography>
                    <Typography className={classes.infoShop}>
                      <span
                        style={{ color: buttonColor.backgroundColor }}
                      >{`${item?.follow_count} `}</span>
                      người theo dõi
                      <span
                        style={{ color: buttonColor.backgroundColor }}
                      >{` | ${item?.like_count} `}</span>
                      lượt thích
                    </Typography>
                  </Box>
                </Box>
                <Box className={classes.wrapperMoreInfo}>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    {/* <Box className={classes.wrapperSubInfo}>
                      <Typography className={classes.subInfo}>
                        <i className="fa-sharp fa-light fa-shirt"></i>
                        {`    ${item?.products_count}`}
                      </Typography>
                      <Typography>Sản phẩm</Typography>
                    </Box> */}

                    <Box className={classes.wrapperSubInfo}>
                      <Typography className={classes.subInfo}>
                        <i className="fa-light fa-star"></i>
                        {`    ${Number(item?.rating?.toFixed(2))}`}
                      </Typography>
                      <Typography>Đánh giá</Typography>
                    </Box>

                    <Box className={classes.wrapperSubInfo}>
                      <Typography className={classes.subInfo}>
                        <i className="fa-light fa-clock"></i>
                        {`    Không có sẵn`}
                      </Typography>
                      <Typography>Thời gian phản hồi</Typography>
                    </Box>
                  </Box>
                  <Box className={classes.wrapperButtonShop}>
                    <button
                      className={classes.buttonShop}
                      onClick={() =>
                        history.push(`/page/${item.username || item.id}/store`)
                      }
                    >
                      Xem shop
                    </button>
                    <button
                      className={classes.buttonShop}
                      onClick={() =>
                        handleLikePage(
                          item.id,
                          item.page_relationship?.like ? 'unlikes' : 'likes'
                        )
                      }
                    >
                      {item.page_relationship?.like ? 'Đã thích' : 'Thích'}
                    </button>
                  </Box>
                </Box>
              </Box>
            ))}
          </InfiniteScroll>

          {pageSearchList?.length <= 0 && !hasMore && (
            <Box className={classes.wrapperNoResult}>
              <img
                src={noResult}
                alt="Không có kết quả"
                className={classes.imgNoResult}
              />
              <Typography className={classes.titleNoResult}>
                Không tìm thấy kết quả nào
              </Typography>
              <Typography className={classes.subTitleNoResult}>
                Hãy thử sử dụng các từ khóa chung chung hơn
              </Typography>
            </Box>
          )}
        </Grid>
      </Grid>
    </Grid>
  );
}
