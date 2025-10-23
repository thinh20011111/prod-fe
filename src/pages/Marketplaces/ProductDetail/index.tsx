import {
  Box,
  Breadcrumbs,
  CardContent,
  Divider,
  Link,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Skeleton,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { CSSProperties, createStyles, makeStyles } from '@mui/styles';
import React, { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  getListVoucherApi,
  getProductApi,
  interesteProductApi,
  noInteresteProductApi,
  paymentProduct,
  saveVoucherApi
} from 'src/apis/socialMarketplace.api';
import { getDetailPageApi, likeFollowPage } from 'src/apis/socialPages.api';

import ButtonCustom from 'src/components/Button/Button';
import CUPost from 'src/components/CUPost';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import { breadcrumbsStyle, buttonColor, lineClamp } from 'src/constants/styles';
import { roleEditPreviewDetailPage } from 'src/store/action/socialPageAction';
import {
  getProductDetailError,
  getProductDetailRequest
} from 'src/store/action/socialProductAction';
import MarketplaceSearchProduct from '../MarketplaceCenter/MarketplaceSearchProduct';
import ProfileBody from './ProfileBody';
import ProfileHeader from './ProfileHeader';

import mallShop from 'src/assets/images/marketPlace/emsoMallTag.png';
import { formatDateTimeToDate } from 'src/common/string';
import Loading from 'src/components/Loading/Loading';
import MarketplaceSearchProductShop from '../MarketplaceCenter/MarketplaceSearchProduct/MarketplaceSearchProductShop';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      },
      wrapHeader: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative'
      },
      typographyBold: {
        fontSize: '18px !important',
        fontWeight: '600 !important'
      },
      shopTitle: {
        fontWeight: 'bold'
      },
      icon: {
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        marginRight: '3px'
      },
      wrapVideoIntro: {
        width: '100%',
        padding: '12px'
      },
      wrapDescription: {
        backgroundColor: theme.palette.background.primary,
        borderRadius: '10px',
        padding: '12px 12px 0px 12px',
        width: '100%'
      },

      contentDescription: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '12px',
        whiteSpace: 'pre-line'
      },
      description: {
        wordBreak: 'break-word',
        textAlign: 'justify',
        textJustify: 'inter-word'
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
      wrapPrice: {
        display: 'flex',
        justifyContent: 'space-between'
      },
      titleBread: {
        marginTop: '2px !important'
      },
      linkBread: {
        '&:hover': {
          cursor: 'pointer'
        }
      },
      wrapItemDetail: {
        display: 'flex',
        marginBottom: '18px'
      },
      labelDetail: {
        color:
          theme.palette.mode === 'dark'
            ? 'rgba(255,255,255,.4)'
            : 'rgba(0,0,0,.4)',
        boxSizing: 'border-box',
        width: '250px',
        paddingRight: '.75rem',
        textOverflow: 'ellipsis',
        overflow: 'hidden',
        whiteSpace: 'nowrap'
      },
      CateAndBrandText: {
        color: 'rgb(113, 101, 224) !important'
      },
      isLoadingEditProduct: {
        width: ' 100%',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'fixed',
        left: 0,
        bottom: 0
      }
    }),
  { index: 1 }
);

