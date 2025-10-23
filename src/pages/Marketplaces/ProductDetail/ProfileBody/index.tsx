import { Box, Grid, SxProps, Theme, Tooltip, Typography } from '@mui/material';
import { CSSProperties, makeStyles, useTheme } from '@mui/styles';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { getSuggestionProductsApi } from 'src/apis/socialMarketplace.api';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import CarouselV3 from 'src/components/Carousel/CarouselV3';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import { buttonColor, lineClamp } from 'src/constants/styles';
import { convertMoneyToVietnameseDongString } from 'src/helpers/string';

const useStyles = makeStyles((theme: Theme) => ({
  feed: {
    width: '100%'
  },
  root: {
    display: 'flex',
    width: '100%',
    marginBottom: 20
  },
  width80: {
    width: '80%',
    marginBottom: '200px'
  },
  width100: {
    width: '100%',
    padding: '30px 0'
  },
  titleList: {
    fontSize: '22px !important',
    fontWeight: '700 !important',
    paddingBottom: '10px'
  },
  root1: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%'
  },
  rootContainer: {
    width: '100%',
    padding: '16px 0px',
    display: 'flex',
    alignItems: 'start',
    flexDirection: 'column'
  },
  lineClamp: {
    ...(lineClamp(2) as SxProps)
  },
  listProduct: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px'
  },
  bundleDeal: {
    padding: '5px 10px',
    border: '2px solid',
    borderColor: buttonColor.backgroundColor,
    margin: '0px 10px'
  }
}));

