import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';

import { Add } from '@mui/icons-material';
import {
  Badge,
  Box,
  CardMedia,
  CircularProgress,
  Divider,
  Grid,
  IconButton,
  InputBase,
  Link,
  ListItem,
  ListItemText,
  Menu,
  MenuItem,
  Paper,
  Popper,
  Tooltip,
  Typography
} from '@mui/material';
import { createStyles, CSSProperties, makeStyles, useTheme } from '@mui/styles';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import ClickOutHandler from 'react-onclickout';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  getProductCategories,
  getSuggestCategoriesApi,
  getTopSeachApi,
  getTotalProductInCarts,
  saveSearchHistory,
  searchHistory
} from 'src/apis/socialMarketplace.api';
import pageDefault from 'src/assets/images/avatar_default.jpg';
import bestSeller from 'src/assets/images/marketPlace/bestSeller.png';
import cartIcon from 'src/assets/images/marketPlace/cart.png';
import fiveStars from 'src/assets/images/marketPlace/fiveStars.png';
import logoMK from 'src/assets/images/marketPlace/LogoMKP.png';
import myShop from 'src/assets/images/marketPlace/myShop.png';
import userIcon from 'src/assets/images/marketPlace/user.png';

import ButtonCustom from 'src/components/Button/Button';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
// import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';

import { isBrowser, isSmartTV } from 'react-device-detect';
import { boxShadow, lineClamp } from 'src/constants/styles';
import {
  getCountChildProduct,
  getListMyPageMarketRequest
} from 'src/store/action/socialProductAction';
import ModalCategories from './ModalCategories/ModalCategories';
import useEscapeKey from 'src/hooks/useEscapeKeyDown';
import useNoScrollBody from 'src/hooks/useNoScrollBody';

interface objStore {
  //default
  label: string;
  styleLabel: any; //object prototype css
  //non data

  //have data
  id?: string | number;
  pagesOwner?: string;
  action?(): any;
}

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        display: 'flex',
        flexDirection: 'column',
        height: '57px',
        width: '100%',
        backgroundColor: '#ffa023',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'sticky',
        [theme.breakpoints.up('lg')]: {
          padding: '10px 100px'
        },
        [theme.breakpoints.down('lg')]: {
          padding: '10px 10px'
        },
        zIndex: 99
      },
      logoAndMenuLeft: {
        display: 'flex',
        flexDirection: 'row',
        gap: '20px'
      },
      searchAndMenuRight: {
        display: 'flex',
        flexDirection: 'row',
        gap: '20px',
        justifyContent: 'flex-end'
      },
      banner: {
        width: '100%',
        display: 'flex',
        zIndex: 98,
        position: 'relative',
        justifyContent: 'center'
      },
      wrapperBanner: {
        zIndex: 201,
        position: 'relative',
        width: '100%',
        display: 'flex',
        maxHeight: '250px',
        justifyContent: 'center',
        cursor: 'pointer'
      },
      closeBanner: {
        position: 'absolute',
        top: '8px',
        right: '11px',
        color: '#fff',
        fontSize: '25px !important'
      },
      wrapSearch: {
        display: 'flex',
        width: '100%',
        // alignItems: 'center',
        justifyContent: 'space-between',
        [theme.breakpoints.up('xl')]: {
          maxWidth: '1600px'
        }
      },
      searchBar: {
        p: '2px 4px',
        display: 'flex',
        alignItems: 'center',
        maxHeight: '40px',
        boxShadow: 'none !important',
        justifyContent: 'space-between',
        marginRight: '20px',
        borderRadius: '10px !important',
        overFlow: 'hidden'
      },
      searchBarOpen: {
        p: '2px 4px',
        display: 'flex',
        alignItems: 'center',
        maxHeight: '40px',
        justifyContent: 'space-between',
        marginRight: '20px',
        borderRadius: '10px 10px 0px 0px !important'
      },
      input: {
        marginLeft: '15px !important',
        flex: 1
      },
      searchIcon: {
        width: '55px',
        borderRadius: 'unset !important'
      },
      typography: {
        color: '#fff',
        padding: '0 2px',
        fontSize: '13px !important',
        paddingRight: '15px',
        '&:hover': {
          cursor: 'pointer'
        }
      },
      itemFlex: {
        display: 'flex !important',
        alignItems: 'center !important',
        gap: '10px',
        // marginRight: '15px !important',
        borderRadius: '10px !important'
      },
      iconRight: {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center'
      },
      iconRightXl: {
        [theme.breakpoints.down('lg')]: {
          display: 'none'
        }
      },
      iconMarket: {
        width: '45px !important',
        height: 'auto !important',
        userDrag: 'none',
        userSelect: 'none'
      },
      truncateText: {
        ...lineClamp(1),
        overflowWrap: 'break-word'
      } as CSSProperties,
      focusItemStyle: {
        backgroundColor: theme.palette.button.primary.hover,
        width: '100%',
        color: `${theme.palette.text.primary} !important`,
        padding: '0px 10px'
      },
      unFocusItemStyle: {
        color: `${theme.palette.text.primary} !important`,
        width: '100%',
        '&:hover': {
          backgroundColor: theme.palette.button.primary.hover,
          cursor: 'pointer'
        },
        padding: '0px 10px'
      },
      wrapTitle: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        padding: '0px 10px'
      },
      wrapTitleLoaded: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        padding: '0px 10px',
        marginBottom: '5px'
      },
      loadingContainer: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center'
      },
      topSearchContainer: {
        display: 'flex',
        width: '100%',
        flex: 1
      },
      wrapTopSearch: {
        marginTop: '5px',
        height: '22px',
        fontSize: '.75rem',
        fontWeight: 300,
        lineHeight: '22px',
        // flexWrap: nowrap,
        // overflowY: visible,
        flexWrap: 'wrap',
        position: 'relative',
        overflowY: 'clip',
        width: '100%',
        display: 'flex'
      },
      leftMenuHeaderEl: {
        [theme.breakpoints.up('lg')]: {
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer'
        },
        [theme.breakpoints.down('lg')]: {
          display: 'none'
        }
      },
      iconLeftMenu: {
        width: '20px !important'
      },
      textLeftMenu: {
        color: 'white',
        fontSize: '14px',
        [theme.breakpoints.down('xl')]: {
          fontSize: '12px !important'
        },
        [theme.breakpoints.down('lg')]: {
          display: 'none'
        },
        fontWeight: 600
      },
      wrapCateMenu: {
        [theme.breakpoints.down('lg')]: {
          display: 'none !important'
        }
      },
      wrapMenu: {
        [theme.breakpoints.down('lg')]: {
          display: 'flex',
          alignItems: 'center',
          textAlign: 'center'
        },
        [theme.breakpoints.up('lg')]: {
          display: 'none'
        }
      },
      iconRightMenu: {
        width: '27px !important'
      },
      BannerImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center'
      }
    }),
  { index: 1 }
);

