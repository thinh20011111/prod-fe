import { Dialog, DialogContent, Grid, Skeleton } from '@mui/material';
import React from 'react';
import InfoProduct from 'src/pages/Marketplaces/ProductDetail/ProfileHeader/InfoProduct';
import SlideShowQuickLookProduct from 'src/pages/Marketplaces/ProductDetail/ProfileHeader/SlideShowQuickLookProduct';

const DialogQuickLookProduct = props => {
  const {
    open,
    setOpen,
    setNoti,
    setOpenSnackbar,
    meInfo,
    isFollowProduct,
    handleJoinProduct,
    product,
    loading,
    setResetCart
  } = props;

  const [mediaSelected, setMediaSelected] = React.useState<any>(null);

  const listImageProductVariant = product?.product_variants?.length
    ? (product?.product_variants)
        .filter(item => item?.image)
        .map(item => ({ ...item, attachment: item.image }))
    : [];

  const listMedia = React.useMemo(() => {
    if (!product) return [];

    const mediaList = product?.product_video
      ? [
          {
            id: product.product_video.id,
            attachment: product.product_video
          }
        ]
          .concat(product.product_image_attachments)
          .concat(listImageProductVariant)
      : [...product.product_image_attachments, ...listImageProductVariant];

    return mediaList;
  }, [product, listImageProductVariant]);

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
  }, [product?.product_variants]);

  const handleClose = () => {
    setOpen(false);
  };
  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      {!loading && product ? (
        <DialogContent>
          <Grid
            container
            direction="row"
            spacing={2}
            justifyContent="center"
            alignItems="start"
          >
            <Grid item xs={12} md={5}>
              <SlideShowQuickLookProduct
                type="QUICK_LOOK"
                productInfo={product}
                listMedia={uniqueProductImages}
                mediaSelected={mediaSelected}
                setMediaSelected={setMediaSelected}
              />
            </Grid>
            <Grid item xs={12} md={7}>
              <InfoProduct
                type="QUICK_LOOK"
                productInfo={product}
                handleCloseQuickLook={handleClose}
                handleJoinProduct={handleJoinProduct}
                meInfo={meInfo}
                setOpenSnackbar={setOpenSnackbar}
                setNoti={setNoti}
                isFollowProduct={isFollowProduct}
                setResetCart={setResetCart}
                listMedia={uniqueProductImages}
                mediaSelected={mediaSelected}
                setMediaSelected={setMediaSelected}
              />
            </Grid>
          </Grid>
        </DialogContent>
      ) : (
        <DialogContent>
          <Grid
            container
            direction="row"
            spacing={2}
            justifyContent="center"
            alignItems="start"
          >
            <Grid container direction="column" item xs={12} md={5} spacing={2}>
              <Grid item>
                <Skeleton variant="rounded" width={355} height={328} />
              </Grid>
              <Grid item>
                <Skeleton variant="rectangular" width={355} height={58} />
              </Grid>
            </Grid>
            <Grid item container direction="column" xs={12} md={7} spacing={2}>
              <Grid item xs={12}>
                <Skeleton variant="rounded" width={495} height={30} />
              </Grid>
              <Grid
                item
                xs={12}
                container
                direction="row"
                justifyContent="start"
                alignItems="center"
                spacing={2}
              >
                <Grid item xs={3}>
                  <Skeleton variant="rounded" width={110} height={30} />
                </Grid>
                <Grid item xs={3}>
                  <Skeleton variant="rounded" width={110} height={30} />
                </Grid>
                <Grid item xs={3}>
                  <Skeleton variant="rounded" width={110} height={30} />
                </Grid>
              </Grid>
              <Grid item>
                <Skeleton variant="rounded" width={495} height={50} />
              </Grid>
              <Grid item>
                <Skeleton variant="rounded" width={495} height={40} />
              </Grid>
              <Grid item>
                <Skeleton variant="rounded" width={495} height={40} />
              </Grid>
              <Grid item>
                <Skeleton variant="rounded" width={495} height={40} />
              </Grid>
              <Grid
                item
                xs={12}
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
                spacing={2}
              >
                <Grid item xs={6}>
                  <Skeleton variant="rounded" width={220} height={50} />
                </Grid>
                <Grid item xs={4}>
                  <Skeleton variant="rounded" width={120} height={50} />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </DialogContent>
      )}
    </Dialog>
  );
};

export default DialogQuickLookProduct;
