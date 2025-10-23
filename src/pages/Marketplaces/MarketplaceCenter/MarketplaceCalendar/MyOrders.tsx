import {
  Box,
  CardMedia,
  debounce,
  FormControl,
  InputLabel,
  ListItemText,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  SxProps,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useCallback, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { verifyDelivered } from 'src/apis/socialMarketplace.api';
import { renderStatusOrder } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { default as DialogConfirmFinish } from 'src/components/Dialog/DialogConfirmDelete';
import TabSocial from 'src/components/Tabs/TabSocial';
import { boxShadow, buttonColor, lineClamp } from 'src/constants/styles';
import icon_store from 'src/assets/images/marketPlace/store.png';
import { handlePrice } from 'src/helpers/string';

const useStyles = makeStyles((theme: any) => ({
  rootCart: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    padding: '0px 20px',
    borderRadius: '10px',
    backgroundColor: theme.palette.background.primary
  },
  rootProduct: {
    width: '100%',
    height: '100%'
  },
  wrapHeader: {
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    padding: '18px',
    marginBottom: '8px',
    ...boxShadow,
    borderRadius: '10px'
  },
  wrapSelectBox: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end'
  },
  selectBox: {
    maxWidth: '280px',
    minWidth: '200px',
    padding: '24px 45px 10px 0 !important',
    [theme.breakpoints.up('sm')]: {
      display: 'none !important'
    }
  },
  smToHidden: {
    [theme.breakpoints.down('sm')]: {
      display: 'none !important'
    }
  },
  wrapSearch: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    gap: '10px',
    [theme.breakpoints.down('sm')]: {
      display: 'none !important'
    }
  },
  wrapHeaderOrder: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '15px 0px',
    borderBottom: '1px solid rgba(0, 0, 0, 0.09)'
  },
  wrapBodyOrder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px 0px',
    borderBottom: '1px solid rgba(0,0,0,0.09)',
    '&:hover': { cursor: 'pointer' }
  },
  wrapTitlePage: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer'
  },
  titleOrder: {
    marginLeft: '5px !important',
    ...(lineClamp(1) as any)
  },
  centerBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    margin: '5px 0px'
  },
  listItemText: {
    margin: '0px !important'
  },
  wrapFooterOrder: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: '20px 0px',
    backgroundColor: theme.palette.background.primary
  },
  wrapFooter: {
    display: 'flex',
    alignItems: 'flex-end',
    flexDirection: 'column',
    gap: '15px'
  },
  wrapButtonOrder: {
    marginRight: '-7px'
  },
  wrapStatusItem: {
    padding: '3px 5px',
    border: `2px solid ${buttonColor.newCheckboxColor}`,
    borderRadius: '5px'
  },
  wrapMediaOrder: {
    display: 'flex',
    width: '80%'
  },
  mediaContainer: { width: '80px', height: '80px' },
  mediaProduct: {
    width: '80px !important',
    borderRadius: '5px',
    height: '80px !important',
    '&:hover': { cursor: 'pointer' }
  }
}));

interface MyOrders {
  keyTab: any;
  handleChangeKeyTab: any;
  listOrderProduct: any;
  searchType: any;
  hasMore: boolean;
  setHasMore: any;
  setOrders: any;
  setParamsFilter: any;
  setSearchType: any;
  orders: any;
  renderNoProduct: any;
  listStatusOrder: any;
  setListOrder: any;
  setOpenCancelReason: any;
  handleOpenRefundDialog: any;
  handleRatingProduct: any;
  handleRebuy: any;
  handleRatingReview: any;
  handleOrderCanceledDetail: any;
  handleConfirmCancel: any;
  setOrderSelected: any;
  handleCreateChatPage: any;
  onClickConfirmOrderReceived: any;
}

