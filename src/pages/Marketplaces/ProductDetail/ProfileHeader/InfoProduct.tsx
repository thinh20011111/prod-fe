import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Divider,
  Grid,
  Rating,
  Skeleton,
  Tooltip,
  Typography
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { union } from 'lodash';
import moment from 'moment';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useParams } from 'react-router-dom';
import {
  createRoomChatPage,
  getSubscriptionRoom
} from 'src/apis/socialChat.apis';
import {
  CRUDCart,
  getListReportCategories,
  getTotalProductInCarts,
  getVariantPrice
} from 'src/apis/socialMarketplace.api';
import noti from 'src/assets/images/Noti.svg';
import { convertISO8086toLDate } from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import {
  default as DialogConfirmClose,
  default as DialogConfirmRegister,
  default as DialogWarningQuantity
} from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogPayment from 'src/components/Dialog/DialogPayment';
import DialogPaymentDetail from 'src/components/Dialog/DialogPaymentDetail';
import DialogReport from 'src/components/Dialog/DialogReport';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import { discountData } from 'src/constants/common';
import { buttonColor } from 'src/constants/styles';
import { formatCurrencyVietNamDong } from 'src/helpers/convertNumberToMoney';
import { convertDiscountMoney } from 'src/helpers/string';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';
import {
  getCountChildProduct,
  getDetailCart
} from 'src/store/action/socialProductAction';
import freeshipIcon from '../../../../assets/images/marketPlace/freeship.png';
import mallBack from '../../../../assets/images/marketPlace/mallBack.png';
import mallShield from '../../../../assets/images/marketPlace/mallShield.png';
import mallShopTag from '../../../../assets/images/marketPlace/mallShop.png';
import mallTruck from '../../../../assets/images/marketPlace/mallTruck.png';
import CountDownFlashSale from '../../MarketplaceCenter/CountDownFlashSale';
import DialogSizeConversionTable from '../../MarketplaceCenter/MarketplaceShop/MarketSizeChart/DialogSizeConversionTable';
import ImageFlashSale from 'src/assets/images/marketPlace/flashSale.png';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      header_profile_detail: {
        [theme.breakpoints.up('xl')]: {
          width: '100%'
        },
        [theme.breakpoints.down('xl')]: {
          width: '95%',
          maxWidth: 960
        },
        padding: 10
      },
      grid: {
        height: '100%'
      },
      gridFlex: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      },
      divider: {
        margin: '20px 0px -10px 0px'
      },
      divFlexOptionAction: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: '100%'
      },
      titleProduct: {
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        wordBreak: 'break-word'
      },
      wrapInfo: {
        display: 'flex',
        marginTop: '10px',
        justifyContent: 'space-between'
      },
      wrapRating: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontWeight: '600 !important',
        padding: '0 15px',
        '&:first-child': {
          padding: '0px 15px 0px 0px'
        }
      },
      priceBox: {
        width: '100%',
        padding: '5px 20px',
        flexWrap: 'wrap',
        backgroundColor: theme.palette.mode === 'dark' ? '#303030' : '#fafafa',
        display: 'flex',
        gap: '25px',
        alignItems: 'center'
      },
      textPrice: {
        fontSize: '24px !important',
        fontWeight: '600 !important',
        color: 'rgb(255, 134, 20)'
      },
      wrapLabelOption: {
        display: 'flex',
        flexDirection: 'column',
        marginTop: '10px'
      },
      wrapLabel: {
        display: 'flex',
        flexWrap: 'wrap',
        margin: '10px 0px',
        alignItems: 'center'
      },
      option: {
        margin: '0px 8px 8px 0px',
        padding: '4px 12px',
        borderRadius: '5px',
        '&:hover': {
          cursor: 'pointer'
        }
      },
      label: {
        width: '200px'
      },
      discount: {
        maxWidth: '220px'
      },
      discountItem: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#fb380c',
        backgroundColor: '#ffc18f',
        textTransform: 'uppercase',
        padding: '3px 5px',
        fontSize: '13px',
        fontWeight: 600,
        borderRadius: '3px'
      },
      wrapQuantity: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '8px 9px',
        border: theme.palette.border.light,
        '&:hover': {
          cursor: 'pointer'
        }
      },
      quantity: {
        borderRadius: '5px',
        margin: '0px 5px',
        display: 'flex'
      },
      wrapAction: {
        // display: 'flex',
        // gap: '10px',
        marginTop: '10px',
        // flexDirection: 'row',
        // justifyContent: 'center',
        width: '100%'
      },
      valueRating: {
        color: 'rgb(255, 134, 20)',
        marginRight: '5px !important',
        fontSize: '17px !important',
        fontWeight: '600 !important'
      },
      valueSold: {
        marginRight: '5px !important',
        fontSize: '17px !important',
        fontWeight: '600  !important'
      },
      wrapSecondMallBanner: {
        display: 'flex',
        gap: '5px',
        alignItems: 'center'
      },
      wrapSecondMallBannerContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '5px',
        marginTop: '10px',
        padding: '10px 0'
      },
      productTitle: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: '15px'
      },
      productFlashSale: {
        marginTop: '10px',
        height: '40px',
        display: 'flex',
        borderRadius: '3px',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        backgroundColor: '#ffa023',
        padding: '0px 10px',
        position: 'relative'
      },
      quantityNotSale: {
        maxWidth: '200px',
        marginLeft: '5px !important',
        fontSize: '14px !important'
      },
      quantitySale: {
        marginLeft: '5px !important',
        fontSize: '14px !important',
        color: buttonColor.newTextColor
      }
    }),
  { index: 1 }
);

