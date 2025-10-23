import { Box, Grid, Skeleton, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  deleteProductApi,
  getProductManageShop,
  hiddenProductApi
} from 'src/apis/socialMarketplace.api';

import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import TabSocial from 'src/components/Tabs/TabSocial';
import { listMenuManageProduct } from 'src/constants/marketPlace';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { getColorGradient } from 'src/helpers/common';
import PageChat from 'src/pages/Pages/PageCenter/PageChat';
import PageEditing from 'src/pages/Pages/PageCenter/PageEditing';
import PageQuality from 'src/pages/Pages/PageCenter/PageQuality';
import PageSchedulePost from 'src/pages/Pages/PageCenter/PageSchedulePost';
import ModerationNotificationPage from 'src/pages/Pages/PageDetail/PageNotifications/ModerationNotificationPage';
import PageAccountHolder from 'src/pages/Pages/PageDetail/PageSetting/PageAccountHolder';
import PageAdminRoles from 'src/pages/Pages/PageDetail/PageSetting/PageAdminRoles';
import PageGeneralSettings from 'src/pages/Pages/PageDetail/PageSetting/PageGeneralSetings';
import PageManagementHistory from 'src/pages/Pages/PageDetail/PageSetting/PageManagementHistory';
import PageManagementMessage from 'src/pages/Pages/PageDetail/PageSetting/PageManagementMessage';
import PageSettingNotification from 'src/pages/Pages/PageDetail/PageSetting/PageSettingNotifications';
import PeopleAndOtherPage from 'src/pages/Pages/PageDetail/PageSetting/PeopleAndOtherPage';
import ProfileBody from 'src/pages/Pages/PageDetail/ProfileBody';
import ProfileHeader from 'src/pages/Pages/PageDetail/ProfileHeader';
import { resetRequest } from 'src/store/action/settingAction';
import OrderDetail from '../../OrderDetail';
import CUProductVariant from '../../ProductCreateUpdate/CUProductVariant';
import ManageOrders from './ManageOrders/ManageOrders';
import CampaignDetail from './MarketCampaign/CampaignDetail/CampaignDetail';
import CampaignHome from './MarketCampaign/CampaignHome/CampaignHome';
import CUCombosPromotion from './MarketCombo/CUCombosPromotion';
import ManageCombo from './MarketCombo/ManageCombo';
import ManageFinance from './MarketFinance/ManageFinance';
import CUFlashSale from './MarketFlashSale/CUFlashSale';
import ManageFlashSale from './MarketFlashSale/ManageFlashSale';
import NotiStore from './MarketNotiStore';
import ManageProduct from './MarketProduct/ManageProduct';
import CUShopProgram from './MarketShopProgram/CUShopProgram';
import ManageShopProgram from './MarketShopProgram/ManageShopProgram';
import ShopReviews from './MarketShopReviews';
import CUSizeChart from './MarketSizeChart/CUSizeChart';
import ManageSizeChart from './MarketSizeChart/ManageSizeChart';
import CUVoucher from './MarketVoucher/CUVoucher';
import ManageVoucher from './MarketVoucher/ManageVoucher';
import MarketWelcome from './MarketWelcome/MarketWelcome';
import { ResponseApi } from 'src/@types/api';
import ManageBrand from './ManageBrand';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import {
  getPageDetailError,
  getPageDetailReq,
  getSettingPageRequest,
  resetPage,
  resetPageTarget,
  roleEditPreviewDetailPage
} from 'src/store/action/socialPageAction';
import { getDetailPageApi } from 'src/apis/socialPages.api';
import { getProductOwner } from 'src/store/action/socialProductAction';

const useStyles = makeStyles((theme: any) => ({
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
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
    position: 'relative'
  },
  textTabMenu: {
    fontSize: '15px !important',
    fontWeight: '500 !important'
  },
  rootProduct: {
    width: '100%',
    height: '100%'
  },
  typography: {
    fontWeight: '700 !important',
    fontSize: '20px !important',
    margin: '8px 3px !important'
  },
  wrapProduct: {
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    marginBottom: '8px',
    ...boxShadow,
    borderRadius: '10px',
    paddingBottom: '20px'
  },
  itemFlex: {
    display: 'flex',
    alignItems: 'center'
  },

  isLoadingEditProduct: {
    width: ' 100%',
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    left: 0,
    bottom: 0
  }
}));

