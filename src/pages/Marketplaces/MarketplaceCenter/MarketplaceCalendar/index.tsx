import { Grid, Skeleton, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { uniq } from 'lodash';
import * as React from 'react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  countOrders,
  CRUDCart,
  followProductListApi,
  getCalendarMarketplaceApi,
  getListInvitation,
  getListProductInterested,
  listOrders
} from 'src/apis/socialMarketplace.api';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import ButtonCustom from 'src/components/Button/Button';
import {
  default as DialogConfirm,
  default as DialogConfirmDelete,
  default as DialogProductInterest
} from 'src/components/Dialog/DialogConfirmDelete';
import DialogRefund from 'src/components/Dialog/DialogRefund';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import { boxShadow, buttonColor } from 'src/constants/styles';
import {
  getDetailCart,
  getProductOwner
} from 'src/store/action/socialProductAction';
import MarketplaceCheckout from '../MarketplaceCheckout';
import MarketplacePayment from '../MarketplacePayment';
import Address from './Address';
import MyAddresses from './MyAddresses';
import MyOrders from './MyOrders';
import ReturnsAndRefunds from './ReturnsAndRefunds/ReturnsAndRefunds';
import VoucherWallet from './VoucherWallet';
import YourCart from './YourCart';

const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    // height: '90vh',
    width: '100%'
  },
  rootCheckout: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    width: '100%'
  },
  rootProduct: {
    width: '100%',
    height: '100%'
  },
  rootDiv: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'start',
    margin: '0px 8px',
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
  typography: {
    fontWeight: '700 !important',
    fontSize: '20px !important'
  },
  wrapContent: {
    width: '100%',
    // ...boxShadow,
    borderRadius: '10px',
    border: '1px solid rgba(0,0,0,.09)',
    boxSizing: 'border-box'
  },
  wrapButton: {
    display: 'flex',
    maxWidth: '60%'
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
  }
}));

