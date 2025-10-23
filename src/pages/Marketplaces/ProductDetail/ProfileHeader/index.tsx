import { Box, Typography, useTheme } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import CarouselV3 from 'src/components/Carousel/CarouselV3';
import DetailProductRating from 'src/pages/Marketplaces/ProductDetail/ProfileHeader/DetailProductRating';
import InfoProduct from './InfoProduct';
import ProductDescription from './ProductDescription';
import SlideShowProduct from './SlideShowProduct';
const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        width: '100%',
        display: 'block'
      },
      rootContainer: {
        display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
        alignItems: 'center'
      },
      wrapContainer: {
        display: 'flex',
        [theme.breakpoints.down('md')]: {
          display: 'block !important'
        },
        flexDirection: 'row',
        width: '100%',
        gap: '10px'
      },
      wrapSideLeft: {
        width: '50%',
        [theme.breakpoints.down('md')]: {
          width: '100% !important'
        },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px'
      },
      productDetail: {
        width: '100%',
        borderRadius: '10px',
        backgroundColor: theme.palette.background.primary
      },
      productRating: {
        width: '100%',
        borderRadius: '10px',
        backgroundColor: theme.palette.background.primary
      },
      wrapContent: {
        width: '50%',
        [theme.breakpoints.down('md')]: {
          width: '100% !important',
          marginTop: '10px'
        },
        position: 'relative'
      },
      wrapInfoAndCombo: {
        position: 'sticky',
        top: '120px'
      },
      wrapInfoContent: {
        display: 'flex',
        backgroundColor: theme.palette.background.primary,
        borderRadius: '10px',
        padding: '15px',
        width: '100%',
        flexDirection: 'column'
      },
      wrapComboDeal: {
        backgroundColor: theme.palette.background.primary,
        borderRadius: '10px',
        padding: '15px',
        width: '100%',
        marginTop: '10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '10px'
      },
      wrapComboDealTitle: {
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '10px'
      },
      wrapDeal: {
        backgroundColor: '#ffc18f',
        padding: '3px 5px',
        borderRadius: '3px'
      },
      textDeal: {
        color: '#fb380c'
      }
    }),
  { index: 1 }
);

