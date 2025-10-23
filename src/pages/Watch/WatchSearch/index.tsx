import React from 'react';
import { makeStyles } from '@mui/styles';
import { Box, Divider, Grid, Theme, Typography, useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import SocialPost from 'src/components/SocialPost';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import VideoCardHashTag from 'src/pages/Moment/VideoCardHashTag';
import { PATHS } from 'src/constants/paths';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import { getSearchMoment, searchVideos } from 'src/apis/socialPost.api';
import _ from 'lodash';
import Loading from 'src/components/Loading/Loading';
import { boxShadow } from 'src/constants/styles';
import InfiniteScroll from 'react-infinite-scroll-component';
const useStyles = makeStyles((theme: Theme) => ({
  wrapPost: {
    [theme.breakpoints.down('xl')]: {
      width: '55%'
    },
    width: '40%',
    marginBottom: 20
  },
  wrapContent: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column'
  },
  textContent: {
    color: '#65676B',
    fontSize: '20px !important',
    fontWeight: '500 !important',
    margin: '20px 0px !important'
  },
  titleSearch: {
    fontSize: '24px !important',
    fontWeight: 'bold !important'
  },
  titleMomentSearch: {
    fontSize: '16px !important',
    fontWeight: '700 !important',
    paddingBottom: '8px'
  },
  momentContent: {
    padding: '15px 0'
  },
  wrapHeader: {
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '93%',
    [theme.breakpoints.down('xl')]: {
      width: '95%'
    },
    marginTop: 20,
    ...boxShadow
  },
  groupComponent: {
    margin: '20px 0px',
    borderRadius: 10,
    padding: 10
  }
}));

