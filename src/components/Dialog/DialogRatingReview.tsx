import {
  Avatar,
  Box,
  CardMedia,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Rating,
  Typography,
  styled
} from '@mui/material';
import React from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { Theme } from '@material-ui/core';
import { getMyOrderRating } from 'src/apis/socialMarketplace.api';
import DialogPreviewProduct from 'src/components/Dialog/DialogPreviewProduct';
import { toNumber } from 'lodash';
import moment from 'moment';
import { determineFileType } from 'src/helpers/common';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {},
      titleText: {},
      contentTitleText: {
        [theme.breakpoints.up('md')]: {
          fontSize: '16px !important',
          fontWeight: '600 !important'
        },
        [theme.breakpoints.down('md')]: {
          fontSize: '14px !important',
          fontWeight: '500 !important'
        }
      },
      contentQuantityText: {
        [theme.breakpoints.up('md')]: {
          fontSize: '14px !important',
          fontWeight: '400 !important'
        },
        [theme.breakpoints.down('md')]: {
          fontSize: '12px !important'
        }
      },
      contentImage: {
        borderRadius: '4px',
        border: theme.palette.border.light,
        [theme.breakpoints.up('sm')]: {
          height: '60px',
          width: '60px'
        },
        [theme.breakpoints.down('sm')]: {
          height: '60px',
          width: '60px'
        }
      },
      img: {
        '&.MuiCardMedia-root': {
          height: '100%',
          objectFit: 'cover',
          cursor: 'pointer'
        }
      },
      imgMore: {
        position: 'relative',
        height: '100%',
        '&:after': {
          position: 'absolute',
          inset: 0,
          content: (props: any) => `'+${props?.count}'`,
          background: 'rgba(3,3,3,0.4)',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: ' #fff',
          fontSize: '25px',
          fontWeight: 600,
          cursor: 'pointer'
        }
      }
    }),
  { index: 1 }
);

