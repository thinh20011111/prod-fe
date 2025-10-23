import { Typography } from '@material-ui/core';
import {
  Avatar,
  Box,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemIcon,
  ListItemText,
  Pagination,
  Rating,
  TextField
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getListRating,
  listProductReportReasons,
  responseRatingApi
} from 'src/apis/socialMarketplace.api';
import {
  convertISO8086toLTime,
  formatDateTimeToStringDateTime
} from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import DialogProductRatingReport from 'src/components/Dialog/DialogProductRatingReport';
import WatchPlayer from 'src/components/VideoPlayer/WatchPlayer';
import { buttonColor } from 'src/constants/styles';
import { resetActivities } from 'src/store/action/socialPostAction';

const useStyles = makeStyles((theme: any) => ({
  wrapContainer: {
    width: '100%',
    padding: '22px 0px',
    display: 'flex',
    alignItems: 'start'
  },
  divFullWidth: {
    width: '100%'
  },
  divFlexCol: {
    display: 'flex',
    flexDirection: 'column'
  },
  divSpaceBetween: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between'
  },
  wrapColLeft: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  wrapColRight: {
    position: 'relative',
    width: '39%'
  },
  wrapRatingBox: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    borderRadius: '8px',
    padding: '18px',
    backgroundColor: theme.palette.background.primary
  },
  wrapRating: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '100px'
  },
  titleRating: {
    fontSize: '18px',
    fontWeight: '500'
  },
  textSecondary: {
    fontSize: '15px'
  },
  wrapFormRating: {
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  textRating: {
    fontSize: '20px'
  },
  textComment: {
    fontSize: '14px !important',
    color: theme.palette.mode === 'dark' ? '#fff' : '#000',
    marginTop: '10px'
  },
  imageRating: {
    width: '60px',
    height: '60px',
    objectFit: 'cover',
    marginRight: '10px'
  },
  allBoxRating: {
    width: '100%',
    height: '146px',
    backgroundColor: '#ee4d2d1a',
    padding: '30px 50px',
    marginTop: '10px'
  },
  allRating: {
    display: 'flex',
    alignItems: 'baseline',
    fontSize: '34px !important',
    fontWeight: '500 !important',
    color: '#ee4d2e'
  },
  listRatings: {
    width: '100%',
    borderBottom: `1px solid ${theme.palette.divider}`,
    display: 'flex'
  },
  listAction: {
    padding: '20px 0px'
  },

  width100: {
    width: '100%'
  },
  actionFeedback: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'end',
    marginTop: '10px'
  },
  textArea: {
    color: '#000',
    // fontFamily: 'Segoe UI',
    border: '1px solid #ccc',
    wordBreak: 'break-word',
    '&:focus-visible': {
      outline: 'none'
    },
    backgroundColor: 'transparent',
    resize: 'none',
    width: '100%',
    minHeight: '120px !important',
    height: '120px !important',
    padding: '10px ',
    zIndex: 110
  },
  repliesShop: {
    marginTop: '12px',
    padding: '14px 16px',
    backgroundColor: theme.palette.background.secondary,
    borderRadius: '2px'
  },
  textReplies: {
    fontSize: '14px !important',
    // color: '#8b572a',
    marginBottom: '6px',
    fontWeight: 500
  },
  commentShop: {
    fontSize: '15px !important',
    color: theme.palette.mode === 'dark' ? '#fff' : '#000000d4'
  },
  paginationRating: {
    display: 'flex',
    justifyContent: 'center',
    '& .MuiPaginationItem-root': {
      border: 'none',
      '&.Mui-selected': {
        background: buttonColor.backgroundColor,
        color: 'white'
      },
      '&.Mui-selected:hover': {
        background: buttonColor.backgroundColor,
        color: 'white'
      }
    }
  }
}));