function ProfileBody(props) {
  const {
    productInfo,
    renderSocialInfinityScroll,
    renderCardProduct,
    listProductOfShop,
    listProduct
  } = props;

  const classes = useStyles();
  const theme: any = useTheme();
  const dispatch = useDispatch();
  const history = useHistory();

  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [numberItem, setNumberItem] = useState<any>(0);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth <= 600) {
        setNumberItem(2);
      } else if (window.innerWidth > 600 && window.innerWidth <= 900) {
        setNumberItem(3);
      } else if (window.innerWidth > 900 && window.innerWidth <= 1200) {
        setNumberItem(4);
      } else if (window.innerWidth > 1200 && window.innerWidth <= 1536) {
        setNumberItem(5);
      } else if (window.innerWidth > 1536) {
        setNumberItem(5);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const arrTier = React.useMemo(() => {
    if (!productInfo?.bundle_deal) {
      return [];
    }
    const tierData = _.pickBy(productInfo?.bundle_deal, (value, key) =>
      key.startsWith('tier_')
    );
    return _.values(tierData);
  }, [productInfo]);

  const renderCardProductCombo = product => {
    const priceRange: any = product.product_variants?.map(item => item.price);

    let priceMin;
    let priceMax;
    if (priceRange?.length) {
      priceMin = Math.min(...priceRange);
      priceMax = Math.max(...priceRange);
    }

    return (
      <Box>
        <Box
          sx={{
            height: '200px',
            cursor: 'pointer'
          }}
          onClick={() => {
            history.push(`/product/${product.id}/about`);
          }}
        >
          <img
            src={
              product?.product_image_attachments?.[0]?.attachment
                ?.preview_url ||
              product?.product_image_attachments?.[0]?.attachment?.url ||
              product?.product_image_attachments?.[0]?.attachment?.show_url ||
              product?.product_image_attachments?.[0]?.attachment
                ?.preview_remote_url
            }
            alt={product.title}
            style={{ height: '100%', width: '100%', objectFit: 'cover' }}
          />
        </Box>
        <Box p="5px 10px">
          <Tooltip title={product.title}>
            <Typography
              sx={{
                fontWeight: 500,
                ...(lineClamp(2) as CSSProperties)
              }}
            >
              {product.title}
            </Typography>
          </Tooltip>
          <Typography
            sx={{
              fontWeight: 400,
              color: buttonColor.backgroundColor,
              ...(lineClamp(1) as CSSProperties)
            }}
          >
            {priceMin === priceMax
              ? `${convertMoneyToVietnameseDongString(priceMin)}`
              : `${convertMoneyToVietnameseDongString(
                  priceMin
                )} - ${convertMoneyToVietnameseDongString(priceMax)}`}
          </Typography>
        </Box>
      </Box>
    );
  };

  return (
    <Box className={classes.root}>
      <Box className={classes.feed}>
        <Box className={classes.root1}>
          <Box className={classes.rootContainer}>
            <Grid container spacing={{ xs: 2, md: 4 }} columns={12}>
              {/* {productInfo?.bundle_deal && (
                <Grid item xl={12} sm={12} xs={12}>
                  <CarouselV2
                    title={
                      <Box display="flex" alignItems="center">
                        <Typography component="span" fontSize={24}>
                          Combo khuyến mãi
                        </Typography>
                        <Box display="flex" alignItems="center">
                          {arrTier.map((tier, index) => {
                            if (tier?.length < 2) {
                              return null;
                            }
                            return (
                              <Box className={classes.bundleDeal}>
                                <Typography color={buttonColor.backgroundColor}>
                                  {`Mua ${tier[0]} & ${
                                    productInfo?.bundle_deal
                                      ?.bundle_deal_type === 'bundle_price'
                                      ? 'với giá'
                                      : 'giảm'
                                  } ${tier[1]}${
                                    productInfo?.bundle_deal
                                      ?.bundle_deal_type === 'percentage_off'
                                      ? '%'
                                      : 'đ'
                                  } `}
                                </Typography>
                              </Box>
                            );
                          })}
                        </Box>
                      </Box>
                    }
                    data={productInfo?.bundle_deal?.products || []}
                    component={renderCardProductCombo}
                    elOfPage={5}
                    typeCarousel="topSearch_market"
                    styleRoot={{
                      backgroundColor: theme.palette.background.primary,
                      width: '100%'
                    }}
                  />
                </Grid>
              )} */}
              <Grid item xl={12} sm={12} xs={12}>
                <Grid container spacing={2}>
                  <Grid item sm={12} xs={12}>
                    <Box className={classes.listProduct}>
                      {listProduct.length > 0 ? (
                        <Box className={classes.listProduct}>
                          <Typography fontSize={24} fontWeight={600}>
                            TOP SẢN PHẨM BÁN CHẠY
                          </Typography>
                          <CarouselV3
                            component={renderCardProduct}
                            slidesToShow={numberItem}
                            slidesToScroll={numberItem}
                            data={listProduct}
                            styleWrapComponent={{ padding: '0 5px' }}
                            styleNextIcon={{
                              color:
                                theme.palette.mode === 'dark' ? '#fff' : '#000'
                            }}
                            stylePrevIcon={{
                              color:
                                theme.palette.mode === 'dark' ? '#fff' : '#000'
                            }}
                            styleNextButton={{
                              backgroundColor:
                                theme.palette.mode === 'dark'
                                  ? '#3f3f3f'
                                  : '#fff',
                              right: '-10px',
                              zIndex: 1
                            }}
                            stylePrevButton={{
                              backgroundColor:
                                theme.palette.mode === 'dark'
                                  ? '#3f3f3f'
                                  : '#fff',
                              left: '-10px',
                              zIndex: 1
                            }}
                          />
                        </Box>
                      ) : null}

                      {listProductOfShop?.length > 0 ? (
                        <Box className={classes.listProduct}>
                          <Typography fontSize={24} fontWeight={600}>
                            CÁC SẢN PHẨM KHÁC CỦA SHOP
                          </Typography>
                          <CarouselV3
                            component={renderCardProduct}
                            slidesToShow={numberItem}
                            slidesToScroll={numberItem}
                            data={listProductOfShop}
                            styleWrapComponent={{ padding: '0 5px' }}
                            styleNextIcon={{
                              color:
                                theme.palette.mode === 'dark' ? '#fff' : '#000'
                            }}
                            stylePrevIcon={{
                              color:
                                theme.palette.mode === 'dark' ? '#fff' : '#000'
                            }}
                            styleNextButton={{
                              backgroundColor:
                                theme.palette.mode === 'dark'
                                  ? '#3f3f3f'
                                  : '#fff',
                              right: '-10px',
                              zIndex: 1
                            }}
                            stylePrevButton={{
                              backgroundColor:
                                theme.palette.mode === 'dark'
                                  ? '#3f3f3f'
                                  : '#fff',
                              left: '-10px',
                              zIndex: 1
                            }}
                          />
                        </Box>
                      ) : null}

                      {productInfo?.info?.id ? (
                        <>
                          <Box className={classes.listProduct}>
                            <Typography fontSize={24} fontWeight={600}>
                              KHÁM PHÁ SỞ THÍCH CỦA BẠN
                            </Typography>

                            {renderSocialInfinityScroll(
                              getSuggestionProductsApi,
                              productInfo?.info?.page?.id,
                              productInfo?.info?.id
                            )}
                          </Box>
                        </>
                      ) : null}
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Box>

      {openDialogInvite && productInfo?.id && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          title="Mời tham gia sản phẩm  "
          productId={productInfo?.id}
        />
      )}
    </Box>
  );
}

export default ProfileBody;