const MarketplaceCalendar = props => {
  const classes = useStyles();
  const theme: any = useTheme();
  const {
    renderListProductFollower,
    renderNoProduct,
    optionsButtonMoreAction,
    renderListProductInvites,
    keyTab,
    setKeyTab,
    setListOrder,
    listOrder,
    renderCardProduct,
    reloadCountOders,
    orderType,
    orders,
    setOrders,
    isOpenRefundDialog,
    setIsOpenRefundDialog,
    orderSelected,
    handleChangeKeyTab,
    resetCart,
    setResetCart,
    listStatusOrder,
    setOpenCancelReason,
    handleOpenRefundDialog,
    handleRatingProduct,
    handleRebuy,
    handleOrderCanceledDetail,
    handleRatingReview,
    handleConfirmCancel,
    setOrderSelected,
    handleCreateChatPage,
    onClickConfirmOrderReceived,
    listDeleteProduct
  } = props;

  const history = useHistory();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const detailJSON: any = sessionStorage.getItem('order_detail');

  const detailCart = useSelector(
    (state: any) => state.productReducer?.detailCart
  );

  const pagesOwner = useSelector((state: any) => state.pageReducer.my_pages);
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const paymentMethod = useSelector(
    (state: any) => state.productReducer.paymentMethod
  );

  const [listOrderProduct, setListOrderProduct] = useState<any>(null);
  const [labelSelected, setLabelSelected] = useState<any>(
    paymentMethod === 'cod' ? 0 : 1
  );
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [openDialogConfirm, setOpenDialogConfirm] = useState<any>(false);
  const [listCartSelected, setListCartSelected] = useState<any>([]);
  const [openDialogConfirmDelete, setOpenDialogConfirmDelete] =
    useState<any>(false);
  const [openDialogProductInterest, setOpenDialogProductInterest] =
    useState<any>(false);
  const [noti, setNoti] = useState<any>({
    code: 200,
    message: ''
  });
  const [paramsFilter, setParamsFilter] = useState<any>({
    max_id: null,
    limit: 10,
    status: orderType || 'all'
  });
  const [hasMore, setHasMore] = useState<any>(true);
  const [searchType, setSearchType] = useState<string>('productName');

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();
  let filterProductMe: any = query.get('q');
  let id_url: any = query.get('id');

  const getCountOrder = async () => {
    let res = await countOrders();
    if (res.status === 200) {
      setListOrderProduct(() => res.data);
    }
  };

  const fetchListOrders = async (params, type = 'default') => {
    try {
      const newParams = {
        ...params,
        product_title:
          searchType === 'productName' ? params.product_title : null,
        order_code: searchType === 'orderId' ? params.order_code : null,
        status:
          params?.status === 'pending'
            ? '[pending,order_confirmed]'
            : params?.status === 'transport'
            ? '[wait_shipping_units,shipping_units_picked_up]'
            : params?.status === 'shipping'
            ? '[shipping,delivery_failed,delivered]'
            : params?.status === 'finish'
            ? '[finish]'
            : params?.status === 'cancelled'
            ? '[cancelled]'
            : params?.status === 'return'
            ? '[return]'
            : null
      };

      const res = await listOrders(newParams);

      if (res.status === 200) {
        const { data } = res;
        if (data.length < 10) {
          setHasMore(false);
        }
        if (paramsFilter.max_id) {
          setOrders(preValue => [...preValue, ...data]);
        } else {
          setOrders(data);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchListOrders(paramsFilter);
    }, 800);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [JSON.stringify(paramsFilter), searchType]);

  const deleteVariousCart = async () => {
    let data = {
      product_variant_id: listCartSelected
        ?.map(el => el?.items)
        .flat()
        .map(item => String(item?.product_variant?.id))
    };

    let res = await CRUDCart('delete', '1', data);
    if (res.status === 200) {
      sessionStorage.removeItem('order_detail');
      setListCartSelected([]);

      const listCartUpdated = detailCart.listCart
        ?.map(el => ({
          ...el,
          items: el.items?.filter(
            item =>
              !data.product_variant_id.includes(
                String(item?.product_variant?.id)
              )
          )
        }))
        .filter(cart => cart?.items && cart.items.length > 0);

      const countChildProductUpdated =
        detailCart.countChildProduct - data?.product_variant_id?.length;

      dispatch(
        getDetailCart({
          listCart: listCartUpdated,
          countChildProduct: countChildProductUpdated,
          variantChecked: []
        })
      );

      setOpenDialogConfirmDelete(false);
    }
  };

  // React.useEffect(() => {
  //   if (detailCart.listCart?.length > 0) {
  //     const _listCartSelected = detailCart.listCart.map(page => ({
  //       ...page,
  //       items: page.items?.filter(
  //         item =>
  //           !!detailCart.variantChecked?.find(
  //             variant => variant === item?.product_variant?.id
  //           )
  //       )
  //     }));
  //     setListCartSelected(() =>
  //       _listCartSelected?.filter(item => item?.items.length > 0)
  //     );
  //   } else {
  //     if (detailJSON) {
  //       const detailCartStorage = JSON.parse(detailJSON);
  //       const _listCartSelected = detailCartStorage?.listCart?.map(page => ({
  //         ...page,
  //         items: page.items?.filter(
  //           item =>
  //             !!detailCartStorage?.variantChecked?.find(
  //               variant => variant === item?.product_variant?.id
  //             )
  //         )
  //       }));
  //       setListCartSelected(() =>
  //         _listCartSelected?.filter(item => item?.items?.length > 0)
  //       );
  //     }
  //   }
  // }, [detailCart.variantChecked, detailCart.listCart,]);

  React.useEffect(() => {
    const cartData =
      detailCart.listCart?.length > 0
        ? detailCart
        : detailJSON
        ? JSON.parse(detailJSON)
        : null;
    if (!cartData) {
      setListCartSelected([]);
      return;
    }

    const _listCartSelected = cartData.listCart.map(page => ({
      ...page,
      items: page.items?.filter(
        item =>
          !!cartData.variantChecked?.find(
            variant => variant === item?.product_variant?.id
          )
      )
    }));

    setListCartSelected(() =>
      _listCartSelected.filter(item => item?.items?.length > 0)
    );
  }, [detailCart.variantChecked, detailCart.listCart]);

  React.useEffect(() => {
    if (match.params.key === 'past') {
      getCountOrder();
    }
  }, [match.params.key, reloadCountOders, keyTab]);

  React.useEffect(() => {
    if (!productOwner) {
      dispatch(
        getProductOwner({
          ...pagesOwner[0],
          page_owner_id: pagesOwner[0]?.id,
          title: pagesOwner[0]?.title,
          avatar_icon: pagesOwner[0]?.avatar_media?.show_url
            ? pagesOwner[0]?.avatar_media.show_url
            : avatarDefault,
          description: 'Shop - Trang của bạn',
          ward: pagesOwner[0]?.ward,
          username: pagesOwner[0]?.username
        })
      );
    }
  }, []);

  const handleChangeValue = orderType => {
    setKeyTab(orderType || 'all');
    setHasMore(true);
    setOrders([]);

    setParamsFilter({
      ...paramsFilter,
      max_id: null,
      status: orderType !== 'all' ? orderType : null
    });
  };

  React.useEffect(() => {
    handleChangeValue(orderType);
  }, [orderType]);

  // React.useEffect(() => {
  //   if (
  //     listCartSelected &&
  //     listCartSelected.find(item => item.items.length === 0)
  //   ) {
  //     const newListCartSelected = listCartSelected.filter(
  //       item => item.items.length !== 0
  //     );
  //     setListCartSelected(newListCartSelected);
  //   }
  // }, [listCartSelected]);

  const handleSaveProductsInterest = async () => {
    try {
      const productIds = listCartSelected.reduce((acc, currentItem) => {
        return [
          ...acc,
          ...currentItem.items.map(item => item.product_variant.product_id)
        ];
      }, []);

      const productIDsUniq = uniq(productIds);

      const res = await followProductListApi({
        product_ids: productIDsUniq
      });

      if (res.status === 200) {
        setOpenDialogProductInterest(false);
        setNoti({
          code: 200,
          message: 'Đã lưu sản phẩm vào mục đã quan tâm'
        });
        setOpenSnackbar(true);
        deleteVariousCart();
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error || ' Lưu sản phầm thất bại'
      });
      setOpenSnackbar(true);
    }
  };

  const handleDeleteOrInterestProducts = typeSnackbar => {
    if (!listCartSelected?.length) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Vui lòng chọn sản phẩm'
      });
      return;
    }
    if (typeSnackbar === 'dialogConfirmDelete')
      setOpenDialogConfirmDelete(true);

    if (typeSnackbar === 'dialogProductInterest')
      setOpenDialogProductInterest(true);
  };

  const renderMyProduct = () => {
    let { key } = match.params;
    switch (key) {
      case 'interested':
        return (
          <div className={classes.rootDiv}>
            <Typography
              mt={3}
              mb={1}
              fontSize={20}
              fontWeight={700}
              className={classes.wrapHeader}
            >
              Quan tâm
            </Typography>
            <div className={classes.wrapContent}>
              <SocialInfinityScroll
                renderItem={(product: any) =>
                  renderListProductFollower(product, true, {
                    options: optionsButtonMoreAction(product),
                    styleListMenu: { width: '328px' }
                  })
                }
                typeLoadMore="offset"
                limit={10}
                apiGetData={getListProductInterested}
                params={{
                  following: true
                }}
                span={12}
                noData={renderNoProduct({
                  labelButton: 'Khám phá sản phẩm mới',
                  text: 'Sản phẩm bạn đánh dấu là quan tâm sẽ hiển thị ở đây',
                  action: () => history.push('/marketplace/home')
                })}
                loader={
                  <Skeleton
                    animation="wave"
                    height={50}
                    width="100%"
                    sx={{
                      bgcolor:
                        theme.palette.mode === 'dark' ? '#393939' : '#f0f0f0'
                    }}
                  />
                }
              />
            </div>
          </div>
        );
      case 'calendar':
        return (
          <div className={classes.rootDiv}>
            <div className={classes.wrapHeader}>
              <Typography className={classes.typography}>
                Sản phẩm của bạn
              </Typography>
              <div className={classes.wrapButton}>
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '130px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterProductMe === 'going'
                          ? '#263951'
                          : '#4B4B4B'
                        : filterProductMe === 'going'
                        ? '#E7F3FF'
                        : '#E4E6EB',
                    color:
                      filterProductMe === 'going'
                        ? buttonColor.backgroundColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                  }}
                  label="Sẽ tham gia"
                  action={() => {
                    history.push(`?q=going`);
                  }}
                ></ButtonCustom>
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '190px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterProductMe === 'interested'
                          ? '#263951'
                          : '#4B4B4B'
                        : filterProductMe === 'interested'
                        ? '#E7F3FF'
                        : '#E4E6EB',
                    color:
                      filterProductMe === 'interested'
                        ? buttonColor.backgroundColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                  }}
                  label="Quan tâm"
                  action={() => {
                    history.push(`?q=interested`);
                  }}
                ></ButtonCustom>
              </div>
            </div>
            <div className={classes.wrapContent}>
              <SocialInfinityScroll
                reLoadData={filterProductMe}
                renderItem={(product: any) =>
                  renderListProductFollower(
                    product,
                    filterProductMe !== 'going',
                    {
                      options: optionsButtonMoreAction(product),
                      styleListMenu: { width: '328px' }
                    }
                  )
                }
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarMarketplaceApi}
                params={{
                  following: true
                }}
                span={12}
                noData={renderNoProduct({
                  labelButton: 'Khám phá sản phẩm mới',
                  text:
                    filterProductMe === 'going'
                      ? 'Sản phẩm bạn sẽ tham gia sẽ hiển thị ở đây'
                      : 'Sản phẩm bạn đánh dấu là quan tâm sẽ hiển thị ở đây',
                  action: () => history.push('/marketplace/home')
                })}
                loader={
                  <Skeleton
                    animation="wave"
                    height={50}
                    width="100%"
                    sx={{ bgcolor: '#f0f0f0' }}
                  />
                }
                theEnd={{
                  title: `Sản phẩm bạn ${
                    filterProductMe === 'going' ? 'sẽ tham gia' : 'quan tâm'
                  } đã hết`
                }}
              />
            </div>
          </div>
        );
      case 'invites':
        return (
          <div className={classes.rootDiv} style={{ marginTop: '24px' }}>
            <div className={classes.wrapHeader}>
              <Typography className={classes.typography}>
                Lời mời quan tâm sản phẩm
              </Typography>
            </div>
            <div className={classes.wrapContent}>
              <SocialInfinityScroll
                renderItem={(product: any) => {
                  if (product?.product?.id != id_url)
                    return renderListProductInvites(product, true, {
                      options: optionsButtonMoreAction(product, true),
                      styleListMenu: { width: '328px' }
                    });
                  // API được truyền specific_id. Nếu specific_id tồn tại trong danh sách kêt quả thì đẩy lên đầu
                  else
                    return (
                      <>
                        <Typography
                          sx={{
                            fontSize: '20px !important',
                            fontWeight: '700 !important'
                          }}
                        >
                          Từ thông báo
                        </Typography>
                        {renderListProductInvites(product, true, {
                          options: optionsButtonMoreAction(product, true),
                          styleListMenu: { width: '328px' }
                        })}
                        <Typography
                          sx={{
                            fontSize: '20px !important',
                            fontWeight: '700 !important'
                          }}
                        >
                          Danh sách lời mời
                        </Typography>
                      </>
                    );
                }}
                field="product"
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getListInvitation}
                params={{
                  specific_id: id_url ? id_url : null
                }}
                span={12}
                noData={renderNoProduct({
                  labelButton: 'Khám phá sản phẩm mới',
                  text: 'Sản phẩm mà bạn được mời sẽ hiển thị ở đây.',
                  action: () => history.push('/marketplace/home')
                })}
                loader={
                  <Skeleton
                    animation="wave"
                    height={50}
                    width="100%"
                    sx={{
                      bgcolor:
                        theme.palette.mode === 'dark' ? '#393939' : '#f0f0f0'
                    }}
                  />
                }
                listDelete={listDeleteProduct}
              />
            </div>
          </div>
        );

      case 'past': // Page Đơn hàng của tôi
        return (
          <MyOrders
            keyTab={keyTab}
            handleChangeKeyTab={handleChangeKeyTab}
            listOrderProduct={listOrderProduct}
            searchType={searchType}
            hasMore={hasMore}
            setHasMore={setHasMore}
            setOrders={setOrders}
            setParamsFilter={setParamsFilter}
            setSearchType={setSearchType}
            orders={orders}
            renderNoProduct={renderNoProduct}
            listStatusOrder={listStatusOrder}
            setListOrder={setListOrder}
            setOpenCancelReason={setOpenCancelReason}
            handleOpenRefundDialog={handleOpenRefundDialog}
            handleRatingProduct={handleRatingProduct}
            handleRebuy={handleRebuy}
            handleRatingReview={handleRatingReview}
            handleOrderCanceledDetail={handleOrderCanceledDetail}
            handleConfirmCancel={handleConfirmCancel}
            setOrderSelected={setOrderSelected}
            handleCreateChatPage={handleCreateChatPage}
            onClickConfirmOrderReceived={onClickConfirmOrderReceived}
          />
        );

      case 'cart':
        return (
          <YourCart
            renderNoProduct={renderNoProduct}
            renderCardProduct={renderCardProduct}
            handleDeleteOrInterestProducts={handleDeleteOrInterestProducts}
            setOpenDialogConfirm={setOpenDialogConfirm}
            listCartSelected={listCartSelected}
            resetCart={resetCart}
            setResetCart={setResetCart}
          />
        );

      case 'address':
        return <Address />;

      case 'my_addresses':
        return <MyAddresses />;

      case 'checkout':
        return (
          <MarketplaceCheckout
            listCartSelected={listCartSelected}
            setListCartSelected={setListCartSelected}
            labelSelected={labelSelected}
            setLabelSelected={setLabelSelected}
            fetchListOrders={fetchListOrders}
            setOrders={setOrders}
          />
        );
      case 'payment':
        return (
          <MarketplacePayment
            listOrder={listOrder}
            setListOrder={setListOrder}
          />
        );

      case 'voucher_wallet':
        return <VoucherWallet renderNoProduct={renderNoProduct} />;

      case 'return_for_refund':
        return (
          <ReturnsAndRefunds
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
          />
        );

      default:
        return (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
    bạn đang cố mở có chính xác không."
          />
        );
    }
  };

  return (
    <div
      className={
        match.params?.key === 'checkout' ? classes.rootCheckout : classes.root
      }
    >
      {renderMyProduct()}

      {openDialogConfirm && (
        <DialogConfirm
          open={openDialogConfirm}
          handleClose={() => setOpenDialogConfirm(false)}
          action={() => {
            setOpenDialogConfirm(false);
          }}
          title="Chưa chọn sản phẩm"
          text="Bạn vẫn chưa chọn sản phẩm nào để mua"
          labelButton="Xác nhận"
          notCancel
        />
      )}
      {openDialogConfirmDelete && (
        <DialogConfirmDelete
          open={openDialogConfirmDelete}
          handleClose={() => setOpenDialogConfirmDelete(false)}
          action={() => {
            deleteVariousCart();
          }}
          title="Xóa sản phẩm"
          text={`Bạn có muốn bỏ những sản phẩm này?`}
          labelButton="Xóa"
        />
      )}
      {openDialogProductInterest && (
        <DialogProductInterest
          open={openDialogProductInterest}
          handleClose={() => setOpenDialogProductInterest(false)}
          action={() => {
            handleSaveProductsInterest();
          }}
          title="Quan tâm sản phẩm"
          text={`Bạn có muốn quan tâm ${
            listCartSelected.length > 1 ? 'những' : ''
          } sản phẩm này không ?`}
          labelButton="OK"
        />
      )}
      {isOpenRefundDialog && (
        <DialogRefund
          order={orderSelected}
          open={isOpenRefundDialog}
          setOpen={setIsOpenRefundDialog}
          paramsFilter={paramsFilter}
          fetchListOrders={fetchListOrders}
          getCountOrder={getCountOrder}
          handleChangeKeyTab={handleChangeKeyTab}
        />
      )}
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </div>
  );
};

export default MarketplaceCalendar;