const DetailProductRating = (props: any) => {
  const { productInfo } = props;

  const meInfo = useSelector((state: any) => state?.meReducer?.info);
  const idPageProduct = productInfo?.page?.id;

  const classes = useStyles();
  const theme: any = useTheme();

  const [isLoading, setIsLoading] = React.useState<any>(false);
  const [openInput, setOpenInput] = React.useState<any>(false);
  const [ratingSelected, setRatingSelected] = React.useState<any>('');
  const [valueText, setValueText] = React.useState<any>('');
  const [isLoadingReplies, setIsLoadingReplies] = React.useState(false);
  const dispatch = useDispatch();
  const [page, setPage] = React.useState(1);
  const [perPage, setPerPage] = React.useState(5);
  const [data, setData] = React.useState<any>({});
  const [imageSeleted, setImageSeleted] = React.useState<any>([]);
  const [itemSelectedIndex, setItemSelectedIndex] = React.useState<number>(0);
  const [openReportDialog, setOpenReportDialog] =
    React.useState<boolean>(false);
  const [listReasons, setListReasons] = React.useState<any>([]);

  const openProductRatingReportDialog = () => {
    setOpenReportDialog(true);
  };

  const getListReportReason = async params => {
    try {
      const res = await listProductReportReasons(params);
      if (res.status === 200) {
        setListReasons(res.data?.data || []);
      }
    } catch (error) {}
  };

  React.useEffect(() => {
    getListReportReason(null);
  }, []);

  const optionsRating = [
    [
      {
        id: 'feed_back',
        label: 'Phản hồi',
        icon: 'fa-regular fa-comment',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        styleLabel: {
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => setOpenInput(true),
        hidden: productInfo?.product_relationships?.host_product ? false : true
      },
      {
        id: 'report',
        label: 'Báo cáo',
        icon: 'fa-regular fa-flag',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        styleLabel: {
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => openProductRatingReportDialog()
      }
    ]
  ];

  const reviewRef: any = React.useRef();
  const handleFeedBack = async rating => {
    try {
      setIsLoadingReplies(true);

      const response = await responseRatingApi(
        idPageProduct,
        ratingSelected?.id,
        {
          status: valueText
        }
      );

      if (response.status === 200) {
        const _data = data.data.map(item =>
          item?.id === ratingSelected?.id ? response?.data : item
        );
        setData(prev => ({
          ...prev,
          data: _data
        }));
        setOpenInput(false);
        setIsLoadingReplies(false);
        setValueText('');
      }
    } catch (error) {
    } finally {
      setIsLoadingReplies(false);
    }
  };

  const getListsRatings = async params => {
    try {
      setIsLoading(true);
      const response = await getListRating(productInfo?.id, params);
      if (response.status === 200) {
        setData(response.data);
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };
  const handleChangePage = value => {
    reviewRef.current?.scrollIntoView({
      behavior: 'smooth'
    });

    setPage(value);
  };
  React.useEffect(() => {
    if (productInfo?.id) {
      getListsRatings({ limit: perPage, offset: (page - 1) * perPage });
    }
  }, [page, perPage, productInfo?.id]);

  const renderImage = item => {
    return (
      <div>
        {item?.type === 'image' && (
          <img
            src={item?.preview_url}
            alt="imageRating"
            style={{
              width: '450px',
              height: '450px',
              objectFit: 'cover'
            }}
          />
        )}
        {item?.type === 'video' && (
          <WatchPlayer
            type="video"
            video={item}
            autoPlay
            typePage="post"
            style={{ height: '450px' }}
          />
        )}
      </div>
    );
  };

  const renderContent = () => {
    return (
      <div id="feed">
        <Box
          className={classes.wrapRatingBox}
          sx={{
            marginTop: productInfo?.product_relationships?.participant_product
              ? '10px'
              : '0px'
          }}
        >
          <Typography className={classes.titleRating} ref={reviewRef}>
            Đánh giá sản phẩm
          </Typography>
          <Box className={classes.allBoxRating}>
            <div>
              <div>
                <Typography className={classes.allRating}>
                  {productInfo?.rating}
                  <Typography
                    style={{
                      fontSize: '18px',
                      paddingLeft: '6px'
                    }}
                  >
                    trên 5
                  </Typography>
                </Typography>
                <Rating
                  name="read-only"
                  precision={0.5}
                  value={Number(productInfo?.rating)}
                  readOnly
                  sx={{ color: '#ee4d2e' }}
                />
              </div>
            </div>
          </Box>
          <Box
            sx={{
              minHeight: '100px',
              opacity: isLoading ? 0.5 : 1
            }}
          >
            {data.data?.length ? (
              <>
                {data.data?.map((item: any, index) => (
                  <List className={classes.listRatings} key={index}>
                    <ListItem alignItems="flex-start">
                      <ListItemAvatar>
                        <Avatar alt="avatar" src={item?.account?.avatar_url} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <>
                            <Typography>
                              {item?.account?.display_name}
                            </Typography>
                            <Rating
                              name="read-only"
                              value={item?.rating_point}
                              readOnly
                              sx={{
                                fontSize: '16px'
                              }}
                            />
                          </>
                        }
                        secondary={
                          <>
                            <Typography style={{ fontSize: '12px' }}>
                              {formatDateTimeToStringDateTime(
                                item?.comment?.created_at,
                                false
                              )}{' '}
                              {convertISO8086toLTime(
                                item?.comment?.created_at.created_at
                              )}{' '}
                              {item?.product_variant?.option1
                                ? ` | ${item?.product_variant?.option1},${item?.product_variant?.option2}`
                                : null}
                            </Typography>
                            <Typography className={classes.textComment}>
                              {item?.comment?.content}
                            </Typography>
                            <div
                              style={{
                                marginTop: '10px'
                              }}
                            >
                              {item?.comment?.media_attachments?.map(
                                (el: any, index: number) => (
                                  <img
                                    src={el?.preview_url}
                                    alt="imageRating"
                                    className={classes.imageRating}
                                    style={{
                                      cursor: imageSeleted?.find(
                                        image => image.id === item.id
                                      )
                                        ? 'zoom-out'
                                        : 'zoom-in'
                                    }}
                                    onClick={() => {
                                      setItemSelectedIndex(index);
                                      if (
                                        imageSeleted?.find(
                                          t => t.id === item.id
                                        )
                                      ) {
                                        setImageSeleted(prev =>
                                          prev?.filter(
                                            el => el?.id !== item?.id
                                          )
                                        );
                                      } else {
                                        setImageSeleted(prev => [
                                          ...prev,
                                          {
                                            id: item.id,
                                            media_attachments:
                                              item?.comment?.media_attachments
                                          }
                                        ]);
                                      }
                                    }}
                                  />
                                )
                              )}
                            </div>
                            {imageSeleted?.find(
                              image => image?.id === item?.id
                            ) && (
                              <CarouselV2
                                component={renderImage}
                                data={
                                  imageSeleted?.find(
                                    image => image.id === item.id
                                  )?.media_attachments
                                }
                                itemComponentStyle={{
                                  margin: '0px',
                                  height: '450px',
                                  borderRadius: 'unset'
                                }}
                                styleRoot={{
                                  maxWidth: '500px',
                                  minHeight: '450px',
                                  width: '440px',
                                  height: '450px',
                                  overflow: 'hidden',
                                  margin: '0px',
                                  padding: '0px',
                                  borderRadius: 'unset',
                                  boxShadow: 'none'
                                }}
                                styleComponent={{
                                  marginLeft: '0px'
                                }}
                                elOfPage={1}
                                itemSelectedIndex={itemSelectedIndex}
                                id="preview-rating-item"
                                typeCarousel="market_rating"
                              />
                            )}
                            {item?.responded_status?.id ? (
                              <Box className={classes.repliesShop}>
                                <Typography className={classes.textReplies}>
                                  Phản hồi của người bán
                                </Typography>
                                <Typography className={classes.commentShop}>
                                  {item?.responded_status?.content}
                                </Typography>
                              </Box>
                            ) : null}

                            <ListItemIcon
                              className={classes.width100}
                              sx={{ display: 'block' }}
                            >
                              {openInput &&
                                ratingSelected?.id === item?.id &&
                                !item?.responded_status?.id && (
                                  <>
                                    <TextField
                                      id="textInputFeedBack"
                                      className={classes.textArea}
                                      value={valueText}
                                      placeholder="Phản hồi khách hàng..."
                                      onChange={e =>
                                        setValueText(e.target.value)
                                      }
                                      multiline
                                      rows={4}
                                    ></TextField>
                                    <div className={classes.actionFeedback}>
                                      <ButtonInherit
                                        label="Hủy"
                                        action={() => {
                                          setOpenInput(false);
                                          setRatingSelected('');
                                        }}
                                        style={{
                                          width: '10%',
                                          marginRight: '10px'
                                        }}
                                      />
                                      <ButtonInherit
                                        label="Gửi"
                                        loading={isLoadingReplies}
                                        action={() => {
                                          handleFeedBack(item);
                                        }}
                                        color={buttonColor.backgroundColor}
                                        disabled={valueText?.trim().length <= 0}
                                        style={{ width: '10%' }}
                                      />
                                    </div>
                                  </>
                                )}
                            </ListItemIcon>
                          </>
                        }
                      />
                    </ListItem>

                    <ListItemIcon className={classes.listAction}>
                      {meInfo?.id === item?.account?.id ? null : (
                        <IconButtonOptions
                          icon={
                            <i
                              className="fa-solid fa-ellipsis"
                              style={{ fontSize: 18 }}
                            ></i>
                          }
                          action={() => {
                            setValueText('');
                            setOpenInput(false);
                            setRatingSelected(item);
                          }}
                          style={{
                            width: '50px',
                            backgroundColor: 'transparent'
                          }}
                          options={
                            item?.responded_status?.id
                              ? optionsRating?.map(el =>
                                  el.filter(
                                    (option: any) => option.id !== 'feed_back'
                                  )
                                )
                              : optionsRating
                          }
                          openPopup={true}
                          stylePopup={{ zIndex: 1000 }}
                          styleListMenu={{ padding: '5px 0px !important' }}
                        />
                      )}
                    </ListItemIcon>
                    <Divider />
                  </List>
                ))}
              </>
            ) : !isLoading ? (
              <Box
                display={'flex'}
                alignItems={'center'}
                justifyContent={'center'}
              >
                <Typography
                  style={{
                    marginTop: '30px',
                    fontSize: '20px',
                    fontWeight: '500'
                  }}
                >
                  Không có đánh giá nào!
                </Typography>
              </Box>
            ) : null}
          </Box>
          <Box mt={2}>
            {data?.meta?.total > 0 ? (
              <Pagination
                count={Math.ceil(data?.meta?.total / perPage)}
                className={classes.paginationRating}
                variant="outlined"
                shape="rounded"
                size="large"
                onChange={(_, value) => {
                  handleChangePage(value);
                }}
              />
            ) : null}
          </Box>
        </Box>
      </div>
    );
  };

  React.useEffect(() => {
    return () => {
      dispatch(resetActivities());
    };
  }, []);

  return (
    <>
      <div>{renderContent()}</div>
      {openReportDialog && (
        <DialogProductRatingReport
          open={openReportDialog}
          ratingSelected={ratingSelected}
          setOpen={setOpenReportDialog}
          listReasons={listReasons}
        />
      )}
    </>
  );
};

export default DetailProductRating;
