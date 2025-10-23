import { Box, CardMedia, Skeleton, Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React, { useState } from 'react';
import DialogPreviewProduct from 'src/components/Dialog/DialogPreviewProduct';
import WatchPlayer from 'src/components/VideoPlayer/WatchPlayer';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      wrapSlideShow: {
        width: '100%',
        padding: '15px',
        borderRadius: '10px',
        backgroundColor: theme.palette.background.primary
      },
      mainMedia: {
        width: '100%',
        height: '100%',
        borderRadius: '8px',
        '&:hover': {
          cursor: 'pointer'
        },
        backgroundSize: 'contain !important'
      },
      wrapSlide: {
        position: 'relative',
        width: '100px',
        height: '525px',
        display: 'flex',
        flexDirection: 'column'
      },
      wrapSecondaryMedia: {
        display: 'flex',
        flexDirection: 'column',
        width: '80px',
        gap: '10px',
        alignItems: 'center',
        transition: 'ease-in-out 0.3s'
      },
      secondary: {
        width: '78px !important',
        height: '78px',
        '&:hover': {
          outline: '2px solid #F6732D',
          borderRadius: '8px'
        }
      },
      secondaryMedia: {
        width: '78px !important',
        height: '78px',
        borderRadius: '8px',
        '&:hover': {
          cursor: 'pointer'
        }
      },
      wrapIconDown: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '78px',
        position: 'absolute',
        bottom: '7px',
        left: '1px',
        borderRadius: '0px 0px 7px 7px',
        color: theme.palette.button.default.background,
        background: theme.palette.text.blur,
        '&:hover': {
          cursor: 'pointer'
        }
      },
      wrapIconUp: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '75px',
        borderRadius: '4px 4px 0px 0px',
        position: 'absolute',
        top: '2px',
        left: '2px',
        color: theme.palette.button.default.background,
        background: theme.palette.text.blur,
        '&:hover': {
          cursor: 'pointer'
        }
      },
      wrapThirdBanner: {
        position: 'absolute',
        minHeight: 15,
        bottom: '-1px',
        left: '-1px',
        borderRadius: '0px 0px 0px 8px',
        border: '1px solid rgb(0 0 0 / 10%)',
        width: '100% !important'
      }
    }),
  { index: 1 }
);

