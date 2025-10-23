import { useMediaQuery } from '@material-ui/core';
import React, { useRef, useState } from 'react';
import { isBrowser, isSmartTV } from 'react-device-detect';
import { PATHS } from 'src/constants/paths';

import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import {
  Box,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  Rating,
  Tooltip,
  Typography
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import Dexie from 'dexie';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  createRoomChatPage,
  getSubscriptionRoom
} from 'src/apis/socialChat.apis';
import {
  CRUDCart,
  deleteOrdersBuyer,
  deleteProductApi,
  getCalendarMarketplaceApi,
  getDetailProductApi,
  getListCampaignsApi,
  getListProductFlashSaleNow,
  getListRating,
  interesteProductApi,
  noInteresteProductApi,
  productCategories,
  respondInvitationProduct,
  verifyDelivered
} from 'src/apis/socialMarketplace.api';
import { cancelRefundPayment } from 'src/apis/socialPayment.api';
import { createUpdatePostApi } from 'src/apis/socialPost.api';
import calendar from 'src/assets/images/calendar.png';
import productCoverDefault from 'src/assets/images/group_cover.png';
import mallTag from 'src/assets/images/marketPlace/mallTag.png';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import CUPost from 'src/components/CUPost';
import DialogCancel from 'src/components/Dialog/DialogCancel';
import {
  default as DialogConfirmDelete,
  default as DialogConfirmFinish,
  default as DialogConfirmWarning,
  default as DialogWarningQuantity
} from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogOrdersCanceledDetail from 'src/components/Dialog/DialogOrdersCanceledDetail';
import DialogQuickLookProduct from 'src/components/Dialog/DialogQuickLookProduct';
import DialogRating from 'src/components/Dialog/DialogRating';
import DialogRatingReview from 'src/components/Dialog/DialogRatingReview';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { buttonColor } from 'src/constants/styles';
import {
  formatCurrencyVietNamDong,
  toNumberHidden
} from 'src/helpers/convertNumberToMoney';
import { formatCountToKOrM, handleTimeShow } from 'src/helpers/string';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';
import {
  getBalanceRequest,
  getDetailCart,
  getListMyPageMarketRequest,
  getOrderDetailRequest,
  getProductDetailRequest,
  updateVariantChecked
} from 'src/store/action/socialProductAction';
import CategoryGuide from '../CategoryGuide';
import OrderDetail from '../OrderDetail';
import OrderUserDetail from '../OrderUserDetail';
import ProductDetail from '../ProductDetail';
import SearchProduct from '../ProductDetail/ProfileHeader/SearchProduct';
import MarketCartRecommend from './MarketCartRecommend';
import MarketFlashSaleDetail from './MarketFlashSaleDetail';
import MarketPlaceBestSeller from './MarketPlaceBestSeller';
import MarketplaceCalendar from './MarketplaceCalendar';
import MarketplaceCampaign from './MarketplaceCampaign';
import MarketplaceCategory from './MarketplaceCategory';
import MarketplaceDetailHost from './MarketplaceDetailHost';
import MarketEmsoCommit from './MarketplaceEmsoCommit';
import MarketplaceFullStar from './MarketplaceFullStar';
import MarketplaceHome from './MarketplaceHome';
import MarketplaceMall from './MarketplaceMall';
import MarketplaceShop from './MarketplaceShop';
import MarketplaceTopProducts from './MarketplaceTopProducts';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      rootMarket: {
        display: 'flex',
        flexDirection: 'column',
        marginBottom: '20px',
        width: '100%',
        alignItems: 'center'
      },
      wrapMarket: {
        width: '100%',
        maxWidth: 'calc(1800px - 60px)',
        padding: '10px 100px'
        // [theme.breakpoints.up('xl')]: {
        //   maxWidth: '1800px'
        // },
        // [theme.breakpoints.up('lg')]: {
        //   padding: '10px 100px'
        // },
        // [theme.breakpoints.down('lg')]: {
        //   padding: '10px 10px'
        // }
      },
      wrapMarketCampaign: {
        width: '100%'
      },
      wrapMarketShop: {
        width: '100%',
        [theme.breakpoints.up('xl')]: {
          maxWidth: '1800px'
        },
        padding: '10px 10px'
      },
      productList: {
        width: '100%',
        height: '100%',
        borderRadius: '10px'
      },
      containerMarketShop: {
        width: '100%',
        height: '100%',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      productHome: {
        width: '100%',
        borderRadius: '10px'
      },
      productDetail: {
        width: '100%'
      },
      rootCard: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer',
        transition: 'all 0.3s ease-in-out',
        border: `1px solid rgb(0 0 0 / 10%)`,
        '&:hover': {
          border: `1px solid ${buttonColor.newTextColor}`
        }
      },
      rootListProduct: {
        border: '1px solid rgba(0,0,0,0.1)',
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        margin: '10px',
        position: 'relative',
        minWidth: '620px',
        cursor: 'pointer'
      },
      rootListProductInvite: {
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        margin: '0px 10px',
        position: 'relative',
        minWidth: '620px',
        cursor: 'pointer'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      },
      wrapCard: {
        display: 'flex',
        alignItems: 'center'
      },
      wrapCardMedia: {
        maxWidth: '162px',
        marginLeft: '12px',
        borderRadius: '8px'
      },
      wrapCardContent: {
        marginTop: '12px',
        width: '100%',
        paddingRight: '220px!important'
      },
      wrapButton: {
        padding: '3px',
        width: '400px',
        display: 'flex',
        justifyContent: 'end',
        position: 'absolute',
        top: '28px',
        right: '8px'
      },
      wrapItem: {
        width: '100%',
        height: '100%',
        backgroundColor: theme.palette.background.primary,
        borderRadius: '2px',
        margin: '6px 0px 0px 1px',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          borderRadius: '2px'
        },
        '&:hover $quicklookWrap': {
          display: 'block'
        }
      },
      divBox: {
        height: '100%'
      },
      divWrap: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      },
      wrapBanner: {
        display: 'block',
        minHeight: '186px',
        width: '100%'
      },
      cardContent: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px 8px 8px 8px !important',
        '&:hover': {
          backgroundColor: theme.palette.background.hover
        },
        '& .MuiCardContent-root': {
          height: '100%'
        },
        height: '100%',
        width: '100%'
      },
      wrapContent: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '120px'
      },
      secondaryText: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%'
      },
      divFlexCenter: {
        display: 'flex',
        alignItems: 'center'
      },
      cardMediaInvite: {
        maxWidth: '162px',
        borderRadius: '6px'
      },
      cardContentInvite: {
        marginTop: '12px',
        width: '100%',
        paddingRight: '230px'
      },
      wrapNoContent: {
        height: '100%',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column'
      },
      imgNoContent: {
        height: '150px',
        width: '150px'
      },
      textNoContent: {
        color: '#717171 !important',
        margin: '8px !important'
      },

      buttonActions: {
        display: 'flex',
        alignItems: 'center'
      },
      wrapPrice: {
        display: 'flex',
        justifyContent: 'space-between'
      },

      quantity: {
        borderRadius: '5px',
        margin: '0px 15px',
        display: 'flex',
        justifyContent: 'center'
      },

      buttonAction: {
        color: buttonColor.backgroundColor,
        '&:hover': {
          cursor: 'pointer'
        }
      },

      priceText: {
        textDecorationLine: 'line-through',
        fontSize: '14px !important'
      },
      salePriceText: {
        fontWeight: '600 !important',
        fontSize: '18px !important',
        color: buttonColor.newTextColor
      },
      salePercentText: {
        color: buttonColor.newTextColor,
        fontSize: '10px !important'
      },
      flashSaleAndQuicklookWrap: {
        position: 'absolute',
        bottom: '-1px',
        // left: '-1px',
        width: '100%'
      },
      quicklookWrap: {
        marginLeft: '5px',
        display: 'none',
        marginBottom: '5px',
        width: '120px',
        backgroundColor: 'white',
        opacity: 0.8,
        padding: '0 5px',
        borderRadius: '30px',
        [theme.breakpoints.down('sm')]: {
          display: 'none !important'
        }
      },
      quicklookContent: {
        display: 'flex',
        gap: '5px',
        flexDirection: 'row',
        alignItems: 'center'
      },
      loaderMarketShop: {
        height: '100vh',
        display: 'flex',
        alignItems: 'center'
      },
      mallTagImg: {
        width: '55px',
        height: '25px',
        position: 'absolute',
        top: '7px',
        left: '-10px'
      },
      wrapThirdBanner: {
        minHeight: 40,
        bottom: '-1px',
        left: '0px'
        // border: '1px solid rgb(0 0 0 / 10%)'
      }
    }),
  { index: 1 }
);

