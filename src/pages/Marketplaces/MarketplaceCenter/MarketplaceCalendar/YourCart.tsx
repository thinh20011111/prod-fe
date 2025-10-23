import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import {
  Box,
  Breadcrumbs,
  CardContent,
  CardMedia,
  Checkbox,
  Chip,
  Divider,
  Grid,
  IconButton,
  Link,
  Skeleton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { TotalPriceCart } from 'src/@types/marketplace';
import {
  CRUDAddress,
  CRUDCart,
  getDetailProductApi,
  getListCartApi,
  getListVoucherValidApi,
  getProductApi,
  totalPriceInCartApi
} from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogAddVoucher from 'src/components/Dialog/DialogAddVoucher';
import DialogChangeVariant from 'src/components/Dialog/DialogChangeVariant';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import { boxShadow, breadcrumbsStyle, buttonColor } from 'src/constants/styles';
import { formatCurrencyVietNamDong } from 'src/helpers/convertNumberToMoney';
import {
  getDetailCart,
  getListCart,
  replaceListCart,
  updateListVoucher
} from 'src/store/action/socialProductAction';
import CountDownFlashSale from '../CountDownFlashSale';
import ImageFlashSale from 'src/assets/images/marketPlace/flashSale.png';
import mallShop from 'src/assets/images/marketPlace/emsoMallTag.png';

const useStyles = makeStyles((theme: any) => ({
  wrapPage: {
    borderBottom: theme.palette.border.light,
    paddingBottom: '16px'
  },
  wrapCheckbox: {
    display: 'flex',

    boxSizing: 'border-box',
    justifyContent: 'center'
  },
  checkBox: {
    color:
      theme.palette.mode === 'light'
        ? 'rgb(0 0 0 / 14%) !important'
        : 'rgb(255 255 255 / 14%) !important',
    '&.Mui-checked': {
      color: `${buttonColor.newCheckboxColor} !important`
    }
  },
  wrapQuantity: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '4px 4px',
    border: theme.palette.border.light,
    '&:hover': {
      cursor: 'pointer'
    }
  },
  quantity: {
    borderRadius: '5px',
    margin: '5px 15px 5px 15px',
    display: 'flex',
    // width: '15.4265%',
    justifyContent: 'center'
  },
  titleCart: {
    fontSize: '16px !important',
    fontWeight: '400 !important',
    textAlign: 'center',
    width: 'fit-content'
  },
  textCost: {
    fontSize: '14px !important',
    fontWeight: '400 !important',
    textAlign: 'center'
  },
  promotionalPrice: {
    fontSize: '16px !important',
    fontWeight: '600 !important',
    color: `${buttonColor.newCheckboxColor}`,
    textAlign: 'center'
  },
  rootDiv: {
    width: '100%',
    height: '100%'
  },
  wrapBox: {
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    height: '100%',
    padding: '15px 0',
    ...boxShadow,
    borderRadius: '10px'
  },
  wrapContent: {
    width: '100%',
    // ...boxShadow,
    borderRadius: '10px',
    border: '1px solid rgba(0,0,0,.09)',
    boxSizing: 'border-box'
  },
  linkBread: {
    '&:hover': {
      cursor: 'pointer'
    }
  },
  addVoucherText: {
    fontSize: '14px !important',
    fontWeight: '600 !important',
    cursor: 'pointer',
    color: `${buttonColor.newTextColor}`,
    padding: '2px 10px'
  },
  finalPrice: {
    color: `${buttonColor.newCheckboxColor}`,
    fontSize: '22px !important',
    fontWeight: '600 !important'
  },
  noteText: {
    color: 'gray',
    fontSize: '13px !important'
  },
  divWrap: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: theme.palette.background.primary
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '14px',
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
  secondaryText: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  wrapPrice: {
    display: 'flex',
    justifyContent: 'space-between'
  },
  discountBox: {
    border: `2px solid ${buttonColor.newTextColor}`,
    padding: '0 10px',
    borderRadius: '25px',
    color: buttonColor.newTextColor,
    textAlign: 'center',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    marginRight: '10px'
  },
  inputQuantity: {
    display: 'flex',
    textAlign: 'center',
    fontSize: '14px',
    width: '50px',
    height: '26px',
    borderTop: theme.palette.border.light,
    borderBottom: theme.palette.border.light
  },
  variantBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    border:
      theme.palette.mode === 'light'
        ? '1px solid #242424'
        : '1px solid #dfdede',
    padding: '0 5px',
    borderRadius: '20px',
    cursor: 'pointer'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    overflowWrap: 'break-word',
    flex: 1
  },
  imageProductVariant: {
    height: '50px',
    width: '50px !important',
    objectFit: 'cover',
    borderRadius: '4px'
  },
  boxCountDownFS: {
    fontSize: '13px',
    backgroundColor: '#ffb14b',
    color: 'black',
    borderRadius: '4px',
    padding: '5px 16px',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  avatarShop: {
    width: '50px !important',
    height: '50px !important',
    borderRadius: '4px',
    marginRight: '16px',
    cursor: 'pointer'
  }
}));

