import { default as React, useRef } from 'react';
import { useHistory } from 'react-router-dom';
import mallTag from 'src/assets/images/marketPlace/mallTag.png';
import Carousel from 'src/components/Carousel';

import {
  Box,
  CardContent,
  CardMedia,
  Grid,
  Rating,
  Tooltip,
  Typography
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { useDispatch } from 'react-redux';
import { getCalendarMarketplaceApi } from 'src/apis/socialMarketplace.api';
import productCoverDefault from 'src/assets/images/group_cover.png';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import { buttonColor } from 'src/constants/styles';
import { formatCurrencyVietNamDong } from 'src/helpers/convertNumberToMoney';
import { formatCountToKOrM } from 'src/helpers/string';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      rootCard: {
        borderRadius: '10px !important',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      },
      wrapItem: {
        width: '100%',
        height: '100%',
        backgroundColor: theme.palette.background.primary,
        border: '1px solid #ececec',
        borderRadius: '8px',
        margin: '0px 0px 0px 1px'
      },
      divBox: {
        height: '100%'
      },
      divWrap: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      },
      wrapBanner: {
        minHeight: '240px',
        height: '200px',
        border: '1px solid rgb(0 0 0 / 10%)',
        borderRadius: 8
      },
      cardContent: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '14px',
        padding: '8px 8px 8px 8px !important',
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
      mallTagImg: {
        width: '55px',
        height: '25px',
        position: 'absolute',
        top: '7px',
        left: '-10px'
      },
      salePercentText: {
        color: buttonColor.newTextColor,
        fontSize: '10px !important'
      },
      priceText: {
        textDecorationLine: 'line-through',
        fontSize: '14px !important'
      },
      salePriceText: {
        fontWeight: '600 !important',
        fontSize: '18px !important',
        color: buttonColor.newTextColor
      }
    }),
  { index: 1 }
);

const MarketSuggest = () => {
  const history = useHistory();
  const classes = useStyles();
  const theme: any = useTheme();

  const action = () => {
    history.push('/marketplace/home');
  };

  const itemWidth: any = useRef();
  const [cardWidth, setCardWidth] = React.useState<number>(0);
  const [listData, setListData] = React.useState([]);

  const fetchCourse = async () => {
    let response = await getCalendarMarketplaceApi({
      limit: 6
    });
    if (response.status === 200) {
      setListData(response?.data);
    }
  };

  React.useEffect(() => {
    fetchCourse();
  }, []);

  React.useEffect(() => {
    const handleResize = () => {
      if (itemWidth.current) {
        setCardWidth(itemWidth.current.clientWidth);
      } else {
        setTimeout(() => {
          handleResize();
        }, 1000);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const productItemRender = (product, index) => {
    let priceMin = product.min_price || 0;
    let priceMax = product.max_price || 0;
    let salePriceMin =
      product.min_sale_price === 0 ? null : product.min_sale_price;
    let salePriceMax =
      product.max_sale_price === 0 ? null : product.max_sale_price;
    let percentPrice = product?.max_discount_percent?.toFixed(0) || 0;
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
                  image={
                    product?.product_image_attachments?.length
                      ? product.product_image_attachments[0]?.attachment
                          ?.preview_url
                      : productCoverDefault
                  }
                  className={classes.wrapBanner}
                />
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
                    justifyContent={'left'}
                    alignItems="end"
                  >
                    {salePriceMax && (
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
                    <Grid
                      item
                      sx={{
                        margin: salePriceMin
                          ? '0px 12px 3px 12px'
                          : '0px 0px 3px 0px'
                      }}
                    >
                      <Typography
                        className={
                          salePriceMin
                            ? classes.priceText
                            : classes.salePriceText
                        }
                      >
                        {priceMin === priceMax
                          ? `${formatCurrencyVietNamDong(priceMax)}`
                          : salePriceMax
                          ? `${formatCurrencyVietNamDong(priceMax)}`
                          : `${formatCurrencyVietNamDong(
                              priceMin
                            )} - ${formatCurrencyVietNamDong(priceMax)}`}
                      </Typography>
                    </Grid>
                    {salePriceMin && (
                      <Grid item sx={{ marginBottom: '4px' }}>
                        <Box
                          sx={{
                            border: `1px solid ${buttonColor.newTextColor}`,
                            padding: '1px 3px',
                            borderRadius: '3px'
                          }}
                        >
                          <Typography className={classes.salePercentText}>
                            {`-${percentPrice}%`}
                          </Typography>
                        </Box>
                      </Grid>
                    )}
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
                        flexDirection: 'row'
                      }}
                    >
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

  return (
    <div>
      {!listData.length ? null : (
        <Carousel
          iconTitle={<i className="fa-solid fa-shop"></i>}
          title="Sản phẩm nổi bật gợi ý cho bạn"
          component={productItemRender}
          data={listData}
          action={action}
          itemComponentStyle={{ minHeight: 390 }}
          styleRoot={{ minHeight: 500 }}
          buttonStyle={{ marginTop: '10px' }}
        />
      )}
    </div>
  );
};

export default MarketSuggest;
