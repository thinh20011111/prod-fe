import { Box, Grid, Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
// import axios from 'axios';
import _, { cloneDeep } from 'lodash';
import React, { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useSelector } from 'react-redux';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '10px 0px',
    width: '100%',
    // ...boxShadow,
    borderRadius: '10px',
    marginLeft: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'center'
  },
  rootCard: {
    border: '1px solid rgba(0,0,0,0.1)',
    boxShadow: 'none !important',
    borderRadius: '10px !important',
    height: '100%',
    minHeight: '190px'
  }
}));

interface SocialInfinityScrollv2 {
  renderItem?: any;
  typeLoadMore?: string;
  apiGetData?: any;
  params?: any;
  xs?: string | any;
  sm?: string | any;
  md?: string | any;
  lg?: string | any;
  xl?: string | any;
  limit: number;
  loader?: any;
  loaderLength?: any;
  noData?: any;
  styleRoot?: React.CSSProperties | any;
  field?: any;
  reLoadData?: any;
  setAllDataInfinity?: React.Dispatch<React.SetStateAction<any>> | any;
  esp?: any;
  infoRequest?: any;
  type?: string;
  listDelete?: any;
  functionGroupBy?: any;
  paramsGroupBy?: any;
  allDataInfinity?: any;
  scrollThreshold?: any;
  offset?: number;
  setOffset?: React.Dispatch<React.SetStateAction<number>> | any;
  firstLoad?: any;
  pageInit?: number;
  isListDeleteOnlyIds?: boolean;
}