export default function SlideShowProduct(props) {
  const classes = useStyles();

  const {
    productInfo,
    renderInforCommon,
    type,
    listMedia,
    mediaSelected,
    setMediaSelected
  } = props;

  const [openPreviewProduct, setOpenPreviewProduct] = useState<any>(false);

  const refWrapSlide: any = React.useRef(null);
  const refMedia: any = React.useRef();
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    if (productInfo?.id && listMedia?.length > 0) {
      setMediaSelected(listMedia[0]);
    }
  }, [productInfo?.id]);

  const visibleItems = 6;

  const handleNext = () => {
    if (currentIndex + visibleItems < listMedia.length) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const renderVisibleMedia = listMedia.slice(
    currentIndex,
    currentIndex + visibleItems
  );

  const renderListMedia = (item: any, index) => {
    return (
      <Box className={classes.secondary} key={item?.id}>
        <CardMedia
          key={item?.id}
          src={
            item?.attachment?.preview_url ||
            item?.image?.preview_url ||
            item?.image?.url
          }
          className={classes.secondaryMedia}
          component="img"
          onClick={() => {
            setMediaSelected(() => item);
            setOpenPreviewProduct(true);
          }}
          onMouseOver={() => setMediaSelected(() => item)}
        />
        {/* {index === 0 &&
          productInfo?.flash_sales?.status === 'now' &&
          productInfo?.third_banner?.preview_url && (
            <CardMedia
              component="img"
              height={15}
              image={productInfo.third_banner?.preview_url}
              className={classes.wrapThirdBanner}
            />
          )} */}
      </Box>
    );
  };

  const renderListMediaLoading = () => {
    return (
      <Box className={classes.secondary}>
        <Skeleton
          variant="rectangular"
          animation="wave"
          className={classes.secondaryMedia}
          width="78px"
          height="78px"
        />
      </Box>
    );
  };

  const sumQuantity = productInfo?.product_variants?.reduce(
    (accumulator, currentValue) =>
      accumulator + currentValue?.inventory_quantity,
    0
  );

  const renderOutStock = () => {
    return (
      <Box
        className={classes.mainMedia}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'absolute'
        }}
      >
        <Box
          sx={{
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            backgroundColor: 'rgba(0,0,0,0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <Typography fontSize={23} fontWeight={400} color="#fff">
            Hết Hàng
          </Typography>
        </Box>
      </Box>
    );
  };
  return (
    <>
      <Box className={classes.wrapSlideShow}>
        <Box sx={{ display: 'flex' }}>
          {listMedia?.length ? (
            <Box ref={refWrapSlide} className={classes.wrapSlide}>
              <Box className={classes.wrapSecondaryMedia}>
                {renderVisibleMedia?.map((item: any, index) => {
                  return renderListMedia(item, index);
                })}
              </Box>
              {currentIndex > 0 && (
                <Box className={classes.wrapIconUp} onClick={handlePrevious}>
                  <i
                    className="fa-solid fa-angle-up"
                    style={{ fontSize: '25px' }}
                  ></i>
                </Box>
              )}
              {currentIndex + visibleItems < listMedia.length && (
                <Box className={classes.wrapIconDown} onClick={handleNext}>
                  <i
                    className="fa-solid fa-angle-down"
                    style={{ fontSize: '25px' }}
                  ></i>
                </Box>
              )}
            </Box>
          ) : (
            <Box className={classes.wrapSlide}>
              <Box className={classes.wrapSecondaryMedia}>
                {[1, 2, 3, 4, 5].map(() => {
                  return renderListMediaLoading();
                })}
              </Box>
            </Box>
          )}

          <Box
            ref={refMedia}
            sx={{
              width: '100%',
              height: refMedia.current?.clientWidth,
              borderRadius: '8px',
              marginLeft: '20px',
              position: 'relative',
              '&:hover': {
                cursor: 'pointer'
              }
            }}
          >
            {!productInfo?.id ? (
              <Skeleton
                variant="rectangular"
                className={classes.mainMedia}
                sx={{ height: refMedia.current?.clientWidth }}
                animation="wave"
              />
            ) : mediaSelected?.attachment?.type === 'video' ? (
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  position: 'relative'
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    position: 'absolute'
                  }}
                >
                  <WatchPlayer
                    video={
                      mediaSelected?.attachment ?? productInfo?.product_video
                    }
                    action={() => setOpenPreviewProduct(true)}
                    typePage="preview_product"
                    style={{
                      width: '100%',
                      height: refMedia.current?.clientWidth,
                      borderRadius: '8px',
                      '&:hover': {
                        cursor: 'pointer'
                      },
                      position: 'absolute !important'
                    }}
                  />
                </Box>
                {sumQuantity === 0 ? renderOutStock() : null}
              </Box>
            ) : (
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  position: 'relative'
                }}
              >
                <CardMedia
                  className={classes.mainMedia}
                  sx={{ position: 'absolute' }}
                  image={
                    mediaSelected?.image?.url ??
                    mediaSelected?.attachment?.url ??
                    mediaSelected?.attachment?.preview_url ??
                    mediaSelected?.attachment?.preview_remote_url ??
                    listMedia?.[0]?.attachment?.url
                  }
                  onClick={() => setOpenPreviewProduct(true)}
                />
                {/* {productInfo?.flash_sales?.status === 'now' &&
                productInfo?.third_banner?.preview_url && (
                  <CardMedia
                    component="img"
                    height={type === 'QUICK_LOOK' ? 40 : 80}
                    image={productInfo?.third_banner?.preview_url}
                    className={classes.wrapThirdBanner}
                  />
                )} */}
                {sumQuantity === 0 ? renderOutStock() : null}
              </Box>
            )}
          </Box>
        </Box>

        {type === 'PRODUCT_DETAIL' && (
          <Box sx={{ marginTop: '10px' }}>{renderInforCommon()}</Box>
        )}
      </Box>
      {openPreviewProduct && (
        <DialogPreviewProduct
          open={openPreviewProduct}
          handleClose={() => setOpenPreviewProduct(false)}
          productInfo={productInfo}
          mediaSelected={mediaSelected}
          listImage={listMedia}
        />
      )}
    </>
  );
}
