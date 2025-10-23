import React from 'react';
import { PATHS } from 'src/constants/paths';
import PageDetail from 'src/pages/Pages/PageDetail';
import PagePreview from '../PageCreateUpdate/PagePreview';
import PageDiscover from './PageDiscover';
import PageInvite from './PageInvite';

import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Grid,
  Link,
  Skeleton,
  Typography
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { getCountMessagePage } from 'src/apis/socialChat.apis';
import {
  getListInvitedPageApi,
  getListPagesApi,
  getPageCategoriesApi,
  getStatusAlertsApi
} from 'src/apis/socialPages.api';
import { getListInvitedAdminPage } from 'src/apis/socialUser';
import offersBackground from 'src/assets/images/offers_background.png';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonCustom from 'src/components/Button/Button';
import Loading from 'src/components/Loading/Loading';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { boxShadow, buttonColor } from 'src/constants/styles';
import {
  getListMyPageReq,
  getTotalCensorshipDiary,
  updateHasMore
} from 'src/store/action/socialPageAction';
import PageLiked from './PageLiked';
import { ResponseApi } from 'src/@types/api';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        display: 'flex',
        marginTop: 20,
        marginBottom: 20,
        width: '100%',
        justifyContent: 'center'
      },
      coverWidgets: {
        width: '100%',
        height: '100%'
      },
      feed: {
        width: '66%',
        borderRadius: '10px'
      },
      feedPreview: {
        padding: '0px 10px',
        width: '95%',
        maxWidth: '1200px',
        backgroundColor: 'button.primary.background',
        borderRadius: '10px'
      },
      pageList: {
        width: '100%'
      },
      pageDiscover: {
        width: '95%',
        maxWidth: '1120px'
      },
      pageInvites: {
        display: 'flex',
        flexDirection: 'column'
      },
      topVisibility: {
        width: '100%',
        margin: '10px 0',
        padding: '10px 10px 20px',
        backgroundColor: theme.palette.background.primary,
        borderRadius: '10px'
      },
      cardContent: {
        padding: '16px 4px !important'
      },
      buttonNoti: {
        padding: '10px 3px !important',
        '& .MuiButton-startIcon': {
          marginRight: '15px'
        },
        fontSize: '15px !important',
        fontWeight: '400 !important'
      },
      buttonMess: {
        marginLeft: '20px !important',
        padding: '10px 10px !important',
        '& .MuiButton-startIcon': {
          marginRight: '15px'
        },
        fontFamily:
          'Segoe UI, Roboto,Tahoma,Geneva,Verdana,sans-serif !important',
        fontSize: '15px !important',
        fontWeight: '400 !important'
      },
      wrapHeader: {
        backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
        borderRadius: 10,
        padding: '10px 10px 0px 10px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        // [theme.breakpoints.down('xl')]: {
        //   width: '95%'
        // },
        marginTop: 20,
        ...boxShadow
      },
      LinkButon: {
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        wordBreak: 'break-all'
      },
      boxNodata: {
        backgroundColor: 'background.primary',
        borderRadius: 10,
        width: '100%',
        padding: '10px',
        margin: '20px 0px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      },
      optionFilter: {
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        marginTop: '30px'
      },
      cardBox: {
        display: 'flex',
        justifyContent: 'space-between',
        flexDirection: 'column',
        borderRadius: '10px',
        borderColor: '#ced0d3 !important',
        padding: '30px 10px',
        width: '100%',
        margin: '20px 0px'
      },
      cardItem: {
        display: 'flex',
        justifyContent: 'space-between',
        flexDirection: 'column',
        borderRadius: '10px',
        borderColor: '#ced0d3 !important',
        width: '100%',
        margin: '20px 0px',
        minHeight: '150px'
      },
      boxLoader: {
        display: 'flex',
        flexDirection: 'row',
        marginBottom: '-10px'
      },
      textNodata: {
        margin: 20,
        color: '#65676b',
        fontSize: 20,
        fontWeight: 700,
        textAlign: 'center',
        width: '100%',
        paddingBottom: '10px'
      },
      boxItem: {
        display: 'flex',
        flexDirection: 'row',
        marginBottom: '-10px'
      },
      cardAvatar: {
        display: 'flex',
        alignItems: 'center',
        padding: '12px'
      },
      boxMessage: {
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: '#0866FF',
        marginLeft: '10px'
      }
    }),
  { index: 1 }
);