const SocialInfinityScroll: React.FC<SocialInfinityScrollv2> = props => {
  const classes = useStyles();
  const {
    renderItem,
    typeLoadMore,
    apiGetData,
    params,
    xs,
    sm,
    md,
    lg,
    xl,
    limit,
    loader,
    loaderLength,
    noData,
    styleRoot,
    field,
    reLoadData,
    setAllDataInfinity,
    esp, //load more by score
    infoRequest,
    type,
    listDelete,
    functionGroupBy,
    paramsGroupBy,
    allDataInfinity,
    scrollThreshold,
    offset,
    setOffset,
    firstLoad, // Truyền props firstLoad={true} để hiện loading skeleton lần đầu
    pageInit = 0, // Nếu typeLoadMore là "page" thì page mặc định ban đầu là 0,
    isListDeleteOnlyIds
  } = props;
  const [page, setPage] = useState<any>(pageInit);
  const [activities, setActivities] = useState<any>([]);
  const [hasMore, setHasMore] = useState<any>(true);
  const [time, setTime] = useState<number>(0);
  const hasScroll = useSelector((state: any) => state.settingReducer);
  useEffect(() => {
    let heightBoxParent: any =
      document.getElementById('boxParent')?.offsetHeight;
    let heightBoxSon: any = document.getElementById('boxSon')?.offsetHeight;
    if (heightBoxParent > heightBoxSon && hasMore) {
      funcLoad();
    }

    // Đổi window.location.href hasMore không set được về true
    // return () => {
    //   setHasMore(false);
    // };
  }, [hasMore, allDataInfinity?.length, hasScroll]);

  const fetchData = async (
    pageLoad: any,
    maxId: any,
    href: string,
    offset: any
    // source: any
  ) => {
    let response;
    if (infoRequest) {
      response = await apiGetData(infoRequest, {
        page: pageLoad,
        limit: limit ?? 10,
        max_id: maxId,
        offset: offset,
        ...params
      });
    } else {
      response = await apiGetData({
        page: pageLoad,
        limit: limit ?? 10,
        max_id: maxId,
        offset: offset,
        // source: source,
        ...params
      });
    }
    if (response.status === 200 && href === window.location.href) {
      let { data } = response;
      if (data.length) setTime(prev => prev + 1);

      if (data?.data) {
        if (data?.data?.length) {
          setActivities(prev => [...prev, ...response.data.data]);
          if (data?.data?.length < limit) {
            setHasMore(false);
          }
        } else {
          setHasMore(false);
        }
      } else {
        if (typeLoadMore === 'page') {
          if (data.length > 0 && pageLoad === 1) {
            setActivities(data);
            if (data?.length < limit) {
              setHasMore(false);
            }
          } else if (data?.length === 0) {
            setHasMore(false);
          } else if (data?.length > 0 && pageLoad > 1) {
            if (data?.length < limit) {
              setHasMore(false);
            }
            setActivities(preValue => {
              let temp = cloneDeep(preValue);
              return temp.concat(data);
            });
          }
        } else if (typeLoadMore === 'maxId') {
          if (data?.length) {
            if (maxId) setActivities(prev => [...prev, ...response.data]);
            else setActivities(response.data);
            if (data?.length < limit) {
              setHasMore(false);
            }
          } else {
            setHasMore(false);
          }
        } else if (typeLoadMore === 'offset') {
          if (data.length > 0 && offset === 0) {
            setActivities(data);
            if (data?.length < limit) {
              setHasMore(false);
            }
          } else if (data?.length === 0) {
            setHasMore(false);
          } else if (data?.length > 0 && offset > 0) {
            if (data?.length < limit) {
              setHasMore(false);
            }
            setActivities(preValue => {
              let temp = cloneDeep(preValue);
              return temp.concat(data);
            });
          }
        }
      }
    }
  };

  useEffect(() => {
    setActivities([]);
    setTime(0);
    setHasMore(true);
    // const CancelToken = axios.CancelToken;
    // const source = CancelToken.source();
    if (typeLoadMore === 'page') {
      setPage(1);
    }
    if (typeLoadMore === 'maxId') {
      fetchData(null, null, window.location.href, null);
      // fetchData(null, null, window.location.href, null, source);
    }
    if (typeLoadMore === 'offset') {
      setOffset(0);
    }
    // return () => {
    //   // cancel the request before component unmounts
    //   source.cancel();
    // };
  }, [JSON.stringify(window.location.href), reLoadData, infoRequest]);
  // Không truyền params vào đây. Nhiều component truyền params là obj.
  // Rerender component parent luôn khiến obj thay đổi tham chiếu , khiến component scrollV2 rerender

  useEffect(() => {
    loadActivity(page);
  }, [page]);

  useEffect(() => {
    if (typeLoadMore === 'offset') {
      fetchData(null, null, window.location.href, offset);
    }
  }, [JSON.stringify(window.location.href), offset]);

  const funcLoad = () => {
    if (typeLoadMore === 'page') {
      setPage(preValue => {
        return preValue + 1;
      });
    } else if (typeLoadMore === 'maxId') {
      let activityLast: any = field
        ? [...activities].pop()[field]
        : [...activities].pop();
      let maxId = esp === 'score' ? activityLast?.score : activityLast?.id;

      if (activities?.length) {
        fetchData(null, maxId, window.location.href, null);
      }
    } else if (typeLoadMore === 'offset') {
      setOffset(prev => prev + limit);
    }
  };

  useEffect(() => {
    let tempActivity: any = cloneDeep(activities);
    if (tempActivity?.length && setAllDataInfinity) {
      setAllDataInfinity(tempActivity);
    } else if (tempActivity?.data?.length && setAllDataInfinity) {
      setAllDataInfinity(tempActivity.data);
    }
  }, [JSON.stringify(activities)]);

  const loadActivity = React.useCallback(pageLoad => {
    if (typeLoadMore === 'page') {
      fetchData(pageLoad, null, window.location.href, null);
    }
  }, []);

  useEffect(() => {
    if (listDelete?.length > 0) {
      if (isListDeleteOnlyIds) {
        setActivities(activities.filter(item => !listDelete.includes(item.id)));
      } else {
        setActivities(prev => {
          return prev.reduce((acc, el) => {
            const items = el?.items?.filter(
              item =>
                !listDelete.some(
                  del => del.idProduct === item?.product_variant?.id
                )
            );
            return items && items.length > 0 ? [...acc, { ...el, items }] : acc;
          }, []);
        });
      }
      setTime(0);
    }
  }, [JSON.stringify(listDelete)]);

  return (
    <div style={{ height: '100%', width: '100%' }} id="boxParent">
      <Box
        className={classes.root}
        sx={{ backgroundColor: 'background.primary', ...styleRoot }}
      >
        <div
          style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'center'
          }}
        >
          {activities?.length > 0 || firstLoad ? (
            <div style={{ width: '100%' }} id="boxSon">
              <InfiniteScroll
                dataLength={activities?.length}
                next={funcLoad}
                hasMore={hasMore}
                loader={
                  (
                    <Grid
                      container
                      spacing={1}
                      sx={{ height: '100%', marginTop: '20px' }}
                    >
                      {Array.from(Array(loaderLength).keys()).map(
                        (el, index) => (
                          <Grid
                            key={index}
                            item
                            xs={xs ?? 12}
                            md={md ?? 12}
                            sm={sm ?? 12}
                            lg={lg ?? 12}
                            xl={xl ?? 12}
                          >
                            {loader}
                          </Grid>
                        )
                      )}
                    </Grid>
                  ) ?? <></>
                }
                style={{
                  overflow: 'hidden',
                  width: '100%'
                  // height: '100%'
                }}
                scrollThreshold={scrollThreshold ?? '85%'}
              >
                <Grid
                  container
                  spacing={1}
                  sx={{
                    height: '100%',
                    paddingRight: '16px',
                    marginLeft: '2px'
                  }}
                >
                  {activities?.length
                    ? type === 'group'
                      ? Object.entries(
                          _.groupBy(activities, function (data) {
                            return functionGroupBy(data[paramsGroupBy]);
                          })
                        )
                          ?.map((item: any, index) => ({
                            id: index,
                            title: item[0],
                            data: item[1]
                          }))
                          ?.map((el: any) => (
                            <Grid
                              key={el?.id}
                              item
                              xs={xs ?? 12}
                              md={md ?? 12}
                              sm={sm ?? 12}
                              lg={lg ?? 12}
                              xl={xl ?? 12}
                            >
                              {renderItem(el)}
                            </Grid>
                          ))
                      : activities?.map((el: any) => (
                          <Grid
                            key={el?.id}
                            item
                            xs={xs ?? 12}
                            md={md ?? 12}
                            sm={sm ?? 12}
                            lg={lg ?? 12}
                            xl={xl ?? 12}
                            sx={{ padding: '3px' }}
                          >
                            {renderItem(el)}
                          </Grid>
                        ))
                    : null}
                </Grid>
              </InfiniteScroll>
            </div>
          ) : null}
        </div>

        {time === 0 &&
          activities?.length === 0 &&
          !hasMore &&
          (noData ? (
            noData
          ) : (
            <p
              style={{
                margin: 20,
                color: '#65676b',
                fontSize: 20,
                fontWeight: 700,
                textAlign: 'center'
              }}
            >
              Chưa có bài viết nào
            </p>
          ))}
      </Box>
    </div>
  );
};

export default SocialInfinityScroll;
