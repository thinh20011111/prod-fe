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
        width: '100%',
        padding: '10px 4px',
        overflow: 'hidden'
      },
      wrapSecondaryMedia: {
        display: 'flex',
        minWidth: '444px',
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
      wrapIconRight: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '20px',
        height: '40px',
        position: 'absolute',
        bottom: '30px',
        right: 0,
        color: theme.palette.button.default.background,
        background: theme.palette.text.blur,
        '&:hover': {
          cursor: 'pointer'
        }
      },
      wrapIconLeft: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '20px',
        height: '40px',
        position: 'absolute',
        bottom: '30px',
        left: 4,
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

export default function SlideShowQuickLookProduct(props) {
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

  const [translate, setTranslate] = React.useState<any>(0);

  React.useEffect(() => {
    if (productInfo?.id && listMedia?.length > 0) {
      setMediaSelected(listMedia[0]);
    }
  }, [productInfo?.id]);

  const wrapperWidth = refWrapSlide?.current?.clientWidth;
  const mediaWidth = 78 + 10; // Chiều rộng của mỗi phần tử secondaryMedia + gap
  const visibleItems = Math.floor(wrapperWidth / mediaWidth); // Số lượng phần tử hiển thị trong khung nhìn

  const isShowButtonSlide = listMedia?.length - visibleItems >= 1;

  const handleActionSlide = type => {
    // Tính toán giới hạn di chuyển
    const maxTranslate = 0;
    const minTranslate = -(mediaWidth * (listMedia.length - visibleItems)) || 0; // Đảm bảo minTranslate không bao giờ là -0

    if (type === 'left' && translate < maxTranslate) {
      setTranslate(prev => prev + mediaWidth);
    } else if (type === 'right' && translate > minTranslate) {
      setTranslate(prev => prev - mediaWidth);
    }
  };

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
        <Box
          ref={refMedia}
          sx={{
            width: '100%',
            height: refMedia.current?.clientWidth,
            borderRadius: '8px',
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

        {listMedia?.length ? (
          <Box ref={refWrapSlide} className={classes.wrapSlide}>
            <Box
              className={classes.wrapSecondaryMedia}
              sx={{ transform: `translate(${translate}px, 0)` }}
            >
              {listMedia?.map((item: any, index) => {
                return renderListMedia(item, index);
              })}
            </Box>
            {isShowButtonSlide && (
              <Box
                className={classes.wrapIconRight}
                onClick={() => handleActionSlide('right')}
              >
                <i
                  className="fa-solid fa-angle-right"
                  style={{ fontSize: '25px' }}
                ></i>
              </Box>
            )}

            {isShowButtonSlide && (
              <Box
                className={classes.wrapIconLeft}
                onClick={() => handleActionSlide('left')}
              >
                <i
                  className="fa-solid fa-angle-left"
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