export default function ProductDetail(props) {
  const { product, renderCardProduct } = props;

  const theme = useTheme();
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const match: any = useRouteMatch();
  const {
    params: { id }
  } = match;

  const meInfo = useSelector((state: any) => state.meReducer.info);

  const [paramsPath, setParamsPath] = useState<any>(null);
  const [openDialogShare, setOpenDialogShare] = useState<boolean>(false);
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    useState<any>(false);
  const [openDialogShareToFriend, setOpenDialogShareToFriend] =
    useState<any>(false);
  const [shareTo, setShareTo] = useState<any>('');
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [noti, setNoti] = useState<any>({
    code: 200,
    message: ''
  });
  const [breadcrumbsParent, setBreadcrumbsParent] = useState<any>([]);
  const [isLikePage, setIsLikePage] = useState(false);
  const [isFollowProduct, setIsFollowProduct] = useState(false);
  const [detailPage, setDetailPage] = useState<any>(null);
  const pageInfo = product?.info?.page;
  const [offset, setOffset] = useState<any>(0);
  const [listVouchers, setListVouchers] = useState<any>([]);
  const [listShippingVouchers, setListShippingVouchers] = useState<any>([]);
  const [listProduct, setListProduct] = useState<any>([]);
  const [listProductOfShop, setListProductOfShop] = useState<any>([]);

  const width: any = useRef();

  function isNumericString(inputString) {
    return /^\d+$/.test(inputString);
  }

  React.useEffect(() => {
    if (product?.info?.id && product?.info?.page?.id) {
      getListBestSeller(product?.info?.page?.id);
      getProductFromTheSameShop(product?.info?.page?.id);
      getListVoucher(
        {
          time: 'now'
        },
        'shipping_voucher'
      );
      if (!product?.info.product_relationships.host_product) {
        getListVoucher(
          {
            page_id: product?.info.page.id,
            time: 'now'
          },
          'shop_voucher'
        );
      }
    }
  }, [product?.info?.id]);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  React.useEffect(() => {
    setIsLikePage(product?.info?.page_relationships?.like);
  }, [product?.info?.page_relationships?.like]);

  React.useEffect(() => {
    setIsFollowProduct(product?.info?.product_relationships?.follow_product);
  }, [product?.info?.product_relationships?.follow_product]);

  React.useEffect(() => {
    if (!!id && isNumericString(id)) {
      dispatch(getProductDetailRequest(id));
    } else {
      dispatch(getProductDetailError(''));
    }
  }, [id]);

  React.useEffect(() => {
    if (product?.info?.product_category?.parent_tree.map) {
      const _breadcrumbsParent =
        product?.info?.product_category?.parent_tree.map((item, index) => (
          <Link
            underline="hover"
            key={index + 2}
            color={breadcrumbsStyle.color}
            fontSize={13}
            onClick={() =>
              history.push(
                `/marketplace/categories/${
                  index === 0
                    ? item?.id
                    : product?.info?.product_category?.parent_tree?.[0]?.id +
                      '/' +
                      item?.id
                }`
              )
            }
            className={classes.linkBread}
          >
            {item?.text}
          </Link>
        ));
      setBreadcrumbsParent([..._breadcrumbsParent]);
    }
  }, [product?.info?.product_category?.parent_tree]);

  React.useEffect(() => {
    let { id, key } = match.params;
    setParamsPath({
      id,
      key
    });
  }, [JSON.stringify(match.params)]);

  React.useEffect(() => {
    if (pageInfo?.id) {
      getDetailPage(pageInfo?.id);
    }
  }, [pageInfo?.id]);

  React.useEffect(() => {
    if (product?.info?.page_owner && Object.keys(product?.info).length) {
      dispatch(
        roleEditPreviewDetailPage({
          role: 'admin',
          page_owner_id: product?.info?.page_owner?.id,
          avatar_media: product?.info?.page_owner?.avatar_media,
          title: product?.info?.page_owner?.title
        })
      );
    }
  }, [JSON.stringify(product?.info)]);

  const saveVoucher = async data => {
    let res = await saveVoucherApi(data);
    if (res.status === 200) {
      setListVouchers(prev =>
        prev.map(el =>
          el.code === data.voucher_code
            ? {
                ...el,
                voucher_relationships: {
                  ...el?.voucher_relationships,
                  saved_voucher: true
                }
              }
            : el
        )
      );
    }
  };

  const getListVoucher = async (params, type) => {
    try {
      let res: any = await getListVoucherApi(params);
      if (res.status === 200) {
        if (type === 'shop_voucher') {
          setListVouchers(res.data.data);
        } else {
          const shippingVoucher = res.data.data?.filter(
            el => el.voucher_type === 'shipping_voucher'
          );
          setListShippingVouchers(shippingVoucher);
        }
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const getProductFromTheSameShop = async id => {
    const params = {
      limit: 12,
      page_id: id,
      other_products: true,
      other_product_id: product?.info?.id
    };
    let res = await getProductApi(params);
    if (res.status === 200) {
      setListProductOfShop(res.data);
    }
  };

  const getListBestSeller = async id => {
    let params = {
      limit: 6,
      page_id: id,
      other_products: true,
      other_product_id: product?.info?.id
    };
    let res = await getProductApi(params);
    if (res.status === 200) {
      setListProduct(res.data);
    }
  };

  const getDetailPage = async idPage => {
    const res = await getDetailPageApi(idPage);
    if (res.status === 200) {
      setDetailPage(res.data);
    }
  };

  const handleJoinProduct = async (typeJoin: any) => {
    let response;
    if (typeJoin === 'interested' && product?.info?.id) {
      response = await interesteProductApi(product?.info.id);
    } else if (typeJoin === 'no_interested' && product?.info?.id) {
      response = await noInteresteProductApi(
        product?.info.id,
        product?.info.followers_count
      );
    }
    if (response.status === 200) {
      setIsFollowProduct(!isFollowProduct);
    }
  };

  const handlePaymentProduct = async () => {
    try {
      let response = await paymentProduct(product?.info?.id);
      if (response.status === 200) {
        dispatch(getProductDetailRequest(product?.info?.id));
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message:
            product?.info?.price !== 0
              ? 'Mua sản phẩm thành công'
              : 'Tham gia sản phẩm thành công'
        });
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error.response.data.error
      });
    }
  };

  const handleLikePage = async (id: any, action: any) => {
    try {
      let response: any = await likeFollowPage(id, action);
      if (response?.status === 200 && product?.info?.id) {
        setIsLikePage(!isLikePage);
      }
    } catch (error) {}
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

  const renderSocialInfinityScroll = (
    apiGetData,
    pageId,
    infoRequest = null
  ) => {
    return (
      match.params.key !== 'rating' && (
        <SocialInfinityScroll
          firstLoad={true}
          renderItem={(product: any) => renderCardProduct(product)}
          typeLoadMore="offset"
          offset={offset}
          setOffset={setOffset}
          apiGetData={apiGetData}
          scrollThreshold={0.4}
          params={{}}
          infoRequest={infoRequest ? infoRequest : null}
          limit={10}
          xs={6}
          sm={4}
          md={3}
          lg={2.4}
          xl={2.4}
          styleRoot={{
            boxSizing: 'border-box',
            backgroundColor: 'transparent',
            boxShadow: 'unset !important',
            border: 'unset',
            padding: '0 13px'
          }}
          loader={renderLoadingItem()}
          loaderLength={5}
          noData={
            <p
              style={{
                margin: 20,
                color: '#65676b',
                fontSize: 20,
                fontWeight: 700,
                textAlign: 'center'
              }}
            >
              Không có sản phẩm nào
            </p>
          }
        />
      )
    );
  };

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
    ...breadcrumbsParent,
    product?.info?.product_category ? (
      <Link
        underline="hover"
        key={
          product?.info?.product_category?.parent_tree
            ? product?.info?.product_category?.parent_tree.length + 2
            : 2
        }
        color={breadcrumbsStyle.color}
        fontSize={13}
        onClick={() =>
          history.push(
            `/marketplace/categories/${product?.info?.product_category?.parent_tree?.[0]?.id}/${product?.info?.product_category?.id}`
          )
        }
        className={classes.linkBread}
      >
        {product?.info?.product_category?.text}
      </Link>
    ) : null,
    <Typography
      key={
        product?.info?.product_category?.parent_tree
          ? product?.info?.product_category?.parent_tree.length + 3
          : 3
      }
      color="text.primary"
      fontSize={13}
      className={classes.titleBread}
      sx={{ ...(lineClamp(1) as CSSProperties) }}
    >
      {product?.info?.title}
    </Typography>
  ];

  const renderDescriptionProduct = (title, info) => {
    return (
      <Box className={classes.wrapDescription}>
        <Typography className={classes.typographyBold}>{title}</Typography>
        <Divider />
        <Box className={classes.wrapVideoIntro}>
          <Box
            className={classes.contentDescription}
            sx={{ marginBottom: '0px' }}
          >
            <Box className={classes.description}>
              <Box className={classes.wrapItemDetail}>
                <label className={classes.labelDetail}>Danh mục</label>
                <Link underline="none" className={classes.CateAndBrandText}>
                  {info?.product_category?.text || 'Không xác định'}
                </Link>
              </Box>
              <Box className={classes.wrapItemDetail}>
                <label className={classes.labelDetail}>Thương hiệu</label>
                <Link underline="none" className={classes.CateAndBrandText}>
                  {info?.brand?.name || 'Không xác định'}
                </Link>
              </Box>
              {info?.product_attribute_informations?.length > 0
                ? info.product_attribute_informations?.map(
                    (item, index) =>
                      item.value?.length > 0 && (
                        <Box key={index} className={classes.wrapItemDetail}>
                          <label className={classes.labelDetail}>
                            {item.name}
                          </label>
                          <Typography flex={1}>
                            {item.value?.length > 0
                              ? item.value
                                  ?.map(el =>
                                    ['Ngày sản xuất', 'Ngày hết hạn'].includes(
                                      item?.name
                                    )
                                      ? formatDateTimeToDate(el)
                                      : el
                                  )
                                  .join(', ')
                              : null}
                          </Typography>
                        </Box>
                      )
                  )
                : null}

              {detailPage?.province && (
                <Box className={classes.wrapItemDetail}>
                  <label className={classes.labelDetail}>Gửi từ</label>
                  <Typography>
                    {detailPage?.province?.province_name || 'Không xác định'}
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    );
  };

  const renderInforCommon = () => {
    return (
      <Box>
        <Typography className={classes.shopTitle} variant="h6">
          <b>Thông tin cửa hàng</b>
        </Typography>
        <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <ListItem
            sx={{
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              padding: '10px 0px'
            }}
          >
            <ListItemAvatar>
              <Box sx={{ position: 'relative' }}>
                <AvatarSocial
                  type="feed"
                  avatarObj={detailPage?.avatar_media}
                  style={{
                    width: '60px',
                    height: '60px',
                    minWidth: '60px',
                    margin: '10px 10px'
                  }}
                  isPopup="true"
                  object={detailPage}
                />
                {detailPage?.shop_mall ? (
                  <img
                    src={mallShop}
                    alt=""
                    style={{
                      width: '63px',
                      position: 'absolute',
                      bottom: '5px',
                      left: '9px',
                      opacity: 1
                    }}
                  />
                ) : null}
              </Box>
            </ListItemAvatar>
            <ListItemText
              primary={
                <NameSocial
                  name={pageInfo?.title}
                  isPopup
                  object={pageInfo}
                  style={{ ...lineClamp(2), wordBreak: 'break-word' }}
                />
              }
              secondary={
                <>
                  <Typography
                    fontSize="15px"
                    fontWeight="350"
                    sx={{
                      margin: '0 0 5px 0',
                      color: '#65676b',
                      wordWrap: 'break-word'
                    }}
                  >
                    {`${
                      detailPage?.follow_count ? detailPage?.follow_count : 0
                    } người theo dõi`}
                  </Typography>
                </>
              }
            />
          </ListItem>
          {product?.info?.page_relationships?.role === '' ? (
            <ButtonCustom
              disabled={detailPage?.status === 'pending'}
              label={isLikePage ? 'Đã thích' : 'Thích'}
              icon={
                <i
                  style={{
                    color: isLikePage
                      ? '#fff'
                      : theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#050505'
                  }}
                  className="fa-solid fa-thumbs-up"
                ></i>
              }
              style={{
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? isLikePage
                      ? buttonColor.backgroundColor
                      : '#4B4B4B'
                    : isLikePage
                    ? buttonColor.backgroundColor
                    : '#E4E6EB',
                color: isLikePage
                  ? '#fff'
                  : theme.palette.mode === 'dark'
                  ? '#fff'
                  : '#050505',
                width: '130px'
              }}
              action={() =>
                handleLikePage(pageInfo?.id, isLikePage ? 'unlikes' : 'likes')
              }
            />
          ) : (
            ''
          )}
        </Box>
      </Box>
    );
  };

  const renderDetailProduct = (title: any, content: any) => {
    return (
      <Box className={classes.wrapDescription}>
        <Typography className={classes.typographyBold}>{title}</Typography>
        <Divider />
        <div className={classes.wrapVideoIntro}>
          <div className={classes.contentDescription}>
            <div
              className={classes.description}
              dangerouslySetInnerHTML={{
                __html: content
              }}
            ></div>
          </div>
        </div>
      </Box>
    );
  };

  const renderContentMarket = () => {
    if (paramsPath?.id) {
      if (paramsPath.id === 'search') {
        return (
          <MarketplaceSearchProduct
            renderCardProduct={renderCardProduct}
            renderLoadingItem={renderLoadingItem}
          />
        );
      } else if (paramsPath.id === 'search_page') {
        return <MarketplaceSearchProductShop />;
      } else {
        return (
          <Box className={classes.root}>
            <Box margin="10px 0" width="100%">
              <Breadcrumbs
                separator={
                  <i
                    className="fa-solid fa-chevron-right"
                    style={{ fontSize: '10px', marginTop: '5px' }}
                  ></i>
                }
                aria-label="breadcrumb"
                sx={{
                  '& ol li:last-child': {
                    flex: 1
                  }
                }}
              >
                {breadcrumbs}
              </Breadcrumbs>
            </Box>

            <Box className={classes.wrapHeader}>
              <ProfileHeader
                productInfo={product?.info}
                setOpenDialogShareToGroup={setOpenDialogShareToGroup}
                setOpenDialogShareToFriend={setOpenDialogShareToFriend}
                handleJoinProduct={handleJoinProduct}
                setOpenDialogShare={setOpenDialogShare}
                meInfo={meInfo}
                setShareTo={setShareTo}
                openSnackbar={openSnackbar}
                setOpenSnackbar={setOpenSnackbar}
                setNoti={setNoti}
                handlePaymentProduct={handlePaymentProduct}
                isFollowProduct={isFollowProduct}
                product={product}
                renderDetailProduct={renderDetailProduct}
                renderInforCommon={renderInforCommon}
                renderDescriptionProduct={renderDescriptionProduct}
                renderCardProduct={renderCardProduct}
                saveVoucher={saveVoucher}
                listVouchers={listVouchers}
                listShippingVouchers={listShippingVouchers}
                detailPage={detailPage}
              />
            </Box>

            {/* Top product and product different of shop */}
            <ProfileBody
              productInfo={product}
              renderSocialInfinityScroll={renderSocialInfinityScroll}
              renderCardProduct={renderCardProduct}
              listProductOfShop={listProductOfShop}
              listProduct={listProduct}
            />
          </Box>
        );
      }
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
  };

  if (product?.isLoading) {
    return (
      <Box className={classes.isLoadingEditProduct}>
        <Loading />
      </Box>
    );
  } else if (product?.error && !['search', 'search_page'].includes(id)) {
    return (
      <SocialEmptyLayout
        icon="fa-light fa-link"
        styles={{ height: '100vh' }}
        primaryText={'Trang này không hiển thị'}
        secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
bạn đang cố mở có chính xác không."
      />
    );
  }

  return (
    <>
      {renderContentMarket()}

      {(openDialogShareToFriend || openDialogShareToGroup) && (
        <DialogShareToGroup
          shareTo={shareTo}
          productShared={product?.info}
          open={
            shareTo === 'group'
              ? openDialogShareToGroup
              : openDialogShareToFriend
          }
          handleClose={() => {
            setOpenDialogShareToFriend(false);
            setOpenDialogShareToGroup(false);
          }}
          isSharePost={true}
        />
      )}

      <CUPost
        type="product"
        group={null}
        // groupShared={groupSelected}
        product={product?.info}
        openCUPost={openDialogShare}
        setOpenCUPost={setOpenDialogShare}
        handleFinal={() => setOpenDialogShare(false)}
      />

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