const MarketplaceCenter = (props: any) => {
  const { refScroll } = props;

  const classes = useStyles();
  const history = useHistory();
  const match = useRouteMatch<any>();
  const dispatch = useDispatch();
  const theme: any = useTheme();

  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  let query = useQuery();
  const orderType = query.get('type');
  const pageIdUrl = query.get('page_id');
  const matchesScreen = useMediaQuery('(min-width: 1450px)');

  const pageInfo = useSelector((state: any) => state?.pageReducer.info);
  const meInfo = useSelector((state: any) => state.meReducer);
  const detailCart = useSelector(
    (state: any) => state.productReducer?.detailCart
  );

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const { listPage: myPageList, isLoading: isLoadingListPage } =
    useSelector((state: any) => state.productReducer.myPageMarket) ?? {};
  const product = useSelector((state: any) => state.productReducer) || {};
  const order = useSelector((state: any) => state.productReducer) || {};

  const [productList, setProductList] = useState<any>([]);
  const [openCUPostToFeed, setOpenCUPostToFeed] = useState<any>(false);
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    useState<any>(false);
  const [productSelected, setProductSelected] = useState<any>(null);
  const [shareTo, setShareTo] = useState('');
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [reloadData, setReloadData] = useState<boolean>(false);
  const [listJoinProduct, setListJoinProduct] = useState<any>([]);
  const [listStatusOrder, setListStatusOrder] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingRating, setIsLoadingRating] = useState<any>(true);
  const [openDialogRating, setOpenDialogRating] = useState(false);
  const [value, setValue] = useState<number | null>(5);
  const [hover, setHover] = useState(-1);
  const [createRating, setCreateRating] = useState<any>(false);
  const [updateRating, setUpdateRating] = useState<any>(false);
  const [listPostRating, setListPostRating] = useState<any>([]);
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [openDialogWarning, setOpenDialogWarning] = useState<any>(false);
  const [warningQuantity, setWarningQuantity] = useState<any>(null);
  const [openCancelReason, setOpenCancelReason] = useState<any>(null);
  const [reasonSelected, setReasonSelected] = useState<any>(null);
  const [listCategory, setListCategory] = useState<any>([]);
  const [listProductFlashSale, setListProductFlashSale] = useState<any>([]);
  const [statusRating, setStatusRating] = useState<any>('');
  const [listOrder, setListOrder] = useState<any>([]);
  const [openQuickLook, setOpenQuickLook] = useState<boolean>(false);
  const [quickLookProduct, setQuickLookProduct] = useState<any>(null);
  const [isOpenRefundDialog, setIsOpenRefundDialog] = useState<boolean>(false);
  const [isQuickLookLoading, setIsQuickLookLoading] = useState<boolean>(false);
  const [keyTab, setKeyTab] = useState(orderType || 'all');
  const [orders, setOrders] = useState<any>([]);
  const [noti, setNoti] = useState<any>({
    code: 200,
    message: ''
  });
  const [openOrderCanceled, setOpenOrderCanceled] = useState<boolean>(false);
  const [idProductComplete, setIdProductComplete] = useState<any>(null);
  const [openDialogFinish, setOpenDialogFinish] = useState<any>(false);
  const [files, setFiles] = useState<any>([]);
  const [openRatingReview, setOpenRatingReview] = useState<boolean>(false);
  const [cardWidth, setCardWidth] = useState<number>(0);
  const [refundSelected, setRefundSelected] = useState<any>(null);
  const [isLoadingCancel, setIsLoadingCancel] = useState<boolean>(false);
  const [openDialogConfirmCancel, setOpenDialogConfirmCancel] =
    useState<boolean>(false);
  const [resetCart, setResetCart] = useState(false);
  const [orderSelected, setOrderSelected] = useState<any>(null);
  const [orderItemSelected, setOrderItemSelected] = useState<any>(null);
  const [reloadCountOders, setReloadCountOders] = useState(true);
  const [runningCampaigns, setRunningCampaigns] = useState([]);
  const [listDeleteProduct, setListDeleteProduct] = useState<any>([]);

  const itemWidth: any = useRef();
  const ref = useRef<any>(null);

  let { key, id }: any = match.params;
  const labels: { [index: string]: string } = {
    1: 'Tệ',
    2: 'Không hài lòng',
    3: 'Bình thường',
    4: 'Hải lòng',
    5: 'Tuyệt vời'
  };
  const styleContainerMarketShop = {
    padding: ['campaign_detail', 'create_flash_shop', 'home'].includes(key)
      ? '0px'
      : ''
  };

  const handleConfirmCancel = refund => {
    setRefundSelected(refund);
    setOpenDialogConfirmCancel(true);
  };

  const onClickConfirmOrderReceived = idOrder => {
    setIdProductComplete(idOrder);
    setOpenDialogFinish(true);
  };

  const handleVerifyDelivered = async (idOrder: any) => {
    let response = await verifyDelivered(idOrder);
    if (response.status === 200) {
      handleChangeKeyTab('finish');
    }
  };

  const handleCancelRefund = async refund => {
    setIsLoadingCancel(true);
    try {
      const res = await cancelRefundPayment(refund.id, {});
      if (res.status === 200) {
        const newStatusOrder = {
          ...orderSelected,
          refund_request: { ...refundSelected, status: 'buyer_cancel' }
        };

        setOrders(prev =>
          prev.map(item =>
            item.id === orderSelected.id ? newStatusOrder : item
          )
        );

        setIsLoadingCancel(false);
        setOpenDialogConfirmCancel(false);
      }
    } catch (error) {
      setIsLoadingCancel(false);
    }
  };

  const scrollToTop = () => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenRefundDialog = order => {
    setOrderSelected(order);
    setIsOpenRefundDialog(true);
  };

  const getListCategory = async () => {
    let response = await productCategories(null, null);

    if (response.status === 200) {
      setListCategory(response.data);
    }
  };

  const getListProductFlashSale = async () => {
    try {
      const res = await getListProductFlashSaleNow();
      if (res.status === 200) {
        setListProductFlashSale(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getListCampaign = async params => {
    try {
      const res: any = await getListCampaignsApi(params);
      if (res.status === 200) {
        setRunningCampaigns(res.data?.data);
      }
    } catch (error) {}
  };

  const fetchCalendarMarketplace = async (params: any) => {
    let response = await getCalendarMarketplaceApi(params);
    if (response.status === 200) {
      setIsLoading(false);
      setProductList(response.data);
    }
  };

  const handleOrderCanceledDetail = (item, order) => {
    setOrderSelected(order);
    setOrderItemSelected(item);
    setOpenOrderCanceled(true);
  };

  const deleteProduct = async () => {
    try {
      const response = await deleteProductApi(
        productSelected?.id,
        productOwner.page_owner_id
      );
      if (response.status === 200) {
        setOpenDialogDelete(false);
        setProductList(() =>
          productList?.filter(el => el?.id !== productSelected?.id)
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteOrder = async (idOrder: any, data) => {
    try {
      let response = await deleteOrdersBuyer(idOrder, { cancel_reason: data });
      if (response.status === 200) {
        dispatch(getOrderDetailRequest(idOrder)); // Update the order details in the store
        setReloadCountOders(prev => !prev);

        setReloadData(true);
        setListStatusOrder(
          [{ id: idOrder, status: 'cancelled' }].concat(listStatusOrder)
        );
        handleChangeKeyTab('cancelled');
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error
      });
      setOpenSnackbar(true);
    }
  };

  const handleShareProductNow = async (id: any) => {
    try {
      let dataShareProduct = {
        visibility: 'public',
        extra_body: {},
        life_product: null,
        poll: null,
        mention_ids: null,
        reblog_of_id: null,
        post_type: null,
        status: '',
        shared_product_id: id
      };
      const response = await createUpdatePostApi(dataShareProduct, null);
      if (response.status === 200) {
        setNoti({
          code: 200,
          message: 'Chia sẻ thành công'
        });
        setOpenSnackbar(true);
      }
    } catch (error) {
      console.log('error share product now', error);
    }
  };

  const handleChangeKeyTab = (key: any) => {
    history.push(`/products/past?type=${key}`);
  };

  const handleJoinProduct = async (
    idProduct: any,
    idProductFollower: any,
    typeJoin: any
  ) => {
    let response;
    let { key } = match.params;
    if (key === 'invites') {
      if (typeJoin === 'interested' && idProduct) {
        response = await respondInvitationProduct(idProduct, {
          status: 'approved'
        });
      } else if (typeJoin === 'no_interested' && idProduct) {
        response = await respondInvitationProduct(idProduct, {
          status: 'rejected'
        });
      }
    } else {
      if (typeJoin === 'interested' && idProduct) {
        response = await interesteProductApi(idProduct);
      } else if (typeJoin === 'no_interested' && idProduct) {
        response = await noInteresteProductApi(idProduct, idProductFollower);
      }
    }

    if (response.status === 200) {
      setReloadData(true);
      setListJoinProduct(
        [{ id: idProduct, typeJoin: typeJoin }].concat(listJoinProduct)
      );
    }
  };

  const handleRespondInvite = async (idProduct: any, typeResponse: any) => {
    let response = await respondInvitationProduct(idProduct, typeResponse);
    if (response.status === 200) {
      setReloadData(true);
      setListDeleteProduct(listDeleteProduct.concat([idProduct]));
    }
  };

  const getListsRatings = async idProduct => {
    let response = await getListRating(idProduct, { limit: 5 });

    if (response.status === 200) {
      setListPostRating(prev => [...prev, response.data]);
      setIsLoadingRating(false);
    }
  };

  const handleRatingProduct = (item: any, status: any, type: string) => {
    setOpenDialogRating(true);
    setProductSelected(item);
    setStatusRating(status);
    if (type === 'update') {
      if (!listPostRating?.length) {
        for (let i = 0; i < item?.length; i++) {
          getListsRatings(item[i]?.product_variant?.product_id);
        }
      }
      setUpdateRating(true);
    } else {
      setCreateRating(true);
    }
  };

  const handleRatingReview = (item, order) => {
    setOrderSelected(order);
    setProductSelected(item);
    setOpenRatingReview(true);
  };

  const handleCloseRatingReviewDialog = () => {
    setOpenRatingReview(false);
  };

  const optionShare = (product: any) => {
    return [
      [
        {
          id: 0,
          key: 'share_now',
          label: 'Chia sẻ ngay',
          icon: 'fal fa-share',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => handleShareProductNow(product.id)
        },
        {
          id: 1,
          key: 'share',
          label: 'Chia sẻ lên bảng tin',
          icon: 'fal fa-edit',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setProductSelected(product);
            setOpenCUPostToFeed(true);
          }
        },
        {
          id: 3,
          key: 'shareToGroup',
          label: 'Chia sẻ lên nhóm',
          icon: 'fal fa-users',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setShareTo('group');
            setProductSelected(product);
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 4,
          key: 'shareToFriend',
          label: 'Chia sẻ lên trang cá nhân của bạn bè',
          icon: 'fal fa-user-friends',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setShareTo('friend');
            setProductSelected(product);
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 5,
          key: 'copyLink',
          label: 'Sao chép liên kết',
          icon: 'fal fa-link',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            let currentLink = window.location.href;
            navigator.clipboard.writeText(currentLink);
          }
        }
      ]
    ];
  };

  const optionsButtonMoreAction = (productAction: any, reject = null) => {
    let product: any = reject ? productAction?.product : productAction;
    let optionRender: any = [
      [
        {
          id: 'invite',
          label: 'Mời',
          icon: 'fa-light fa-envelope',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setOpenDialogInvite(true);
            setProductSelected(product);
          }
        },
        {
          id: 'share',
          label: 'Chia sẻ',
          icon: 'fal fa-share',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          isFather: true,
          options: [
            [
              {
                id: null,
                title: 'Chia sẻ sản phẩm'
              }
            ],
            [
              {
                id: 0,
                key: 'share_now',
                label: 'Chia sẻ ngay',
                icon: 'fal fa-share',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                },
                action: () => handleShareProductNow(product.id)
              },
              {
                id: 1,
                key: 'share',
                label: 'Chia sẻ lên bảng tin',
                icon: 'fal fa-edit',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                },
                action: () => {
                  setProductSelected(product);
                  setOpenCUPostToFeed(true);
                }
              },
              {
                id: 3,
                key: 'shareToGroup',
                label: 'Chia sẻ lên nhóm',
                icon: 'fal fa-users',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                },
                action: () => {
                  setShareTo('group');
                  setProductSelected(product);
                  setOpenDialogShareToGroup(true);
                }
              },
              {
                id: 4,
                key: 'shareToFriend',
                label: 'Chia sẻ lên trang cá nhân của bạn bè',
                icon: 'fal fa-user-friends',
                styleIcon: {
                  fontSize: '20px',
                  color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
                },
                action: () => {
                  setShareTo('friend');
                  setProductSelected(product);
                  setOpenDialogShareToGroup(true);
                }
              }
            ]
          ]
        },
        {
          id: 'copy_product',
          label: 'Sao chép sản phẩm',
          icon: 'fa-light fa-copy',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            let originLocation = window.location.origin;
            navigator.clipboard.writeText(
              `${originLocation}/product/${product.id}`
            );
          }
        }
      ]
    ];
    let { key }: any = match.params;
    if (!reject && productAction?.product_relationships?.host_product) {
      return optionRender.map((el: any) =>
        el.concat([
          {
            id: 'cancel_product',
            label: 'Hủy sản phẩm',
            icon: 'fa-light fa-xmark-large',
            styleIcon: {
              fontSize: '20px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
            },
            action: () => {
              setProductSelected(product);
              setOpenDialogDelete(true);
            }
          }
        ])
      );
    } else if (key === 'invites') {
      return optionRender.map((el: any) =>
        [
          {
            id: 'reject_product',
            label: 'Bỏ qua sản phẩm',
            icon: 'fa-light fa-eye-slash',
            styleIcon: {
              fontSize: '20px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
            },
            action: () => {
              handleRespondInvite(product?.id, { status: 'rejected' });
            }
          }
        ].concat(el)
      );
    } else {
      return optionRender;
    }
  };

  const renderListProductFollower = (
    product: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_product;
    if (listJoinProduct?.length) {
      relationship_product = listJoinProduct?.find(
        (el: any) => el.id === product.id
      )?.typeJoin;
    }
    const priceMin = product?.min_price || 0;
    const priceMax = product?.max_price || 0;

    return (
      <div className={classes.rootListProduct}>
        <div onClick={() => history.push(`/product/${product.id}/about`)}>
          <Box className={classes.wrapCard}>
            <CardMedia
              className={classes.wrapCardMedia}
              component="img"
              height="108"
              image={
                product?.product_image_attachments?.length
                  ? product.product_image_attachments[0]?.attachment
                      ?.preview_url ||
                    product.product_image_attachments[0]?.attachment?.url
                  : productCoverDefault
              }
            />
            <CardContent className={classes.wrapCardContent}>
              <Typography
                variant="body2"
                fontWeight={500}
                color="text.secondary"
              >
                {!!product?.start_date && handleTimeShow(product?.start_date)}
              </Typography>
              <Tooltip title={product?.title}>
                <Typography
                  gutterBottom
                  variant="h6"
                  component="div"
                  className={classes.lineClamp}
                >
                  {product?.title}
                </Typography>
              </Tooltip>
              <Typography gutterBottom variant="body2">
                {product?.page?.title ?? product?.account?.display_name} ·{' '}
                {product?.followers_count} người quan tâm
              </Typography>
              <Chip
                size="small"
                sx={{
                  backgroundColor: buttonColor.newCheckboxColor,
                  color: '#ffffff'
                }}
                label={
                  priceMin === priceMax
                    ? `${formatCurrencyVietNamDong(priceMin)}`
                    : `${formatCurrencyVietNamDong(
                        priceMin
                      )} - ${formatCurrencyVietNamDong(priceMax)}`
                }
              />
            </CardContent>
          </Box>
        </div>
        <div className={classes.wrapButton}>
          {buttonAction && (
            <ButtonCustom
              label="Quan tâm"
              icon={
                <i
                  style={{
                    fontSize: '16px',
                    color:
                      relationship_product !== 'no_interested'
                        ? '#fff'
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                  }}
                  className={
                    relationship_product !== 'no_interested'
                      ? 'fa-solid fa-circle-check'
                      : 'fa-light fa-star'
                  }
                ></i>
              }
              style={{
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? relationship_product !== 'no_interested'
                      ? buttonColor.backgroundColor
                      : '#4B4B4B'
                    : relationship_product !== 'no_interested'
                    ? buttonColor.backgroundColor
                    : '#E4E6EB',
                color:
                  relationship_product !== 'no_interested'
                    ? '#fff'
                    : theme.palette.mode === 'dark'
                    ? '#fff'
                    : '#050505',
                padding: '0 10px',
                width: 'auto',
                whiteSpace: 'nowrap'
              }}
              action={() => {
                handleJoinProduct(
                  product?.id,
                  product?.followers_count,
                  relationship_product !== 'no_interested'
                    ? 'no_interested'
                    : 'interested'
                );
              }}
            />
          )}
          {buttonMoreAction && (
            <IconButtonOptions
              icon={
                <i
                  className="fa-solid fa-ellipsis"
                  style={{ fontSize: 18 }}
                ></i>
              }
              style={{
                width: '50px'
              }}
              action={buttonMoreAction.action}
              options={buttonMoreAction.options}
              openPopup={true}
              styleListMenu={buttonMoreAction.styleListMenu}
              stylePopup={{ paddingTop: '10px', zIndex: 1000 }}
              disablePortal={false}
            />
          )}
        </div>
      </div>
    );
  };

  const handleAddToCart = async (id: any, quantity: any) => {
    let data = {
      product_variant_id: id,
      quantity: quantity
    };
    try {
      let response = await CRUDCart('post', null, data);
      if (response.status === 200) {
        dispatch(
          updateVariantChecked({
            new_product_variant_id: id,
            old_product_variant_id: -1
          })
        );
        history.push('/products/cart');
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error
      });
      setOpenSnackbar(true);
    }
  };

  const handleRebuy = item => {
    const items = detailCart?.listCart?.flatMap(cart => cart.items);

    if (item?.length) {
      item.map(variant => {
        if (variant.product_variant.inventory_quantity === 0) {
          setWarningQuantity('Sản phẩm này đã hết');
          return;
        }

        const existingItem = items?.find(
          el => el?.product_variant?.id === variant.product_variant.id
        );
        if (existingItem) {
          const newQuantity = existingItem.quantity + 1;
          const inventoryQuantity =
            existingItem.product_variant.inventory_quantity;
          if (newQuantity > inventoryQuantity) {
            setWarningQuantity(
              'Không thể thêm vào giỏ hàng vì sẽ vượt quá giới hạn mua hàng của bạn'
            );
          } else {
            handleAddToCart(variant.product_variant.id, 1);
            dispatch(
              getDetailCart({
                ...detailCart,
                listCart: detailCart?.listCart?.map(cart => ({
                  ...cart,
                  items: cart.items?.map(val => {
                    if (val.product_variant.id === variant.product_variant.id) {
                      return { ...val, quantity: newQuantity };
                    }
                    return val;
                  })
                }))
              })
            );
          }
        } else {
          handleAddToCart(variant.product_variant.id, 1);
          dispatch(
            getDetailCart({
              ...detailCart,
              countChildProduct: detailCart?.countChildProduct + 1
            })
          );
        }
      });
    }
  };

  const handleCreateChatPage = async data => {
    try {
      const prid = await data.page_id;
      let response = await createRoomChatPage({ prid });

      if (response.status === 200) {
        const roomId = response.data.discussion?._id;

        const res = await getSubscriptionRoom(roomId);
        dispatch(selectedUserBoxChat(res.data.subscription));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getQuickLookProduct = async product => {
    try {
      setIsQuickLookLoading(true);

      const res = await getDetailProductApi(product.id);
      if (res.status === 200) {
        setQuickLookProduct(res.data);
      }
    } catch (error) {
    } finally {
      setIsQuickLookLoading(false);
    }
  };

  const renderCardProduct = (
    product: any,
    type = 'default',
    hasAddress,
    isUpcoming
  ) => {
    let priceMin = product.min_price || 0;
    let priceMax = product.max_price || 0;
    let salePriceMin =
      product.min_sale_price === 0 ? null : product.min_sale_price;
    let salePriceMax =
      product.max_sale_price === 0 ? null : product.max_sale_price;
    let percentPrice = product?.max_discount_percent?.toFixed(0) || 0;

    const handleShow = product => {
      setOpenQuickLook(true);
      getQuickLookProduct(product);
    };
    return (
      <Box className={classes.wrapItem} ref={itemWidth} key={product.id}>
        <Box className={classes.rootCard}>
          <Box className={classes.divBox}>
            <Box className={classes.divWrap}>
              <Box sx={{ width: '100%', position: 'relative' }}>
                {product?.page?.shop_mall || product?.shop_mall ? (
                  <img
                    src={mallTag}
                    alt="mallTag"
                    className={classes.mallTagImg}
                  />
                ) : null}
                <CardMedia
                  onClick={() => {
                    history.push(`/product/${product.id}/about`);
                  }}
                  component="img"
                  height={
                    type === 'comboProduct'
                      ? matchesScreen
                        ? 270
                        : 200
                      : itemWidth.current?.clientWidth || 314
                  }
                  image={
                    product?.product_image_attachments?.length
                      ? product.product_image_attachments[0]?.attachment
                          ?.preview_url
                      : productCoverDefault
                  }
                  className={classes.wrapBanner}
                />

                <Box className={classes.flashSaleAndQuicklookWrap}>
                  <Box
                    className={classes.quicklookWrap}
                    onClick={() => handleShow(product)}
                  >
                    <Box className={classes.quicklookContent}>
                      <Box style={{ marginTop: '5px' }}>
                        <RemoveRedEyeIcon
                          sx={{ fontSize: '16px', color: 'black' }}
                        />
                      </Box>
                      <Box style={{ fontSize: '14px', color: 'black' }}>
                        {' '}
                        Xem nhanh
                      </Box>
                    </Box>
                  </Box>
                  {product?.flash_sales?.status === 'now' &&
                    product.third_banner?.preview_url && (
                      <CardMedia
                        component="img"
                        height="40"
                        image={product.third_banner?.preview_url}
                        className={classes.wrapThirdBanner}
                      />
                    )}
                </Box>
              </Box>

              <CardContent
                onClick={() => {
                  history.push(`/product/${product.id}/about`);
                }}
                className={classes.cardContent}
              >
                <Box className={classes.wrapContent}>
                  <Box className={classes.secondaryText}>
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      color="text.secondary"
                    >
                      {!!product?.start_time &&
                        formatDateTimeToStringDateTime(
                          product?.start_time,
                          true
                        )}
                    </Typography>
                    <Tooltip title={product?.title}>
                      <Typography
                        gutterBottom
                        component="div"
                        className={classes.lineClamp}
                        style={{
                          fontSize: '14px',
                          fontWeight: '400',
                          width: '100%',
                          height: '42px',
                          color:
                            theme.palette.mode === 'dark' ? '#fff' : '#050505',
                          wordBreak: 'break-word'
                        }}
                      >
                        {product?.title.charAt(0).toUpperCase() +
                          product?.title.slice(1)}
                      </Typography>
                    </Tooltip>
                  </Box>
                  {/* code cũ hiển thị giá gốc*/}
                  {/* <Grid
                    container
                    direction="row"
                    justifyContent={'left'}
                    alignItems="end"
                  >
                    {salePriceMax && (
                      <Grid item>
                        <Typography className={classes.salePriceText}>
                          {isUpcoming
                            ? `${
                                salePriceMin === salePriceMax
                                  ? toNumberHidden(salePriceMax)
                                  : `${toNumberHidden(
                                      salePriceMin
                                    )} - ${toNumberHidden(salePriceMax)}`
                              }`
                            : `${
                                salePriceMin === salePriceMax
                                  ? formatCurrencyVietNamDong(salePriceMax)
                                  : `${formatCurrencyVietNamDong(
                                      salePriceMin
                                    )} - ${formatCurrencyVietNamDong(
                                      salePriceMax
                                    )}`
                              }`}
                        </Typography>
                      </Grid>
                    )}
                    <Grid
                      item
                      sx={{
                        margin: salePriceMin
                          ? '0px 12px 3px 12px'
                          : '0px 0px 3px 0px'
                      }}
                    >
                      <Typography
                        className={
                          salePriceMin
                            ? classes.priceText
                            : classes.salePriceText
                        }
                      >
                        {priceMin === priceMax
                          ? `${formatCurrencyVietNamDong(priceMax)}`
                          : salePriceMax
                          ? `${formatCurrencyVietNamDong(priceMax)}`
                          : `${formatCurrencyVietNamDong(
                              priceMin
                            )} - ${formatCurrencyVietNamDong(priceMax)}`}
                      </Typography>
                    </Grid>

                    {salePriceMin && !isUpcoming && (
                      <Grid item sx={{ marginBottom: '4px' }}>
                        <Box
                          sx={{
                            border: `1px solid ${buttonColor.newTextColor}`,
                            padding: '1px 3px',
                            borderRadius: '3px'
                          }}
                        >
                          <Typography className={classes.salePercentText}>
                            {`-${percentPrice}%`}
                          </Typography>
                        </Box>
                      </Grid>
                    )}
                  </Grid> */}
                  <Grid
                    container
                    direction="row"
                    justifyContent={'left'}
                    alignItems="end"
                  >
                    {salePriceMax && (
                      <Grid item>
                        <Typography className={classes.salePriceText}>
                          {isUpcoming
                            ? `${
                                salePriceMin === salePriceMax
                                  ? toNumberHidden(salePriceMax)
                                  : `${toNumberHidden(
                                      salePriceMin
                                    )} - ${toNumberHidden(salePriceMax)}`
                              }`
                            : `${
                                salePriceMin === salePriceMax
                                  ? formatCurrencyVietNamDong(salePriceMin)
                                  : ''
                              }`}
                        </Typography>
                      </Grid>
                    )}
                    <Grid
                      item
                      sx={{
                        margin: '0px 0px 3px 0px'
                      }}
                    >
                      <Typography className={classes.salePriceText}>
                        {salePriceMin
                          ? ''
                          : priceMin === priceMax
                          ? `${formatCurrencyVietNamDong(priceMax)}`
                          : `${formatCurrencyVietNamDong(priceMin)}`}
                      </Typography>
                    </Grid>

                    {salePriceMin && !isUpcoming && (
                      <Grid item sx={{ margin: '0px 0px 4px 8px' }}>
                        <Box
                          sx={{
                            border: `1px solid ${buttonColor.newTextColor}`,
                            padding: '1px 3px',
                            borderRadius: '3px'
                          }}
                        >
                          <Typography className={classes.salePercentText}>
                            {`-${percentPrice}%`}
                          </Typography>
                        </Box>
                      </Grid>
                    )}
                  </Grid>
                  <Box
                    className={classes.wrapPrice}
                    sx={{
                      flexDirection: cardWidth > 165 ? 'row' : 'column'
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'row'
                      }}
                    >
                      <Rating
                        name="read-only"
                        value={product?.rating}
                        size="small"
                        readOnly
                        precision={0.5}
                      />
                      <Typography
                        variant="body2"
                        gutterBottom
                        sx={{
                          fontSize: '13px',
                          fontWeight: 400
                        }}
                      >
                        {' '}
                        {`(${formatCountToKOrM(product?.rating_count || 0)})`}
                      </Typography>
                    </Box>
                    {product && product.sold >= 100 && (
                      <Typography
                        variant="body2"
                        gutterBottom
                        sx={{
                          fontSize: '12px',
                          fontWeight: 400
                        }}
                      >
                        Đã bán {formatCountToKOrM(product?.sold || 0)}
                      </Typography>
                    )}
                  </Box>
                  {/* {hasAddress && product?.province && (
                    <Box>
                      <Typography fontSize={12}>
                        {product.province.province_name}
                      </Typography>
                    </Box>
                  )} */}
                </Box>
              </CardContent>
            </Box>
          </Box>
        </Box>
      </Box>
    );
  };

  const renderListProductInvites = (
    product: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    let relationship_product: any = listJoinProduct?.length
      ? listJoinProduct?.find((el: any) => el.id === product?.product?.id)
          ?.typeJoin
      : null;

    let productMedia =
      product?.product?.product_image_attachments[0]?.attachment?.preview_url;

    let removeProduct: any =
      listDeleteProduct.length && listDeleteProduct.includes(product?.id);
    return removeProduct ? null : (
      <div className={classes.rootListProductInvite}>
        <div
          onClick={() => {
            history.push(`/product/${product?.product.id}/about`);
          }}
        >
          <Box className={classes.divFlexCenter}>
            <CardMedia
              className={classes.cardMediaInvite}
              component="img"
              height="108"
              image={productMedia ? productMedia : productCoverDefault}
            />
            <CardContent className={classes.cardContentInvite}>
              <Typography
                variant="body2"
                fontWeight={500}
                color="text.secondary"
              >
                {!!product?.product?.start_time &&
                  formatDateTimeToStringDateTime(
                    product?.product?.start_time,
                    true
                  )}
              </Typography>
              <Tooltip title={product?.product?.title}>
                <Typography
                  gutterBottom
                  variant="h6"
                  component="div"
                  className={classes.lineClamp}
                  sx={{ maxWidth: '55%', fontSize: '16px' }}
                >
                  {product?.product?.title}
                </Typography>
              </Tooltip>
              <div className={classes.divFlexCenter}>
                <AvatarSocial
                  type="feed"
                  avatarObj={
                    product?.account?.avatar_media ??
                    product?.account?.avatar_url
                  }
                  style={{ width: '25px', height: '25px', margin: '0px 5px' }}
                />
                <Typography variant="body2">
                  {`${product?.account?.display_name} đã mời bạn`}
                </Typography>
              </div>
            </CardContent>
          </Box>
        </div>
        <div className={classes.wrapButton}>
          {buttonAction && (
            <div className={classes.buttonActions}>
              <ButtonCustom
                label="Quan tâm"
                icon={
                  <i
                    style={{
                      fontSize: '16px',
                      color:
                        relationship_product === 'interested'
                          ? 'white'
                          : theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                    }}
                    className={
                      relationship_product === 'interested'
                        ? 'fa-solid fa-star'
                        : 'fa-light fa-star'
                    }
                  ></i>
                }
                style={{
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? relationship_product === 'interested'
                        ? buttonColor.backgroundColor
                        : '#4B4B4B'
                      : relationship_product === 'interested'
                      ? buttonColor.backgroundColor
                      : '#E4E6EB',
                  color:
                    relationship_product === 'interested'
                      ? 'white'
                      : theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#050505',
                  padding: '0 10px',
                  width: 'auto',
                  whiteSpace: 'nowrap'
                }}
                action={() => {
                  handleJoinProduct(
                    product?.product?.id,
                    product?.product?.followers_count,
                    relationship_product === 'interested'
                      ? 'no_interested'
                      : 'interested'
                  );
                }}
              />
            </div>
          )}

          {buttonMoreAction && (
            <IconButtonOptions
              icon={
                <i
                  className="fa-solid fa-ellipsis"
                  style={{ fontSize: 18 }}
                ></i>
              }
              style={{
                width: '50px'
              }}
              action={buttonMoreAction.action}
              options={buttonMoreAction.options}
              openPopup={true}
              styleListMenu={buttonMoreAction.styleListMenu}
              stylePopup={{ paddingTop: '10px', zIndex: 1000 }}
              disablePortal={false}
            />
          )}
        </div>
      </div>
    );
  };

  const renderNoProduct = (el: any) => {
    return (
      <div className={classes.wrapNoContent}>
        <img className={classes.imgNoContent} src={calendar} alt="img" />
        <Typography className={classes.textNoContent}>{el.text}</Typography>
        <ButtonCustom
          label={el.labelButton}
          style={{
            color: '#fff',
            backgroundColor: buttonColor.backgroundColor,
            width: '200px'
          }}
          action={() => el.action()}
        />
      </div>
    );
  };

  const renderMarketplaceCenter = () => {
    switch (match.path) {
      case PATHS.MARKETPLACE: {
        return (
          <Box className={classes.wrapMarket}>
            <Box className={classes.productHome}>
              <MarketplaceHome
                renderCardProduct={renderCardProduct}
                runningCampaigns={runningCampaigns}
                listCategory={listCategory}
                listProductFlashSale={listProductFlashSale}
              />
            </Box>
          </Box>
        );
      }

      case PATHS.MARKETPLACE_MINE: {
        return (
          <Box className={classes.wrapMarket}>
            <Box className={classes.productList}>
              <MarketplaceCalendar
                listDeleteProduct={listDeleteProduct}
                renderListProductFollower={renderListProductFollower}
                renderNoProduct={renderNoProduct}
                optionsButtonMoreAction={optionsButtonMoreAction}
                renderListProductInvites={renderListProductInvites}
                keyTab={keyTab}
                orderType={orderType}
                orders={orders}
                setOrders={setOrders}
                setKeyTab={setKeyTab}
                setListOrder={setListOrder}
                listOrder={listOrder}
                renderCardProduct={renderCardProduct}
                reloadCountOders={reloadCountOders}
                isOpenRefundDialog={isOpenRefundDialog}
                setIsOpenRefundDialog={setIsOpenRefundDialog}
                orderSelected={orderSelected}
                handleChangeKeyTab={handleChangeKeyTab}
                resetCart={resetCart}
                setResetCart={setResetCart}
                listStatusOrder={listStatusOrder}
                setOpenCancelReason={setOpenCancelReason}
                handleOpenRefundDialog={handleOpenRefundDialog}
                handleRatingProduct={handleRatingProduct}
                handleRebuy={handleRebuy}
                handleOrderCanceledDetail={handleOrderCanceledDetail}
                handleRatingReview={handleRatingReview}
                handleConfirmCancel={handleConfirmCancel}
                setOrderSelected={setOrderSelected}
                handleCreateChatPage={handleCreateChatPage}
                onClickConfirmOrderReceived={onClickConfirmOrderReceived}
              />
            </Box>
          </Box>
        );
      }

      case PATHS.MARKETPLACE_SHOP: {
        return pageInfo?.statusApi && pageInfo?.statusApi !== 200 ? (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
  bạn đang cố mở có chính xác không."
          />
        ) : isLoadingListPage && !myPageList?.length ? (
          <Box className={classes.loaderMarketShop}>
            <Box className="loader"></Box>
          </Box>
        ) : myPageList.length > 0 ? (
          <Box className={classes.containerMarketShop}>
            {isBrowser || isSmartTV ? (
              <Box
                className={classes.wrapMarketShop}
                style={styleContainerMarketShop}
              >
                <MarketplaceShop
                  productInfo={product?.info}
                  refScroll={refScroll}
                />
              </Box>
            ) : (
              <SocialEmptyLayout
                icon="fa-light fa-link"
                primaryText="Thiết bị không được hỗ trợ"
                secondaryText="Trang này chỉ có thể hiện thị trên phiên bản desktop, vui lòng đăng nhập trên máy tính hoặc thiết bị được hỗ trợ để sử dụng tính năng."
              />
            )}
          </Box>
        ) : null;
      }

      case PATHS.PRODUCT_DETAIL: {
        if (id === 'host') {
          return (
            <Box className={classes.wrapMarket}>
              <Box className={classes.productDetail}>
                <MarketplaceDetailHost
                  productList={productList}
                  renderCardProduct={renderCardProduct}
                  optionShare={optionShare}
                />
              </Box>
            </Box>
          );
        } else {
          return (
            <Box className={classes.wrapMarket}>
              <Box className={classes.productDetail} ref={ref}>
                <ProductDetail
                  product={product}
                  renderCardProduct={renderCardProduct}
                />
              </Box>
            </Box>
          );
        }
      }

      case PATHS.ORDER_DETAIL: {
        if (order?.isLoadingDetailOrder) {
          return (
            <Box className={classes.loaderMarketShop}>
              <Box className="loader"></Box>
            </Box>
          );
        }
        if (Object.keys(order.detailOrder).length > 0) {
          return (
            <Box className={classes.wrapMarket}>
              <Box className={classes.productDetail}>
                <OrderUserDetail
                  setOpenCancelReason={setOpenCancelReason}
                  order={order}
                  setListOrder={setListOrder}
                />
              </Box>
            </Box>
          );
        } else {
          return (
            <SocialEmptyLayout
              icon="fa-light fa-link"
              primaryText="Trang này không hiển thị"
              secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
        bạn đang cố mở có chính xác không."
            />
          );
        }
      }

      case PATHS.MANAGE_ORDER_DETAIL: {
        if (Object.keys(order.detailOrder).length > 0) {
          return (
            <Box className={classes.wrapMarket}>
              <Box className={classes.productDetail}>
                <OrderDetail />
              </Box>
            </Box>
          );
        } else {
          return (
            <SocialEmptyLayout
              icon="fa-light fa-link"
              primaryText="Trang này không hiển thị"
              secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
        bạn đang cố mở có chính xác không."
            />
          );
        }
      }

      case PATHS.MARKETPLACE_CATEGORY: {
        return (
          <Box className={classes.wrapMarket}>
            <MarketplaceCategory
              renderCardProduct={renderCardProduct}
              optionShare={optionShare}
            />
          </Box>
        );
      }

      // case PATHS.SALE: {
      //   return (
      //     <Box className={classes.wrapMarket}>
      //       <Sale
      //         listProductFlashSale={listProductFlashSale}
      //         renderCardProduct={renderCardProduct}
      //       />
      //     </Box>
      //   );
      // }

      case PATHS.CATEGORY_GUIDE: {
        return (
          <Box className={classes.wrapMarket}>
            <CategoryGuide />;
          </Box>
        );
      }

      case PATHS.MARKETPLACE_TOP_PRODUCTS: {
        return (
          <Box className={classes.wrapMarket}>
            <MarketplaceTopProducts />;
          </Box>
        );
      }

      case PATHS.MARKETPLACE_FLASH_SALE:
        return (
          <Box className={classes.wrapMarketCampaign}>
            <MarketFlashSaleDetail
              renderCardProduct={renderCardProduct}
              setCardWidth={setCardWidth}
            />
          </Box>
        );

      case PATHS.MARKETPLACE_CAMPAIGN:
        return (
          <Box className={classes.wrapMarketCampaign}>
            <MarketplaceCampaign
              runningCampaigns={runningCampaigns}
              renderCardProduct={renderCardProduct}
            />
          </Box>
        );

      case PATHS.MARKETPLACE_BEST_SELLER:
        return (
          <Box className={classes.wrapMarket}>
            <MarketPlaceBestSeller
              listCategory={listCategory}
              renderCardProduct={renderCardProduct}
            />
          </Box>
        );

      case PATHS.MARKETPLACE_FULL_STAR:
        return (
          <Box className={classes.wrapMarket}>
            <MarketplaceFullStar
              listCategory={listCategory}
              renderCardProduct={renderCardProduct}
            />
          </Box>
        );

      case PATHS.MARKETPLACE_MALL:
        return (
          <Box className={classes.wrapMarketCampaign}>
            <MarketplaceMall
              renderCardProduct={renderCardProduct}
              listCategory={listCategory}
            />
          </Box>
        );

      case PATHS.MARKETPLACE_CART_RECOMMEND:
        return (
          <Box className={classes.wrapMarket}>
            <MarketCartRecommend />;
          </Box>
        );

      case PATHS.MARKETPLACE_EMSO_COMMIT:
        return (
          <Box className={classes.wrapMarket}>
            <MarketEmsoCommit />
          </Box>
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

  React.useEffect(() => {
    if (match.params?.key !== 'past' || !match.params?.key) {
      setKeyTab('all');
    }
  }, [match.params]);

  React.useEffect(() => {
    getListCampaign({ home_page: true });
  }, []);

  React.useEffect(() => {
    const handleResize = () => {
      if (itemWidth.current) {
        setCardWidth(itemWidth.current.clientWidth);
      } else {
        setTimeout(() => {
          handleResize();
        }, 1000);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  React.useEffect(() => {
    getListCategory();
    getListProductFlashSale();
  }, []);

  React.useEffect(() => {
    let { id, key }: any = match.params;
    if (reloadData === true) {
      switch (match.path) {
        case PATHS.MARKETPLACE_SHOP:
          if (key === 'edit_product') {
            dispatch(
              getProductDetailRequest(
                query.get('id_product'),
                'seller',
                pageIdUrl
              )
            );
          }
          break;
        case PATHS.PRODUCT_DETAIL:
          setProductList([]);

          if (key === 'about') {
            fetchCalendarMarketplace({});
          }
          if (ref?.current) {
            scrollToTop();
          }

          break;
        case PATHS.MANAGE_ORDER_DETAIL:
        case PATHS.ORDER_DETAIL: {
          if (id !== 'host' && id !== 'search') {
            dispatch(getOrderDetailRequest(id));
          }
          break;
        }

        default:
          setProductList([]);
          break;
      }
    }
  }, [JSON.stringify(match.path), JSON.stringify(match.params), reloadData]);

  React.useEffect(() => {
    setReloadData(true);
  }, [JSON.stringify(match.params), JSON.stringify(match.path)]);

  React.useEffect(() => {
    if (myPageList?.length <= 0) {
      dispatch(
        getListMyPageMarketRequest({
          max_id: null,
          limit: 5,
          page_purpose: 'sell_products'
        })
      );
    }
  }, [match.params]);

  React.useEffect(() => {
    dispatch(getBalanceRequest(null));
  }, []);

  const showSearchProduct = ![
    PATHS.PRODUCT_CREATE,
    PATHS.MARKETPLACE_SHOP
  ].includes(match.path);

  return (
    <Box sx={{ width: '100%' }}>
      {showSearchProduct ? (
        <SearchProduct
          listCategory={listCategory}
          runningCampaigns={runningCampaigns}
        />
      ) : null}

      <Box className={classes.rootMarket}>
        {renderMarketplaceCenter()}

        <CUPost
          type="product"
          typePost={'only-post'}
          product={productSelected}
          openCUPost={openCUPostToFeed}
          setOpenCUPost={setOpenCUPostToFeed}
          handleFinal={() => setOpenCUPostToFeed(false)}
        />

        {openDialogShareToGroup && (
          <DialogShareToGroup
            shareTo={shareTo}
            productShared={productSelected}
            open={openDialogShareToGroup}
            handleClose={() => setOpenDialogShareToGroup(false)}
            isSharePost={true}
          />
        )}
        {openDialogDelete && (
          <DialogConfirmDelete
            title="Xóa sản phẩm"
            text="Bạn có chắc chắn muốn xóa sản phẩm này không?"
            open={openDialogDelete}
            handleClose={() => setOpenDialogDelete(false)}
            action={deleteProduct}
            labelButton="Xóa"
          />
        )}

        {openDialogConfirmCancel && (
          <DialogConfirmDelete
            title="Hủy yêu cầu"
            text="Bạn có chắc muốn hủy yêu cầu trả hàng/hoàn tiền không?"
            open={openDialogConfirmCancel}
            handleClose={() => setOpenDialogConfirmCancel(false)}
            action={() => handleCancelRefund(refundSelected)}
            labelButton="Xác nhận"
            loading={isLoadingCancel}
          />
        )}

        {openDialogWarning && (
          <DialogConfirmWarning
            title="Thông báo"
            text="Không thể nhập quá số lượng tồn kho của mặt hàng này"
            open={openDialogWarning}
            handleClose={() => {
              setOpenDialogWarning(false);
            }}
            action={() => {
              setOpenDialogWarning(false);
            }}
            labelButton="Xác nhận"
            notCancel
          />
        )}

        {Boolean(warningQuantity) && (
          <DialogWarningQuantity
            title="Thông báo"
            text={warningQuantity}
            open={Boolean(warningQuantity)}
            handleClose={() => {
              setWarningQuantity(null);
            }}
            action={() => {
              setWarningQuantity(null);
            }}
            labelButton="Xác nhận"
            notCancel
          />
        )}

        {Boolean(openCancelReason) && (
          <DialogCancel
            open={openCancelReason}
            handleClose={() => {
              setOpenCancelReason(null);
            }}
            action={() => {
              handleDeleteOrder(openCancelReason, reasonSelected);
            }}
            styleDialogContent={{
              height: '350px'
            }}
            colorButton={buttonColor.backgroundColor}
            labelButton="Hủy đơn hàng"
            reasonSelected={reasonSelected}
            setReasonSelected={setReasonSelected}
          />
        )}

        {openDialogFinish === true && (
          <DialogConfirmFinish
            title="Xác nhận đơn hàng?"
            text="Tôi xác nhận tôi đã nhận và hài lòng với sản phẩm. Sẽ không có yêu cầu Hoàn tiền hay Trả hàng sau khi tôi xác nhận"
            open={Boolean(openDialogFinish)}
            handleClose={() => {
              setOpenDialogFinish(false);
            }}
            action={() => {
              handleVerifyDelivered(idProductComplete);
              setOpenDialogFinish(false);
            }}
            labelButton="Xác nhận"
          />
        )}

        {openDialogInvite && (
          <DialogInvite
            open={openDialogInvite}
            setOpen={setOpenDialogInvite}
            title="Mời quan tâm sản phẩm"
            productId={productSelected?.id}
          />
        )}

        {openDialogRating && (
          <DialogRating
            title="Đánh Giá Sản Phẩm"
            open={openDialogRating}
            handleClose={() => {
              setOpenDialogRating(false);
              setUpdateRating(false);
            }}
            value={value}
            orders={orders}
            setOrders={setOrders}
            statusRating={statusRating}
            setValue={setValue}
            hover={hover}
            setHover={setHover}
            productInfo={product?.info}
            labels={labels}
            createRating={createRating}
            updateRating={updateRating}
            setUpdateRating={setUpdateRating}
            data={productSelected}
            listPostRating={listPostRating}
            setListPostRating={setListPostRating}
            files={files}
            setFiles={setFiles}
            isLoadingRating={isLoadingRating}
            typeRating="rating_market"
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
          />
        )}

        {openQuickLook && (
          <DialogQuickLookProduct
            open={openQuickLook}
            setOpenSnackbar={setOpenSnackbar}
            setNoti={setNoti}
            noti={noti}
            meInfo={meInfo}
            setOpen={setOpenQuickLook}
            handleJoinProduct={handleJoinProduct}
            loading={isQuickLookLoading}
            product={quickLookProduct}
            resetCart={resetCart}
            setResetCart={setResetCart}
          />
        )}

        {openOrderCanceled && (
          <DialogOrdersCanceledDetail
            open={openOrderCanceled}
            orderItemSelected={orderItemSelected}
            handleRebuy={handleRebuy}
            setOpen={setOpenOrderCanceled}
            order={orderSelected}
          />
        )}

        {openRatingReview && (
          <DialogRatingReview
            order={orderSelected}
            open={openRatingReview}
            products={productSelected}
            handleClose={handleCloseRatingReviewDialog}
          />
        )}

        {openSnackbar && (
          <SnackbarNotification
            open={openSnackbar}
            setOpen={setOpenSnackbar}
            code={noti?.code}
            message={noti?.message}
          />
        )}
      </Box>
    </Box>
  );
};

export default MarketplaceCenter;
