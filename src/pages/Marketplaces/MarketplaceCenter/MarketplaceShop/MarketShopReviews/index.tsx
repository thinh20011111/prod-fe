import {
  Box,
  Button,
  Divider,
  Grid,
  PaginationItem,
  Rating,
  Skeleton,
  Stack,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { buttonColor } from 'src/constants/styles';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import { useHistory, useLocation } from 'react-router-dom';
import { useMatchMedia } from 'src/common/useMatchMedia';
import { useSelector } from 'react-redux';
import ButtonCustom from 'src/components/Button/Button';
import StarIcon from '@mui/icons-material/Star';
import RatingItem from './RatingItem';
import { getRatingListApi } from 'src/apis/socialMarketplace.api';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import { DateRangePicker } from '@mui/lab';
import moment from 'moment';

interface ShopReviewsProps {}

const useStyles = makeStyles((theme: Theme) => ({
  containerShopReviews: {
    borderRadius: '10px',
    backgroundColor: theme.palette.background.primary
  },
  headShopReviews: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 30px',
    borderBottom: `1px solid ${theme.palette.divider}`
  },
  bodyShopReviews: {
    padding: '24px 30px'
  },
  headContentReviews: {
    display: 'flex',
    justifyContent: 'space-between',
    backgroundColor: theme.palette.background.secondary,
    padding: '16px 90px',
    borderRadius: '8px',
    marginBottom: '20px',
    border: theme.palette.border.light
  },
  bodyContentReviews: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  loaderPageRatings: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  noRating: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: '8px',
    padding: '16px',
    background: theme.palette.background.custom,
    borderRadius: '8px',
    border: theme.palette.border.light
  },
  textFilter: {
    width: '120px'
  },
  textInput: {
    width: '50%',
    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ccc'
    }
  },
  endDate: {
    '& .MuiOutlinedInput-notchedOutline ': {
      borderLeft: 'none',
      borderRadius: '0 8px 8px 0'
    },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ccc',
      border: '1px solid #ccc',
      borderLeft: 'unset'
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderTopLeftRadius: 'unset',
        borderBottomLeftRadius: 'unset',
        borderColor: theme.palette.mode === 'dark' ? '#fff' : '#ccc'
      }
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: theme.palette.mode === 'dark' ? '#fff' : '#333'
    }
  },
  startDate: {
    '& .MuiOutlinedInput-notchedOutline ': {
      borderRight: 'none',
      borderRadius: '8px 0 0 8px'
    },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ccc',
      border: '1px solid #ccc',
      borderRight: 'unset'
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderTopRightRadius: 'unset',
        borderBottomRightRadius: 'unset',
        borderColor: theme.palette.mode === 'dark' ? '#fff' : '#ccc'
      }
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: theme.palette.mode === 'dark' ? '#fff' : '#333'
    }
  }
}));

const listRatingPoint = [
  {
    id: 0,
    title: 'Tất cả',
    point: 'all_rating_point'
  },
  {
    id: 1,
    title: '1',
    // title: <Rating size="small" readOnly defaultValue={1} max={1} />,
    point: '1'
  },
  {
    id: 2,
    title: '2',
    // title: <Rating size="small" readOnly defaultValue={2} max={2} />,
    point: '2'
  },
  {
    id: 3,
    title: '3',
    // title: <Rating size="small" readOnly defaultValue={3} max={3} />,
    point: '3'
  },
  {
    id: 4,
    title: '4',
    // title: <Rating size="small" readOnly defaultValue={4} max={4} />,
    point: '4'
  },
  {
    id: 5,
    title: '5',
    // title: <Rating size="small" readOnly defaultValue={5} max={5} />,
    point: '5'
  }
];