const WatchSearch = () => {
  const classes = useStyles();
  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  const query = useQuery();
  const history = useHistory();
  const match: any = useRouteMatch();
  const theme = useTheme();
  const [isLoading, setIsLoading] = React.useState<any>(false);
  const [keyTab, setKeyTab] = React.useState<any>({ id: 'top' });
  const [listMomentSearch, setListMomentSearch] = React.useState<any>({
    account: [],
    video: []
  });
  const [listWatches, setListWatches] = React.useState<any>([]);
  const pageInfo = useSelector((state: any) => state?.pageReducer.info) || {};
  const [loading, setLoading] = React.useState(false);
  const [hasMore, setHasMore] = React.useState(true);
  const [offset, setOffset] = React.useState<any>(0);
  const [page, setPage] = React.useState(1);
  const keyword: any = query.get('q');

  const offsetBottom_momentContent = React.useRef<any>(null);
  const offsetTop_root = React.useRef<any>(null);

  React.useEffect(() => {
    function handleResize() {
      if (
        offsetBottom_momentContent?.current?.clientHeight <
        4 * document.body.clientHeight
      ) {
        loadMoreVideos();
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  React.useEffect(() => {
    let { key } = match.params;
    setKeyTab({ id: key });
  }, [match.params]);
  React.useEffect(() => {
    if (keyword && PATHS.MOMENT_SEARCH === match.path) {
      setIsLoading(true);
      handleSearch(keyword, 1);
    }
  }, [keyword]);

  // React.useEffect(() => {
  //   const index = listWatches.findIndex(el => el?.page?.id === pageInfo?.id);

  //   if (index !== -1) {
  //     setListWatches(prev => {
  //       const newList = [...prev];
  //       newList[index] = {
  //         ...newList[index],
  //         page: {
  //           ...newList[index].page,
  //           page_relationship: pageInfo.page_relationship
  //         }
  //       };
  //       return newList;
  //     });
  //   }
  // }, [pageInfo]);

  const handleSearch = React.useCallback(
    _.debounce(async (keyword, currentPage, offset = 0) => {
      try {
        let response: any = await getSearchMoment(keyword, {
          limit: 8,
          offset: offset
        });
        if (response.status === 200) {
          setIsLoading(false);
          setListMomentSearch(prevState => ({
            account:
              currentPage === 1
                ? [...response.data.accounts, ...response.data.pages]
                : prevState.account,
            video:
              currentPage === 1
                ? response.data.statuses
                : [...prevState.video, ...response.data.statuses]
          }));
          if (response.data.statuses.length < 8) {
            setHasMore(false);
          } else {
            if (
              offsetBottom_momentContent?.current?.clientHeight <
              4 * document.body.clientHeight
            ) {
              loadMoreVideos();
            }
            setHasMore(true); // Đảm bảo hasMore được đặt lại khi có dữ liệu
          }
        }
      } catch (error) {
        console.log(error);
        setIsLoading(false);
      }
    }, 800),
    []
  );

  React.useEffect(() => {
    const newOffset = (page - 1) * 8;
    handleSearch(keyword, page, newOffset);
  }, [page]);
  const loadMoreVideos = () => {
    if (hasMore) {
      setPage(prevPage => prevPage + 1);
    }
  };

  const fetchData = _.debounce(
    async (key: string, type: string, offset: any) => {
      try {
        setLoading(true);
        const response = await searchVideos(key, type, offset);
        if (response.status === 200) {
          setListWatches(prev => [...prev, ...response.data.statuses]);
          if (response.data.statuses.length < 5) {
            setHasMore(false);
          }
          setOffset(prev => prev + response.data.statuses.length);
        } else {
          setHasMore(false);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    },
    500
  );

  const funcLoad = () => {
    fetchData(keyword, 'watch', offset);
  };

  React.useEffect(() => {
    setHasMore(true);
    setListWatches([]);
    if (keyword) {
      fetchData(keyword, 'watch', offset);
    }
  }, [JSON.stringify(match.params), keyword]);

  // React.useEffect(() => {
  //   const handleScroll = () => {
  //     if (
  //       window.innerHeight + window.scrollY >=
  //         document.documentElement.scrollHeight - 1 &&
  //       hasMore
  //     ) {
  //       setOffset(prev => prev + 8);
  //     }
  //   };

  //   window.addEventListener('scroll', handleScroll);

  //   return () => {
  //     window.removeEventListener('scroll', handleScroll);
  //   };
  // }, [hasMore, listWatches]);

  const handleFollowPage = page_id => {
    const index = listWatches.findIndex(el => el?.page?.id === page_id);

    if (index !== -1) {
      setListWatches(prev => {
        const newList = [...prev];
        newList[index] = {
          ...newList[index],
          page: {
            ...newList[index].page,
            page_relationship: pageInfo.page_relationship
          }
        };
        return newList;
      });
    }
  };

  const listButton: any = [
    {
      id: 'top',
      label: 'Top',
      action: () => {
        setKeyTab({ id: 'top' });
        history.push(`/moments/search/top?q=${keyword}`);
      }
    },

    {
      id: 'account',
      label: 'Tài khoản',
      action: () => {
        setKeyTab({ id: 'account' });
        history.push(`/moments/search/account?q=${keyword}`);
      }
    },
    {
      id: 'video',
      label: 'Video',
      action: () => {
        setKeyTab({ id: 'video' });
        history.push(`/moments/search/video?q=${keyword}`);
      }
    }
  ];

  const renderVideo = () => {
    switch (match.path) {
      case PATHS.WATCH_SEARCH:
        return {
          bodyTop: (
            <>
              {listWatches.length === 0 ? (
                <div className={classes.wrapHeader} style={{ ...boxShadow }}>
                  <Typography
                    style={{
                      margin: 20,
                      color: '#65676b',
                      fontSize: 20,
                      fontWeight: 700,
                      textAlign: 'center',
                      width: '100%'
                    }}
                  >
                    Không có dữ liệu
                  </Typography>
                </div>
              ) : (
                <Typography className={classes.titleSearch}>
                  Danh sách video được tìm kiếm
                </Typography>
              )}
            </>
          ),
          bodyCenter: (
            <InfiniteScroll
              dataLength={listWatches?.length}
              hasMore={hasMore}
              next={funcLoad}
              loader={loading}
              scrollThreshold={0.8}
            >
              {listWatches?.map(item => (
                <SocialPost
                  key={item.id}
                  post={item}
                  type="watch-search"
                  setFollowPageId={handleFollowPage}
                />
              ))}
            </InfiniteScroll>
          )
        };
      case PATHS.MOMENT_SEARCH:
        const listMomentSlice = listMomentSearch.account.slice(0, 3);
        const listVideoMomentSlice = listMomentSearch.video.slice(0, 8);
        const dataAccount = listMomentSearch.account;
        switch (keyTab.id) {
          case 'top':
            return {
              bodyTop: (
                <>
                  <Box
                    sx={{
                      display: 'flex',
                      marginLeft: '30px'
                    }}
                  >
                    <SocialHeaderTab
                      keyTab={keyTab}
                      setKeyTab={setKeyTab}
                      listButton={listButton}
                      type="moment-search"
                    />
                  </Box>
                  <Divider sx={{ width: '100%' }} />
                </>
              ),
              bodyCenter: (
                <>
                  {dataAccount?.length ? (
                    <Box className={classes.momentContent}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          width: '100%'
                        }}
                      >
                        <Typography className={classes.titleMomentSearch}>
                          Tài khoản
                        </Typography>
                        <Box
                          sx={{
                            '&:hover': {
                              cursor: 'pointer'
                            }
                          }}
                          onClick={() => {
                            setKeyTab({ id: 'account' });
                            history.push(
                              `/moments/search/account?q=${keyword}`
                            );
                          }}
                        >
                          <Typography
                            sx={{ fontSize: '14px', fontWeight: 600 }}
                          >
                            Xem thêm {'>'}
                          </Typography>
                        </Box>
                      </Box>

                      {listMomentSlice?.map((item: any, index) => (
                        <VideoCardHashTag
                          key={index}
                          item={item}
                          index={index}
                          listMoments={dataAccount}
                          keyTab={keyTab}
                          typeMoment="account_moment"
                        />
                      ))}
                    </Box>
                  ) : (
                    <>
                      <Typography
                        sx={{ marginTop: '16px' }}
                        className={classes.titleMomentSearch}
                      >
                        Tài khoản
                      </Typography>
                      <p
                        className={classes.groupComponent}
                        style={{ textAlign: 'center', padding: '20px 0px' }}
                      >
                        Không có dữ liệu được tìm thấy
                      </p>
                    </>
                  )}
                  {listMomentSearch?.video?.length ? (
                    <Box className={classes.momentContent}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          width: '100%'
                        }}
                      >
                        <Typography className={classes.titleMomentSearch}>
                          Video
                        </Typography>
                        <Box
                          sx={{
                            '&:hover': {
                              cursor: 'pointer'
                            }
                          }}
                          onClick={() => {
                            setKeyTab({ id: 'video' });
                            history.push(`/moments/search/video?q=${keyword}`);
                          }}
                        >
                          <Typography
                            sx={{ fontSize: '14px', fontWeight: 600 }}
                          >
                            Xem thêm {'>'}
                          </Typography>
                        </Box>
                      </Box>
                      <Grid container spacing={2}>
                        {listVideoMomentSlice?.map((item: any, index) => (
                          <VideoCardHashTag
                            key={index}
                            item={item}
                            index={index}
                            listMoments={listVideoMomentSlice}
                            keyTab={keyTab}
                            keyword={keyword}
                            typeMoment="video_moment"
                          />
                        ))}
                      </Grid>
                    </Box>
                  ) : (
                    <>
                      <Typography
                        sx={{ marginTop: '16px' }}
                        className={classes.titleMomentSearch}
                      >
                        Video
                      </Typography>
                      <p
                        className={classes.groupComponent}
                        style={{ textAlign: 'center', padding: '20px 0px' }}
                      >
                        Không có dữ liệu được tìm thấy
                      </p>
                    </>
                  )}
                </>
              )
            };
          case 'account':
            return {
              bodyTop: (
                <>
                  <Box
                    sx={{
                      display: 'flex',
                      marginLeft: '30px'
                    }}
                  >
                    <SocialHeaderTab
                      keyTab={keyTab}
                      setKeyTab={setKeyTab}
                      listButton={listButton}
                      type="moment-search"
                    />
                  </Box>
                  <Divider sx={{ width: '100%' }} />
                </>
              ),
              bodyCenter: (
                <>
                  {dataAccount.length ? (
                    <Box className={classes.momentContent}>
                      {dataAccount.map((item: any, index) => (
                        <VideoCardHashTag
                          key={index}
                          item={item}
                          index={index}
                          listMoments={dataAccount}
                          keyTab={keyTab}
                          typeMoment="account_moment"
                        />
                      ))}
                    </Box>
                  ) : (
                    <>
                      <p
                        className={classes.groupComponent}
                        style={{ textAlign: 'center', padding: '20px 0px' }}
                      >
                        Không có dữ liệu được tìm thấy
                      </p>
                    </>
                  )}
                </>
              )
            };
          case 'video':
            return {
              bodyTop: (
                <>
                  <Box
                    sx={{
                      display: 'flex',
                      marginLeft: '30px'
                    }}
                  >
                    <SocialHeaderTab
                      keyTab={keyTab}
                      setKeyTab={setKeyTab}
                      listButton={listButton}
                      type="moment-search"
                    />
                  </Box>
                  <Divider sx={{ width: '100%' }} />
                </>
              ),
              bodyCenter: (
                <>
                  {listMomentSearch?.video?.length ? (
                    <InfiniteScroll
                      dataLength={listMomentSearch.video.length}
                      next={loadMoreVideos}
                      hasMore={hasMore}
                      scrollThreshold={0.8}
                      loader={loading}
                    >
                      <Grid
                        ref={offsetBottom_momentContent}
                        id="momentContent"
                        container
                        spacing={2}
                        className={classes.momentContent}
                      >
                        {listMomentSearch.video.map((item: any, index) => (
                          <VideoCardHashTag
                            key={index}
                            item={item}
                            index={index}
                            listMoments={listMomentSearch.video}
                            keyTab={keyTab}
                            keyword={keyword}
                            typeMoment="video_moment"
                          />
                        ))}
                      </Grid>
                    </InfiniteScroll>
                  ) : (
                    <>
                      <p
                        className={classes.groupComponent}
                        style={{ textAlign: 'center', padding: '20px 0px' }}
                      >
                        Không có dữ liệu được tìm thấy
                      </p>
                    </>
                  )}
                </>
              )
            };
          default:
            return {
              bodyTop: null,
              bodyCenter: null
            };
        }
      default:
        return { bodyTop: null, bodyCenter: null };
    }
  };
  return (
    <div
      id="root"
      ref={offsetTop_root}
      style={{
        padding: PATHS.WATCH_SEARCH === match.path ? '50px 220px' : '30px 70px',
        backgroundColor:
          PATHS.WATCH_SEARCH === match.path
            ? ''
            : theme.palette.mode === 'light'
            ? '#fff'
            : '#242526',
        maxWidth: '1200px',
        width: '1200px',
        margin: '10px auto'
      }}
    >
      {renderVideo().bodyTop}
      {isLoading ? (
        <Loading style={{ marginTop: '25px', width: '90%' }} />
      ) : (
        renderVideo().bodyCenter
      )}
    </div>
  );
};

export default WatchSearch;