export default function InfoProduct(props) {
  const {
    type,
    handleCloseQuickLook,
    productInfo,
    setOpenDialogShareToGroup,
    setOpenDialogShareToFriend,
    handleJoinProduct,
    setOpenDialogShare,
    setShareTo,
    setOpenSnackbar,
    setNoti,
    handlePaymentProduct,
    isFollowProduct,
    saveVoucher,
    listVouchers,
    listShippingVouchers,
    detailPage,
    listMedia,
    setMediaSelected,
    setResetCart
  } = props;

  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const theme: any = useTheme();

  const detailCart = useSelector(
    (state: any) => state.productReducer?.detailCart
  );

  const refMedia: any = React.useRef();

  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [openDialogConfirmRegister, setOpenDialogConfirmRegister] =
    useState<any>(false);
  const [openDialogClose, setOpenDialogClose] = useState<any>(false);
  const [openDialogWarningQuantity, setOpenDialogWarningQuantity] =
    useState<any>(false);
  const [openDialogPaymentDetail, setOpenDialogPaymentDetail] =
    useState<any>(false);
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );
  const [exchangeSelected, setExchangeSelected] = React.useState<any>(
    discountData[0]
  );
  const [labelSelected, setLabelSelected] = React.useState<any>([]);
  const [indexVariantSelect, setIndexVariantSelect] = useState<number>(-1);
  const [quantity, setQuantity] = React.useState<any>(1);
  const [openDialogReport, setOpenDialogReport] = React.useState(false);
  const [listReport, setListReport] = React.useState<any>([]);
  const [openDialogSizeTable, setOpenDialogSizeTable] = React.useState(false);
  const [hasFlashSale, setHasFlashSale] = React.useState(false);
  const [priceInfo, setPriceInfo] = React.useState({} as any);

  const pageInfo = productInfo?.page;
  const hostProduct = productInfo?.product_relationships?.host_product;

  React.useEffect(() => {
    if (productInfo?.id && listMedia?.length > 0) {
      setMediaSelected(listMedia[0]);
    }
  }, [productInfo?.id]);

  const fetchTotalPrice = async (variant, quantity) => {
    const res = await getVariantPrice(variant.id, { quantity: quantity });
    setPriceInfo(res.data);
  };
  React.useEffect(() => {
    const variant =
      productInfo?.product_variants?.[indexVariantSelect - 1] ||
      productInfo?.product_variants?.[0];
    if (quantity && variant) {
      fetchTotalPrice(variant, quantity);
    }
  }, [quantity, indexVariantSelect]);

  React.useEffect(() => {
    //Find quantity item selected
    const quantity = labelSelected.reduce((cur, el) => {
      if (el.value) return ++cur;
      else return cur;
    }, 0);

    //Find index product variant when select all option
    if (quantity === productInfo.product_options?.length) {
      let index = 1;
      labelSelected.forEach(el => {
        index *= el.indexOptionSelected + 1;
      });
      setIndexVariantSelect(index);
    } else setIndexVariantSelect(-1);
  }, [labelSelected, productInfo]);

  const listOtherAction = [
    [
      {
        id: 'copy_link',
        label: 'Link liên kết',
        icon: 'fa-solid fa-link',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        action: () => {
          let currentLink = window.location.href;
          navigator.clipboard.writeText(currentLink);
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message: 'Đã sao chép liên kết'
          });
        }
      },
      {
        id: 'share_feed',
        label: 'Chia sẻ lên Bảng tin',
        icon: 'fa-light fa-pen-to-square',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        action: () => setOpenDialogShare(true)
      },
      {
        id: 'share_to_group',
        label: 'Chia sẻ lên nhóm',
        icon: 'fa-light fa-users',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        action: () => {
          setShareTo('group');
          setOpenDialogShareToGroup(true);
        }
      },
      {
        id: 'share_to_friend',
        label: 'Chia sẻ lên trang cá nhân của bạn bè',
        icon: 'fa-light fa-user-group',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
        },
        action: () => {
          setShareTo('friend');
          setOpenDialogShareToFriend(true);
        }
      }
    ]
  ];

  const renderPrice = (minPrice, maxPrice) => {
    if (minPrice === maxPrice) {
      return formatCurrencyVietNamDong(minPrice);
    } else {
      return `${formatCurrencyVietNamDong(
        minPrice
      )} - ${formatCurrencyVietNamDong(maxPrice)}`;
    }
  };

  const handleAddToCart = async (id: any, quantity: any, type: any) => {
    try {
      let data = {
        product_variant_id: id,
        quantity: quantity
      };
      let response = await CRUDCart('post', null, data);
      if (response.status === 200) {
        const res: any = await getTotalProductInCarts();
        if (res.status === 200) {
          if (type === 'buy_now') {
            dispatch(
              getDetailCart({
                ...detailCart,
                countChildProduct: res.data?.count_products || 0,
                variantChecked: union(detailCart.variantChecked, [id])
              })
            );
            history.push('/products/cart');
          } else {
            dispatch(getCountChildProduct(res.data?.count_products || 0));
            setNoti({
              code: 200,
              message: 'Sản phẩm đã được thêm vào Giỏ hàng'
            });
            setOpenSnackbar(true);
          }
        }
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message:
          error.response?.data?.error ||
          'Không thể thêm số lượng hàng đã chọn vào giỏ vì sẽ vượt quá giới hạn mua hàng của bạn '
      });
      setOpenSnackbar(true);
    }
  };

  const handleCreateChatPage = async (data: any) => {
    let response = await createRoomChatPage({ prid: data });

    if (response.status === 200) {
      const roomId = response.data.discussion?._id;

      const res = await getSubscriptionRoom(roomId);
      dispatch(selectedUserBoxChat(res.data.subscription));
    }
  };

  const getListReport = async () => {
    let response = await getListReportCategories({ product: true });

    if (response.status === 200) {
      setListReport(response.data);
    }
  };

  const getMaxQuantity = (value, productInfo, childProduct, sumQuantity) => {
    const maxInventory = productInfo.product_options?.length
      ? childProduct?.inventory_quantity || sumQuantity
      : productInfo.product_variants[0]?.inventory_quantity;

    return Math.min(value, maxInventory);
  };

  const getSelectedOptionValue = (labelSelected, position) => {
    return labelSelected?.find(op => op.position === position)?.value;
  };

  const getDisabledOptions = (variants, selectedOptionValue, optionKey) => {
    return variants?.reduce((result, variant) => {
      if (
        variant[optionKey] === selectedOptionValue &&
        variant.inventory_quantity === 0
      ) {
        result.push(variant[optionKey === 'option1' ? 'option2' : 'option1']);
      }
      return result;
    }, []);
  };

  const getImageOption = option =>
    listMedia?.find(item => item?.option1 === option)?.image?.preview_url;

  const renderLabelOption = (item: any, indexParent: number) => {
    const variants = productInfo?.product_variants;
    const optionsLength = productInfo?.product_options?.length;

    const selectedOptionValue1 = getSelectedOptionValue(labelSelected, '1');
    const disableOption2 = getDisabledOptions(
      variants,
      selectedOptionValue1,
      'option1'
    );

    const selectedOptionValue2 = getSelectedOptionValue(labelSelected, '2');
    const disableOption1 = getDisabledOptions(
      variants,
      selectedOptionValue2,
      'option2'
    );
    return (
      <Box key={item?.id} sx={{ display: 'flex' }}>
        <Box>
          <Typography className={classes.label} sx={{ marginTop: '10px' }}>
            {item?.name}:
          </Typography>
        </Box>
        <Box className={classes.wrapLabel}>
          {item?.values?.length
            ? item?.values?.map((el: any, index: number) => {
                const allDisabled1 =
                  indexParent === 0 && optionsLength > 1
                    ? variants
                        .filter(variant => variant.option2 === el)
                        .reduce(
                          (result, val) => (result += val.inventory_quantity),
                          0
                        )
                    : null;
                const allDisabled2 =
                  indexParent === 1 && optionsLength > 1
                    ? variants
                        .filter(variant => variant?.option1 === el)
                        .reduce(
                          (result, val) => (result += val.inventory_quantity),
                          0
                        )
                    : null;
                const disableLabel =
                  optionsLength === 1
                    ? variants?.find(val => val?.option1 === el)
                        ?.inventory_quantity === 0
                    : false;

                const disable =
                  disableLabel ||
                  disableOption1.includes(el) ||
                  disableOption2.includes(el) ||
                  allDisabled1 === 0 ||
                  allDisabled2 === 0;

                return (
                  <Box
                    key={index}
                    className={classes.option}
                    sx={{
                      border: Boolean(
                        labelSelected?.find(op => op.value === el)
                      )
                        ? '1px solid rgb(255, 134, 20)'
                        : theme.palette.border.light,
                      '&:hover': {
                        cursor: disable ? 'no-drop' : 'pointer',
                        border: disable ? '' : '1px solid rgb(255, 134, 20)',
                        '& .MuiTypography-root': {
                          color: disable ? '' : 'rgb(255, 134, 20)'
                        }
                      }
                    }}
                    onClick={() => {
                      if (disable) {
                        return;
                      }
                      if (
                        labelSelected?.length &&
                        Boolean(
                          labelSelected?.find(
                            op => op.position === item.position
                          )
                        )
                      ) {
                        setLabelSelected(prev =>
                          prev.map(option =>
                            option.position === item?.position
                              ? {
                                  indexOptionSelected: index,
                                  label: item.name,
                                  value: option.value === el ? '' : el,
                                  position: item.position
                                }
                              : option
                          )
                        );
                      } else {
                        setLabelSelected(prev => [
                          ...prev,
                          {
                            indexOptionSelected: index,
                            label: item.name,
                            value: el,
                            position: item.position
                          }
                        ]);
                      }
                      setQuantity(() => 1);
                      listMedia.forEach(e => {
                        if (e.option1 === el) {
                          if (e.image?.url || e.image?.preview_url) {
                            setMediaSelected(e);
                          } else {
                            if (listMedia?.length > 0) {
                              setMediaSelected(listMedia[0]);
                            }
                          }
                        }
                      });
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: disable
                          ? theme.palette.mode === 'dark'
                            ? 'rgba(255,255,255,.26)'
                            : 'rgba(0,0,0,.26)'
                          : Boolean(labelSelected?.find(op => op.value === el))
                          ? 'rgb(255, 134, 20)'
                          : 'text.primary'
                      }}
                    >
                      {item.position === '1' && (
                        <CardMedia
                          component="img"
                          src={getImageOption(el)}
                          alt="image_option"
                          sx={{ width: '28px', height: '36px' }}
                        />
                      )}
                      <Typography>{el}</Typography>
                    </Box>
                  </Box>
                );
              })
            : null}
        </Box>
      </Box>
    );
  };

  const renderCardVoucher = voucher => {
    let compareSaveTime;
    let isTodayAfterCompareDate;
    const now = moment();
    if (voucher?.start_save_time) {
      compareSaveTime = moment(voucher.start_save_time);
      isTodayAfterCompareDate = now.isAfter(compareSaveTime);
    }
    return (
      <Grid item xs={12} sm={12} md={12} lg={6} xl={6}>
        <Card
          sx={{
            minWidth: '200px',
            display: 'flex',
            border: '.0625rem dashed #F8D0D3',
            borderLeft: 'none',
            marginBottom: '15px',
            backgroundColor:
              theme.palette.mode === 'light' ? '#FFF4F4' : '#515354',
            borderRadius: '4px',
            boxShadow: '.125rem .125rem .3125rem rgba(0,0,0,.07)',
            background:
              'linear-gradient(180deg,transparent calc(0.25rem * 2),#f8e9d0 0) 0 .0625rem /.0625rem calc(0.25rem * 2 + 0.125rem) repeat-y,radial-gradient(circle at 0 0.25rem,transparent 0,transparent calc(0.25rem - .0625rem),#F8D0D3 0,#F8D0D3 .25rem,#FFF4F4 0) 0 .0625rem /100% calc(0.25rem * 2 + 0.125rem) repeat-y'
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '70%'
            }}
          >
            <CardContent
              sx={{
                flex: '1 0 auto',
                width: '100%',

                padding:
                  voucher.applicable_products === 'specific_products'
                    ? '10px'
                    : '20px 10px',
                borderRight: '.0625rem dashed #F8D0D3'
              }}
            >
              <Typography
                fontSize={12}
                color="rgb(255, 134, 20)"
                fontWeight={500}
                sx={{
                  padding:
                    voucher.applicable_products === 'specific_products'
                      ? ' 0'
                      : '6px 0'
                }}
              >
                Giảm{' '}
                {voucher.discount_type === 'fix_amount'
                  ? convertDiscountMoney(voucher.amount)
                  : `${voucher.amount}%`}
              </Typography>
              <Typography
                // className={classes.lineClamp}
                color="rgb(255, 134, 20)"
                fontSize={12}
              >
                Đơn Tối Thiểu{' '}
                {convertDiscountMoney(voucher?.minimum_basket_price)}{' '}
                {voucher?.maximum_discount_price
                  ? `Giảm tối đa ${voucher?.maximum_discount_price}`
                  : null}
              </Typography>
              {voucher.applicable_products === 'specific_products' ? (
                <Typography
                  color="rgb(255, 134, 20)"
                  fontSize={11}
                  sx={{
                    border: '1px solid rgb(255, 134, 20)',
                    borderRadius: '2px',
                    padding: '0 2px',
                    marginBottom: '4px',
                    width: 'fit-content'
                  }}
                >
                  Sản phẩm nhất định
                </Typography>
              ) : null}
              {/* <LinearProgress
                variant="determinate"
                value={(voucher?.used_count / voucher?.usage_quantity) * 100}
                color="error"
              /> */}
              <Typography
                fontSize={12}
                color="rgba(0,0,0,.54)"
                // className={classes.lineClamp}
              >
                Đã dùng{' '}
                {(
                  (voucher?.used_count / voucher?.usage_quantity) *
                  100
                ).toFixed(0)}
                %, <span>HSD: {convertISO8086toLDate(voucher?.end_time)}</span>
              </Typography>
            </CardContent>
          </Box>
          <Box
            sx={{
              width: '30%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            {!voucher?.voucher_relationships?.saved_voucher &&
            isTodayAfterCompareDate !== undefined ? (
              <ButtonInherit
                label="Lưu"
                disabled={!isTodayAfterCompareDate}
                color="rgb(255, 134, 20)"
                style={{
                  marginRight: 'unset !important'
                }}
                styleHover={{ backgroundColor: 'rgb(255, 134, 20)' }}
                action={() => saveVoucher({ voucher_code: voucher.code })}
              />
            ) : (
              <Box onClick={() => {}}>
                <Typography
                  fontSize={11}
                  color="rgb(255, 134, 20)"
                  sx={{ cursor: 'pointer' }}
                >
                  Dùng Ngay
                </Typography>
              </Box>
            )}
          </Box>
        </Card>
      </Grid>
    );
  };

  const sumQuantity = productInfo?.product_variants?.reduce(
    (accumulator, currentValue) =>
      accumulator + currentValue?.inventory_quantity,
    0
  );

  // hiển thị thứ tự ưu tiên sale_quantity => campaign_quantity => inventory_quantity
  // const variant = productInfo?.product_variants?.[0];
  // const priorityQuantity =
  //   variant?.sale_quantity && variant.sale_quantity !== 0
  //     ? variant.sale_quantity
  //     : variant?.campaign_quantity && variant.campaign_quantity !== 0
  //     ? variant.campaign_quantity
  //     : variant?.inventory_quantity && variant.inventory_quantity !== 0
  //     ? variant.inventory_quantity
  //     : 0;

  // eslint-disable-next-line react-hooks/rules-of-hooks
  React.useEffect(() => {
    if (
      (productInfo?.flash_sales?.id &&
        productInfo?.flash_sales?.status === 'now') ||
      (productInfo?.shop_campaigns?.id &&
        productInfo?.shop_campaigns?.status === 'now')
    ) {
      setHasFlashSale(true);
    } else {
      setHasFlashSale(false);
    }
  }, [JSON.stringify(productInfo)]);

  const childProduct: any = productInfo?.product_variants?.find(item =>
    item?.option2
      ? (item?.option1 === labelSelected[0]?.value &&
          item?.option2 === labelSelected[1]?.value) ||
        (item?.option1 === labelSelected[1]?.value &&
          item?.option2 === labelSelected[0]?.value)
      : item?.option1
      ? item?.option1 === labelSelected[0]?.value
      : item
  );

  // Sau có thể để acc thành 1 obj 2 phần tử sale quantity và campaign quantity
  const totalSaleQuantityVariant = () => {
    return productInfo.product_variants?.reduce(
      (acc, curr) => acc + curr?.sale_quantity,
      0
    );
  };

  const totalCampaignQuantityVariant = () => {
    return productInfo.product_variants?.reduce(
      (acc, curr) => acc + curr?.campaign_quantity,
      0
    );
  };


  const isShowFlashSaleNow =
    productInfo?.flash_sales && productInfo?.flash_sales?.status === 'now';

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const percentDiscount = productInfo?.max_discount_percent;

  const handleBuyNow = () => {
    addToCart('buy_now');
    if (type === 'QUICK_LOOK') {
      handleCloseQuickLook();
    }
  };

  const addToCart = type => {
    if (sumQuantity === 0) return;

    setResetCart && setResetCart(prev => !prev);

    const items = detailCart?.listCart?.flatMap(cart => cart.items);
    const selectedVariantId = childProduct?.id;
    const existingItem = items?.find(
      item => item?.product_variant?.id === selectedVariantId
    );

    if (productInfo?.product_options?.length) {
      if (
        labelSelected?.length === productInfo?.product_options?.length &&
        childProduct?.id
      ) {
        if (!existingItem) {
          handleAddToCart(selectedVariantId, quantity, type);
        } else {
          const newQuantity = existingItem.quantity + quantity;
          const inventoryQuantity =
            existingItem.product_variant.inventory_quantity ||
            productInfo?.product_variants[0]?.inventory_quantity;
          if (newQuantity > inventoryQuantity) {
            setOpenDialogWarningQuantity(true);
          } else {
            handleAddToCart(selectedVariantId, quantity, type);
          }
        }
      } else {
        setNoti({
          code: 400,
          message: 'Vui lòng chọn phân loại hàng'
        });
        setOpenSnackbar(true);
      }
    } else {
      handleAddToCart(productInfo?.product_variants[0]?.id, quantity, type);
    }
  };

  // const renderCombo = () => {
  //   //lọc ra các tier trong object
  //   var tierData = _.pickBy(productInfo?.bundle_deal, (value, key) =>
  //     key.startsWith('tier_')
  //   );
  //   //chuyển thành mảng
  //   var arrTier = _.values(tierData);
  //   return (
  //     <Box
  //       style={{
  //         display: 'flex',
  //         alignItems: 'center',
  //         flexWrap: 'wrap'
  //       }}
  //     >
  //       {arrTier.map((tier, index) => {
  //         if (tier?.length < 2) {
  //           return null;
  //         }
  //         return (
  //           <Box
  //             style={{
  //               padding: '5px 10px',
  //               border: '2px solid',
  //               borderColor: buttonColor.backgroundColor,
  //               margin: '0px 10px 20px'
  //             }}
  //           >
  //             <Typography color={buttonColor.backgroundColor}>
  //               {`Mua ${tier[0]} & ${
  //                 productInfo?.bundle_deal?.bundle_deal_type === 'bundle_price'
  //                   ? 'với giá'
  //                   : 'giảm'
  //               } ${tier[1]}${
  //                 productInfo?.bundle_deal?.bundle_deal_type ===
  //                 'percentage_off'
  //                   ? '%'
  //                   : 'đ'
  //               } `}
  //             </Typography>
  //           </Box>
  //         );
  //       })}
  //     </Box>
  //   );
  // };

  return (
    <>
      <Box className={classes.productTitle}>
        <Box>
          {!!productInfo?.id ? (
            <Tooltip title={productInfo?.title}>
              <Typography
                fontSize={22}
                fontWeight={700}
                className={classes.titleProduct}
              >
                {productInfo?.page?.shop_mall && (
                  <img
                    src={mallShopTag}
                    alt=""
                    style={{ height: '20px', marginRight: '10px' }}
                  />
                )}
                {productInfo?.title}
              </Typography>
            </Tooltip>
          ) : (
            <Skeleton width="50%" />
          )}
        </Box>

        {type === 'PRODUCT_DETAIL' &&
          productInfo?.page_relationships?.role !== 'admin' && (
            <Box>
              <ButtonCustom
                disabled={detailPage?.status === 'pending'}
                label={'Tố cáo'}
                style={{
                  backgroundColor:
                    theme.palette.mode === 'dark' ? '#4b4b4b' : '#e4e6eb',
                  color: theme.palette.mode === 'dark' ? '#e4e6eb' : '#050505',
                  width: '70px',
                  fontSize: '14px',
                  marginTop: '5px',
                  height: '30px'
                }}
                action={() => {
                  setOpenDialogReport(true);
                  getListReport();
                }}
              />
            </Box>
          )}
      </Box>

      <Box className={classes.wrapInfo}>
        <Box sx={{ display: 'flex' }}>
          <Box className={classes.wrapRating}>
            <Typography className={classes.valueRating}>
              {productInfo?.rating}
            </Typography>
            <Rating
              value={Number(productInfo?.rating)}
              size="small"
              readOnly
              precision={0.5}
            />
          </Box>
          <Divider orientation="vertical" flexItem />
          <Box className={classes.wrapRating}>
            <Typography className={classes.valueSold}>
              {productInfo?.sold}
            </Typography>{' '}
            {' Đã Bán'}
          </Box>
          <Divider orientation="vertical" flexItem />
          <Box className={classes.wrapRating}>
            <Typography
              sx={{
                fontWeight: '600',
                marginRight: '5px',
                fontSize: '17px'
              }}
            >
              {productInfo?.rating_count}
            </Typography>{' '}
            {' Đánh Giá'}
          </Box>
        </Box>
      </Box>
      {!productInfo?.id ? (
        <Skeleton
          variant="rectangular"
          animation="wave"
          width="100%"
          height={refMedia.current?.clientWidth / 2}
        />
      ) : null}

      <Box className={classes.priceBox} style={{ margin: '15px 0' }}>
        <Typography component={'span'} className={classes.textPrice}>
          {labelSelected.length ? (
            <p>{formatCurrencyVietNamDong(priceInfo.price)}</p>
          ) : (
            <>{renderPrice(priceInfo.current_price, priceInfo.current_price)}</>
          )}
        </Typography>

        {hasFlashSale &&
        percentDiscount &&
        totalSaleQuantityVariant() > 0 &&
        priceInfo.current_price < priceInfo.price ? (
          <>
            <Typography
              component={'span'}
              sx={{
                fontSize: '20px !important',
                fontWeight: '500 !important',
                color: '#929292',
                textDecoration: 'line-through',
                marginTop: '5px'
              }}
            >
              {renderPrice(productInfo?.min_price, productInfo?.max_price)}
            </Typography>
            <Box
              sx={{
                background: buttonColor.newBackgroundColor,
                padding: '0 5px',
                borderRadius: '3px',
                marginTop: '8px'
              }}
            >
              <Typography color={'#fff'} fontSize={14}>
                {`${percentDiscount}% GIẢM`}
              </Typography>
            </Box>
          </>
        ) : null}

        {priceInfo.current_price < priceInfo.price &&
        totalCampaignQuantityVariant() ? (
          <>
            <Typography
              component={'span'}
              sx={{
                fontSize: '20px !important',
                fontWeight: '500 !important',
                color: '#929292',
                textDecoration: 'line-through',
                marginTop: '5px'
              }}
            >
              {renderPrice(priceInfo.price, priceInfo.price)}
            </Typography>
          </>
        ) : null}

        {/* {product?.flash_sales?.status === 'upcoming' && (
                      <Box
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          flexBasis: '100%',
                          cursor: 'pointer'
                        }}
                        onClick={() => history.push('/marketplace/flash_sale')}
                      >
                        <img
                          src={ImageTextFlashSale}
                          alt="flash_sale"
                          style={{
                            width: '110px',
                            objectFit: 'contain'
                          }}
                        />

                        <Typography
                          sx={{
                            margin: '0 15px',
                            fontSize: '22px',
                            color: '#555'
                          }}
                        >{`Bắt đầu sau ${moment(
                          product?.flash_sales?.campaign?.start_date
                        ).format('HH:mm, DD [Th]MM')}`}</Typography>

                        <i className="fa-solid fa-angle-right"></i>
                      </Box>
                    )} */}
      </Box>
      {isShowFlashSaleNow && (
        <Box className={classes.productFlashSale}>
          <Box>
            <CardMedia
              alt="Logo flash sale"
              sx={{ width: '90px' }}
              image={ImageFlashSale}
              component="img"
            />
          </Box>
          <Box
            style={{
              display: 'flex',
              flexDirection: 'row',
              gap: '10px',
              alignItems: 'center'
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                cursor: 'pointer',
                color: 'white',
                fontSize: '12px'
              }}
            >
              Left today
            </Typography>
            <CountDownFlashSale flashSaleCampaign={productInfo.flash_sales} />
          </Box>
        </Box>
      )}

      {/* {(priceInfo.flash_sale_id || priceInfo.campaign_id) &&
      priceInfo.current_price == priceInfo.price ? (
        <Typography p={1} color={buttonColor.newTextColor} fontSize={14}>
          Đã bán hết toàn bộ sản phẩm đăng ký áp dụng khuyến mãi. Hiện tại bạn
          có thể mua sản phẩm với giá gốc.
        </Typography>
      ) : null} */}

      <Box className={classes.wrapLabelOption}>
        {/* {product?.bundle_deal && (
                      <Box
                        className={classes.wrapLabel}
                        style={{
                          flexWrap: 'nowrap',
                          alignItems: 'flex-start'
                        }}
                      >
                        <Typography className={classes.label}>
                          Combo khuyến mãi:{' '}
                        </Typography>
                        {renderCombo()}
                      </Box>
                    )} */}
        {listVouchers && listVouchers.length > 0 ? (
          <Box className={classes.wrapLabel}>
            <Typography className={classes.label}>
              Mã giảm giá của shop:
            </Typography>
            <Box className={classes.discount}>
              <Grid
                container
                direction="row"
                justifyContent="start"
                alignItems="center"
                spacing={1}
              >
                {listVouchers.map(el => (
                  <Grid item key={el.id}>
                    <div className={classes.discountItem}>
                      <p>
                        {el.discount_type === 'fix_amount'
                          ? formatCurrencyVietNamDong(el.amount)
                          : `${el.amount}%`}{' '}
                        giảm
                      </p>
                    </div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Box>
        ) : null}

        {listShippingVouchers?.length > 0 ? (
          <Box className={classes.wrapLabel}>
            <Typography className={classes.label}>Vận chuyển:</Typography>
            <Box className={classes.quantity}>
              <CardMedia
                alt="User"
                image={freeshipIcon}
                sx={{ margin: '1px 5px 0 0', width: '42px !important' }}
                component="img"
              />
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <Typography variant="body1">Miễn phí vận chuyển</Typography>
                <Typography variant="body2" fontSize={12}>
                  Miễn phí vận chuyển cho đơn hàng từ{' '}
                  {formatCurrencyVietNamDong(
                    listShippingVouchers[0]?.minimum_basket_price || 0
                  )}
                </Typography>
              </Box>
            </Box>
          </Box>
        ) : null}

        {productInfo?.product_options?.length
          ? productInfo.product_options?.map((item, index) =>
              renderLabelOption(item, index)
            )
          : null}
        <Box className={classes.wrapLabel}>
          <Typography className={classes.label}>Số Lượng</Typography>
          <Box className={classes.quantity}>
            <Box
              className={classes.wrapQuantity}
              onClick={() => {
                if (childProduct?.inventory_quantity !== 0) {
                  setQuantity(prev => (quantity > 1 ? prev - 1 : 1));
                }
              }}
            >
              <i className="fa-duotone fa-minus"></i>
            </Box>
            <input
              type="text"
              id={productInfo?.id}
              value={
                childProduct?.inventory_quantity === 0
                  ? 0
                  : Number.isNaN(quantity)
                  ? ''
                  : quantity
              }
              style={{
                display: 'flex',
                textAlign: 'center',
                width: '50px',
                borderTop: theme.palette.border.light,
                borderBottom: theme.palette.border.light,
                background: theme.palette.background.primary,
                color: theme.palette.mode === 'dark' ? '#e4e6eb' : '#050505'
              }}
              onChange={e => {
                const value = parseInt(e.target.value);
                const maxQuantity = getMaxQuantity(
                  value,
                  productInfo,
                  childProduct,
                  sumQuantity
                );
                setQuantity(maxQuantity);
              }}
              onBlur={e => {
                const inputValue = e.target.value;
                const quantity = Number(inputValue);
                if (quantity <= 0) {
                  setQuantity(1);
                }
              }}
            />
            <Box
              className={classes.wrapQuantity}
              onClick={() => {
                if (childProduct?.inventory_quantity !== 0) {
                  setQuantity(prev => {
                    if (productInfo.product_variants?.length) {
                      if (!childProduct) {
                        if (quantity < sumQuantity) {
                          return prev + 1;
                        } else {
                          return sumQuantity;
                        }
                      } else if (childProduct) {
                        if (quantity < childProduct?.inventory_quantity) {
                          return prev + 1;
                        } else {
                          return childProduct?.inventory_quantity;
                        }
                      }
                    }
                  });
                }
              }}
            >
              <i className="fa-duotone fa-plus"></i>
            </Box>
          </Box>
          <Box>
            {priceInfo.sale_quantity || priceInfo.campaign_quantity ? (
              <Typography className={classes.quantitySale}>
                <i className="fa-regular fa-fire"></i>{' '}
                {priceInfo.sale_quantity || priceInfo.campaign_quantity} sản
                phẩm có sẵn đang được khuyến mãi
              </Typography>
            ) : (
              <Typography className={classes.quantityNotSale}>
                {priceInfo.inventory_quantity} sản phẩm có sẵn
              </Typography>
            )}
          </Box>
          {priceInfo.current_price == priceInfo.price &&
          (priceInfo.sale_quantity || priceInfo.campaign_quantity) ? (
            <Typography
              sx={{
                marginTop: '10px',
                fontSize: '13px',
                color: '#ff424f'
              }}
            >
              Giá ưu đãi chỉ áp dụng với số lượng sản phẩm nhất định. Giá sản
              phẩm sẽ thay đổi nếu bạn mua nhiều hơn số lượng quy định
            </Typography>
          ) : null}
        </Box>
      </Box>

      {productInfo?.size_chart && (
        <Typography
          sx={{ cursor: 'pointer' }}
          mt={2}
          onClick={() => {
            setOpenDialogSizeTable(true);
          }}
        >
          Bảng quy đổi kích cỡ <i className="fa-regular fa-angle-right"></i>
        </Typography>
      )}

      <Box className={classes.wrapAction}>
        {['admin', 'moderator', 'owner'].includes(
          productInfo?.page_relationships?.role
        ) ? (
          <Grid gap={'10px'} display={'flex'} justifyContent={'center'}>
            <Typography
              sx={{
                fontSize: '18px',
                fontWeight: 'bold',
                margin: '20px'
              }}
            >
              Sản phẩm này nằm trong cửa hàng của bạn
            </Typography>
          </Grid>
        ) : (
          <>
            <Grid gap={'10px'} display={'flex'} justifyContent={'end'}>
              <ButtonInherit
                disabled={hostProduct || detailPage?.status === 'pending'}
                label={
                  <Typography style={{ fontWeight: 500 }}>
                    <i className="fa-regular fa-cart-plus"></i>Thêm Vào Giỏ Hàng
                  </Typography>
                }
                style={{
                  height: '48px',
                  border: '2px solid #ff7e14',
                  color: '#ff7e14',
                  backgroundColor:
                    theme.palette?.mode === 'dark' ? '#303030' : '#fafafa',
                  opacity: sumQuantity === 0 ? '0.5' : '1',
                  cursor: sumQuantity === 0 ? 'no-drop' : 'pointer'
                  // width: '210px !important'
                }}
                action={() => addToCart('add_product')}
              />
              <ButtonInherit
                disabled={hostProduct || detailPage?.status === 'pending'}
                label={
                  <Typography style={{ fontWeight: 500 }}>Mua Ngay</Typography>
                }
                style={{
                  height: '48px',
                  padding: '4px 20px',
                  backgroundColor: '#ff8614',
                  color: '#fff',
                  opacity: sumQuantity === 0 ? '0.5' : '1',
                  cursor: sumQuantity === 0 ? 'no-drop' : 'pointer'
                }}
                action={handleBuyNow}
              />
              {detailPage?.status === 'pending' && (
                <Tooltip title="Sản phẩm này hiện không thể mua sắm.">
                  <HelpOutlineIcon
                    sx={{
                      height: '16px',
                      width: '16px',
                      color: '#8b8787',
                      marginLeft: '-10px'
                    }}
                  />
                </Tooltip>
              )}
            </Grid>
          </>
        )}
      </Box>
      {type === 'PRODUCT_DETAIL' && (
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <Box className={classes.header_profile_detail}>
            <Grid
              className={classes.grid}
              sx={{ display: 'flex', flexDirection: 'column' }}
            >
              <Grid container item xs={12} className={classes.gridFlex}></Grid>
            </Grid>
            <Divider className={classes.divider} />
          </Box>
          <Box className={classes.divFlexOptionAction}>
            {productInfo?.product_relationships?.host_product ? (
              <ButtonInherit
                label="Quảng cáo"
                icon={
                  <i
                    style={{ color: '#fff', fontSize: 16 }}
                    className="fa-light fa-bullhorn"
                  ></i>
                }
                style={{
                  width: '140px',
                  color: '#fff',
                  backgroundColor: buttonColor.backgroundColor
                }}
                action={() => {}}
              />
            ) : null}

            {!productInfo?.product_relationships?.host_product ? (
              <ButtonInherit
                disabled={detailPage?.status === 'pending'}
                label="Chat Ngay"
                icon={
                  <SocialCutImage
                    image={noti}
                    item={{
                      positionX: 0,
                      positionY: -665
                    }}
                    zoom={0.6}
                    style={{
                      height: '30px',
                      width: '36px'
                    }}
                  />
                }
                style={{
                  backgroundColor: buttonColor.backgroundColor,
                  color: '#fff',
                  fontSize: 15
                }}
                styleText={{
                  [theme.breakpoints.down('lg')]: {
                    display: 'none'
                  }
                }}
                action={() => handleCreateChatPage(pageInfo?.id)}
              />
            ) : null}

            {!productInfo?.product_relationships?.host_product ? (
              !isFollowProduct ? (
                <ButtonInherit
                  disabled={detailPage?.status === 'pending'}
                  label="Quan tâm"
                  icon={
                    <i
                      style={{
                        color: theme.palette.mode === 'dark' ? '#fff' : '#000',
                        fontSize: 17
                      }}
                      className="fa-light fa-star"
                    ></i>
                  }
                  style={{
                    fontSize: 15
                  }}
                  styleText={{
                    [theme.breakpoints.down('lg')]: {
                      display: 'none'
                    }
                  }}
                  action={() => handleJoinProduct('interested')}
                />
              ) : (
                <ButtonInherit
                  disabled={detailPage?.status === 'pending'}
                  label="Quan tâm"
                  icon={
                    <i
                      style={{
                        fontSize: '16px',
                        color: 'white'
                      }}
                      className="fa-solid fa-circle-check"
                    ></i>
                  }
                  style={{
                    margin: '0px 8px 0px 0px',
                    width: 'auto',
                    color: '#fff',
                    backgroundColor: '#7165e0'
                  }}
                  styleText={{
                    color: 'white',
                    [theme.breakpoints.down('lg')]: {
                      display: 'none'
                    }
                  }}
                  action={() => handleJoinProduct('no_interested')}
                />
              )
            ) : null}
            <ButtonInherit
              disabled={productInfo?.status !== 'activated'}
              label={'Mời'}
              icon={
                <i
                  style={{
                    fontSize: 17,
                    color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                  }}
                  className="fa-light fa-envelope"
                ></i>
              }
              styleText={{
                [theme.breakpoints.down('lg')]: {
                  display: 'none'
                }
              }}
              action={() => {
                setOpenDialogInvite(() => true);
              }}
            />
            {productInfo?.product_relationships?.host_product && (
              <>
                {productInfo?.status === 'draft' && (
                  <ButtonInherit
                    label={'Chỉnh sửa'}
                    icon={
                      <i
                        style={{
                          fontSize: 17,
                          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
                        }}
                        className="fa-light fa-pen"
                      ></i>
                    }
                    action={() =>
                      history.push(`/product/${productInfo?.id}/edit`)
                    }
                  />
                )}
              </>
            )}
            {/* )} */}
            <IconButtonOptions
              disabled={productInfo?.status !== 'activated'}
              icon={
                <i
                  style={{ fontSize: 16 }}
                  className="fa-solid fa-share"
                  aria-hidden="true"
                ></i>
              }
              style={{
                [theme.breakpoints.down('lg')]: {
                  height: '35px'
                }
              }}
              options={listOtherAction}
              openPopup={true}
              styleListMenu={{ maxWidth: '328px' }}
              horizontalAnchor="right"
              horizontalTransform="right"
              disablePortal={false}
            />
          </Box>
        </div>
      )}
      {type === 'PRODUCT_DETAIL' && listVouchers.length > 0 ? (
        <Box sx={{ marginTop: '20px' }}>
          <Typography fontWeight={600} sx={{ fontSize: '18px' }}>
            Voucher của shop
          </Typography>
          <Divider className={classes.divider} />
          <Box
            className="boxScrollStyle"
            sx={{ marginTop: '10px', maxHeight: '270px', overflow: 'auto' }}
          >
            <Grid
              container
              spacing={1}
              direction="row"
              justifyContent="space-between"
              alignItems="start"
            >
              {listVouchers.map(voucher => renderCardVoucher(voucher))}
            </Grid>
          </Box>
        </Box>
      ) : null}
      {type === 'PRODUCT_DETAIL' && productInfo?.page?.shop_mall && (
        <Box className={classes.wrapSecondMallBannerContainer}>
          <Box className={classes.wrapSecondMallBanner}>
            <CardMedia
              alt="Truck"
              image={mallBack}
              component="img"
              sx={{ height: '22px', width: '22px' }}
            />
            <Typography fontSize={14}>7 ngày miễn phí trả hàng</Typography>
          </Box>
          <Box className={classes.wrapSecondMallBanner}>
            <CardMedia
              alt="Truck"
              image={mallShield}
              component="img"
              sx={{ height: '21px', width: '18px' }}
            />
            <Typography fontSize={14}>Hàng chính hãng 100%</Typography>
          </Box>
          <Box className={classes.wrapSecondMallBanner}>
            <CardMedia
              alt="Truck"
              image={mallTruck}
              component="img"
              sx={{ height: '18px', width: '31px' }}
            />
            <Typography fontSize={14}>Miễn phí vận chuyển</Typography>
          </Box>
        </Box>
      )}
      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        title="Mời tham gia sản phẩm"
        productId={productInfo?.id}
      />

      {anchorEl && (
        <DialogPayment
          anchorEl={anchorEl}
          handleClosePayment={() => {
            setAnchorEl(null);
          }}
          confirmPayment
          subsystem="sản phẩm"
          price={childProduct?.price}
          action={() => handlePaymentProduct()}
          discountData={discountData}
          setOpenDialogPaymentDetail={setOpenDialogPaymentDetail}
          exchangeSelected={exchangeSelected}
          setExchangeSelected={setExchangeSelected}
        />
      )}
      {openDialogPaymentDetail && (
        <DialogPaymentDetail
          open={openDialogPaymentDetail}
          handleClose={() => setOpenDialogClose(true)}
          exchangeSelected={exchangeSelected}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          setOpenDialogPaymentDetail={setOpenDialogPaymentDetail}
        />
      )}
      {openDialogReport && (
        <DialogReport
          open={openDialogReport}
          handleClose={() => setOpenDialogReport(false)}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo sản phẩm'}
          headerSubText={'Bạn có thể báo cáo sản phẩm sau khi chọn vấn đề.'}
          listCategoriesReport={listReport}
          postReport={productInfo}
          typeReport={'product'}
        />
      )}
      <DialogConfirmClose
        title="Thoát khỏi phần thanh toán?"
        text="Nếu thoát, bạn sẽ mất hết những gì đã thực hiện"
        open={openDialogClose}
        handleClose={() => setOpenDialogClose(false)}
        action={() => setOpenDialogPaymentDetail(false)}
        labelButton="Thoát"
      />
      {openDialogWarningQuantity && (
        <DialogWarningQuantity
          title="Thông báo"
          text="Không thể thêm số lượng đã chọn vào giỏ hàng vì sẽ vượt quá giới hạn mua hàng của bạn."
          open={openDialogWarningQuantity}
          handleClose={() => setOpenDialogWarningQuantity(false)}
          action={() => setOpenDialogWarningQuantity(false)}
          labelButton="Thoát"
          notCancel
        />
      )}

      <DialogConfirmRegister
        title="Xác nhận mua sản phẩm này?"
        text={`Bạn có muốn mua sản phẩm ${productInfo?.title} không?`}
        open={openDialogConfirmRegister}
        handleClose={() => setOpenDialogConfirmRegister(false)}
        action={() => handlePaymentProduct()}
        labelButton="Đăng ký"
      />

      {openDialogSizeTable && (
        <DialogSizeConversionTable
          open={openDialogSizeTable}
          setOpen={setOpenDialogSizeTable}
          productInfo={productInfo}
        />
      )}
    </>
  );
}
