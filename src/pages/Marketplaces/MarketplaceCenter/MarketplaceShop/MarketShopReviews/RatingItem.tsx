import {
  Box,
  CardMedia,
  Rating,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import moment from 'moment';
import React from 'react';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor } from 'src/constants/styles';
import Popover from '@mui/material/Popover';
import { useDispatch, useSelector } from 'react-redux';
import { responseRatingApi } from 'src/apis/socialMarketplace.api';
import { resetProduct } from 'src/store/action/socialProductAction';
import { useHistory } from 'react-router-dom';

const useStyles = makeStyles((theme: Theme) => ({
  boxItemReview: {
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: '8px',
    width: '100%',
    overflow: 'hidden'
  },
  headItemReview: {
    padding: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.custom
  },
  bodyItemReview: {
    display: 'flex',
    flexWrap: 'nowrap',
    alignItems: 'stretch',
    minHeight: '150px'
  },
  boxProduct: {
    padding: '6px',
    display: 'flex',
    alignItems: 'start',
    gap: '8px',
    cursor: 'pointer',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: theme.palette.background.custom
    }
  }
}));

interface RatingItemProps {
  rating: any;
  ratingList: any;
  setRatingList: any;
  tabReply: any;
  setTotalRatingList: any;
}

const RatingItem: React.FC<RatingItemProps> = ({
  rating,
  ratingList,
  setRatingList,
  tabReply,
  setTotalRatingList
}) => {
  const {
    account,
    comment,
    id,
    order_id,
    product,
    product_variant_id,
    rating_point,
    responded_status
  } = rating ?? {};

  const theme: Theme = useTheme();
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const [valueRatingFeedback, setValueRatingFeedback] = React.useState(
    `${productOwner?.title} xin cảm ơn quý khách!`
  );
  const [isLoadingSubmit, setIsLoadingSubmit] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );
  const [error, setError] = React.useState('');

  const inputRef = React.useRef<any>(null);

  React.useEffect(() => {
    if (valueRatingFeedback.trim().length === 0) {
      setError('Vui lòng nhập ít nhất một ký tự.');
    } else {
      setError('');
    }
  }, [valueRatingFeedback]);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleResponseRating = async () => {
    try {
      if (!id || valueRatingFeedback.trim().length === 0) {
        inputRef?.current?.focus();
        return;
      }

      setIsLoadingSubmit(true);

      const res = await responseRatingApi(productOwner?.id, id, {
        status: valueRatingFeedback
      });

      if (res.status === 200) {
        handleClose();

        if (tabReply?.id === 'all_reviews') {
          setRatingList(prev =>
            prev.map(item =>
              Number(item?.id) === Number(res?.data?.id) ? res?.data : item
            )
          );
        } else if (tabReply?.id === 'not_answered') {
          setRatingList(prev =>
            prev.filter(item => Number(item?.id) !== Number(res?.data?.id))
          );
          setTotalRatingList(prev => prev - 1);
        }
      }
    } catch (error) {
    } finally {
      setIsLoadingSubmit(false);
    }
  };

  const open = Boolean(anchorEl);
  const idPopover = open ? 'simple-popover' : undefined;

  return (
    <>
      <Box className={classes.boxItemReview}>
        <Box className={classes.headItemReview}>
          <Typography fontWeight={500}>
            Người mua: {account?.display_name}
          </Typography>
          <Typography fontWeight={500}>
            ID Đơn hàng:{' '}
            <Typography fontWeight={500} component="span" fontStyle="italic">
              #{order_id}
            </Typography>
          </Typography>
        </Box>
        <Box className={classes.bodyItemReview}>
          <Box
            width="30%"
            p={2}
            borderRight={`1px solid ${theme.palette.divider}`}
          >
            <Box
              className={classes.boxProduct}
              onClick={() => {
                dispatch(resetProduct());
                window.open(`/product/${product.id}/about`, '_blank');
              }}
            >
              <CardMedia
                loading="lazy"
                component="img"
                src={
                  product.product_image_attachments?.[0].attachment.url ||
                  product.product_image_attachments?.[0].attachment.preview_url
                }
                sx={{ width: '60px', height: '60px', borderRadius: '4px' }}
                alt="image_product"
              />
              <Typography flex={1} sx={{ wordBreak: 'break-word' }}>
                {product?.title}
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              width: '40%',
              padding: '16px',
              borderRight: `1px solid ${theme.palette.divider}`
            }}
          >
            <Rating readOnly value={Number(rating_point)} />
            <Typography>{comment?.content}</Typography>
            {comment?.media_attachments?.length > 0 && (
              <Box display="flex" gap={1} alignItems="center" flexWrap="wrap">
                {comment.media_attachments.map(item => (
                  <CardMedia
                    key={item?.id}
                    loading="lazy"
                    component={item?.type === 'image' ? 'img' : 'video'}
                    src={item?.url || item?.preview_url}
                    sx={{ width: '60px', height: '60px', borderRadius: '4px' }}
                    alt="image_product"
                  />
                ))}
              </Box>
            )}

            <Typography color={theme.palette.text.secondary} fontStyle="italic">
              {moment(comment?.created_at).format('hh:mm DD-MM-YYYY')}
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: responded_status?.id ? 'start' : 'center',
              justifyContent: responded_status?.id ? 'start' : 'center',
              gap: '8px',
              padding: '16px',
              width: '30%'
            }}
          >
            {responded_status?.id ? (
              <>
                <Typography>{responded_status?.content}</Typography>
                <Typography
                  color={theme.palette.text.secondary}
                  fontStyle="italic"
                >
                  {moment(responded_status?.created_at).format(
                    'hh:mm DD-MM-YYYY'
                  )}
                </Typography>
              </>
            ) : (
              <ButtonInherit
                label="Trả lời"
                color={buttonColor.backgroundColor}
                style={{ margin: 0, width: '100px' }}
                action={handleClick}
              />
            )}
          </Box>
        </Box>
      </Box>

      <Popover
        id={idPopover}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography fontWeight={500} fontSize={16} mb={2}>
            Trả lời ID đơn hàng #{order_id}
          </Typography>
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <Typography>{account?.display_name}</Typography>
            <Rating readOnly value={Number(rating_point)} />
          </Box>

          <Typography maxWidth={460} gutterBottom>
            {comment?.content}
          </Typography>
          {comment?.media_attachments?.length > 0 && (
            <Box display="flex" gap={1} alignItems="center" flexWrap="wrap">
              {comment.media_attachments.map(item => (
                <CardMedia
                  key={item?.id}
                  loading="lazy"
                  component={item?.type === 'image' ? 'img' : 'video'}
                  src={item?.url || item?.preview_url}
                  sx={{ width: '60px', height: '60px', borderRadius: '4px' }}
                  alt="image_product"
                />
              ))}
            </Box>
          )}

          <TextField
            sx={{ minWidth: '460px', margin: '16px 0' }}
            onChange={e => setValueRatingFeedback(e.target.value)}
            placeholder="Nhập phản hồi của bạn..."
            fullWidth
            multiline
            rows={4}
            error={error.length > 0}
            helperText={error}
            value={valueRatingFeedback}
            inputRef={inputRef}
          />

          <Box display="flex" justifyContent="end">
            <ButtonInherit
              label="Huỷ"
              style={{ width: '80px' }}
              action={handleClose}
            />
            <ButtonInherit
              color={buttonColor.backgroundColor}
              label="Hoàn thành"
              style={{ width: '120px' }}
              action={handleResponseRating}
              loading={isLoadingSubmit}
            />
          </Box>
        </Box>
      </Popover>
    </>
  );
};

export default RatingItem;