interface categoryParent {
  category_attributes: Array<any>;
  has_children: boolean;
  icon: string;
  id: string;
  level: number;
  parent_category_id: string;
  parent_tree: Array<any>;
  text: string;
}

export default function SearchProduct(props) {
  const { runningCampaigns, listCategory } = props;

  const firstCampaign = runningCampaigns?.find(
    campaign => campaign.position === 1
  );

  const theme: any = useTheme();
  const history = useHistory();
  const match = useRouteMatch();
  const location = useLocation();
  const url = new URLSearchParams(location.search);
  const classes = useStyles();
  const dispatch = useDispatch();

  const detailCart = useSelector(
    (state: any) => state.productReducer?.detailCart
  );
  const {
    listPage: pageMarketList,
    hasMore,
    isLoading
  } = useSelector((state: any) => state.productReducer.myPageMarket) ?? {};
  const meInfo = useSelector((state: any) => state.meReducer.info);

  let pagesOwner: Array<objStore> = [];

  pagesOwner = pageMarketList.map((el: any) => ({
    id: el.id,
    avatar_icon: el.avatar_media
      ? el.avatar_media.show_url ??
        el.avatar_media.preview_url ??
        el.avatar_media.url
      : pageDefault,
    label: el.title,
    action: () => handleAction(el),
    styleLabel: { width: '180px' }
  }));

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const [page, setPage] = useState(1);
  const funcLoad = () => {
    let pageLast = [...pagesOwner].pop();
    let maxId = pageLast?.id;
    dispatch(
      getListMyPageMarketRequest({
        page: page,
        limit: 10,
        page_purpose: 'sell_products',
        lengthPage: pageMarketList.length
      })
    );
    setPage(prevPage => prevPage + 1);
  };

  const [keyword, setKeyword] = useState<any>(
    url.get('q')?.toLocaleLowerCase() || ''
  );
  const [listSearchHistory, setListSearchHistory] = useState<any>([]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [anchorElMenu, setAnchorElMenu] = useState<null | HTMLElement>(null);
  const openMenu = Boolean(anchorElMenu);
  const [openHistory, setOpenHistory] = useState<any>(false);
  const [loading, setLoading] = useState<any>(false);
  const [focusItem, setFocusItem] = useState<any>(-1);
  const [focusData, setFocusData] = useState<any>(null);
  const [topSearch, setTopSearch] = useState<any>({});
  const [isSearching, setIsSearching] = useState<boolean>(true);
  const [suggestCategories, setSuggestCategories] = useState<any[]>([]);
  const [showBanner, setShowBanner] = useState(false);
  const [openCategories, setOpenCategories] = useState<boolean>(false);
  const refSearch: any = useRef<any>(null);
  const ref: any = useRef<any>(null);

  const handleCloseMenu = () => {
    setAnchorElMenu(null);
  };

  const showBannerPage = ['/marketplace/home', '/marketplace/flash_sale/:id?'];

  useEffect(() => {
    if (showBannerPage.includes(match.path)) {
      setShowBanner(true);
    } else {
      setShowBanner(false);
    }
    setOpenCategories(false);
  }, [match.path]);

  useEscapeKey(() => {
    if (openCategories) {
      setOpenCategories(false);
    }
  });

  useNoScrollBody(openCategories);

  // const [listCategoriesParent, setListCategoriesParent] = useState<
  //   Array<categoryParent>
  // >([]);
  // useEffect(() => {
  //   const handleGetData = async () => {

  //     const dataListCategoriesPArent = await getProductCategories();
  //     setListCategoriesParent(dataListCategoriesPArent.data);
  //   };
  //   handleGetData();
  // }, []);

  const topPositionCss = 56;

  const getListTopSearch = async () => {
    let res = await getTopSeachApi();
    if (res.status === 200) {
      setTopSearch(() => res.data);
    }
  };

  const listCategoryAccount = [
    [
      {
        id: 'my_order',
        label: 'Đơn hàng của tôi',
        icon: 'fa-light fa-bags-shopping',
        action: () => {
          history.push(`/products/past`);
          setKeyword('');
        }
      },
      {
        id: 'my_addresses',
        label: 'Địa chỉ của tôi',
        icon: 'fal fa-map-marker-alt',
        action: () => {
          history.push(`/products/my_addresses`);
          setKeyword('');
        }
      },
      {
        id: 'my_voucher',
        label: 'Kho voucher',
        icon: 'fa-light fa-wallet',
        action: () => {
          history.push(`/products/voucher_wallet?time=all&voucher_type=all`);
          setKeyword('');
        }
      },
      {
        id: 'invites',
        label: 'Lời mời',
        icon: 'fa-light fa-calendar-circle-user',
        action: () => {
          history.push(`/products/invites`);
          setKeyword('');
        }
      },
      {
        id: 'interested',
        label: 'Quan tâm',
        icon: 'fa-light fa-address-card',
        action: () => {
          history.push(`/products/interested`);
          setKeyword('');
        }
      }
    ]
  ];

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpenHistory(true);
  };
  const handleClickMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElMenu(event.currentTarget);
  };

  const fetchSearchHistory = async () => {
    let response;
    response = await searchHistory({
      entity_type: 'Product',
      limit: 10
    });
    if (response.status === 200) {
      setLoading(false);
      setListSearchHistory(response.data);
    }
  };

  const postSearchHistory = async (text: any = null) => {
    let response;
    response = await saveSearchHistory({
      entity_id: null,
      entity_type: 'Product',
      keyword: text
        ? text
        : keyword !== ''
        ? keyword.toLowerCase()
        : focusData?.keyword
    });
    if (response.status === 200) {
      // setLoading(false);
    }
  };

  const getCart = async () => {
    let response = await getTotalProductInCarts();
    if (response.status === 200) {
      dispatch(getCountChildProduct(response.data?.count_products || 0));
    }
  };

  useEffect(() => {
    getListTopSearch();
  }, []);

  useEffect(() => {
    return () => {
      setListSearchHistory([]);
    };
  }, [match.path, JSON.stringify(match.params)]);

  useEffect(() => {
    if (
      match.path.includes('marketplace') ||
      match.path.includes('products') ||
      match.path.includes('product')
    ) {
      getCart();
    }
  }, []);

  useEffect(() => {
    if (suggestCategories?.length === 0) {
      setIsSearching(true);
    }
    const timer = setTimeout(() => {
      handleSuggestCategories(keyword);
    }, 200);
    return () => {
      clearTimeout(timer);
    };
  }, [keyword]);

  const handleOnKeyDown = event => {
    let nextItemCount = 0;
    if (event.keyCode === 40) {
      nextItemCount = (focusItem + 1) % listSearchHistory?.length;
      setFocusData(listSearchHistory[nextItemCount]);
    }
    if (event.keyCode === 38) {
      nextItemCount =
        (focusItem + listSearchHistory?.length - 1) % listSearchHistory?.length;
      setFocusData(listSearchHistory[nextItemCount]);
    }
    if (event.keyCode === 8) {
      setFocusItem(-1);
      setFocusData(null);
    }
    setFocusItem(nextItemCount);
  };

  const handleSearch = () => {
    if (keyword !== '' && keyword.trim() !== '') {
      postSearchHistory();
      history.push(
        `/product/search?q=${encodeURIComponent(
          keyword.trim().toLowerCase()
        )}&sort_by=popular`
      );
    } else if (focusData?.keyword) {
      setKeyword(focusData?.keyword?.toLowerCase());
      postSearchHistory();
      history.push(
        `/product/search?q=${encodeURIComponent(
          focusData?.keyword?.trim()?.toLowerCase()
        )}&sort_by=popular`
      );
    }
    setOpenHistory(false);
    setAnchorEl(null);
    setFocusItem(-1);
    setFocusData(null);
  };

  const handleSuggestCategories = async keyword => {
    if (keyword !== '') {
      const res = await getSuggestCategoriesApi({ q: keyword });
      if (res.status === 200) {
        setSuggestCategories(res.data);
        setIsSearching(false);
      }
    } else {
      setSuggestCategories([]);
    }
  };

  const handleAction = el => {
    history.push(
      `/marketplace/shop/${
        !meInfo.identity_verification ||
        (!el?.identity_verification && el?.page_type === 'business') ||
        !el?.province?.id
          ? 'welcome_market'
          : 'product_hosting'
      }?page_id=${el.id}&page=1&type=all`
    );
  };
  const elementNoOptions = useMemo(() => {
    return (
      <Typography
        sx={{
          paddingY: '10px',
          fontSize: '14px',
          display: '-webkit-box',
          overflow: 'hidden',
          WebkitLineClamp: 1,
          WebkitBoxOrient: 'vertical',
          fontWeight: '300',
          textAlign: 'center',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        }}
      >
        Bạn chưa có trang bán hàng
      </Typography>
    );
  }, [theme]);
  const elementFooterPopup = useMemo(() => {
    return (
      <Box
        sx={{
          position: 'sticky',
          bottom: 0,
          zIndex: 1,
          paddingTop: '5px',
          paddingBottom: '10px',
          backgroundColor: theme.palette.mode === 'dark' ? '#2f3031' : '#fff'
        }}
      >
        <ButtonCustom
          label={
            <div className={classes.itemFlex}>
              <Typography
                sx={{
                  display: '-webkit-box',
                  overflow: 'hidden',
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: 'vertical',
                  fontWeight: '500'
                }}
              >
                <Add sx={{ fontSize: '12px' }} />
                Tạo trang bán hàng
              </Typography>
            </div>
          }
          style={{
            position: 'sticky',
            bottom: 0,
            zIndex: 1,
            backgroundColor:
              theme.palette.mode === 'dark' ? '#1e1e1e' : '#f1f2f5',
            color: 'text.primary',
            justifyContent: 'center',
            width: 'auto',
            margin: '6px 10px 0 10px',
            '&:hover': {
              color: '#f38434'
            }
          }}
          action={() => {
            history.push(`/pages/creation?page_purpose=sell_products`);
          }}
        />
      </Box>
    );
  }, [theme]);
  const open = Boolean(anchorEl);
  const id = openHistory ? 'history-search-market' : undefined;

  const renderListLoading = () => {
    return (
      <Box className={classes.wrapTitle}>
        <Box className={classes.loadingContainer}>
          <CircularProgress sx={{ color: '#b4b4b4' }} size="25px" />
        </Box>
      </Box>
    );
  };

  return (
    <>
      <Box className={classes.root} ref={ref} sx={{ top: topPositionCss }}>
        <Box className={classes.wrapSearch} style={{ width: '100%' }}>
          <Box className={classes.logoAndMenuLeft}>
            <div
              style={{ marginRight: '20px', cursor: 'pointer' }}
              onClick={() => {
                setOpenCategories(false);
                history.push('/marketplace/home');
                setKeyword('');
              }}
            >
              <CardMedia
                alt="Logo market"
                image={logoMK}
                component="img"
                className={classes.iconMarket}
              />
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                gap: '30px',
                alignItems: 'center'
              }}
            >
              <div
                className={classes.leftMenuHeaderEl}
                onClick={() => {
                  scrollToTop();
                  history.push('/marketplace/best_seller?sort_by=top_sales');
                }}
              >
                <CardMedia
                  alt="Best Seller"
                  image={bestSeller}
                  component="img"
                  sx={{ marginBottom: '3px' }}
                  className={classes.iconLeftMenu}
                />
                <Typography
                  variant="subtitle2"
                  className={classes.textLeftMenu}
                >
                  Mua nhiều nhất
                </Typography>
              </div>
              <div
                className={classes.leftMenuHeaderEl}
                onClick={() => {
                  scrollToTop();
                  history.push(
                    '/marketplace/full_star?product_category_id=all'
                  );
                }}
              >
                <CardMedia
                  alt="Five stars"
                  image={fiveStars}
                  component="img"
                  className={classes.iconLeftMenu}
                />
                <Typography
                  variant="subtitle2"
                  className={classes.textLeftMenu}
                >
                  Đánh giá 5 sao
                </Typography>
              </div>
              <Grid alignItems="center" className={classes.wrapCateMenu}>
                <IconButton
                  onClick={() => setOpenCategories(!openCategories)}
                  sx={{
                    color: '#fff',
                    '&:hover': {
                      backgroundColor: 'transparent'
                    }
                  }}
                >
                  {!openCategories && <MenuIcon />}
                  {openCategories && <CloseIcon />}
                  <Typography
                    marginLeft={'8px'}
                    variant="subtitle2"
                    className={classes.textLeftMenu}
                  >
                    Danh mục
                  </Typography>
                </IconButton>
              </Grid>
            </div>
          </Box>
          <Box className={classes.searchAndMenuRight}>
            <Box
              sx={{
                maxWidth: '320px',
                display: 'flex',
                justifyContent: 'center',
                flexDirection: 'column'
              }}
            >
              <ClickOutHandler
                onClickOut={() => {
                  setAnchorEl(null);
                  setOpenHistory(false);
                }}
              >
                <Paper
                  className={
                    !openHistory ? classes.searchBar : classes.searchBarOpen
                  }
                  aria-describedby={id}
                  sx={{
                    width: '100%',
                    borderRadius: '30px !important'
                  }}
                  ref={refSearch}
                  onClick={e => {
                    handleClick(e);

                    if (!listSearchHistory?.length) {
                      setLoading(true);
                      fetchSearchHistory();
                    }
                  }}
                  onKeyDown={handleOnKeyDown}
                >
                  <InputBase
                    className={classes.input}
                    value={keyword}
                    placeholder="Tìm kiếm sản phẩm"
                    onClick={() => {
                      setOpenCategories(false);
                    }}
                    onChange={event => {
                      setAnchorEl(event.currentTarget);
                      setOpenHistory(true);
                      setKeyword(event.target.value?.toLowerCase());
                    }}
                    onKeyPress={e => {
                      if (e.key === 'Enter') {
                        handleSearch();
                      }
                    }}
                    inputProps={{
                      maxLength: 120,
                      'aria-label': 'search product'
                    }}
                  />
                  <IconButton
                    type="button"
                    className={classes.searchIcon}
                    aria-label="search"
                    onClick={handleSearch}
                  >
                    <SearchIcon />
                  </IconButton>
                </Paper>
              </ClickOutHandler>
              {keyword === '' ? (
                <Popper
                  id={id}
                  open={openHistory}
                  anchorEl={anchorEl}
                  placement="bottom-start"
                  style={{
                    position: 'relative',
                    zIndex: 1002
                  }}
                  disablePortal
                >
                  <Box
                    sx={{
                      ...boxShadow,
                      padding: '10px 0px',
                      bgcolor: 'background.primary',
                      width: refSearch.current?.clientWidth,
                      top: 5,
                      position: 'absolute',
                      borderRadius: '10px'
                      // marginLeft: '-10px !important'
                    }}
                  >
                    {!loading ? (
                      listSearchHistory?.length ? (
                        <>
                          <Box className={classes.wrapTitleLoaded}>
                            <Typography fontSize="17px" fontWeight="600">
                              Tìm kiếm gần đây
                            </Typography>
                          </Box>
                          {listSearchHistory.map((el: any) => {
                            return (
                              <Link
                                key={el.id}
                                onClick={() => {
                                  setAnchorEl(null);
                                  history.push(
                                    `/product/search?q=${
                                      encodeURIComponent(
                                        el?.keyword?.toLowerCase()
                                      ) ??
                                      encodeURIComponent(
                                        focusData?.keyword?.toLowerCase()
                                      )
                                    }&sort_by=popular`
                                  );
                                  setKeyword(
                                    el?.keyword?.toLowerCase() ??
                                      focusData?.keyword?.toLowerCase()
                                  );
                                  postSearchHistory(el.keyword);
                                  setFocusItem(-1);
                                  setFocusData(null);
                                }}
                                underline="none"
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center'
                                  }}
                                  className={
                                    el.id === focusData?.id
                                      ? classes.focusItemStyle
                                      : classes.unFocusItemStyle
                                  }
                                >
                                  <ListItem
                                    disablePadding
                                    sx={{ padding: '3px 3px' }}
                                  >
                                    <ListItemText
                                      primary={
                                        <Typography sx={{ width: '86%' }}>
                                          {el.keyword}
                                        </Typography>
                                      }
                                      className={classes.truncateText}
                                    />
                                  </ListItem>
                                </div>
                              </Link>
                            );
                          })}
                        </>
                      ) : (
                        <Typography
                          sx={{
                            fontSize: 15,
                            fontWeight: 400,
                            color: '#8a8d91',
                            textAlign: 'center',
                            margin: '5px 0px'
                          }}
                        >
                          Không có tìm kiếm nào gần đây
                        </Typography>
                      )
                    ) : (
                      <Box className={classes.wrapTitle}>
                        <Box className={classes.loadingContainer}>
                          <CircularProgress
                            sx={{ color: '#b4b4b4' }}
                            size="25px"
                          />
                        </Box>
                      </Box>
                    )}
                  </Box>
                </Popper>
              ) : (
                <Popper
                  id={id}
                  open={openHistory}
                  anchorEl={anchorEl}
                  placement="bottom-start"
                  style={{
                    position: 'relative',
                    zIndex: 1002
                  }}
                  disablePortal
                >
                  <Box
                    sx={{
                      ...boxShadow,
                      padding: '10px 0px',
                      bgcolor: 'background.primary',
                      width: refSearch.current?.clientWidth,
                      top: 5,
                      position: 'absolute',
                      borderRadius: '10px'
                    }}
                  >
                    {isSearching ? (
                      renderListLoading()
                    ) : suggestCategories?.length > 0 ? (
                      suggestCategories.map(category => (
                        <Link
                          key={category.id}
                          onClick={() => {
                            setAnchorEl(null);
                            history.push(
                              `/product/search?q=${category.name?.toLowerCase()}&sort_by=popular`
                            );
                            setKeyword(category?.name?.toLowerCase());
                            postSearchHistory(category.name);
                            setFocusItem(-1);
                            setFocusData(null);
                          }}
                          underline="none"
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center'
                            }}
                            className={classes.unFocusItemStyle}
                          >
                            <ListItem
                              disablePadding
                              sx={{ padding: '3px 3px' }}
                            >
                              <ListItemText
                                primary={
                                  <Typography sx={{ width: '86%' }}>
                                    {category.name}
                                  </Typography>
                                }
                                className={classes.truncateText}
                              />
                            </ListItem>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <Typography
                        sx={{
                          fontSize: 15,
                          fontWeight: 400,
                          color: '#8a8d91',
                          textAlign: 'center',
                          margin: '5px 0px'
                        }}
                      >
                        Không tìm thấy kết quả phù hợp.
                      </Typography>
                    )}
                  </Box>
                </Popper>
              )}
              {/* <Box className={classes.topSearchContainer}>
              <Box className={classes.wrapTopSearch}>
                {Object.keys(topSearch)?.length
                  ? Object.keys(topSearch)?.map((item, index) => (
                      <Typography
                        fontSize={12}
                        className={classes.typography}
                        key={index}
                        onClick={() => {
                          history.push(
                            `/product/search?q=${item?.toLowerCase()}&sort_by=popular`
                          );
                          setKeyword(item?.toLowerCase());
                          postSearchHistory(item);
                        }}
                      >
                        {item}
                      </Typography>
                    ))
                  : null}
              </Box>
            </Box> */}
            </Box>

            <Box
              className={classes.iconRight}
              onClick={() => {
                setOpenCategories(false);
              }}
            >
              {isBrowser || isSmartTV ? (
                <IconButtonOptions
                  isLoading={isLoading ? 'await' : 'noAwait'}
                  styleLoading={{
                    minHeight: '100px',
                    alignItems: 'center'
                  }}
                  // name="Shop của tôi"
                  styleNameButton={{
                    color: '#fff'
                  }}
                  icon={
                    <Tooltip title="Gian hàng của tôi">
                      <div className={classes.itemFlex}>
                        <CardMedia
                          alt="User"
                          image={myShop}
                          component="img"
                          className={classes.iconRightMenu}
                        />
                      </div>
                    </Tooltip>
                  }
                  styleAvatar={{
                    width: 25,
                    height: 'auto',
                    borderRadius: 'none'
                  }}
                  openPopup={true}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    backgroundColor: 'transparent',
                    '&:hover': {
                      backgroundColor: 'transparent'
                    }
                  }}
                  styleButtonItem={{
                    marginTop: pagesOwner.length >= 4 ? '0px' : '10px'
                  }}
                  options={[
                    pagesOwner.map((el: any) => ({
                      ...el
                    }))
                  ]}
                  styleSearch={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 1,
                    backgroundColor:
                      theme.palette.mode === 'dark' ? '#2f3031' : '#fff',
                    padding: '10px 10px 0'
                  }}
                  styleListMenu={{
                    padding: '0 !important',
                    minWidth: '280px',
                    height: pagesOwner.length >= 4 ? '250px' : 'fit-content',
                    overflowY: 'scroll'
                  }}
                  styleListOption={
                    pagesOwner[0] && {
                      minHeight: '143px'
                    }
                  }
                  stylePopup={{
                    zIndex: '1001',
                    display: 'flex'
                  }}
                  widthListItem="275px"
                  styleChecked="0px"
                  searchFeature={pagesOwner.length >= 4 ? true : false}
                  actionSearch={
                    pagesOwner.length >= 4
                      ? el => {
                          handleAction(el);
                        }
                      : false
                  }
                  infiniteScroll={true}
                  hasMore={hasMore}
                  funcLoad={funcLoad}
                  scrollableTarget="scroll-paper"
                  paramsSearchPage={{ page_purpose: 'sell_products' }}
                  elementNoOptions={elementNoOptions}
                  contentFooterPopup={elementFooterPopup}
                  footerPopup={true}
                />
              ) : null}
              <Box className={classes.iconRightXl}>
                <IconButtonOptions
                  icon={
                    <Tooltip title="Tài khoản">
                      <div className={classes.itemFlex}>
                        <CardMedia
                          alt="User"
                          image={userIcon}
                          sx={{ marginTop: '1px', width: '24px !important' }}
                          component="img"
                          className={classes.iconRightMenu}
                        />
                      </div>
                    </Tooltip>
                  }
                  style={{
                    backgroundColor: 'transparent !important',
                    alignItems: 'flex-start',
                    marginRight: '5px !important',
                    marginBottom: '10px !important'
                  }}
                  openPopup={true}
                  options={listCategoryAccount}
                  typePopup="popover"
                />
              </Box>
              <Box className={classes.iconRightXl}>
                <IconButton
                  onClick={() => {
                    window.scrollTo({
                      top: 0
                    });
                    history.push(`/products/cart`);
                    setKeyword('');
                  }}
                >
                  <Tooltip title="Giỏ hàng">
                    <Badge
                      badgeContent={
                        detailCart ? detailCart?.countChildProduct : 0
                      }
                      color="error"
                    >
                      <CardMedia
                        alt="Cart"
                        sx={{ marginTop: '1px', width: '28px !important' }}
                        image={cartIcon}
                        component="img"
                        className={classes.iconRightMenu}
                      />
                    </Badge>
                  </Tooltip>
                </IconButton>
              </Box>
            </Box>

            <Box className={classes.wrapMenu}>
              <Tooltip title="Danh mục">
                <IconButton
                  onClick={handleClickMenu}
                  size="small"
                  sx={{
                    color: '#fff',
                    '&:hover': {
                      backgroundColor: 'transparent'
                    }
                  }}
                  aria-controls={open ? 'account-menu' : undefined}
                  aria-haspopup="true"
                  aria-expanded={open ? 'true' : undefined}
                >
                  <MenuIcon />
                </IconButton>
              </Tooltip>
            </Box>
            <Menu
              anchorEl={anchorElMenu}
              id="account-menu"
              open={openMenu}
              onClose={handleCloseMenu}
              onClick={handleCloseMenu}
              PaperProps={{
                elevation: 0,
                sx: {
                  overflow: 'visible',
                  filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                  mt: 1.5,
                  '& .MuiAvatar-root': {
                    width: 32,
                    height: 32,
                    ml: -0.5,
                    mr: 1
                  },
                  '&:before': {
                    content: '""',
                    display: 'block',
                    position: 'absolute',
                    top: 0,
                    right: 14,
                    width: 10,
                    height: 10,
                    bgcolor: 'background.paper',
                    transform: 'translateY(-50%) rotate(45deg)',
                    zIndex: 0
                  }
                }
              }}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <MenuItem
                onClick={() => {
                  history.push(`/products/cart`);
                  setKeyword('');
                }}
              >
                <Grid
                  container
                  justifyContent="start"
                  alignItems="center"
                  spacing={2}
                >
                  <Grid item>
                    <i
                      className="fa-light fa-cart-shopping"
                      style={{ fontSize: '18px', marginLeft: '6px' }}
                    ></i>
                  </Grid>
                  <Grid item>Giỏ hàng</Grid>
                </Grid>
              </MenuItem>
              <Divider />
              <MenuItem
                onClick={() => {
                  history.push(`/products/past`);
                  setKeyword('');
                }}
              >
                <Grid
                  container
                  justifyContent="start"
                  alignItems="center"
                  spacing={2}
                >
                  <Grid item>
                    <i
                      className="fa-light fa-bags-shopping"
                      style={{ fontSize: '18px', marginLeft: '8px' }}
                    ></i>
                  </Grid>
                  <Grid item>Đơn hàng của tôi</Grid>
                </Grid>
              </MenuItem>
              <MenuItem
                onClick={() => {
                  history.push(`/products/my_addresses`);
                  setKeyword('');
                }}
              >
                <Grid
                  container
                  justifyContent="start"
                  alignItems="center"
                  spacing={2}
                >
                  <Grid item>
                    <i
                      className="fal fa-map-marker-alt"
                      style={{ fontSize: '18px', marginLeft: '12px' }}
                    ></i>
                  </Grid>
                  <Grid item sx={{ marginLeft: '4px' }}>
                    Địa chỉ của tôi
                  </Grid>
                </Grid>
              </MenuItem>

              <MenuItem
                onClick={() => {
                  history.push(
                    `/products/voucher_wallet?time=all&voucher_type=all`
                  );
                  setKeyword('');
                }}
              >
                <Grid
                  container
                  justifyContent="start"
                  alignItems="center"
                  spacing={2}
                >
                  <Grid item>
                    <i
                      className="fa-light fa-wallet"
                      style={{ fontSize: '18px', marginLeft: '10px' }}
                    ></i>
                  </Grid>
                  <Grid item sx={{ marginLeft: '2px' }}>
                    Kho voucher
                  </Grid>
                </Grid>
              </MenuItem>
              <MenuItem
                onClick={() => {
                  history.push(`/products/invites`);
                  setKeyword('');
                }}
              >
                <Grid
                  container
                  justifyContent="start"
                  alignItems="center"
                  spacing={2}
                >
                  <Grid item>
                    <i
                      className="fa-light fa-calendar-circle-user"
                      style={{ fontSize: '18px', marginLeft: '12px' }}
                    ></i>
                  </Grid>
                  <Grid item>Lời mời</Grid>
                </Grid>
              </MenuItem>
              <MenuItem
                onClick={() => {
                  history.push(`/products/interested`);
                  setKeyword('');
                }}
              >
                <Grid
                  container
                  justifyContent="start"
                  alignItems="center"
                  spacing={2}
                >
                  <Grid item>
                    <i
                      className="fa-light fa-address-card"
                      style={{ fontSize: '18px', marginLeft: '12px' }}
                    ></i>
                  </Grid>
                  <Grid item>Quan tâm</Grid>
                </Grid>
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </Box>
      {openCategories && (
        <ModalCategories
          listCategoriesParent={listCategory}
          setOpenCategories={setOpenCategories}
        />
      )}
      <Box className={classes.banner}>
        {showBanner &&
        (firstCampaign?.second_banner?.url ||
          firstCampaign?.first_banner?.url) ? (
          <div className={classes.wrapperBanner}>
            <img
              onClick={() => {
                firstCampaign?.campaign_type === 'flash_sale'
                  ? history.push(`/marketplace/flash_sale/${firstCampaign.id}`)
                  : history.push(`/marketplace/campaign/${firstCampaign.id}`);
              }}
              src={
                firstCampaign?.first_banner?.url ||
                firstCampaign?.second_banner?.url
              }
              alt="banner MK"
              className={classes.BannerImage}
            />
            {/* <CloseIcon
              className={classes.closeBanner}
              onClick={() => setShowBanner(false)}
            /> */}
          </div>
        ) : null}
      </Box>
    </>
  );
}