export default function YourCart(props: any) {
  const {
    renderNoProduct,
    renderCardProduct,
    handleDeleteOrInterestProducts,
    setOpenDialogConfirm,
    listCartSelected,
    resetCart,
    setResetCart
  } = props;

  const classes = useStyles();
  const theme: any = useTheme();
  const dispatch = useDispatch();
  const history = useHistory();

  const detailCart = useSelector(
    (state: any) => state.productReducer?.detailCart
  );
  // console.log('🚀 - detailCart:', detailCart);

  const width: any = useRef();

  const [offset, setOffset] = React.useState<any>(0);
  const [hasMore, setHasMore] = useState<any>(true);
  const [openDialogConfirmDelete, setOpenDialogConfirmDelete] = useState(false);
  const [variantSelected, setVariantSelected] = useState<any>(null);
  const [productSelected, setProductSelected] = useState<any>(null);
  const [page, setPage] = useState<number>(1);
  const [totalPriceCart, setTotalPriceCart] = useState<TotalPriceCart | null>(
    null
  );
  const [isOpenAddVoucher, setIsOpenAddVoucher] = useState(false);
  const [isOpenChangeVariant, setIsOpenChangeVariant] = useState(false);
  const [listAddress, setListAddress] = useState<any>([]);
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [noti, setNoti] = useState<any>({
    code: 400,
    message: ''
  });
  const [listVouchers, setListVouchers] = useState<any>([]);
  const [pageSelected, setPageSelected] = useState<any>(null);
  const [isGetVouchersLoading, setIsGetVouchersLoading] =
    useState<boolean>(false);
  const [oldVariant, setOldVariant] = useState<any>(null);
  const [voucherSelected, setVoucherSelected] = useState<any>([]);

  const totalProductApi = detailCart?.listCart?.reduce(
    (accumulator, currentValue) => {
      return (
        accumulator +
        currentValue?.items?.filter(item => {
          return (
            item?.product_variant?.inventory_quantity !== 0 &&
            item?.product_variant?.status_product === 'activated' &&
            item?.product_variant?.status_page === 'active'
          );
        }).length
      );
    },
    0
  );

  const breadcrumbs = [
    <Link
      underline="hover"
      key="1"
      color={breadcrumbsStyle.color}
      onClick={() => history.push('/marketplace/home')}
      fontSize={13}
      className={classes.linkBread}
    >
      Market Space
    </Link>,
    <Link
      key="2"
      underline="none"
      color={
        theme.palette.mode === 'dark'
          ? breadcrumbsStyle.whiteColor
          : breadcrumbsStyle.blackColor
      }
      fontSize={13}
    >
      Giỏ hàng
    </Link>
  ];

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    getListAddress();
    setResetCart(false);
  }, []);

  React.useEffect(() => {
    handleTotalPriceInCart(listCartSelected);
    if (listCartSelected.length <= 0) {
      setTotalPriceCart(null);
    }
  }, [JSON.stringify(listCartSelected)]);

  React.useEffect(() => {
    fetchCart({ page });
  }, [page, resetCart]);

  const getListAddress = async () => {
    try {
      let res: any = await CRUDAddress('get', null, null, null);
      if (res.status === 200) {
        // const verifiedAddress = res.data?.filter(el => el.verify);

        setListAddress(res.data);
      }
    } catch (error: any) {}
  };

  const getProductDetail = async id => {
    try {
      const response = await getDetailProductApi(id);
      if (response?.status === 200) {
        setProductSelected(response?.data);
        setIsOpenChangeVariant(true);
      }
    } catch (error) {}
  };

  const getVouchers = async payload => {
    setPageSelected(payload?.page);
    const cartsSelectedByPage = listCartSelected?.find(
      el => el.page_id === payload.page?.page_id
    );

    const itemsByPage =
      cartsSelectedByPage?.items?.map(el => ({
        product_variant_id: el.product_variant?.id,
        quantity: el.quantity
      })) || [];

    const newPayload = {
      q: payload?.q,
      page_id: payload.page?.page_id,
      items: itemsByPage
    };
    setIsGetVouchersLoading(true);
    handleOpenAddVoucher();
    try {
      const response: any = await getListVoucherValidApi(newPayload);
      if (response.status === 200) {
        if (response?.data?.data) {
          const data: any = response.data.data;
          setListVouchers(data);
        }
      }
    } catch (error) {
    } finally {
      setIsGetVouchersLoading(false);
    }
  };

  const handleRedirect = () => {
    if (detailCart?.variantChecked?.length) {
      const key = `order_detail`;
      sessionStorage.setItem(key, JSON.stringify(detailCart));

      if (listAddress && listAddress.length > 0) {
        history.push(`/products/checkout`);
      } else {
        history.push('/products/address');
      }
    } else {
      setOpenDialogConfirm(true);
    }
  };

  const handleOpenAddVoucher = () => {
    setIsOpenAddVoucher(true);
  };

  const handleCloseDialogAddVoucher = () => {
    setIsOpenAddVoucher(false);
  };

  const handleOpenChangeVariant = (product, page) => {
    setOldVariant(product);
    setPageSelected(page);

    getProductDetail(product?.product_variant?.product_id);
  };

  const handleCloseChangeVariant = () => {
    setIsOpenChangeVariant(false);
  };

  const handleChangePage = (
    event: React.ChangeEvent<HTMLInputElement>,
    page: any
  ) => {
    // Create a Set containing the IDs of the products enabled on the page
    const activatedVariantIds = new Set(
      page?.items
        .filter(
          item =>
            item?.product_variant?.status_product === 'activated' &&
            item?.product_variant?.status_page === 'active' &&
            !!item?.quantity
        )
        .map(item => item?.product_variant?.id)
    );

    // When a page is checked
    if (event.target.checked) {
      const newVariantChecked = [
        // Loại bỏ các sản phẩm không nằm trên trang hiện tại
        ...detailCart.variantChecked.filter(
          variant => !activatedVariantIds.has(variant)
        ),
        // Thêm các IDs sản phẩm được kích hoạt vào mảng
        ...activatedVariantIds
      ];

      dispatch(
        getDetailCart({
          ...detailCart,
          variantChecked: newVariantChecked
        })
      );
    } else {
      // When a page is unchecked, remove the variant IDs from the array
      const newVariantChecked = detailCart.variantChecked.filter(
        variant => !activatedVariantIds.has(variant)
      );

      dispatch(
        getDetailCart({
          ...detailCart,
          variantChecked: newVariantChecked
        })
      );
    }
  };

  const handleChangeVariant = (
    event: React.ChangeEvent<HTMLInputElement>,
    item: any
  ) => {
    if (event.target.checked) {
      dispatch(
        getDetailCart({
          ...detailCart,
          variantChecked: [
            ...detailCart.variantChecked,
            item?.product_variant?.id
          ]
        })
      );
      return;
    }
    dispatch(
      getDetailCart({
        ...detailCart,
        variantChecked: detailCart.variantChecked.filter(
          variant => variant !== item?.product_variant?.id
        )
      })
    );
  };

  const renderLoadingItem = () => {
    return (
      <div className={classes.divWrap} ref={width}>
        <Box sx={{ width: '100%', height: width.current?.clientWidth }}>
          <Skeleton height={width.current?.clientWidth} width="100%" />
        </Box>

        <CardContent className={classes.cardContent}>
          <div className={classes.wrapContent}>
            <div className={classes.secondaryText}>
              <Skeleton width="100%" />
              <Skeleton width="100%" />
            </div>
            <Skeleton width="33%" />
            <Box className={classes.wrapPrice}>
              <Skeleton width="50%" />
              <Skeleton width="30%" />
            </Box>
          </div>
        </CardContent>
      </div>
    );
  };

  const handleQuantityChange = async (amount, page, item) => {
    const itemSelected = page.items.find(
      variant => variant.product_variant.id === item.product_variant.id
    );
    const newQuantity = Number(itemSelected.quantity) + amount;

    if (newQuantity > 0) {
      const res: any = await CRUDCart(
        'patch',
        item?.product_variant?.product_id,
        {
          product_variant_id: item?.product_variant?.id,
          quantity: Math.min(
            newQuantity,
            item?.product_variant?.inventory_quantity
          )
        }
      );
      if (res.status === 200) {
        dispatch(
          getDetailCart({
            ...detailCart,
            listCart: detailCart.listCart.map(pageCart => {
              if (pageCart.page_id === page.page_id) {
                return {
                  ...pageCart,
                  items: pageCart.items.map(variant => {
                    if (
                      variant.product_variant.id === item.product_variant.id
                    ) {
                      return {
                        ...variant,
                        quantity: Math.min(
                          newQuantity,
                          item?.product_variant?.inventory_quantity
                        ),
                        current_price: res.data?.current_price
                      };
                    }
                    return variant;
                  })
                };
              }
              return pageCart;
            })
          })
        );
      }
    } else {
      setVariantSelected({ page, item });
      setOpenDialogConfirmDelete(true);
    }
  };

  const handleDeleteProduct = async (page, item) => {
    try {
      if (!item || !item.product_variant) {
        console.error('Invalid item or product_variant data');
        return;
      }

      const variantId = item.product_variant.id;
      const productId = item.product_variant.product_id;

      const newPage = page.items.filter(
        variant => variant.product_variant.id !== variantId
      );

      const res = await CRUDCart('delete', productId, {
        product_variant_id: variantId
      });

      if (res.status === 200) {
        const updatedListCart = detailCart.listCart
          .map(pageCart => {
            if (pageCart.page_id === page.page_id) {
              return {
                ...pageCart,
                items: newPage
              };
            }
            return pageCart;
          })
          .filter(cart => cart.items && cart.items.length > 0);

        dispatch(
          getDetailCart({
            ...detailCart,
            listCart: updatedListCart,
            variantChecked: detailCart.variantChecked.filter(
              variant => variant !== item.product_variant.id
            ),
            countChildProduct: detailCart.countChildProduct - 1
          })
        );
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    }
  };

  const handleKeyPress = event => {
    const charCode = event.which || event.keyCode;
    const allowedKeys = [8, 9, 37, 38, 39, 40, 46]; // Backspace, Tab, Arrow keys, Delete

    // Kiểm tra xem phím được nhấn có phải là số trên bàn phím chính hoặc numpad, hoặc thuộc các phím đặc biệt không
    if (
      (charCode < 48 || charCode > 57) &&
      (charCode < 96 || charCode > 105) && // Không phải phím số (trên cả bàn phím chính và numpad)
      !allowedKeys.includes(charCode) // Không thuộc các phím đặc biệt
    ) {
      event.preventDefault();
    }
  };

  const fetchCart = async params => {
    try {
      const res = await getListCartApi({
        limit: 10,
        ...params
      });

      if (res.status === 200) {
        const { data }: { data: any } = res;
        if (page === 1) {
          dispatch(replaceListCart(data));
        } else {
          dispatch(getListCart(data));
        }
        setHasMore(data?.length >= 10);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setResetCart(false);
    }
  };

  const funcLoad = () => {
    setPage(prev => prev + 1);
  };

  const handleBlurInput = async (newQuantity, item, page) => {
    try {
      const res = await CRUDCart('patch', item?.product_variant?.product_id, {
        product_variant_id: item?.product_variant?.id,
        quantity: newQuantity
      });
      if (res.status === 200) {
        dispatch(
          getDetailCart({
            ...detailCart,
            listCart: detailCart.listCart.map(pageCart => {
              if (pageCart.page_id === page.page_id) {
                return {
                  ...pageCart,
                  items: pageCart.items.map(variant => {
                    if (
                      variant.product_variant.id === item.product_variant.id
                    ) {
                      return {
                        ...variant,
                        quantity: newQuantity,
                        current_price: res.data?.current_price
                      };
                    }
                    return variant;
                  })
                };
              }
              return pageCart;
            })
          })
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  const listDataAll = detailCart?.listCart?.flatMap(cart => cart.items);

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      dispatch(
        getDetailCart({
          ...detailCart,
          variantChecked: listDataAll
            .filter(
              item =>
                !!item?.quantity &&
                item?.product_variant?.status_product === 'activated' &&
                item?.product_variant?.status_page === 'active'
            )
            .map(item => item.product_variant?.id)
        })
      );
      return;
    }
    dispatch(
      getDetailCart({
        ...detailCart,
        variantChecked: []
      })
    );
  };

  const handleTotalPriceInCart = async listCartSelected => {
    try {
      if (!Array.isArray(listCartSelected) || listCartSelected.length <= 0) {
        return;
      }

      const dataPostApi = listCartSelected.map(cart => ({
        page_id: cart.page_id,
        shop_voucher_id: voucherSelected?.find(el => el.pageId === cart.page_id)
          ?.voucher?.id,
        items: cart.items.map(item => ({
          product_variant_id: item.product_variant.id,
          quantity: item.quantity
        }))
      }));

      const res = await totalPriceInCartApi({
        order_items_attributes: dataPostApi
      });

      if (res.status === 200) {
        setTotalPriceCart(res.data);
        const resVouchers = res.data?.shop_vouchers?.map(
          el => el.shop_voucher_id
        );
        if (voucherSelected?.length > 0) {
          let vouchers = voucherSelected?.filter(el =>
            resVouchers?.includes(el.voucher.id)
          );

          if (vouchers?.length > 0) {
            for (const voucher of vouchers) {
              dispatch(updateListVoucher({ voucher: voucher?.voucher }));
            }
          }
          setVoucherSelected(vouchers);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const renderListCart = page => {
    if (page?.items?.length === 0) {
      return null;
    }

    const voucherType = voucherSelected?.find(el => el.pageId === page.page_id)
      ?.voucher?.discount_type;

    let voucherPrice = '0 đ';

    let voucherAmount = voucherSelected?.find(el => el.pageId === page.page_id)
      ?.voucher.amount;

    voucherPrice =
      voucherType && voucherType === 'fix_amount'
        ? formatCurrencyVietNamDong(voucherAmount)
        : `${voucherAmount}%`;

    return (
      <>
        <Grid
          item
          key={page.page_id}
          container
          sm={12}
          spacing={2}
          className={classes.wrapPage}
        >
          <Grid item container sm={12} spacing={1}>
            <Grid item xs={2}>
              <Box className={classes.wrapCheckbox}>
                <Checkbox
                  inputProps={{ 'aria-label': 'controlled' }}
                  className={classes.checkBox}
                  checked={
                    page?.items.filter(
                      item =>
                        !!item?.quantity &&
                        item?.product_variant?.status_product === 'activated' &&
                        item?.product_variant?.status_page === 'active'
                    ).length > 0 &&
                    page?.items.filter(
                      item =>
                        !!item?.quantity &&
                        item?.product_variant?.status_product === 'activated' &&
                        item?.product_variant?.status_page === 'active'
                    ).length ===
                      detailCart?.variantChecked?.filter(variant =>
                        page.items.find(
                          item =>
                            !!item?.quantity &&
                            item?.product_variant?.id === variant
                        )
                      )?.length
                  }
                  onChange={e => handleChangePage(e, page)}
                />
              </Box>
            </Grid>
            <Grid
              item
              container
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              xs={10}
              marginBottom="15px"
            >
              <Grid item xs={8} display="flex" alignItems="center">
                <CardMedia
                  component="img"
                  src={page?.avatar_url}
                  alt={page.title}
                  className={classes.avatarShop}
                  onClick={() => history.push(`/page/${page?.page_id}/store`)}
                />
                <Tooltip title={page.title}>
                  <Stack>
                    <Typography
                      onClick={() =>
                        history.push(`/page/${page?.page_id}/store`)
                      }
                      fontSize={'24px'}
                      fontWeight={500}
                      sx={{ cursor: 'pointer' }}
                      className={classes.lineClamp}
                    >
                      {page.title}
                    </Typography>
                    {page?.shop_mall ? (
                      <img
                        src={mallShop}
                        alt="mallShop"
                        style={{
                          width: '63px'
                        }}
                      />
                    ) : null}
                  </Stack>
                </Tooltip>
              </Grid>
              <Grid item container direction="row" justifyContent="end" xs={4}>
                {voucherSelected?.find(el => el.pageId === page.page_id)
                  ?.voucher ? (
                  <Box
                    className={classes.discountBox}
                    onClick={() => getVouchers({ page: page })}
                  >
                    -{voucherPrice}
                  </Box>
                ) : (
                  <Typography
                    onClick={() => getVouchers({ page: page })}
                    className={classes.addVoucherText}
                  >
                    Thêm voucher
                  </Typography>
                )}
              </Grid>
            </Grid>
          </Grid>

          <Grid item container sm={12} spacing={2}>
            {page?.items?.map((item, index) => {
              const { product_variant } = item ?? {};

              const hasFlashSale = item?.flash_sales?.status === 'now';
              const hasPriceFlashSale =
                hasFlashSale &&
                Number(product_variant?.price) !== item.current_price;
              const hasOption =
                product_variant?.option1 || product_variant?.option2;
              const isNotActive =
                product_variant?.status_product !== 'activated' ||
                product_variant?.status_page !== 'active';

              return (
                <Grid
                  key={product_variant?.id}
                  item
                  container
                  xs={12}
                  spacing={1}
                  sx={{
                    padding: '5px 0',
                    ...((product_variant?.status_product !== 'activated' ||
                      product_variant?.status_page !== 'active') && {
                      // borderRadius: '10px',
                      marginTop: '5px',
                      bgcolor: theme.palette.mode === 'dark' ? '#333' : '#ccc'
                    })
                  }}
                >
                  <Grid item xs={2}>
                    <Box className={classes.wrapCheckbox}>
                      {isNotActive ? (
                        <Chip
                          label={
                            <span style={{ fontSize: '10px' }}>
                              Không hoạt động
                            </span>
                          }
                        />
                      ) : (
                        <Checkbox
                          disabled={
                            product_variant?.status_product !== 'activated' ||
                            product_variant?.status_page !== 'active'
                          }
                          inputProps={{ 'aria-label': 'controlled' }}
                          className={classes.checkBox}
                          checked={
                            item?.quantity > 0 &&
                            !!detailCart?.variantChecked?.find(
                              variant => variant === product_variant?.id
                            )
                          }
                          onChange={e => handleChangeVariant(e, item)}
                        />
                      )}
                    </Box>
                  </Grid>
                  <Grid item xs={10} container>
                    <Grid
                      item
                      container
                      direction="row"
                      alignItems="start"
                      sm={7}
                    >
                      <Grid
                        item
                        xs={2}
                        sx={{ cursor: 'pointer' }}
                        onClick={() => {
                          history.push(
                            `/product/${product_variant.product_id}/about`
                          );
                        }}
                      >
                        <CardMedia
                          component="img"
                          src={
                            product_variant?.image?.preview_url ||
                            product_variant?.image?.url ||
                            !item?.quantity
                          }
                          className={classes.imageProductVariant}
                          alt={product_variant?.title}
                        />
                      </Grid>
                      <Grid
                        item
                        xs={10}
                        container
                        direction="column"
                        alignContent="start"
                        spacing={1}
                      >
                        <Grid
                          item
                          sx={{ cursor: 'pointer' }}
                          onClick={() => {
                            history.push(
                              `/product/${product_variant.product_id}/about`
                            );
                          }}
                        >
                          <Typography
                            className="max-2-line-text"
                            sx={{
                              textAlign: 'left',
                              fontSize: '16px !important',
                              wordBreak: 'break-all'
                            }}
                          >
                            {product_variant?.title}
                          </Typography>
                        </Grid>
                        <Grid
                          item
                          container
                          direction="row"
                          justifyContent={
                            hasOption && hasFlashSale
                              ? 'space-between'
                              : 'flex-end'
                          }
                          alignItems="center"
                          spacing={2}
                        >
                          {isNotActive ? (
                            <Grid item xs={12}>
                              <Typography fontSize={13} color="error">
                                Sản phẩm này không hoạt động, vui chọn phân loại
                                khác.
                              </Typography>
                            </Grid>
                          ) : (
                            <>
                              {hasOption && (
                                <Grid item>
                                  <Box
                                    onClick={() =>
                                      handleOpenChangeVariant(item, page)
                                    }
                                    className={classes.variantBox}
                                  >
                                    <Box>
                                      <Typography
                                        noWrap
                                        sx={{
                                          fontSize: '14px',
                                          fontWeight: 500,
                                          maxWidth: '60px !important'
                                        }}
                                      >
                                        {product_variant?.option1}
                                        {product_variant?.option1 &&
                                          product_variant?.option2 &&
                                          '/'}
                                        {product_variant?.option2}
                                      </Typography>
                                    </Box>
                                    <KeyboardArrowRightIcon fontSize="small" />
                                  </Box>
                                </Grid>
                              )}
                              <Grid item xs={12}>
                                {item.current_sale_quantity > 0 && (
                                  <Box
                                    sx={{
                                      marginTop: 2,
                                      fontSize: '14px !important',
                                      color: `${buttonColor.newTextColor}`
                                    }}
                                  >{`Còn ${item.current_sale_quantity} sản phẩm`}</Box>
                                )}
                                {hasFlashSale && (
                                  <Box className={classes.boxCountDownFS}>
                                    <CardMedia
                                      alt="Logo flash sale"
                                      sx={{ width: '60px' }}
                                      image={ImageFlashSale}
                                      component="img"
                                    />
                                    <CountDownFlashSale
                                      flashSaleCampaign={item?.flash_sales}
                                    />
                                  </Box>
                                )}
                              </Grid>
                            </>
                          )}
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid
                      item
                      xs={4}
                      sx={{
                        ...((product_variant?.status_product !== 'activated' ||
                          product_variant?.status_page !== 'active') && {
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center'
                        })
                      }}
                    >
                      {isNotActive ? (
                        <Typography
                          style={{
                            textAlign: 'center'
                          }}
                        >
                          {item.quantity}
                        </Typography>
                      ) : (
                        <>
                          {hasPriceFlashSale ||
                          (item?.shop_campaign?.status === 'now' &&
                            Number(product_variant?.price) !==
                              Number(item.current_price)) ? (
                            <Box>
                              <Typography
                                className={classes.textCost}
                                sx={{ textDecoration: 'line-through' }}
                              >
                                {formatCurrencyVietNamDong(
                                  Number(product_variant?.price) *
                                    Number(item.quantity)
                                )}
                              </Typography>
                            </Box>
                          ) : null}
                          <Box className={classes.quantity}>
                            <button style={{ background: '#ffffff' }}>
                              <Box
                                className={classes.wrapQuantity}
                                onClick={() =>
                                  handleQuantityChange(-1, page, item)
                                }
                              >
                                <i className="fa-duotone fa-minus"></i>
                              </Box>
                            </button>
                            <input
                              id={product_variant?.id}
                              type="text"
                              onKeyDown={handleKeyPress}
                              min={1}
                              max={product_variant?.inventory_quantity}
                              value={Number(item.quantity)}
                              className={classes.inputQuantity}
                              onChange={e => {
                                const inputValue = e.target.value;
                                if (/^\d*$/.test(inputValue)) {
                                  dispatch(
                                    getDetailCart({
                                      ...detailCart,
                                      listCart: detailCart.listCart.map(
                                        pageCart => {
                                          if (
                                            pageCart.page_id === page.page_id
                                          ) {
                                            return {
                                              ...pageCart,
                                              items: pageCart.items.map(
                                                variant => {
                                                  if (
                                                    variant.product_variant
                                                      .id ===
                                                    item.product_variant.id
                                                  ) {
                                                    return {
                                                      ...variant,
                                                      quantity: inputValue
                                                        ? Number(inputValue)
                                                        : ''
                                                    };
                                                  }
                                                  return variant;
                                                }
                                              )
                                            };
                                          }
                                          return pageCart;
                                        }
                                      )
                                    })
                                  );
                                }
                              }}
                              onPaste={e => e.preventDefault()}
                              onBlur={e => {
                                const finalValue = e.target.value
                                  ? Math.max(1, Number(e.target.value))
                                  : 1;
                                handleBlurInput(finalValue, item, page);
                                dispatch(
                                  getDetailCart({
                                    ...detailCart,
                                    listCart: detailCart.listCart.map(
                                      pageCart => {
                                        if (pageCart.page_id === page.page_id) {
                                          return {
                                            ...pageCart,
                                            items: pageCart.items.map(
                                              variant => {
                                                if (
                                                  variant.product_variant.id ===
                                                  item.product_variant.id
                                                ) {
                                                  return {
                                                    ...variant,
                                                    quantity: finalValue
                                                  };
                                                }
                                                return variant;
                                              }
                                            )
                                          };
                                        }
                                        return pageCart;
                                      }
                                    )
                                  })
                                );
                              }}
                            />
                            <button style={{ background: '#ffffff' }}>
                              <Box
                                className={classes.wrapQuantity}
                                onClick={() =>
                                  handleQuantityChange(1, page, item)
                                }
                              >
                                <i className="fa-duotone fa-plus"></i>
                              </Box>
                            </button>
                          </Box>
                          <Box>
                            <Typography className={classes.promotionalPrice}>
                              {formatCurrencyVietNamDong(
                                Number(item.current_price) *
                                  Number(item.quantity)
                              )}
                            </Typography>
                          </Box>
                        </>
                      )}
                    </Grid>
                    <Grid
                      item
                      xs={1}
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}
                    >
                      <IconButton
                        aria-label="delete"
                        onClick={() => handleDeleteProduct(page, item)}
                      >
                        <DeleteOutlineIcon />
                      </IconButton>
                    </Grid>
                  </Grid>
                </Grid>
              );
            })}
          </Grid>
        </Grid>
      </>
    );
  };

  return (
    <>
      <div className={classes.rootDiv}>
        <div style={{ margin: '10px 0' }}>
          <Breadcrumbs
            separator={
              <i
                className="fa-solid fa-chevron-right"
                style={{ fontSize: '10px', marginTop: '5px' }}
              ></i>
            }
            aria-label="breadcrumb"
          >
            {breadcrumbs}
          </Breadcrumbs>
        </div>

        <Grid container direction="row" justifyContent="center" spacing={1}>
          <Grid item xs={12} sm={12} md={7}>
            <Box className={classes.wrapBox}>
              <Typography
                sx={{ fontWeight: 700, fontSize: 20, margin: '8px 18px' }}
              >
                Giỏ hàng của bạn
              </Typography>
              {detailCart?.countChildProduct > 0 && (
                <>
                  <Divider sx={{ margin: '20px 0' }} />
                  <Grid container spacing={1}>
                    <Grid item xs={2}>
                      <Box className={classes.wrapCheckbox}>
                        <Checkbox
                          inputProps={{ 'aria-label': 'controlled' }}
                          className={classes.checkBox}
                          checked={Boolean(
                            detailCart?.variantChecked?.length &&
                              detailCart?.variantChecked.length ===
                                listDataAll.filter(
                                  item =>
                                    !!item?.quantity &&
                                    item?.product_variant?.status_product ===
                                      'activated' &&
                                    item?.product_variant?.status_page ===
                                      'active'
                                ).length
                          )}
                          onChange={e => handleSelectAll(e)}
                        />
                      </Box>
                    </Grid>
                    <Grid item xs={8} display="flex" alignItems="center">
                      <Typography
                        className={classes.titleCart}
                        style={{ textAlign: 'left' }}
                      >
                        Chọn tất cả
                      </Typography>
                    </Grid>
                    <Grid
                      item
                      xs={2}
                      display="flex"
                      alignItems="center"
                      justifyContent="end"
                    >
                      <ButtonInherit
                        label="Xoá"
                        style={{ marginRight: '20px' }}
                        color={buttonColor.newTextColor}
                        action={() =>
                          handleDeleteOrInterestProducts('dialogConfirmDelete')
                        }
                      />
                    </Grid>
                  </Grid>
                </>
              )}
              <Divider sx={{ margin: '20px 0' }} />
              <Box
                className="boxScrollStyle"
                sx={{ maxHeight: '500px', overflow: 'auto' }}
              >
                <InfiniteScroll
                  dataLength={detailCart.listCart?.length || 10}
                  next={funcLoad}
                  hasMore={hasMore}
                  loader={Array.from(Array(5)).map((_, index) => (
                    <Skeleton
                      key={index}
                      animation="wave"
                      height={120}
                      width="90%"
                      variant="rectangular"
                      sx={{
                        margin: '30px auto',
                        p: '30px',
                        borderRadius: '6px'
                      }}
                    />
                  ))}
                  scrollThreshold={'85%'}
                  endMessage={
                    detailCart?.listCart?.every(
                      element => element.items.length < 1
                    ) && (
                      <Box height="500px">
                        {renderNoProduct({
                          labelButton: 'Khám phá sản phẩm mới',
                          text: 'Sản phẩm trong giỏ hàng của bạn sẽ hiển thị ở đây.',
                          action: () => {
                            history.push(`/marketplace/home`);
                          }
                        })}
                      </Box>
                    )
                  }
                >
                  <Grid container spacing={3}>
                    {detailCart?.listCart?.length > 0 &&
                    !detailCart?.listCart?.every(
                      element => element.items.length < 1
                    )
                      ? detailCart?.listCart?.map(item => renderListCart(item))
                      : null}
                  </Grid>
                </InfiniteScroll>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} sm={12} md={5}>
            <Box className={classes.wrapBox}>
              <Typography fontWeight={700} fontSize={20} m="8px 0" p="0 18px">
                Tóm tắt đơn hàng
              </Typography>
              <Divider sx={{ margin: '20px 0' }} />
              <Grid
                container
                direction="column"
                alignItems="center"
                justifyContent="center"
                spacing={3}
                sx={{ padding: '0 18px' }}
              >
                <Grid
                  item
                  container
                  xs={12}
                  justifyContent="space-between"
                  alignItems="start"
                >
                  <Grid item xs={8}>
                    Tổng tiền sản phẩm:
                  </Grid>
                  <Grid item container xs={4} justifyContent="end">
                    <Grid item>
                      <Typography>{`${
                        listCartSelected.length
                          ? formatCurrencyVietNamDong(
                              totalPriceCart?.item_cost_total
                            )
                          : '0 ₫'
                      }`}</Typography>
                    </Grid>
                  </Grid>
                </Grid>
                <Grid
                  item
                  container
                  xs={12}
                  justifyContent="space-between"
                  alignItems="start"
                >
                  <Grid item xs={8}>
                    Tổng số tiền giảm trừ/ khuyến mãi:
                  </Grid>
                  <Grid item container xs={4} justifyContent="end">
                    <Grid item>
                      <Typography>{`${
                        listCartSelected.length
                          ? formatCurrencyVietNamDong(
                              totalPriceCart?.discount_total
                            )
                          : '0 ₫'
                      }`}</Typography>
                    </Grid>
                  </Grid>
                </Grid>
                <Grid
                  item
                  container
                  xs={12}
                  justifyContent="space-between"
                  alignItems="start"
                >
                  <Grid item xs={8}>
                    Khuyến mãi của Shop:
                  </Grid>
                  <Grid item container xs={4} justifyContent="end">
                    <Grid item>
                      <Typography>{`${
                        listCartSelected.length
                          ? formatCurrencyVietNamDong(
                              totalPriceCart?.shop_voucher_discount
                            )
                          : '0 ₫'
                      }`}</Typography>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
              <Divider sx={{ margin: '30px 0' }} />
              <Grid
                container
                direction="column"
                alignItems="center"
                justifyContent="center"
                spacing={3}
                sx={{ padding: '0 18px' }}
              >
                <Grid
                  item
                  container
                  xs={12}
                  justifyContent="space-between"
                  alignItems="start"
                >
                  <Grid
                    container
                    item
                    xs={8}
                    justifyContent="start"
                    direction="column"
                  >
                    <Grid item>
                      <Typography sx={{ fontSize: '16px', fontWeight: '600' }}>
                        Số tiền tạm tính:
                      </Typography>
                    </Grid>
                    <Grid item>
                      <Typography className={classes.noteText}>
                        Thuế và phí giao vận sẽ được tính ở bước tiếp theo
                      </Typography>
                    </Grid>
                  </Grid>
                  <Grid item container xs={4} justifyContent="end">
                    <Grid item>
                      <Typography className={classes.finalPrice}>{`${
                        listCartSelected.length
                          ? formatCurrencyVietNamDong(totalPriceCart?.subtotal)
                          : '0 ₫'
                      }`}</Typography>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
              <Grid
                container
                direction="row"
                justifyContent="center"
                sx={{ margin: '30px 0' }}
              >
                <Grid item>
                  <ButtonInherit
                    disabled={
                      totalPriceCart?.subtotal === 0 ||
                      !detailCart?.variantChecked?.length
                    }
                    label={
                      <Typography style={{ fontWeight: 500 }}>
                        Xác nhận đơn hàng
                      </Typography>
                    }
                    style={{
                      height: '48px',
                      backgroundColor: `${buttonColor.newBackgroundColor} !important`,
                      color: '#fff'
                    }}
                    action={handleRedirect}
                  />
                </Grid>
              </Grid>
              <Box sx={{ padding: '0 18px' }}>
                <Typography className={classes.noteText}>
                  Tính sẵn có và giá sản phẩm sẽ được tính ở thời điểm thanh
                  toán đơn hàng, vui lòng xác nhận đơn hàng và chuyển sang bước
                  thanh toán để nhận được những ưu đãi lớn nhất.
                </Typography>
              </Box>
              <Box sx={{ marginTop: '90px', padding: '0 18px' }}>
                <Typography className={classes.noteText}>
                  Hiện chúng tôi áp dụng các phương thức thanh toán trực tiếp
                  sau khi nhận hàng (COD), với phương thức thanh toán trực
                  tuyến, chúng tôi đã kết nối với các đơn vị VTCPay, VNPay.
                  Chúng tôi hy vọng, với sự ủng hộ của người tiêu dùng, chúng
                  tôi sẽ tiếp tục mở rộng các phương thức thanh toán nhằm đem
                  lại nhiều hơn nữa lợi ích cho người tiêu dùng.
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Box className={classes.wrapContent} sx={{ border: 'none' }}>
          <Box sx={{ margin: '30px 0 !important', textAlign: 'center' }}>
            <Typography
              sx={{
                fontSize: '24px',
                fontWeight: 600,
                textTransform: 'uppercase'
              }}
            >
              Khám phá sở thích của bạn
            </Typography>
          </Box>
          <SocialInfinityScroll
            firstLoad={true}
            // infoRequest={product?.info?.id}
            renderItem={(product: any) => renderCardProduct(product)}
            typeLoadMore="offset"
            offset={offset}
            setOffset={setOffset}
            apiGetData={getProductApi}
            params={{
              without_page_management: true,
              in_stock: true
            }}
            limit={10}
            loaderLength={5}
            xs={6}
            sm={4}
            md={3}
            lg={2.4}
            xl={2.4}
            scrollThreshold={0.4}
            styleRoot={{
              boxSizing: 'border-box',
              backgroundColor: 'transparent',
              boxShadow: 'unset !important',
              border: 'unset',
              padding: '0 13px'
            }}
            loader={renderLoadingItem()}
          />
        </Box>
      </div>
      {openDialogConfirmDelete && (
        <DialogConfirmDelete
          open={openDialogConfirmDelete}
          handleClose={() => setOpenDialogConfirmDelete(false)}
          action={() => {
            handleDeleteProduct(variantSelected?.page, variantSelected?.item);
            setOpenDialogConfirmDelete(false);
          }}
          title="Bạn chắc chắn muốn bỏ sản phẩm này?"
          text={`${variantSelected?.item?.product_variant?.title}`}
          labelButton="Xóa"
        />
      )}
      {isOpenAddVoucher && (
        <DialogAddVoucher
          open={isOpenAddVoucher}
          loading={isGetVouchersLoading}
          vouchers={listVouchers}
          setListVouchers={setListVouchers}
          page={pageSelected}
          voucherSelected={voucherSelected}
          getVouchers={getVouchers}
          setVoucherSelected={setVoucherSelected}
          handleClose={handleCloseDialogAddVoucher}
          setTotalPriceCart={setTotalPriceCart}
          listCartSelected={listCartSelected}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
        />
      )}
      {isOpenChangeVariant && (
        <DialogChangeVariant
          open={isOpenChangeVariant}
          page={page}
          pageSelected={pageSelected}
          oldVariant={oldVariant}
          productInfo={productSelected}
          handleClose={handleCloseChangeVariant}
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
    </>
  );
}