const ShopReviews: React.FC<ShopReviewsProps> = ({}) => {
  const classes = useStyles();
  const theme: Theme = useTheme();
  const history = useHistory();

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const queryParamURL = new URLSearchParams(useLocation().search);
  const tabReplyURL = queryParamURL.get('tab');
  const tabRatingPointURL = queryParamURL.get('rating_point');

  const [tabReply, setTabReply] = React.useState<any>({
    id: tabReplyURL || 'all_reviews'
  });

  const [productTitle, setProductTitle] = React.useState('');
  const [accountDisplayName, setAccountDisplayName] = React.useState('');
  const [goodsClassification, setGoodsClassification] = React.useState('');
  const [valueDate, setValueDate] = React.useState<any>([null, null]);
  const [hasFetch, setHasFetch] = React.useState(false);
  const [limitGetRatings, setLimitGetRatings] = React.useState(5);
  const [pageGetRatings, setPageGetRatings] = React.useState(1);
  const [ratingList, setRatingList] = React.useState<any>([]);
  const [totalRatingList, setTotalRatingList] = React.useState<any>(null);
  const [isLoadingPageRatings, setIsLoadingPageRatingList] =
    React.useState(true);

  const headerTabRef: any = React.useRef(null);

  const listTabReply: any = [
    {
      id: 'all_reviews',
      label: 'Tất cả',
      action: () => {
        setPageGetRatings(1);
        setTabReply({ id: 'all_reviews' });
        history.push(
          `/marketplace/shop/shop_reviews?page_id=${productOwner.page_owner_id}&tab=all_reviews&rating_point=${tabRatingPointURL}`
        );
      },
      minWidthShowTab: useMatchMedia('(min-width:1100px)', true)
    },
    {
      id: 'not_answered',
      label: 'Chưa trả lời',
      action: () => {
        setPageGetRatings(1);
        setTabReply({ id: 'not_answered' });
        history.push(
          `/marketplace/shop/shop_reviews?page_id=${productOwner.page_owner_id}&tab=not_answered&rating_point=${tabRatingPointURL}`
        );
      },
      minWidthShowTab: useMatchMedia('(min-width:1100px)', true)
    },

    {
      id: 'answered',
      label: 'Đã trả lời',
      action: () => {
        setPageGetRatings(1);
        setTabReply({ id: 'answered' });
        history.push(
          `/marketplace/shop/shop_reviews?page_id=${productOwner.page_owner_id}&tab=answered&rating_point=${tabRatingPointURL}`
        );
      },
      minWidthShowTab: useMatchMedia('(min-width:1200px)', true)
    }
  ];

  const getRatingList = async params => {
    try {
      setIsLoadingPageRatingList(true);

      const paramsRatingList = {
        page: pageGetRatings,
        limit: limitGetRatings,
        rating_point:
          tabRatingPointURL !== 'all_rating_point' ? tabRatingPointURL : null,
        with_zero_replies: tabReplyURL === 'not_answered' ? true : null,
        with_replies: tabReplyURL === 'answered' ? true : null,
        product_title: productTitle || null,
        account_display_name: accountDisplayName || null,
        start_date: valueDate[0]
          ? moment(valueDate[0]).format('DD-MM-YYYY')
          : null,
        end_date: valueDate[1]
          ? moment(valueDate[1]).format('DD-MM-YYYY')
          : null
      };

      const res = await getRatingListApi(productOwner?.id, paramsRatingList);
      if (res.status === 200) {
        setIsLoadingPageRatingList(false);
        setRatingList(res?.data?.data);
        setTotalRatingList(res?.data?.meta?.total);
      }
    } catch (error) {
    } finally {
      setIsLoadingPageRatingList(false);
    }
  };

  const handleChangeRowsPerPage = event => {
    headerTabRef?.current.scrollIntoView({
      behavior: 'smooth'
    });
    setLimitGetRatings(parseInt(event.target.value, 10));
    setPageGetRatings(1);
  };

  const handleChangePage = (e, value) => {
    setPageGetRatings(parseInt(value));
    headerTabRef?.current.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const handleResetTextField = e => {
    e.preventDefault();

    setProductTitle('');
    setGoodsClassification('');
    setAccountDisplayName('');
    setValueDate([null, null]);
    setPageGetRatings(1);
    setHasFetch(prev => !prev);
  };

  const handleOnKeyDown = e => {
    if (
      e.key === 'Enter' &&
      (productTitle ||
        accountDisplayName ||
        goodsClassification ||
        valueDate[0] ||
        valueDate[1])
    )
      getRatingList({});

    return;
  };

  React.useEffect(() => {
    if (productOwner?.id && tabReplyURL && tabRatingPointURL) {
      getRatingList({});
    }
  }, [
    productOwner,
    tabReplyURL,
    tabRatingPointURL,
    limitGetRatings,
    pageGetRatings,
    hasFetch
  ]);
  return (
    <Box className={classes.containerShopReviews}>
      <Box className={classes.headShopReviews}>
        <Stack>
          <Typography fontSize={28} fontWeight={600}>
            Đánh giá Shop
          </Typography>
          <Typography fontSize={14} color={theme.palette.text.secondary}>
            Xem đánh giá shop của bạn
          </Typography>
        </Stack>
        <Box display="flex" gap={1} alignItems="center">
          <Box display="flex">
            <Typography
              fontSize={28}
              fontWeight={500}
              color={buttonColor.backgroundColor}
            >
              {ratingList?.[0]?.product?.page?.rating ?? 0}
            </Typography>
            <Typography fontWeight={500} fontSize={34}>
              /5
            </Typography>
          </Box>
          <Rating
            size="large"
            name="shop_reviews_read_only"
            value={ratingList?.[0]?.product?.page?.rating ?? 0}
            readOnly
            precision={0.5}
          />
        </Box>
      </Box>
      <Box className={classes.bodyShopReviews}>
        <Grid container spacing={4}>
          <Grid item lg={4} md={6} sm={12} xs={12}>
            <Box display="flex" gap={1} alignItems="center">
              <Typography className={classes.textFilter}>
                Tên sản phẩm:
              </Typography>
              <TextField
                value={productTitle}
                sx={{ flex: 1 }}
                fullWidth
                placeholder="Nhập tên sản phẩm"
                name="name_product"
                size="small"
                onKeyDown={handleOnKeyDown}
                onChange={e => setProductTitle(e.target.value)}
              />
            </Box>
          </Grid>
          {/* <Grid item lg={4} md={6} sm={12} xs={12}>
            <Box display="flex" gap={1} alignItems="center">
              <Typography className={classes.textFilter}>
                Phân loại hàng:
              </Typography>
              <TextField
                value={goodsClassification}
                sx={{ flex: 1 }}
                fullWidth
                placeholder="Nhập tên phân loại hàng"
                name="goods_classification"
                size="small"
                onKeyDown={handleOnKeyDown}
                onChange={e => setGoodsClassification(e.target.value)}
              />
            </Box>
          </Grid> */}
          <Grid item lg={4} md={6} sm={12} xs={12}>
            <Box display="flex" gap={1} alignItems="center">
              <Typography className={classes.textFilter}>Người mua:</Typography>
              <TextField
                value={accountDisplayName}
                sx={{ flex: 1 }}
                fullWidth
                placeholder="Nhập tên người mua"
                name="name_product"
                size="small"
                onKeyDown={handleOnKeyDown}
                onChange={e => setAccountDisplayName(e.target.value)}
              />
            </Box>
          </Grid>
          <Grid item lg={4} md={6} sm={12} xs={12}>
            <Box display="flex" gap={1} alignItems="center">
              <Typography className={classes.textFilter}>
                Thời gian đánh giá:
              </Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DateRangePicker
                  startText="Ngày bắt đầu"
                  endText="Ngày kết thúc"
                  inputFormat={'dd/MM/yyyy'}
                  value={valueDate}
                  onChange={(date: any) => setValueDate(date)}
                  renderInput={(startProps, endProps) => (
                    <div style={{ flex: 1 }}>
                      <TextField
                        size="small"
                        {...startProps}
                        className={`${classes.textInput} ${classes.startDate}`}
                      />
                      <TextField
                        size="small"
                        {...endProps}
                        className={`${classes.textInput} ${classes.endDate}`}
                      />
                    </div>
                  )}
                />
              </LocalizationProvider>
            </Box>
          </Grid>

          <Grid item lg={4} md={6} sm={12} xs={12}>
            <Box display="flex" gap={3}>
              <ButtonInherit
                label="Tìm kiếm"
                color={buttonColor.backgroundColor}
                fullWidth
                style={{ margin: 0 }}
                action={() => {
                  setPageGetRatings(1);
                  setHasFetch(prev => !prev);
                  // getRatingList({});
                }}
                disabled={
                  !productTitle &&
                  !accountDisplayName &&
                  !goodsClassification &&
                  !valueDate[0] &&
                  !valueDate[1]
                }
              />
              <ButtonInherit
                label="Nhập lại"
                style={{ margin: 0 }}
                fullWidth
                action={handleResetTextField}
                // disabled={
                //   !productTitle &&
                //   !accountDisplayName &&
                //   !goodsClassification &&
                //   !valueDate[0] &&
                //   !valueDate[1]
                // }
              />
            </Box>
          </Grid>
        </Grid>

        <Box mt={2} my={4} ref={headerTabRef}>
          <SocialHeaderTab
            keyTab={tabReply}
            setKeyTab={setTabReply}
            listButton={listTabReply}
          />
          <Divider />

          <Stack direction="row" spacing={1} mt={2}>
            {listRatingPoint.map(ratingPoint => (
              <ButtonCustom
                iconEnd={<StarIcon fontSize="small" />}
                style={{
                  margin: '0px 5px',
                  width: 'fit-content',
                  padding: '0px 16px',
                  borderRadius: '50px',
                  color:
                    tabRatingPointURL === ratingPoint.point
                      ? buttonColor.backgroundColor
                      : theme.palette.text
                }}
                label={ratingPoint.title}
                action={() => {
                  setPageGetRatings(1);
                  history.push(
                    `/marketplace/shop/shop_reviews?page_id=${productOwner?.page_owner_id}&tab=${tabReply?.id}&rating_point=${ratingPoint.point}`
                  );
                }}
                disabled={isLoadingPageRatings}
              />
            ))}
          </Stack>
        </Box>

        <Box className={classes.headContentReviews}>
          <Typography fontWeight={500}>Thông tin sản phẩm</Typography>
          <Typography fontWeight={500}>Đánh giá người mua</Typography>
          <Typography fontWeight={500}>Thao tác</Typography>
        </Box>

        <Box className={classes.bodyContentReviews}>
          {ratingList?.map(rating => (
            <RatingItem
              key={rating?.id}
              tabReply={tabReply}
              rating={rating}
              ratingList={ratingList}
              setRatingList={setRatingList}
              setTotalRatingList={setTotalRatingList}
            />
          ))}

          {!isLoadingPageRatings && ratingList?.length <= 0 ? (
            <Box className={classes.noRating}>
              <Typography fontWeight={500}>
                Không có đánh giá nào phù hợp!
              </Typography>
              <Typography gutterBottom fontWeight={500}>
                Hãy tham gia các chương trình khuyến mãi và Flash Sale của Emso
                để có nhiều lượt mua và đánh giá hơn nữa.
              </Typography>
              <ButtonInherit
                label="Đi đến chương trình khuyến mãi"
                action={() =>
                  history.push(
                    `/marketplace/shop/campaign?page_id=${productOwner?.id}&type=all`
                  )
                }
                color={buttonColor.backgroundColor}
                endIcon={<i className="fa-sharp fa-solid fa-arrow-right"></i>}
              />
            </Box>
          ) : isLoadingPageRatings && ratingList?.length <= 0 ? (
            <Skeleton
              variant="rectangular"
              animation="wave"
              height={140}
              width={'100%'}
              sx={{ borderRadius: '8px' }}
            />
          ) : null}
        </Box>

        {ratingList?.length > 0 && (
          <SocialPagination
            count={Math.ceil(totalRatingList / limitGetRatings)}
            page={pageGetRatings}
            rowsPerPage={limitGetRatings}
            onChangeRowsPerPage={handleChangeRowsPerPage}
            onChange={handleChangePage}
            renderItem={item => <PaginationItem {...item} />}
          />
        )}
      </Box>
    </Box>
  );
};

export default ShopReviews;