const MyOrders: React.FC<MyOrders> = ({
  keyTab,
  handleChangeKeyTab,
  listOrderProduct,
  searchType,
  hasMore,
  setHasMore,
  setOrders,
  setParamsFilter,
  setSearchType,
  orders,
  renderNoProduct,
  listStatusOrder,
  setListOrder,
  setOpenCancelReason,
  handleOpenRefundDialog,
  handleRatingProduct,
  handleRebuy,
  handleRatingReview,
  handleOrderCanceledDetail,
  handleConfirmCancel,
  setOrderSelected,
  handleCreateChatPage,
  onClickConfirmOrderReceived
}) => {
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const theme: any = useTheme();

  const meInfo = useSelector((state: any) => state.meReducer);

  let listMenu = [
    { text: `Tất cả`, id: 'all' },
    {
      text: `Chờ thanh toán ${
        listOrderProduct?.pending_count
          ? `(${listOrderProduct?.pending_count})`
          : ''
      }`,
      id: 'pending'
    },
    {
      text: `Vận chuyển ${
        listOrderProduct?.transport_count
          ? `(${listOrderProduct?.transport_count})`
          : ''
      }`,
      id: 'transport'
    },
    {
      text: `Đang giao ${
        listOrderProduct?.shipping_count
          ? `(${listOrderProduct?.shipping_count})`
          : ''
      }`,
      id: 'shipping'
    },
    {
      text: `Hoàn thành ${
        listOrderProduct?.finish_count
          ? `(${listOrderProduct?.finish_count})`
          : ''
      }`,
      id: 'finish'
    },
    {
      text: `Đã hủy ${
        listOrderProduct?.cancelled_count
          ? `(${listOrderProduct?.cancelled_count})`
          : ''
      }`,
      id: 'cancelled'
    },
    {
      text: `Trả hàng/Hoàn tiền ${
        listOrderProduct?.return_count
          ? `(${listOrderProduct?.return_count})`
          : ''
      }`,
      id: 'return'
    }
  ];

  const handleChange = (event: React.ChangeEvent<{}>, newValue: number) => {
    let newKeyValue = listMenu[newValue].id;
    handleChangeKeyTab(newKeyValue);
  };

  const handleChangeSearchType = e => {
    setSearchType(e.target.value);
  };

  const handleChangeStatusValue = (event: any) => {
    handleChangeKeyTab(event.target.value);
  };

  const funcLoad = () => {
    setParamsFilter(prev => ({
      ...prev,
      max_id: orders.length > 0 ? orders[orders.length - 1]?.id : null
    }));
  };

  const handleDebounceInputValue = useCallback(
    debounce(e => {
      setHasMore(true);
      setOrders([]);

      setParamsFilter(prev => ({
        ...prev,
        max_id: null,
        product_title: e.target.value ? e.target.value : null,
        order_code: e.target.value ? e.target.value : null
      }));
    }, 500),
    []
  );

  const renderButton = (
    order: any,
    item: any,
    status: any,
    paymentStatus,
    idOrder,
    refund
  ) => {
    const dateNow = new Date();
    const dateCreated = new Date(order?.created_at);

    const renderButtonCreateChatPage = () => (
      <ButtonInherit
        label="Liên hệ người bán"
        style={{
          height: '35px'
        }}
        action={() => {
          const data = {
            page_id: order.page.id,
            avatar_media: order.page?.avatar_media,
            title: order.page?.title
          };
          handleCreateChatPage(data);
        }}
      />
    );

    const renderButtonCancelOrder = () => (
      <ButtonInherit
        label="Hủy đơn hàng"
        style={{
          height: '35px'
        }}
        action={() => {
          setOpenCancelReason(idOrder);
        }}
      />
    );

    switch (status) {
      case 'pending':
        if (paymentStatus === 'unpaid') {
          return (
            <Box className={classes.wrapButtonOrder}>
              {order?.shipping_method_id !== 'COD' ? (
                <ButtonInherit
                  label="Thanh toán"
                  style={{
                    height: '35px',
                    backgroundColor: buttonColor.newBackgroundColor,
                    color: '#fff'
                  }}
                  action={() => {
                    setListOrder([order]);
                    history.push(`/products/payment?order_ids=${idOrder}`);
                  }}
                />
              ) : null}
              <ButtonInherit
                label="Xem chi tiết"
                style={{
                  height: '35px'
                }}
                action={() => history.push(`/order/${idOrder}`)}
              />
              {renderButtonCreateChatPage()}
              {(dateNow.getTime() - dateCreated.getTime()) /
                (1000 * 60 * 60 * 24) <
              1
                ? renderButtonCancelOrder()
                : null}
            </Box>
          );
        } else {
          return (
            <Box className={classes.wrapButtonOrder}>
              {(dateNow.getTime() - dateCreated.getTime()) /
                (1000 * 60 * 60 * 24) <
              1
                ? renderButtonCancelOrder()
                : null}
            </Box>
          );
        }
      case 'order_confirmed':
      case 'transport':
      case 'wait_shipping_units':
      case 'shipping_units_picked_up':
        return (
          <Box className={classes.wrapButtonOrder}>
            {renderButtonCreateChatPage()}
          </Box>
        );
      case 'shipping':
        return (
          <Box className={classes.wrapButtonOrder}>
            <ButtonInherit
              disabled={true}
              label="Đã nhận hàng"
              style={{
                height: '35px',
                backgroundColor: '#e4e6eb',
                color: '#333'
              }}
              action={() => {}}
            />
            <ButtonInherit
              label="Yêu cầu trả hàng/hoàn tiền"
              style={{
                height: '35px'
              }}
              action={() => handleOpenRefundDialog(order)}
            />
            {renderButtonCreateChatPage()}
          </Box>
        );
      case 'delivered':
        return (
          <Box className={classes.wrapButtonOrder}>
            <ButtonInherit
              label="Đã nhận hàng"
              style={{
                height: '35px',
                backgroundColor: buttonColor.newBackgroundColor,
                color: '#fff'
              }}
              action={() => {
                onClickConfirmOrderReceived(idOrder);
              }}
            />
            <ButtonInherit
              label="Yêu cầu trả hàng/hoàn tiền"
              style={{
                height: '35px'
              }}
              action={() => handleOpenRefundDialog(order)}
            />
            {renderButtonCreateChatPage()}
          </Box>
        );
      case 'finish':
        const dateFinish = new Date(order?.delivered_time);
        return (
          <Box className={classes.wrapButtonOrder}>
            {order?.allow_rating &&
            (dateNow.getTime() - dateFinish.getTime()) / (1000 * 60 * 60 * 24) <
              30 ? (
              <ButtonInherit
                label="Đánh giá"
                style={{
                  height: '35px',
                  backgroundColor: buttonColor.newBackgroundColor,
                  color: '#fff'
                }}
                action={() =>
                  handleRatingProduct(
                    item,
                    order?.allow_update_rating,
                    'create'
                  )
                }
              />
            ) : null}

            {!order?.allow_rating ? (
              <ButtonInherit
                label="Mua lại"
                style={{
                  height: '35px',
                  backgroundColor: buttonColor.newBackgroundColor,
                  color: '#fff'
                }}
                disabled={order?.order_items?.some(
                  item => item?.product_variant?.status_product === 'hidden'
                )}
                action={() => handleRebuy(item)}
              />
            ) : null}

            {renderButtonCreateChatPage()}

            {order?.allow_rating ? (
              <ButtonInherit
                label="Mua lại"
                style={{
                  height: '35px',
                  backgroundColor: buttonColor.newBackgroundColor,
                  color: '#fff'
                }}
                disabled={order?.order_items?.some(
                  item => item?.product_variant?.status_product === 'hidden'
                )}
                action={() => handleRebuy(item)}
              />
            ) : null}

            {!order?.allow_rating ? (
              <ButtonInherit
                label="Xem đánh giá"
                style={{
                  height: '35px'
                }}
                action={() => handleRatingReview(item, order)}
              />
            ) : null}
          </Box>
        );
      case 'cancelled':
        return (
          <Box className={classes.wrapButtonOrder}>
            <ButtonInherit
              label="Mua lại"
              style={{
                height: '35px',
                backgroundColor: buttonColor.newBackgroundColor,
                color: '#fff'
              }}
              disabled={order?.order_items?.some(
                item => item?.product_variant?.status_product === 'hidden'
              )}
              action={() => handleRebuy(item)}
            />
            {renderButtonCreateChatPage()}

            <ButtonInherit
              label="Chi tiết đơn hủy"
              style={{
                height: '35px'
              }}
              action={() => handleOrderCanceledDetail(item, order)}
            />
          </Box>
        );
      case 'return':
        return (
          <Box className={classes.wrapButtonOrder}>
            {refund?.status === 'shop_waiting' ? (
              <ButtonInherit
                label="Hủy yêu cầu"
                style={{
                  height: '35px'
                }}
                action={() => {
                  handleConfirmCancel(refund);
                  setOrderSelected(order);
                }}
              />
            ) : null}
            <ButtonInherit
              label="Quản lý đơn"
              style={{
                height: '35px'
              }}
              action={() => {
                history.push(`/products/return_for_refund/${refund?.id}`);
              }}
            />
          </Box>
        );
    }
  };

  const renderListOrder = (order: any) => {
    let status_order: any = listStatusOrder?.find(
      (el: any) => el.id === order.id
    )
      ? listStatusOrder?.find((el: any) => el.id === order.id)?.status
      : order?.status;

    return (
      <Box className={classes.rootCart} key={order.id}>
        <Box className={classes.wrapHeaderOrder}>
          <Box
            className={classes.wrapTitlePage}
            onClick={() => history.push(`/page/${order?.page?.id}/store`)}
          >
            <img
              style={{ width: '16px', height: '16px' }}
              src={icon_store}
              alt="icon_store"
            ></img>
            <Typography
              fontWeight={600}
              className={`${classes.titleOrder} `}
              sx={{
                wordBreak: 'break-word'
              }}
            >
              {order?.page?.title}
            </Typography>
          </Box>
          <Box className={classes.wrapStatusItem}>
            <Typography
              fontSize={13}
              sx={{ color: buttonColor.newCheckboxColor }}
            >
              {renderStatusOrder(order, 'buyer')}
            </Typography>
          </Box>
        </Box>
        <Box
          className={classes.wrapBodyOrder}
          onClick={() => history.push(`/order/${order.id}`)}
        >
          {order.order_items?.map(item => (
            <Box key={item?.id} className={classes.centerBox}>
              <Box className={classes.wrapMediaOrder}>
                <Box className={classes.mediaContainer}>
                  <CardMedia
                    component="img"
                    src={item?.image?.preview_url ?? item?.image?.url}
                    className={classes.mediaProduct}
                    onClick={() => history.push(`/order/${order?.id}`)}
                  />
                </Box>
                <Box sx={{ width: '100%', marginLeft: '10px' }}>
                  <ListItemText
                    primary={item?.title}
                    primaryTypographyProps={{
                      sx: {
                        ...lineClamp(2),
                        wordBreak: 'break-word'
                      } as SxProps<Theme>
                    }}
                    secondary={
                      item?.option1
                        ? `Phân loại hàng: ${item?.option1}${
                            item?.option2 ? ', ' + item?.option2 : ''
                          }`
                        : ''
                    }
                    className={classes.listItemText}
                  />
                  <Typography fontSize={13}>
                    Số lượng: {item?.quantity}
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{ display: 'flex', flex: 1, justifyContent: 'flex-end' }}
              >
                <Typography color={buttonColor.newCheckboxColor}>
                  {handlePrice(
                    (item?.price || item?.product_variant?.price) *
                      item?.quantity
                  )}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <Box className={classes.wrapFooterOrder}>
          <Box className={classes.wrapFooter}>
            <Typography align="right">
              Thành tiền:{' '}
              <span
                style={{
                  color: buttonColor.newCheckboxColor,
                  fontSize: '20px',
                  fontWeight: 600
                }}
              >
                {handlePrice(order?.order_total)}
              </span>
            </Typography>
            {renderButton(
              order,
              order?.order_items,
              status_order,
              order?.payment_status,
              order?.id,
              order?.refund_request
            )}
          </Box>
        </Box>
      </Box>
    );
  };

  return (
    <>
      <Box className={classes.rootProduct}>
        <Typography
          mt={3}
          fontSize={20}
          fontWeight={700}
          className={classes.wrapHeader}
        >
          Đơn hàng của tôi
        </Typography>

        <Box
          sx={{
            width: '100%',
            backgroundColor: 'background.primary',
            borderRadius: '10px',
            margin: '8px 0 10px',
            paddingBottom: '8px'
          }}
        >
          <Box className={classes.wrapSelectBox}>
            <Box className={classes.selectBox}>
              <FormControl fullWidth size="small">
                <InputLabel id="select-order-status">
                  Trạng thái đơn hàng
                </InputLabel>
                <Select
                  labelId="select-order-status"
                  id="select-order-status-id"
                  value={keyTab}
                  label="Trạng thái đơn hàng"
                  onChange={e => handleChangeStatusValue(e)}
                >
                  {listMenu?.map((el: any) => (
                    <MenuItem value={el.id} key={el?.id}>
                      {el.text}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Box>
          <Box className={classes.smToHidden}>
            <TabSocial
              value={keyTab}
              style={{
                borderBottom: `3px solid ${buttonColor.newBackgroundColor}`,
                width: '14%'
              }}
              listTabs={listMenu?.map((el: any) => ({
                ...el,
                text: (
                  <Typography
                    key={el.id}
                    style={{
                      fontSize: 15,
                      color:
                        keyTab === el.id
                          ? buttonColor.newBackgroundColor
                          : '#65676B',
                      fontWeight: 500
                    }}
                  >
                    {el.text}
                  </Typography>
                )
              }))}
              styleTab={{
                width: '14%',
                marginRight: 0
              }}
              handleChange={handleChange}
            />
          </Box>
          <Box margin="20px 30px" className={classes.wrapSearch}>
            <TextField
              placeholder={
                searchType === 'productName'
                  ? 'Vui lòng nhập tên sản phẩm'
                  : 'Vui lòng nhập mã đơn hàng'
              }
              sx={{
                '& .MuiOutlinedInput-input': {
                  height: '6px'
                },
                width: '50%'
              }}
              onChange={handleDebounceInputValue}
            />
            <FormControl>
              <Select
                id="search-product-type-label"
                value={searchType}
                size="small"
                onChange={e => handleChangeSearchType(e)}
              >
                <MenuItem value="productName">Tên sản phẩm</MenuItem>
                <MenuItem value="orderId">Mã đơn hàng</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        {!hasMore && orders.length === 0 && (
          <Box
            sx={{
              padding: '150px 0',
              bgcolor: 'background.primary',
              borderRadius: '10px'
            }}
          >
            {renderNoProduct({
              labelButton: 'Tạo đơn hàng mới',
              text: 'Chưa có đơn hàng',
              action: () => history.push('/marketplace/home')
            })}
          </Box>
        )}

        <InfiniteScroll
          dataLength={orders.length}
          next={funcLoad}
          hasMore={hasMore}
          loader={
            <Skeleton
              variant="rectangular"
              animation="wave"
              height={526}
              width="100%"
              sx={{
                marginTop: orders?.length ? '10px' : '0',
                borderRadius: '10px',
                backgroundColor: 'background.primary'
              }}
            />
          }
          style={{
            overflow: 'none'
          }}
          scrollThreshold={0.8}
        >
          <Stack gap="12px">
            {orders?.map((order: any) => {
              if (order?.child_orders && order.child_orders?.length > 0) {
                return order.child_orders.map(childOrder =>
                  renderListOrder(childOrder)
                );
              } else {
                return renderListOrder(order);
              }
            })}
          </Stack>
        </InfiniteScroll>
      </Box>
    </>
  );
};

export default MyOrders;
