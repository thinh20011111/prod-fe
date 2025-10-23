import {
  Box,
  Grid,
  Skeleton,
  Theme,
  Typography,
  useTheme
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import moment from 'moment';
import React, { useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useParams } from 'react-router-dom';
import {
  getCampaignProductsApi,
  getDetailCampaignsApi
} from 'src/apis/socialMarketplace.api';
import noProduct from 'src/assets/images/marketPlace/box.png';
import TabsMoreCampaign from 'src/components/Tabs/TabMoreCampaign';
import TabSocial from 'src/components/Tabs/TabSocial';
import { buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: Theme) => ({
  containerFlashSale: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%'
  },
  blockTabTimes: {
    margin: 'auto',
    [theme.breakpoints.up('xl')]: {
      maxWidth: '1800px'
    },
    [theme.breakpoints.up('lg')]: {
      padding: '0px 100px'
    },
    [theme.breakpoints.down('lg')]: {
      padding: '0px 10px'
    }
  },
  containerBlockTimes: {
    background: theme.palette.mode === 'dark' ? '#000' : '#fff',
    width: '100%'
  },
  paddingRoot: {
    width: '100%',
    [theme.breakpoints.up('xl')]: {
      maxWidth: '1800px'
    },
    [theme.breakpoints.up('lg')]: {
      padding: '0px 100px'
    },
    [theme.breakpoints.down('lg')]: {
      padding: '0px 10px'
    }
  },
  wrapBoxShowMore: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '30px'
  },
  wrapButtonShowMore: {
    backgroundColor: theme.palette.mode === 'dark' ? '#464646' : 'white',
    padding: '5px 10px',
    border: '2px solid black',
    borderRadius: '25px',
    cursor: 'pointer'
  }
}));