const PageCenter = (props: any) => {
  const { refScroll } = props;
  const history = useHistory();
  const match: any = useRouteMatch();
  const classes = useStyles();
  const dispatch = useDispatch();
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const hasMore = useSelector((state: any) => state.pageReducer.hasMore);
  const loadingPageAdmin = useSelector(
    (state: any) => state.pageReducer.no_myPages
  );
  const [listPageCategories, setListPageCategories] = React.useState<any>([]);
  const [pageListInviteAdmin, setPageListInviteAdmin] = React.useState<any>([]);
  const [pagesList, setPagesList] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState<any>(true);
  const noneMobile = useMatchMedia('(min-width:947px)', true);
  const [page, setPage] = React.useState<any>(1);
  const [dataPageManagement, setDataPageManagement] = React.useState<any>([]);
  // const pagesAdmin =
  //   useSelector((state: any) => state.pageReducer.my_pages)?.map((el: any) => ({
  //     id: el.id,
  //     title: el.title,
  //     avatar: el.avatar_media
  //       ? el.avatar_media
  //       : {
  //           frame: null,
  //           show_url: meInfo?.avatar_static
  //         },
  //     username: el?.username,
  //     page_categories: el.page_categories,
  //     action: () => {
  //       if (el?.page_purpose === 'sell_products') {
  //         history.push(`/marketplace/shop/home?page_id=${el.id}`);
  //       } else {
  //         history.push(`/page/${el?.id ?? el.username}`);
  //       }
  //     },
  //     like_count: el.like_count,
  //     follow_count: el.follow_count,
  //     page_purpose: el.page_purpose,
  //     page_relationship: el.page_relationship
  //   })) ?? [];
  const pageId = match.params.id;

  const getCountMessageUnreadPage = async () => {
    try {
      let idPage = [] as any;
      dataPageManagement?.forEach((e: any) => {
        idPage.push(e.id);
      });

      let res = await getCountMessagePage(idPage);
      if (res.status === 200) {
        setDataPageManagement(preValue => {
          return preValue.map(item => ({
            ...item,
            countUnreadPage:
              (
                res.data.rooms.find(
                  secondItem => secondItem.teamId === item.id
                ) || {}
              ).countUnreadPage || 0
          }));
        });
      }
    } catch (error) {}
  };

  const handleRoutesChatPage = (id: number) => {
    history.push(`/page/${id}/chat`);
  };

  const fetchPageInvitesLike = async setStateFunction => {
    let response: ResponseApi = await getListInvitedPageApi(null);
    if (response.status === 200) {
      setStateFunction(response.data.data);
      setIsLoading(false);
    }
  };

  const fetchPageInvitesRole = async setStateFunction => {
    let response: ResponseApi = await getListInvitedAdminPage();
    if (response.status === 200) {
      setStateFunction(response.data.data);
    }
  };

  const getListCategories = async () => {
    let response = await getPageCategoriesApi('');
    setListPageCategories(response.data);
  };
  // const loadActivity = React.useCallback(
  //   params => {
  //     if (match.path === PATHS.PAGE) {
  //       dispatch(getListMyPageReq(params));
  //     }
  //   },
  //   [dispatch, match.params.key, match.path]
  // );

  const funcLoad = async () => {
    const newParams = {
      page: page,
      limit: 10,
      page_purpose: itemFilter.type === 'all' ? null : itemFilter.type
    };

    const response = await getListPagesApi(newParams);
    if (response.data && response.data?.length > 0) {
      if (page == 1) {
        setDataPageManagement(response.data);
      } else {
        setDataPageManagement([...dataPageManagement, ...response.data]);
      }

      // setPage(prevPage => prevPage + 1);
    } else {
      if (page == 1) {
        setDataPageManagement(response.data);
      }
      dispatch(updateHasMore(false));
    }
  };
  const handleOptionChange = item => {
    setPage(1);
    setItemFilter(item);
    dispatch(updateHasMore(true));
    // loadActivity({
    //   limit: 10,
    //   page_purpose: item.type === 'all' ? null : item.type,
    //   type: 'filter'
    // });
  };

  const handleScroll = () => {
    if (hasMore) {
      setPage(prevPage => prevPage + 1);
    }
  };
  const options = [
    {
      id: 1,
      label: 'Tất cả',
      width: '80px',
      action: () => {
        dispatch(updateHasMore(true));
        // loadActivity({
        //   limit: 10,
        //   type: 'filter'
        // });
      },
      type: 'all'
    },
    {
      id: 1,
      label: 'Trang nội dung',
      width: '120px',
      action: () => {
        dispatch(updateHasMore(true));
        setPage(1);
        setItemFilter('sell_products');
        // loadActivity({
        //   limit: 10,
        //   page_purpose: 'page_content',
        //   type: 'filter'
        // });
      },
      type: 'page_content'
    },
    {
      id: 1,
      label: 'Trang bán hàng',
      width: '120px',
      action: () => {
        dispatch(updateHasMore(true));
        setPage(1);
        setItemFilter('sell_products');
        // loadActivity({
        //   limit: 10,
        //   page_purpose: 'sell_products',
        //   type: 'filter'
        // });
      },
      type: 'sell_products'
    },
    {
      id: 1,
      label: 'Trang khoá học',
      width: '120px',
      action: () => {
        dispatch(updateHasMore(true));
        setPage(1);
        setItemFilter('sell_courses');
        // loadActivity({
        //   limit: 10,
        //   page_purpose: 'sell_courses',
        //   type: 'filter'
        // });
      },
      type: 'sell_courses'
    }
  ];
  const [itemFilter, setItemFilter] = React.useState<any>(options[0]);
  React.useEffect(() => {
    funcLoad();
  }, [page, itemFilter?.type]);

  React.useEffect(() => {
    if (dataPageManagement?.length > 0) {
      getCountMessageUnreadPage();
    }
  }, [JSON.stringify(dataPageManagement)]);

  const getCountAlertByPage = async () => {
    const res: any = await getStatusAlertsApi(pageId, null);
    dispatch(getTotalCensorshipDiary(res?.data?.meta?.total));
  };

  React.useEffect(() => {
    getCountAlertByPage();
  }, [pageId]);

  React.useEffect(() => {
    switch (match.path) {
      case PATHS.PAGE_DISCOVER: {
        break;
      }
      case PATHS.PAGE_INVITES: {
        fetchPageInvitesLike(setPagesList);
        fetchPageInvitesRole(setPageListInviteAdmin);
        break;
      }
      case PATHS.PAGE: {
        getListCategories();
        break;
      }
    }
  }, [JSON.stringify(match.path)]);
  const handleNavigation = el => {
    if (el?.page_purpose === 'sell_products') {
      history.push(`/marketplace/shop/home?page_id=${el.id}`);
    } else {
      history.push(`/page/${el?.id ?? el.username}`);
    }
  };
  const userSkeleton = (
    <Card className={classes.cardBox}>
      <Box className={classes.boxLoader}>
        <CardHeader
          avatar={
            <Skeleton
              animation="wave"
              variant="circular"
              width={60}
              height={60}
            />
          }
          title={<Skeleton animation="wave" height={20} width={250} />}
          subheader={<Skeleton animation="wave" height={20} width={350} />}
        />
      </Box>
    </Card>
  );
  const renderPageCenter = () => {
    switch (match.path) {
      case PATHS.PAGE_DISCOVER: {
        return (
          <div className={classes.pageDiscover}>
            <Typography
              variant="h5"
              fontWeight={700}
              sx={{ marginLeft: '20px' }}
            >
              Gợi ý cho bạn
            </Typography>
            <PageDiscover />
          </div>
        );
      }
      case PATHS.PAGE_CREATE: {
        return (
          <div className={classes.feedPreview}>
            <PagePreview />
          </div>
        );
      }

      case PATHS.PAGE_DETAIL || PATHS.MUSICSPACE_DETAIL: {
        return (
          <div
            className={classes.pageList}
            style={{
              height:
                match.params.key === 'chat' ? 'calc(100vh - 91px)' : 'inherit'
            }}
          >
            <PageDetail refScroll={refScroll} />
          </div>
        );
      }

      case PATHS.PAGE_INVITES: {
        return (
          <div
            className={classes.pageList}
            style={{
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <PageInvite
              pagesList={pagesList}
              pageListInviteAdmin={pageListInviteAdmin}
              isLoading={isLoading}
              meInfo={meInfo}
            />
          </div>
        );
      }

      case PATHS.PAGE_LIKED: {
        return (
          <div
            className={classes.pageList}
            style={{
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <PageLiked />
          </div>
        );
      }

      case PATHS.PAGE:
        return (
          <>
            <div
              className={classes.feed}
              style={{ width: noneMobile ? '66%' : '90%' }}
            >
              <div className={classes.topVisibility}>
                <Typography variant="h6" fontWeight={600}>
                  Trang bạn quản lý
                </Typography>
                <div className={classes.optionFilter}>
                  {options.map((item, index) => (
                    <ButtonCustom
                      key={index}
                      label={item.label}
                      action={() => handleOptionChange(item)}
                      style={{
                        width: item.width,
                        marginRight: '10px',
                        fontSize: '14px',
                        backgroundColor:
                          item.type === itemFilter.type
                            ? 'rgb(231, 243, 255)'
                            : 'button.custom.background',
                        color:
                          item.type === itemFilter.type
                            ? buttonColor.backgroundColor
                            : 'theme.palette.text.customColor'
                      }}
                    />
                  ))}
                </div>
              </div>

              {dataPageManagement?.length == 0 ? (
                <div className={classes.wrapHeader} style={{ ...boxShadow }}>
                  <Typography className={classes.textNodata}>
                    Không có dữ liệu
                  </Typography>
                </div>
              ) : dataPageManagement?.length > 0 ? (
                <InfiniteScroll
                  dataLength={dataPageManagement.length}
                  next={handleScroll}
                  hasMore={hasMore}
                  loader={userSkeleton}
                  style={{ overflow: 'hidden' }}
                  scrollThreshold={0.8}
                  endMessage={
                    <Box className={classes.boxNodata}>
                      <div style={{ marginRight: '20px' }}>
                        <Typography style={{ fontSize: 20 }}>
                          <b>Không còn dữ liệu!</b>
                        </Typography>
                      </div>
                      <img
                        alt="image"
                        src={offersBackground}
                        style={{ width: '50px' }}
                      ></img>
                    </Box>
                  }
                >
                  {dataPageManagement?.map((el: any, index: any) => {
                    return (
                      <Card
                        key={el.id}
                        sx={{ padding: noneMobile ? '10px 4px' : '0px' }}
                        className={classes.cardItem}
                      >
                        <Box className={classes.boxItem}>
                          <CardActions
                            className={classes.cardAvatar}
                            onClick={(
                              event: React.MouseEvent<
                                HTMLDivElement,
                                MouseEvent
                              >
                            ) => {
                              if (event.target === event.currentTarget) {
                                el?.action();
                              }
                            }}
                          >
                            <AvatarSocial
                              type="avatar"
                              avatarObj={el?.avatar_media}
                              style={{
                                width: 60,
                                height: 60,
                                margin: '0px 15px 0px 0px',
                                border: '1px solid #fff'
                              }}
                              isPopup
                              object={el}
                            />
                          </CardActions>
                          <CardContent
                            className={classes.cardContent}
                            sx={{
                              display: 'flex',
                              flexDirection: 'column'
                            }}
                          >
                            <Link
                              onClick={() => handleNavigation(el)}
                              underline="none"
                              component="button"
                              className={classes.LinkButon}
                              sx={{
                                fontWeight: 700,
                                fontSize: '20px',
                                display: 'flex',
                                justifyContent: 'start',
                                textAlign: 'start',
                                color: 'text.primary'
                              }}
                            >
                              {el?.title ? el.title : ''}
                            </Link>
                            <Grid
                              container
                              sx={{
                                display: 'flex',
                                flexDirection: 'row'
                              }}
                            >
                              <Grid item xs={12}>
                                <Typography variant="body1">
                                  {el?.page_categories?.length &&
                                  listPageCategories?.length
                                    ? listPageCategories.find(
                                        (item: any) =>
                                          item.id === el.page_categories[0].id
                                      )?.text
                                    : ''}
                                </Typography>
                              </Grid>
                              <Grid item xs={12}>
                                <CardActions
                                  sx={{
                                    display: 'flex',
                                    alignItems: 'start',
                                    padding: 0
                                  }}
                                >
                                  <Button
                                    className={classes.buttonNoti}
                                    variant="text"
                                    startIcon={
                                      <i
                                        className="fa-thin fa-bell"
                                        style={{
                                          transform: 'rotate(334deg)'
                                        }}
                                      ></i>
                                    }
                                    sx={{
                                      color: 'text.primary',
                                      textTransform: 'none',
                                      '& .MuiButton-startIcon': {
                                        marginRight: '10px'
                                      }
                                    }}
                                    onClick={() =>
                                      history.push(
                                        `/page/${
                                          el?.username ?? el?.id
                                        }/notifications/moderation_activity_log`
                                      )
                                    }
                                  >
                                    Thông báo
                                  </Button>
                                  <Button
                                    className={classes.buttonMess}
                                    variant="text"
                                    startIcon={
                                      <i className="fa-thin fa-messages"></i>
                                    }
                                    sx={{
                                      color: 'text.primary',
                                      textTransform: 'none',
                                      '& .MuiButton-startIcon': {
                                        marginRight: '10px'
                                      }
                                    }}
                                    onClick={() =>
                                      handleRoutesChatPage(
                                        el?.username ?? el?.id
                                      )
                                    }
                                  >
                                    {el?.countUnreadPage > 0
                                      ? el?.countUnreadPage
                                      : null}{' '}
                                    Tin nhắn
                                    {el?.countUnreadPage > 0 && (
                                      <Box className={classes.boxMessage}></Box>
                                    )}
                                  </Button>
                                </CardActions>
                              </Grid>
                            </Grid>
                          </CardContent>
                        </Box>
                      </Card>
                    );
                  })}
                </InfiniteScroll>
              ) : null}
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return <div className={classes.root}>{renderPageCenter()}</div>;
};

export default PageCenter;