const DialogRatingReview = props => {
  const { products, order, open, handleClose } = props;
  const [myRating, setMyRating] = React.useState<any>(null);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [mediaSelected, setMediaSelected] = React.useState<any>(null);
  const [typePrevMedia, setTypePrevMedia] = React.useState<'post' | 'comment'>(
    'post'
  );
  const [openPreviewMediaComment, setOpenPreviewMediaComment] =
    React.useState(false);

  const classes = useStyles({
    count: myRating?.comment.media_attachments?.length - 3
  });

  const fetchRatingComment = async order => {
    setLoading(true);
    try {
      const res = await getMyOrderRating(order.id);
      if (res.status === 200) {
        setMyRating(res.data[0]);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchRatingComment(order);
  }, []);

  const handleOpenDialogPreview = (item, typePrev) => {
    setTypePrevMedia(typePrev);
    setMediaSelected(() => item);
    setOpenPreviewMediaComment(true);
  };

  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="rating title"
        open={open}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle sx={{ m: 0, p: 2 }} id="rating title" align="center">
          Đánh giá sản phẩm
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <Box sx={{ width: '100%' }}>
            <Grid
              container
              direction="column"
              alignItems="start"
              rowSpacing={1}
            >
              {products?.map(product => (
                <Grid
                  container
                  item
                  alignItems="start"
                  justifyContent="start"
                  direction="row"
                  spacing={1}
                >
                  <Grid item xs={2} sm={2} md={1}>
                    <CardMedia
                      component="img"
                      className={classes.contentImage}
                      image={product.product_variant.image.url}
                    />
                  </Grid>
                  <Grid item xs={10} sm={10} md={11}>
                    <Typography
                      className={`max-2-line-text  ${classes.contentTitleText}`}
                    >
                      {product.product_variant?.title}
                    </Typography>
                    <Typography className={classes.contentQuantityText}>
                      Số lượng: {product.quantity}
                    </Typography>
                  </Grid>
                </Grid>
              ))}
            </Grid>
            <Divider sx={{ margin: '20px 0' }} />
            {loading ? (
              <Typography>Loading...</Typography>
            ) : myRating ? (
              <>
                <Grid
                  container
                  direction="row"
                  justifyContent="start"
                  alignItems="start"
                  spacing={2}
                  sx={{ paddingLeft: '15px' }}
                >
                  <Grid item>
                    <Avatar
                      alt="Remy Sharp"
                      src={
                        order.account.avatar_url || order.account.avatar_static
                      }
                    />
                  </Grid>
                  <Grid item>
                    <Box>
                      <Typography>{order?.account.display_name}</Typography>
                      <Rating
                        size="small"
                        name="order-rating"
                        value={toNumber(myRating?.rating_point)}
                        readOnly
                      />
                      <Typography fontSize={15}>
                        {myRating?.comment?.content}
                      </Typography>
                      <Typography fontSize={13} sx={{ color: 'gray' }}>
                        {moment(myRating?.comment?.created_at).format(
                          'DD/MM/yyyy H:m:s'
                        )}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                {myRating.comment?.media_attachments?.length > 0 && (
                  <Grid container spacing={'5px'} sx={{ marginTop: '10px' }}>
                    {myRating.comment.media_attachments?.length <= 4 ? (
                      myRating.comment.media_attachments.map(el => (
                        <Grid item xs={3}>
                          <CardMedia
                            component={determineFileType(el.type)}
                            onClick={() => handleOpenDialogPreview(el, 'post')}
                            src={el?.url}
                            controls
                            sx={{
                              objectFit: 'cover',
                              height: '120px',
                              width: '100%'
                            }}
                          />
                        </Grid>
                      ))
                    ) : (
                      <>
                        {myRating.comment.media_attachments
                          ?.slice(0, 3)
                          ?.map(el => (
                            <Grid item xs={3}>
                              <CardMedia
                                component={determineFileType(el.type)}
                                onClick={() =>
                                  handleOpenDialogPreview(el, 'post')
                                }
                                src={el?.url}
                                controls
                                sx={{
                                  objectFit: 'cover',
                                  height: '120px',
                                  width: '100%'
                                }}
                              />
                            </Grid>
                          ))}
                        <Grid item xs={3}>
                          <Box
                            sx={{ width: '100%', position: 'relative' }}
                            onClick={() =>
                              handleOpenDialogPreview(
                                myRating.comment.media_attachments[3],
                                'post'
                              )
                            }
                          >
                            <CardMedia
                              component={determineFileType(
                                myRating.comment.media_attachments[3]?.type
                              )}
                              src={myRating.comment.media_attachments[3]?.url}
                              controls
                              sx={{
                                objectFit: 'cover',
                                height: '120px',
                                width: '100%'
                              }}
                            />
                            <Box
                              sx={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%'
                              }}
                            >
                              <i
                                className="far fa-plus"
                                style={{ fontSize: '40px' }}
                              ></i>
                            </Box>
                          </Box>
                        </Grid>
                      </>
                    )}
                  </Grid>
                )}
              </>
            ) : (
              <Typography sx={{ color: 'gray', fontSize: '13px' }}>
                Chưa có đánh giá nào cho sản phẩm này.
              </Typography>
            )}
          </Box>
        </DialogContent>
      </BootstrapDialog>

      {openPreviewMediaComment && (
        <DialogPreviewProduct
          open={openPreviewMediaComment}
          handleClose={() => setOpenPreviewMediaComment(false)}
          productInfo={{
            title: 'Ảnh và video'
          }}
          mediaSelected={mediaSelected}
          listImage={(typePrevMedia === 'post'
            ? myRating.comment.media_attachments
            : mediaSelected
          )?.map(item => ({
            ...item,
            id: item?.id,
            attachment: {
              url: item.url,
              preview_url: item.preview_url,
              type: item.type
            }
          }))}
        />
      )}
    </>
  );
};

export default DialogRatingReview;