const MarketFlashSaleDetail = props => {
  const { setCardWidth, renderCardProduct } = props;

  const classes = useStyles();
  const params: any = useParams();
  const theme = useTheme();
  const currentTime = moment();

  const [isLoadingProduct, setIsLoadingProduct] = useState(true);
  const [listChildCampaigns, setListChildCampaigns] = useState<any>([]);
  const [childCampaignSelected, setChildCampaignSelected] = useState<any>(null);
  const [reLoadData, setReLoadData] = useState<any>({
    keyTab: listChildCampaigns[0]?.id,
    isReload: false
  });
  const [listProductFlashSale, setListProductFlashSale] = useState<any>([]);
  const [value, setValue] = useState<any>(null);
  const [dataSelected, setDataSelected] = useState<any>([]);
  const [hasMore, setHasMore] = useState<any>(true);
  const [paramsFilter, setParamsFilter] = useState<any>({
    promotionTimeId: null,
    page: 1
  });
  const [isShowMoreButton, setIsShowMoreButton] = useState<any>(false);
  const itemWidth: any = useRef();

  const isUpcoming = childCampaignSelected?.status === 'upcoming';

  React.useEffect(() => {
    setReLoadData({ ...reLoadData, keyTab: listChildCampaigns[0]?.id });
    if (listChildCampaigns?.length > 0) {
      setParamsFilter({
        ...paramsFilter,
        promotionTimeId: listChildCampaigns[0]
      });
    }
  }, [JSON.stringify(listChildCampaigns), params.id]);

  const funcLoad = () => {
    setParamsFilter(prev => ({
      ...prev,
      page: prev.page + 1
    }));
  };

  React.useEffect(() => {
    if (dataSelected?.length > 0) {
      setValue(dataSelected[0]?.id);
    }
  }, [JSON.stringify(dataSelected)]);

  const fetchListChildCampaigns = async id => {
    try {
      const res: any = await getDetailCampaignsApi(id);
      if (res.status === 200) {
        const listChildCam = res.data?.child_campaigns?.filter(
          item => item.status !== 'past'
        );
        setListChildCampaigns(listChildCam);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    }
  };

  React.useEffect(() => {
    if (params?.id) {
      fetchListChildCampaigns(params?.id);
    }
  }, [params?.id]);

  const handleShowMoreProducts = () => {
    setHasMore(true);
    setIsShowMoreButton(false);
    setParamsFilter({ ...paramsFilter, page: 2 });
  };

  const fetchListProductFlashSale = async (id, params) => {
    try {
      const res = await getCampaignProductsApi(id, params);
      if (res.status === 200) {
        const { data, meta } = res.data;
        if (data.length > 0 && paramsFilter.page === 1) {
          setListProductFlashSale(data);
          if (meta?.total <= data?.length) {
            setHasMore(false);
            setIsShowMoreButton(false);
          } else {
            setHasMore(false);
            setIsShowMoreButton(true);
          }
        } else if (
          data?.length === 0 &&
          paramsFilter.page === 1 &&
          !isShowMoreButton
        ) {
          setListProductFlashSale([]);
          setHasMore(false);
        } else if (
          data?.length > 0 &&
          paramsFilter.page > 1 &&
          !isShowMoreButton
        ) {
          if (meta?.total <= data?.length * paramsFilter.page) {
            setHasMore(false);
          }
          setListProductFlashSale(preValue => [...preValue, ...data]);
        } else if (
          data?.length === 0 &&
          paramsFilter.page > 1 &&
          !isShowMoreButton
        ) {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingProduct(false);
    }
  };

  React.useEffect(() => {
    if (params?.id && reLoadData.keyTab && value) {
      fetchListProductFlashSale(params?.id || 1, {
        limit: 25,
        page: paramsFilter.page,
        child_campaign_id: reLoadData.keyTab,
        child_campaign_promotion_id: value
      });
    }
  }, [paramsFilter.page, params?.id, value]);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClickTab = newValue => {
    if (value === newValue) return;
    setIsLoadingProduct(true);
    setParamsFilter({ ...paramsFilter, page: 1 });
    if (newValue !== 'more') {
      setValue(newValue);
    }
    handleClose();
  };

  const handleClickMenu = value => {
    setValue(value.id);
    setIsLoadingProduct(true);
    setParamsFilter({ ...paramsFilter, page: 1 });
    const index = dataSelected.findIndex(item => item.id === value.id);
    let _dataSelected = [...dataSelected];
    if (index !== -1) {
      _dataSelected.splice(index, 1);
      _dataSelected.unshift(value);
    }
    setDataSelected(_dataSelected);
    handleClose();
  };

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
    if (childCampaignSelected?.child_campaign_promotions) {
      setDataSelected(childCampaignSelected?.child_campaign_promotions);
    }
  }, [JSON.stringify(childCampaignSelected)]);

  const renderLoadingProduct = () => (
    <Box style={{ paddingBottom: '10px' }}>
      <Box
        style={{
          width: '100%',
          height: '314px',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <Skeleton variant="rectangular" width={'100%'} height={'100%'} />
      </Box>
      <Skeleton
        variant="text"
        sx={{ fontSize: '1rem', width: '25%', marginLeft: '15px' }}
      />
      <Skeleton
        variant="text"
        sx={{ fontSize: '1rem', width: '50%', marginLeft: '15px' }}
      />
    </Box>
  );

  React.useEffect(() => {
    setReLoadData({ ...reLoadData, keyTab: listChildCampaigns[0]?.id });

    if (listChildCampaigns?.length > 0) {
      setChildCampaignSelected(listChildCampaigns[0]);
    }
  }, [JSON.stringify(listChildCampaigns)]);

  React.useEffect(() => {
    if (listChildCampaigns?.length) {
      const indexCampaign = listChildCampaigns?.findIndex(
        item => item?.status === 'now' || item?.status === 'upcoming'
      );
      handleChangeTime(null, indexCampaign);
    }
  }, [listChildCampaigns?.length]);

  const handleChangeKeyTab = (key: any) => {
    setReLoadData({
      ...reLoadData,
      keyTab: key
    });
  };

  const handleChangeTime = (
    event: React.ChangeEvent<{}> | null,
    newValue: number
  ) => {
    let newKeyValue = listChildCampaigns[newValue]?.id;
    if (reLoadData.keyTab === newKeyValue) return;

    setChildCampaignSelected(
      listChildCampaigns.find(el => el.id === newKeyValue)
    );
    setParamsFilter({
      ...paramsFilter,
      promotionTimeId: listChildCampaigns[newValue],
      page: 1
    });
    setIsLoadingProduct(true);
    handleChangeKeyTab(newKeyValue);
  };

  return (
    <>
      <Box className={classes.containerFlashSale}>
        {/* Block Choose Time Flash Sale */}
        <Box className={classes.containerBlockTimes}>
          <Box className={classes.blockTabTimes}>
            <TabSocial
              value={reLoadData.keyTab}
              style={{
                borderBottom: `3px solid ${buttonColor.newBackgroundColor}`,
                width: '14%'
              }}
              listTabs={listChildCampaigns?.map((el: any, index) => {
                const inputTimeMoment = moment(el.start_date);
                const inputDueDate = moment(el.due_date);
                let textTime;
                if (
                  currentTime.isAfter(inputTimeMoment) &&
                  currentTime.isBefore(inputDueDate)
                ) {
                  textTime = 'Đang diễn ra';
                } else if (
                  currentTime.isAfter(inputTimeMoment) &&
                  currentTime.isAfter(inputDueDate)
                ) {
                  textTime = 'Đã kết thúc';
                } else if (inputTimeMoment.isSame(currentTime, 'day')) {
                  textTime = 'Sắp diễn ra';
                } else if (
                  inputTimeMoment.isSame(
                    currentTime.clone().add(1, 'day'),
                    'day'
                  )
                ) {
                  textTime = 'Ngày mai';
                } else {
                  textTime = 'Trong tương lai';
                }
                return {
                  ...el,
                  text: (
                    <Box
                      key={el.id}
                      style={{
                        fontSize: 14,
                        color:
                          reLoadData.keyTab === el.id
                            ? buttonColor.newBackgroundColor
                            : '#65676B',
                        fontWeight: 500
                      }}
                    >
                      <Typography fontSize={20} fontWeight={500}>
                        {moment(el.start_date).format('HH:mm')}
                      </Typography>
                      <Typography fontSize={14}>{textTime}</Typography>
                    </Box>
                  )
                };
              })}
              styleTab={{
                width: '14%',
                marginRight: 0
              }}
              handleChange={handleChangeTime}
            />
          </Box>
        </Box>

        {/* Block Campaign Children */}
        <TabsMoreCampaign
          dataSelected={dataSelected}
          value={value}
          handleClickMenu={handleClickMenu}
          anchorEl={anchorEl}
          handleClick={handleClick}
          handleClickTab={handleClickTab}
          textTabColor={buttonColor.newBackgroundColor}
          lineTabColor={buttonColor.newBackgroundColor}
          disabledTab={isLoadingProduct}
        />

        {/* Block Product Flash Sale */}
        <Box className={classes.paddingRoot}>
          {isLoadingProduct ? (
            <Grid
              container
              spacing={1}
              columns={60}
              sx={{ height: '100%', marginTop: '20px' }}
            >
              {Array.from(Array(5).keys()).map((el, index) => (
                <Grid key={index} item xs={30} sm={20} md={15} lg={12} xl={12}>
                  {renderLoadingProduct()}
                </Grid>
              ))}
            </Grid>
          ) : listProductFlashSale?.length > 0 ? (
            <Box sx={{ width: '100%' }}>
              <InfiniteScroll
                dataLength={listProductFlashSale.length}
                next={funcLoad}
                hasMore={hasMore}
                loader={
                  <Grid
                    container
                    spacing={1}
                    columns={60}
                    sx={{ height: '100%', marginTop: '20px' }}
                  >
                    {Array.from(Array(5).keys()).map((el, index) => (
                      <Grid
                        key={index}
                        item
                        xs={30}
                        sm={20}
                        md={15}
                        lg={12}
                        xl={12}
                      >
                        {renderLoadingProduct()}
                      </Grid>
                    ))}
                  </Grid>
                }
                style={{
                  overflow: 'none'
                }}
                scrollThreshold={0.8}
              >
                <Grid
                  container
                  spacing={1}
                  sx={{ height: '100%' }}
                  columns={60}
                >
                  {listProductFlashSale.map((el: any) => (
                    <Grid
                      item
                      key={el?.id}
                      xs={30}
                      sm={20}
                      md={15}
                      lg={12}
                      xl={12}
                    >
                      {renderCardProduct(el, null, false, isUpcoming)}
                    </Grid>
                  ))}
                </Grid>
              </InfiniteScroll>
              {isShowMoreButton && (
                <Box className={classes.wrapBoxShowMore}>
                  <Box
                    className={classes.wrapButtonShowMore}
                    onClick={handleShowMoreProducts}
                  >
                    <Typography fontSize={13} fontWeight={400}>
                      {'Xem thêm'} <i className="far fa-chevron-right"></i>
                    </Typography>
                  </Box>
                </Box>
              )}
            </Box>
          ) : (
            <Grid item sm={12}>
              <Box style={{ textAlign: 'center', margin: '40px 0' }}>
                <img src={noProduct} alt="noProduct" />
                <Typography sx={{ fontSize: '20px', color: '#333' }}>
                  Chưa có sản phẩm được thêm vào flash sale này
                </Typography>
              </Box>
            </Grid>
          )}
        </Box>
      </Box>
    </>
  );
};

export default MarketFlashSaleDetail;
