import { Box, Grid, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import _, { cloneDeep } from 'lodash';
import React, { useEffect, useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import { boxShadow } from 'src/constants/styles';
import { getListMusic } from 'src/store/action/socialMusicAction';
import { getTotalCensorshipDiary } from 'src/store/action/socialPageAction';
const useStyles = makeStyles((theme: any) => ({
  root: {
    padding: '15px 20px 20px 20px',
    width: '100%',
    ...boxShadow,
    borderRadius: '10px',
    marginLeft: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'center'
  },
  rootCard: {
    border: theme.palette.borderColor.color,
    boxShadow: 'none !important',
    borderRadius: '10px !important',
    height: '100%',
    minHeight: '190px'
  }
}));

interface Props {
  renderItem?: any;
  typeLoadMore?: String;
  apiGetData?: any;
  params?: any;
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  spacing?: number;
  limit?: number | any;
  loader?: any;
  noData?: any;
  styleNodata?: React.CSSProperties;
  styleRoot?: React.CSSProperties;
  field?: String | any;
  reLoadData?: any;
  setAllDataInfinity?: any;
  esp?: any;
  infoRequest?: any;
  type?: String;
  listDelete?: any;
  functionGroupBy?: any;
  paramsGroupBy?: any;
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>> | any;
  typeEvent?: String;
  getInvite?: any;
  styleLoadingGrow?: React.CSSProperties;
  stylePaddingGrow?: React.CSSProperties;
  idGrowResponse?: String;
  scrollThreshold?: String | any;
}

const SocialInfinityScroll = (props: Props) => {
  const classes = useStyles();
  const match = useRouteMatch();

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
    spacing = 1,
    limit,
    loader,
    noData,
    styleNodata,
    styleRoot,
    field,
    reLoadData,
    setAllDataInfinity,
    esp,
    infoRequest,
    type,
    listDelete,
    functionGroupBy,
    paramsGroupBy,
    setIsLoading,
    typeEvent,
    getInvite,
    styleLoadingGrow,
    stylePaddingGrow,
    idGrowResponse,
    scrollThreshold
  } = props;

  const [page, setPage] = useState<any>(1); //duplicate call. Không có trang = 0
  const [activities, setActivities] = useState<any>([]);
  const [hasMore, setHasMore] = useState<any>(true);
  const [time, setTime] = useState<number>(0);
  const [offset, setOffset] = useState<any>(0);
  const dispatch = useDispatch();
  const boxParentRef = useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (type === 'music_upload' && activities.length) {
      dispatch(
        getListMusic({
          data: activities,
          index: 0,
          playAudio: false
        })
      );
    }
  }, [activities.length]);

  const fetchData = _.debounce(
    async (pageLoad: any, maxId: any, href: string, offset: any) => {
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
          ...params
        });
      }
      if (response.status === 200 && href === window.location.href) {
        let { data } = response;
        if (data?.length) setTime(prev => prev + 1);
        if (data?.data) {
          if (data?.data?.length) {
            if (data?.meta?.total) {
              dispatch(getTotalCensorshipDiary(data?.meta?.total));
            }
            setActivities(prev => [...prev, ...response.data.data]);
          }
          if (data?.data?.length < limit) {
            setHasMore(false);
          }
        } else {
          // Code for debug
          // if (typeLoadMore === 'page') {
          //   if (data.length > 0 && pageLoad === 1) {
          //     setActivities(data);
          //     if (data?.length < limit) {
          //       setHasMore(false);
          //     }
          //   } else if (data?.length === 0) {
          //     setHasMore(false);
          //   } else if (data?.length > 0 && pageLoad > 1) {
          //     if (data?.length < limit) {
          //       setHasMore(false);
          //     }
          //     setActivities(preValue => {
          //       let temp = cloneDeep(preValue);
          //       return temp.concat(data);
          //     });
          //   }
          // } else if (typeLoadMore === 'maxId') {
          //   if (data?.length) {
          //     setActivities(prev =>
          //       _.uniqBy([...prev, ...response.data], 'id')
          //     );
          //     if (data?.length < limit) {
          //       setHasMore(false);
          //     }
          //   } else {
          //     setHasMore(false);
          //   }
          // } else if (typeLoadMore === 'offset') {
          //   console.log(offset);
          //   if (data.length > 0 && offset === 0) {
          //     setActivities(data);
          //     if (data?.length < limit) {
          //       setHasMore(false);
          //     }
          //   } else if (data?.length === 0) {
          //     setHasMore(false);
          //   } else if (data?.length > 0 && offset > 0) {
          //     if (data?.length < limit) {
          //       setHasMore(false);
          //     }
          //     setActivities(preValue => {
          //       let temp = cloneDeep(preValue);
          //       return temp.concat(data);
          //     });
          //   }
          // }
          // New Rule.
          // Call lần 1 hay lần thứ n đều là nối mảng. Lần 1 là nối với 1 mảng rỗng. Lần n là nối với mảng kết quả của lần thú n-1
          // Hasmore = false nếu kết quả trả về < limit hoặc bằng 0
          // Không xử lý lỗi BE trả về non unique bằng rebuild unique FE. Trường hợp thiếu case unique hoặc call lần 2 giống lần 1. Length của activities không đổi cũng không funcload được
          if (data.length) {
            setActivities((prev: any[]) => [...prev, ...data]);
          }
          if (data.length < limit) {
            setHasMore(false);
          }
        }

        setIsLoading && setIsLoading(false);
      }
    },
    500
  );
  useEffect(() => {
    if (getInvite && getInvite.type === 'invites') {
      setActivities(
        activities.filter(item => {
          if (item?.recruit?.id) {
            return item?.recruit?.id !== getInvite?.id;
          } else if (item?.event) {
            return item?.event?.id !== getInvite?.id;
          } else if (item?.project) {
            return item?.project?.id !== getInvite?.id;
          } else if (item?.course) {
            return item?.course?.id !== getInvite?.id;
          }
        })
      );
    }
  }, [getInvite?.id]);

  useEffect(() => {
    setActivities([]);
    setTime(0);
    setHasMore(true);
    if (typeLoadMore === 'page') {
      if (page == 1) {
        loadActivity(page);
      } else {
        setPage(1);
      }
    }
    if (typeLoadMore === 'maxId') {
      fetchData(null, null, window.location.href, null);
    }
    if (typeLoadMore === 'offset') {
      fetchData(null, null, window.location.href, offset);
    }
    return () => {
      // Ví dụ: Cancel debounce when change tab( change tab => change api by tab)
      // Can think cancelToken
      fetchData.cancel();
    };
  }, [
    JSON.stringify(match.params),
    JSON.stringify(reLoadData),
    infoRequest,
    JSON.stringify(params)
  ]);

  useEffect(() => {
    loadActivity(page);
  }, [page, JSON.stringify(params)]); //case: Load theo page nhưng chưa scroll để tăng page đổi sang 1 trang khác cũng load theo page. 1 được setPage(1) nên không chạy  side effect này
  useEffect(() => {
    loadActivityOffset(offset);
  }, [offset]);

  const checkMaxId = (esp: string, activities: any, field: string) => {
    const activityLast: any = field
      ? activities.length > 0 && [...activities].pop()[field]
      : activities.length > 0 && [...activities].pop();
    if (esp === 'score') {
      return activityLast?.score;
    } else {
      return activityLast?.id;
    }
  };
  const funcLoad = () => {
    if (typeLoadMore === 'page' && activities.length >= limit) {
      setPage(page + 1);
    } else if (typeLoadMore === 'maxId' && activities.length > 0) {
      const maxId = checkMaxId(esp, activities, field);
      if (activities?.length) {
        fetchData(null, maxId, window.location.href, null);
      }
    } else if (typeLoadMore === 'offset' && activities.length > 0) {
      setOffset(offset + limit);
    }
  };
  // Một số màn bị duplicate call lần đầu
  // useEffect(() => {
  //   // Kiểm tra xem có thể thực hiện kiểm tra có chiều cao hay không
  //   if (boxParentRef.current && hasMore) {
  //     const boxParentHeight = boxParentRef.current.clientHeight;
  //     const bodyHeight = document.body.clientHeight;
  //     if (boxParentHeight < bodyHeight) {
  //       funcLoad();
  //     }
  //   }
  // }, [JSON.stringify(activities), hasMore]);
  useEffect(() => {
    const handleScroll = () => {
      // Kiểm tra khi thanh cuộn đến cuối trang
      if (
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 1 &&
        hasMore
      ) {
        // Xử lý khi thanh cuộn đến cuối trang ở đây
        funcLoad();
      }
    };

    // Đăng ký sự kiện cuộn khi component được mount
    window.addEventListener('scroll', handleScroll);

    // Hủy đăng ký sự kiện cuộn khi component bị unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasMore, JSON.stringify(activities)]);

  useEffect(() => {
    let tempActivity: any = cloneDeep(activities);
    if (tempActivity?.length && setAllDataInfinity) {
      setAllDataInfinity(tempActivity);
    } else if (tempActivity?.data?.length && setAllDataInfinity) {
      setAllDataInfinity(tempActivity.data);
    }
  }, []);

  const loadActivity = React.useCallback(
    pageLoad => {
      if (typeLoadMore === 'page') {
        fetchData(pageLoad, null, window.location.href, null);
      }
    },
    [params]
  );
  const loadActivityOffset = React.useCallback(
    offset => {
      if (typeLoadMore === 'offset') {
        fetchData(null, null, window.location.href, offset);
      }
    },
    [params]
  );

  useEffect(() => {
    if (listDelete?.length > 0) {
      setActivities(prev =>
        prev?.filter((el: any) => {
          return !listDelete?.includes(
            el?.page && !el?.id
              ? el?.page?.id
              : el?.product
              ? el?.product.id
              : el?.id
              ? el?.id
              : el?.status?.id
          );
        })
      );
    }
  }, [JSON.stringify(listDelete)]);

  useEffect(() => {
    if (idGrowResponse) {
      let newActivities = activities.filter(
        item => item.project?.id !== idGrowResponse
      );
      setActivities(newActivities);
    }
  }, [idGrowResponse]);

  const renderBlankEvent = () => {
    if (typeEvent === 'eventDetail') {
      return (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <img
            src="https://www.facebook.com/images/comet/empty_states_icons/lists/null_states_list_gray_wash.svg"
            style={{ height: 112, width: 112 }}
            alt=""
          />

          <Typography
            sx={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#65676b'
            }}
          >
            Không có sự kiện sắp tới.
          </Typography>
        </Box>
      );
    } else {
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
      </p>;
    }
  };

  return (
    <div
      style={{ height: '100%', width: '100%' }}
      id="boxParent"
      ref={boxParentRef}
    >
      <Box
        className={
          type !== 'musicSpace' && type !== 'music_upload'
            ? classes.root
            : 'music_space'
        }
        sx={{
          backgroundColor:
            type !== 'musicSpace' && type !== 'music_upload'
              ? 'background.primary'
              : 'transparent',
          ...styleRoot,
          ...stylePaddingGrow
        }}
      >
        <div
          style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            ...styleNodata
          }}
        >
          {(time === 0 || !!listDelete?.length) &&
            activities?.length === 0 &&
            !hasMore &&
            (noData ? noData : renderBlankEvent())}
        </div>
        <div style={{ width: '100%' }} id="boxSon">
          <InfiniteScroll
            dataLength={activities?.length}
            next={funcLoad}
            hasMore={hasMore}
            loader={loader ?? <></>}
            style={{
              overflow: 'unset !important',
              width: '100%',
              height: '100%',
              marginBottom: hasMore ? '' : '40px'
            }}
            scrollThreshold={scrollThreshold ? scrollThreshold : '85%'}
          >
            <Grid
              container
              spacing={spacing}
              sx={{ height: '100%', ...styleLoadingGrow }}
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
                  : activities?.map((el: any, index) => {
                      return (
                        <Grid
                          key={el?.id}
                          item
                          xs={xs ?? 12}
                          md={md ?? 12}
                          sm={sm ?? 12}
                          lg={lg ?? 12}
                          xl={xl ?? 12}
                        >
                          {renderItem(el, index)}
                        </Grid>
                      );
                    })
                : null}
            </Grid>
          </InfiniteScroll>
        </div>
      </Box>
    </div>
  );
};

export default React.memo(SocialInfinityScroll);