interface Props {
  productInfo?: any;
  refScroll?: any;
}

const MarketplaceShop = (props: Props) => {
  const { productInfo, refScroll } = props;

  const classes = useStyles();
  const theme: any = useTheme();
  const history = useHistory();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const pageInfo = useSelector((state: any) => state?.pageReducer.info);
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const settingPage = useSelector(
    (state: any) => state.pageReducer?.settingPage
  );
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const statusLoginFinance = useSelector(
    (state: any) => state.productReducer.statusLoginFinanceMarket
  );
  const product = useSelector((state: any) => state.productReducer) || {};
  const { listPage: pageMarketList } =
    useSelector((state: any) => state.productReducer.myPageMarket) ?? {};

  const [keyTabHome, setKeyTabHome] = React.useState<any>({
    id: match.params.id || 'home',
    anchorEl: null
  });
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: '#fff'
  });
  const [openDialogDelete, setOpenDialogDelete] = React.useState<any>(false);
  const [hasMore, setHasMore] = React.useState<any>(true);
  const [productSelected, setProductSelected] = React.useState<any>(null);
  const [typeAction, setTypeAction] = React.useState<any>(null);
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [productList, setProductList] = React.useState<any>([]);
  const [isLoadingProducts, setIsLoadingProducts] =
    React.useState<boolean>(false);
  const [reloadProductList, setReloadProductList] = React.useState(false);
  const [totalProductList, setTotalProductList] = React.useState<any>(0);
  const [keyTab, setKeyTab] = React.useState<any>('all');
  const [categories, setCategories] = React.useState<any>([]);
  const [keyword, setKeyword] = React.useState<any>('');
  const [typeFilter, setTypeFilter] = React.useState<any>(null);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [minSale, setMinSale] = React.useState<string>('');
  const [maxSale, setMaxSale] = React.useState<string>('');
  const [sortBy, setSortBy] = React.useState<string>('latest_product');
  const [filterUrl, setFilterUrl] = React.useState<string>('');
  const [isLoadingBtn, setIsLoadingBtn] = React.useState(false);
  const [filterViolet, setFilterViolet] = React.useState({
    status: 'rejected',
    q: '',
    typeViolet: null as any
  });
  function useQuery() {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  let query = useQuery();
  const pageURL = parseInt(query.get('page') || '1', 10);
  const keywordURL = query.get('name_product') || query.get('sku_product');
  const search = query.get(typeFilter);
  const typeTabs: any = query.get('type');
  const pageIdUrl: any = query.get('page_id');
  const typeChildTabs = query.get('child');
  const categoriesId = query.get('category');
  const minSales = query.get('min_sales');
  const maxSales = query.get('max_sales');
  const sortByURL = query.get('sort_by');
  const offSetUrl = pageURL > 1 ? rowsPerPage * (pageURL - 1) : 0;

  const handleDispatchPageIdUrl = async pageId => {
    try {
      if (!pageId) {
        pageId = pageMarketList[0]?.id;
      }

      const res: any = await getDetailPageApi(pageId);
      const { data: pageDetail } = res;
      if (res.status === 200 && res.data?.page_relationship.role) {
        if (pageDetail?.id && Object.keys(pageDetail).length) {
          dispatch(
            roleEditPreviewDetailPage({
              role: pageDetail?.page_relationship?.role,
              page_owner_id: pageDetail?.id,
              avatar_media: pageDetail?.avatar_media,
              title: pageDetail?.title
            })
          );
          dispatch(getSettingPageRequest(pageDetail?.id));
        }
        dispatch(
          getProductOwner({
            ...pageDetail,
            page_owner_id: pageDetail?.id,
            title: pageDetail?.title,
            avatar_icon: pageDetail?.avatar_media?.preview_url || avatarDefault,
            description: 'Shop - Trang của bạn',
            username: pageDetail?.username,
            ward: pageDetail?.ward
          })
        );
        dispatch(getSettingPageRequest(pageDetail?.id));
        dispatch(getPageDetailReq(pageDetail?.id));
      } else {
        setNoti({
          code: 400,
          message: 'Đã có lỗi xảy ra!. Vui lòng thử lại.'
        });
        setOpenSnackbar(true);
        history.push('/marketplace/home');
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: 'Đã có lỗi xảy ra!. Vui lòng thử lại.'
      });
      setOpenSnackbar(true);
      history.replace('/marketplace/home');
      dispatch(getPageDetailError(error.response));
    }
  };

  React.useEffect(() => {
    // khi có danh sách trang cửa hàng và id của trang trong obj chủ sản phẩm rỗng thì
    // khởi tạo mặc định thông tin từ trang cửa hàng số 0
    if (pageMarketList?.length && !productOwner?.page_owner_id && !pageIdUrl) {
      dispatch(
        //mặc định lấy từ 0
        getProductOwner({
          ...pageMarketList?.[0],
          page_owner_id: pageMarketList[0]?.id,
          title: pageMarketList[0]?.title,
          avatar_icon: pageMarketList[0]?.avatar_media?.show_url
            ? pageMarketList[0]?.avatar_media.show_url
            : avatarDefault,
          description: 'Shop - Trang của bạn',
          ward: pageMarketList[0]?.ward,
          username: pageMarketList[0]?.username
        })
      );
    } else {
      handleDispatchPageIdUrl(pageIdUrl);
    }
    // return () => {
    //   dispatch(resetPage());
    //   dispatch(resetPageTarget());
    // };
  }, [pageIdUrl]);

  const deleteProduct = async () => {
    try {
      setIsLoadingBtn(true);
      let response = await deleteProductApi(
        productSelected?.id,
        productOwner.page_owner_id
      );
      if (response.status === 200) {
        setProductList(() =>
          productList?.filter(el => el?.id !== productSelected?.id)
        );
        setTotalProductList(prev => prev - 1);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Xóa sản phẩm thành công'
        });
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Lỗi không thể xoá sản phẩm'
      });
    } finally {
      setIsLoadingBtn(false);
      setOpenDialogDelete(false);
    }
  };

  const hiddenProduct = async () => {
    try {
      setIsLoadingBtn(true);
      let response = await hiddenProductApi(
        productOwner?.id,
        productSelected?.id,
        {
          status: typeAction,
          product_ids: [productSelected?.id]
        }
      );

      if (response.status === 200) {
        handleGetProductList();

        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: `${
            typeAction === 'hidden' ? 'Ẩn' : 'Hiện'
          } sản phẩm thành công`
        });
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message:
          error?.response?.data?.error ||
          `Lỗi không thể ${typeAction === 'hidden' ? 'ẩn' : 'hiện'} sản phẩm`
      });
    } finally {
      setIsLoadingBtn(false);
      setOpenDialogDelete(false);
    }
  };

  const handleChangeParentKeyTab = (event, newValue: number) => {
    let newKeyValue = listMenuManageProduct[newValue].id;

    if (['product_hosting'].includes(match.params.key)) {
      if (
        keyword ||
        (categories.length > 0 &&
          !categories[categories.length - 1].has_children) ||
        sortBy
      ) {
        setKeyword(keywordURL);
        setSortBy(sortByURL || 'latest_product');
        history.push(
          `/marketplace/shop/product_hosting?page_id=${productOwner?.page_owner_id}&page=1&type=${newKeyValue}${filterUrl}`
        );
      }
    }
    setKeyTab(newKeyValue);
  };

  const getListProduct = async params => {
    try {
      setIsLoadingProducts(true);
      setHasMore(true);

      const response: ResponseApi = await getProductManageShop(
        params,
        pageIdUrl
      );
      if (response.status === 200) {
        setProductList(response.data.data);
        setTotalProductList(response.data.meta.total);
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Đã có lỗi xảy ra. Vui lòng thử lại'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoadingProducts(false);
      setHasMore(false);
    }
  };

  const handleGetProductList = () => {
    if (pageIdUrl) {
      const status = (() => {
        switch (typeTabs) {
          case 'is_active':
            return 'activated';
          case 'product_waiting':
            return 'pending';
          case 'rejected':
            return 'rejected';
          case 'product_draft':
            return 'draft';
          case 'violet_product':
            return 'violated';
          case 'visibility':
            return 'hidden';

          default:
            return '';
        }
      })();

      const q = query.get('name_product');
      const sku = query.get('sku_product');
      getListProduct({
        page_id: pageIdUrl,
        limit: rowsPerPage,
        offset: offSetUrl,
        status: status === 'violated' ? filterViolet.status : status,
        q: status === 'violated' ? filterViolet.q || null : q,
        sku: sku,
        product_category_id: categoriesId || null,
        report_category_id:
          status === 'violated' ? filterViolet.typeViolet : null,
        sort_by: sortByURL || 'latest_product',
        min_sales: minSales || null,
        max_sales: maxSales || null
      });
    }
  };

  const renderFilterStatus = (
    // parent status
    settingDesign: React.CSSProperties | undefined = undefined
  ) => {
    return (
      <Box>
        <TabSocial
          value={keyTab}
          style={{
            borderBottom: `3px solid ${buttonColor.backgroundColor}`,
            border: settingDesign?.border ? settingDesign : 'none',
            width: '12%'
          }}
          listTabs={listMenuManageProduct.map((el: any) => ({
            ...el,
            text: (
              <Typography
                color={`${
                  keyTab === el.id ? buttonColor.backgroundColor : '#65676B'
                }`}
                className={classes.textTabMenu}
              >
                {el.text}
              </Typography>
            )
          }))}
          styleTab={{
            width: '12%',
            marginRight: 0
          }}
          handleChange={handleChangeParentKeyTab}
          disabled={hasMore}
        />
      </Box>
    );
  };

  const renderTabSettings = (tab: string, idPage: any) => {
    switch (tab) {
      case undefined:
        return (
          <PageGeneralSettings
            id={idPage}
            pageInfo={pageInfo}
            settingPage={settingPage}
            setOpenSnackbar={setOpenSnackbar}
            setNoti={setNoti}
          />
        );
      case 'notifications':
        return <PageSettingNotification id={idPage} />;
      case 'admin_roles':
        return <PageAdminRoles id={idPage} pageInfo={pageInfo} />;
      case 'account_holder_page':
        return <PageAccountHolder id={idPage} pageInfo={pageInfo} />;
      case 'people_and_other_pages':
        return <PeopleAndOtherPage pageInfo={pageInfo} id={idPage} />;
      case 'page_management_history':
        return <PageManagementHistory id={idPage} />;
      case 'page_management_message':
        return <PageManagementMessage pageInfo={pageInfo} id={idPage} />;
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

  const loaderProduct = () => {
    return (
      <Box
        className={classes.itemFlex}
        sx={{
          marginTop: ['product_order', 'product_shipping'].includes(
            match.params.key
          )
            ? '20px'
            : '0px'
        }}
      >
        <Grid item container xl={1} lg={1} md={1} sm={1}>
          <Skeleton variant="rectangular" width={80} height={70} />
        </Grid>
        <Grid
          item
          container
          xl={11}
          lg={11}
          md={11}
          sm={11}
          sx={{ flexDirection: 'column', marginLeft: '10px' }}
        >
          <Skeleton sx={{ marginBottom: '16px', borderRadius: 'unset' }} />
          <Skeleton sx={{ borderRadius: ' unset' }} animation="wave" />
        </Grid>
      </Box>
    );
  };

  const renderShopManger = () => {
    let { key, id } = match.params;
    switch (key) {
      case 'home':
        return (
          <div className={classes.root}>
            <div className={classes.wrapHeader}>
              <ProfileHeader
                pageInfo={pageInfo}
                keyTab={keyTabHome}
                setKeyTab={setKeyTabHome}
                meInfo={meInfo}
                bgColor={bgColor}
                setOpenSnackbar={setOpenSnackbar}
                setNoti={setNoti}
                type={'marketplace'}
              />
            </div>
            <ProfileBody
              refScroll={refScroll}
              idPage={pageInfo?.id}
              keyPage={id && id === 'watch' ? 'video' : id}
              pageInfo={pageInfo}
              style={{ width: '100%' }}
              typePage={'marketplace'}
            />
          </div>
        );

      case 'chat':
        return <PageChat pageId={pageInfo?.id} />;

      case 'welcome_market':
        return <MarketWelcome />;

      case 'campaign':
        return <CampaignHome />;
      case 'campaign_detail':
        return (
          <CampaignDetail setOpenSnackbar={setOpenSnackbar} setNoti={setNoti} />
        );

      case 'noti_store':
        return <NotiStore idPage={productOwner?.page_owner_id} />;
      case 'censorship':
        return (
          <ModerationNotificationPage idPage={productOwner?.page_owner_id} />
        );
      case 'page_quality':
        return <PageQuality pageInfo={pageInfo} />;
      case 'schedule_post':
        return <PageSchedulePost pageInfo={pageInfo} />;
      case 'edit_page_info':
        return <PageEditing pageInfo={pageInfo} />;
      case 'settings':
        return <>{renderTabSettings(id, productOwner?.page_owner_id)}</>;
      case 'product_hosting':
        return (
          <div className={classes.rootProduct}>
            <ManageProduct
              categories={categories}
              setCategories={setCategories}
              productList={productList}
              setProductList={setProductList}
              productSelected={productSelected}
              setProductSelected={setProductSelected}
              setOpenDialogDelete={setOpenDialogDelete}
              renderFilterStatus={renderFilterStatus}
              hasMore={hasMore}
              setHasMore={setHasMore}
              keyword={keyword}
              setKeyword={setKeyword}
              loaderProduct={loaderProduct}
              keyTab={keyTab}
              productInfo={productInfo}
              setTypeAction={setTypeAction}
              typeFilter={typeFilter}
              setTypeFilter={setTypeFilter}
              totalProductList={totalProductList}
              setTotalProductList={setTotalProductList}
              rowsPerPage={rowsPerPage}
              setRowsPerPage={setRowsPerPage}
              minSale={minSale}
              setMinSale={setMinSale}
              maxSale={maxSale}
              setMaxSale={setMaxSale}
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortByURL={sortByURL}
              page_owner_id={productOwner?.page_owner_id}
              flashSale={true} //true = không hiển thị flashSale
              filterUrl={filterUrl}
              setFilterUrl={setFilterUrl}
              setReloadProductList={setReloadProductList}
              setOpenSnackbar={setOpenSnackbar}
              setNoti={setNoti}
              handleGetProductList={handleGetProductList}
              setFilterViolet={setFilterViolet}
              filterViolet={filterViolet}
              isLoadingProduct={isLoadingProducts}
            />
          </div>
        );

      case 'product_shipping':
      case 'product_order':
        return (
          <div className={classes.rootProduct}>
            {match.params.id ? (
              <OrderDetail
                setOpenSnackbar={setOpenSnackbar}
                setNoti={setNoti}
              />
            ) : (
              <div className={classes.wrapProduct}>
                <ManageOrders
                  setOpenSnackbar={setOpenSnackbar}
                  setNoti={setNoti}
                  productSelected={productSelected}
                  setProductSelected={setProductSelected}
                  loaderProduct={loaderProduct}
                />
              </div>
            )}
          </div>
        );

      case 'brand':
        return <ManageBrand />;

      case 'vouchers':
        return (
          <div className={classes.rootProduct}>
            {!id ? (
              <div>
                <ManageVoucher
                  loaderProduct={loaderProduct}
                  setOpenSnackbar={setOpenSnackbar}
                  setNoti={setNoti}
                />
              </div>
            ) : (
              <div>
                <CUVoucher
                  setOpenSnackbar={setOpenSnackbar}
                  setNoti={setNoti}
                />
              </div>
            )}
          </div>
        );

      case 'flash_sale':
        return (
          <ManageFlashSale
            loaderProduct={loaderProduct}
            pageId={productOwner?.page_owner_id}
          />
        );

      case 'create_flash_shop':
        return (
          <CUFlashSale setOpenSnackbar={setOpenSnackbar} setNoti={setNoti} />
        );

      case 'combos_promotion':
        return !id ? (
          <ManageCombo
            loaderProduct={loaderProduct}
            pageId={productOwner?.page_owner_id}
          />
        ) : (
          <CUCombosPromotion
            setOpenSnackbar={setOpenSnackbar}
            setNoti={setNoti}
          />
        );

      case 'shop_program':
        return !id ? (
          <ManageShopProgram
            loaderProduct={loaderProduct}
            pageId={productOwner?.page_owner_id}
          />
        ) : (
          <CUShopProgram setOpenSnackbar={setOpenSnackbar} setNoti={setNoti} />
        );

      case 'finance':
        return statusLoginFinance ? (
          <ManageFinance
            loaderProduct={loaderProduct}
            pageId={productOwner?.page_owner_id}
          />
        ) : null;

      case 'size_chart':
        return !id
          ? productOwner?.page_owner_id && (
              <ManageSizeChart
                loaderProduct={loaderProduct}
                pageId={productOwner?.page_owner_id}
              />
            )
          : productOwner?.page_owner_id && (
              <CUSizeChart
                loaderProduct={loaderProduct}
                pageId={productOwner?.page_owner_id}
              />
            );

      case 'create_product':
        return (
          <CUProductVariant
            setOpenSnackbar={setOpenSnackbar}
            setNoti={setNoti}
          />
        );
      case 'edit_product':
        if (product?.isLoading) {
          return (
            <Box className={classes.isLoadingEditProduct}>
              <Box className="loader"></Box>
            </Box>
          );
        } else {
          return (
            <CUProductVariant
              setOpenSnackbar={setOpenSnackbar}
              setNoti={setNoti}
              productInfo={product?.info}
            />
          );
        }

      case 'shop_reviews':
        return <ShopReviews />;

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

  //action after reload
  React.useEffect(() => {
    if (match.params.key === 'product_hosting') {
      setSortBy(sortByURL || 'latest_product');
      setKeyword(keywordURL || '');
      setTypeFilter('name_product');
      const filterObj = {
        sort_by: sortByURL
      };
      filterObj[query.get('name_product') ? 'name_product' : 'sku_product'] =
        keywordURL;
      let filterArray = Object.entries(filterObj)
        .map(([key, value]) => {
          if (value) {
            return `${key}=${value}`;
          } else {
            return '';
          }
        })
        .filter(item => item !== '');
      let filterUrl = filterArray.reduce((result: string, value, index) => {
        if (index !== filterArray.length - 1) {
          return (result += value + '&');
        } else {
          return (result += value);
        }
      }, '');
      filterUrl ? setFilterUrl(`&${filterUrl}`) : setFilterUrl('');
    }
  }, [
    keywordURL,
    match.params.key,
    productOwner?.page_owner_id,
    query,
    sortByURL
  ]);

  // React.useEffect(() => {
  //   if (match.params.key === 'product_hosting') {
  //     setKeyTab(typeTabs);
  //     setTypeFilter('name_product');
  //   } else {
  //     setKeyTab(typeTabs);
  //     setTypeFilter('name_product');
  //   }
  //   return () => {
  //     setKeyTab('all');
  //   };
  // }, [match.params.key, typeTabs]);

  React.useEffect(() => {
    const filterType = query.get('type_filter') || 'name_product';
    setTypeFilter(filterType);
  }, [query]);

  React.useEffect(() => {
    if (['product_hosting'].includes(match.params.key)) {
      handleGetProductList();
    }
  }, [
    pageURL,
    pageIdUrl,
    typeTabs,
    typeChildTabs,
    categoriesId,
    search,
    match.params.key,
    rowsPerPage,
    sortByURL,
    minSales,
    maxSales,
    reloadProductList,
    filterViolet
  ]);

  React.useEffect(() => {
    if (
      imageUpload?.hrefCurrent &&
      imageUpload?.hrefCurrent !== window.location.href
    ) {
      dispatch(resetRequest());
    }
  }, [JSON.stringify(imageUpload?.hrefCurrent)]);

  React.useEffect(() => {
    if (JSON.stringify(theme)) {
      let colorObj = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : pageInfo.banner?.meta?.original?.average_color,
        theme
      );
      setBgColor(colorObj);
    }
  }, [JSON.stringify(theme), JSON.stringify(imageUpload)]);

  React.useEffect(() => {
    setKeyTabHome({
      id: match.params.id || 'home',
      anchorEl: null
    });
  }, [match.params, productOwner?.page_owner_id, offSetUrl, rowsPerPage]);

  return (
    <>
      {pageInfo.id && renderShopManger()}

      {openDialogDelete && (
        <DialogConfirmDelete
          title={
            typeAction === 'delete'
              ? 'Xóa sản phẩm'
              : typeAction === 'activated'
              ? 'Hiện sản phẩm'
              : 'Ẩn sản phẩm'
          }
          text={`Bạn có chắc chắn muốn ${
            typeAction === 'delete'
              ? 'xóa'
              : typeAction === 'activated'
              ? 'hiện'
              : 'ẩn'
          } sản phẩm này không?`}
          open={openDialogDelete}
          handleClose={() => setOpenDialogDelete(false)}
          action={typeAction === 'delete' ? deleteProduct : hiddenProduct}
          labelButton={typeAction === 'delete' ? 'Xóa' : 'Lưu'}
          loading={isLoadingBtn}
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
};

export default MarketplaceShop;