export default function ProfileHeader(props) {
  const classes = useStyles();

  const {
    productInfo,
    setOpenDialogShareToGroup,
    setOpenDialogShareToFriend,
    handleJoinProduct,
    setOpenDialogShare,
    meInfo,
    setShareTo,
    setOpenSnackbar,
    setNoti,
    handlePaymentProduct,
    isFollowProduct,
    product,
    renderDetailProduct,
    renderInforCommon,
    renderDescriptionProduct,
    renderCardProduct,
    saveVoucher,
    listVouchers,
    listShippingVouchers,
    detailPage
  } = props;

  const theme = useTheme();

  const [mediaSelected, setMediaSelected] = React.useState<any>(null);
  const combo1 = product?.info?.bundle_deals?.tier_1 || [];
  const combo2 = product?.info?.bundle_deals?.tier_2 || [];
  const combo3 = product?.info?.bundle_deals?.tier_3 || [];

  const listImageProductVariant = productInfo?.product_variants?.length
    ? (productInfo?.product_variants)
        .filter(item => item?.image)
        .map(item => ({ ...item, attachment: item.image }))
    : [];

  const listMedia = React.useMemo(() => {
    if (!productInfo?.id) return [];

    return productInfo?.product_video?.id
      ? [
          {
            id: productInfo.product_video.id,
            attachment: productInfo?.product_video
          }
        ]
          .concat(productInfo?.product_image_attachments)
          .concat(listImageProductVariant)
      : [...productInfo?.product_image_attachments, ...listImageProductVariant];
  }, [
    productInfo?.product_video?.id,
    productInfo?.product_image_attachments,
    listImageProductVariant
  ]);

  const uniqueProductImages = React.useMemo(() => {
    if (listMedia?.length <= 0) return [];

    const uniqueImageIds = new Set();
    const filteredItems: any = [];

    for (const item of listMedia) {
      if (!uniqueImageIds.has(item?.attachment?.id)) {
        uniqueImageIds.add(item.attachment.id);
        filteredItems.push(item);
      }
    }

    return filteredItems;
  }, [productInfo?.product_variants]);

  return (
    <>
      <Box className={classes.root}>
        <Box className={classes.rootContainer}>
          <Box className={classes.wrapContainer}>
            <Box className={classes.wrapSideLeft}>
              {/* Media, image, Avatar shop */}
              <SlideShowProduct
                type="PRODUCT_DETAIL"
                renderInforCommon={renderInforCommon}
                productInfo={product?.info}
                handlePaymentProduct={handlePaymentProduct}
                listMedia={uniqueProductImages}
                mediaSelected={mediaSelected}
                setMediaSelected={setMediaSelected}
              />

              <Box className={classes.productDetail}>
                <ProductDescription
                  productInfo={product?.info}
                  renderDetailProduct={renderDetailProduct}
                  renderDescriptionProduct={renderDescriptionProduct}
                />
              </Box>

              <Box className={classes.productRating}>
                <DetailProductRating productInfo={productInfo} />
              </Box>
            </Box>

            {/* Order section */}
            <Box className={classes.wrapContent}>
              <Box className={classes.wrapInfoAndCombo}>
                <Box className={classes.wrapInfoContent}>
                  <InfoProduct
                    saveVoucher={saveVoucher}
                    type="PRODUCT_DETAIL"
                    listVouchers={listVouchers}
                    listShippingVouchers={listShippingVouchers}
                    productInfo={product?.info}
                    setOpenDialogShareToGroup={setOpenDialogShareToGroup}
                    setOpenDialogShareToFriend={setOpenDialogShareToFriend}
                    handleJoinProduct={handleJoinProduct}
                    handlePaymentProduct={handlePaymentProduct}
                    setOpenDialogShare={setOpenDialogShare}
                    meInfo={meInfo}
                    setShareTo={setShareTo}
                    setOpenSnackbar={setOpenSnackbar}
                    setNoti={setNoti}
                    isFollowProduct={isFollowProduct}
                    detailPage={detailPage}
                    listMedia={uniqueProductImages}
                    setMediaSelected={setMediaSelected}
                  />
                </Box>
                {/* {product?.info?.bundle_deals ? (
                  <Box className={classes.wrapComboDeal}>
                    <Box className={classes.wrapComboDealTitle}>
                      <Typography fontSize={18} fontWeight={600}>
                        Combo khuyến mãi
                      </Typography>
                      {combo1?.length > 1 ? (
                        <Box className={classes.wrapDeal}>
                          <Typography
                            className={classes.textDeal}
                            fontSize={12}
                          >
                            {`Mua ${combo1[0]} giảm ${combo1[1]} %`}
                          </Typography>
                        </Box>
                      ) : null}
                      {combo2?.length > 1 ? (
                        <Box className={classes.wrapDeal}>
                          <Typography
                            className={classes.textDeal}
                            fontSize={12}
                          >
                            {`Mua ${combo2[0]} giảm ${combo2[1]} %`}
                          </Typography>
                        </Box>
                      ) : null}
                      {combo3?.length > 1 ? (
                        <Box className={classes.wrapDeal}>
                          <Typography
                            className={classes.textDeal}
                            fontSize={12}
                          >
                            {`Mua ${combo3[0]} giảm ${combo3[1]} %`}
                          </Typography>
                        </Box>
                      ) : null}
                    </Box>
                    <CarouselV3
                      component={renderCardProduct}
                      slidesToShow={3}
                      slidesToScroll={3}
                      data={product?.info?.bundle_deals?.products}
                      typeItem="comboProduct"
                      styleWrapComponent={{
                        padding: '0 5px'
                      }}
                      styleNextIcon={{
                        color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                      }}
                      stylePrevIcon={{
                        color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                      }}
                      styleNextButton={{
                        backgroundColor:
                          theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff',
                        right: '-17px',
                        zIndex: 1
                      }}
                      stylePrevButton={{
                        backgroundColor:
                          theme.palette.mode === 'dark' ? '#3f3f3f' : '#fff',
                        left: '-13px',
                        zIndex: 1
                      }}
                    />
                  </Box>
                ) : null} */}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
