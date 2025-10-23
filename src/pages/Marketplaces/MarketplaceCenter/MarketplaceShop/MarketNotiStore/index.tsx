import { Box, CardMedia, Divider, Grid, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { getNotificationApi } from 'src/apis/commonSocialApi';
import TabSocial from 'src/components/Tabs/TabSocial';
import { buttonColor } from 'src/constants/styles';
import IconNotification from 'src/assets/images/marketPlace/icon_notification.png';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import ShowContent from './ContentItem';

const useStyles = makeStyles((theme: any) => ({
  containerNoti: {
    background: theme.palette.background.primary,
    borderRadius: '8px',
    margin: '8px 0 0',
    padding: '8px'
  },
  headerTab: {
    margin: '20px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  buttonReadAll: {
    cursor: 'pointer',
    padding: '6px 10px',
    borderRadius: '6px',
    border: '1px solid #ccc'
  },
  notiItem: {
    cursor: 'pointer',
    borderRadius: '8px',
    overflow: 'hidden',
    transition: 'all 0.2s ease-in-out',
    padding: '18x 0',
    border: '1px solid transparent'
  },
  notiItemInfo: {
    padding: '12px',
    display: 'flex',
    alignItems: 'center'
  }
}));

interface NotiStoreProps {
  idPage: string;
}

const NotiStore: React.FC<NotiStoreProps> = props => {
  const history = useHistory();
  const classes = useStyles();
  const theme: any = useTheme();

  let query = useQuery();
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }

  const { idPage } = props;

  const [keyTab, setKeyTab] = useState({
    text: `Tình trạng đơn hàng`,
    id: 'update_order_status',
    paramsBE: ['update_order_status'] // update_order_status phải là phần tử đầu tiên trong mảng
  });

  useEffect(() => {
    const type_noti = query.get('type_noti');
    if (type_noti !== keyTab.id) {
      const index = listMenu.findIndex(el => el.id === type_noti);
      if (index !== -1) setKeyTab(listMenu[index]);
      else console.log('Không tìm được tab tương ứng');
    }
  }, []);

  let listMenu = [
    {
      text: `Tình trạng đơn hàng`,
      id: 'update_order_status',
      paramsBE: ['update_order_status']
    },
    {
      text: `Đánh giá sản phẩm`,
      id: 'rating_product',
      paramsBE: ['new_rating', 'remove_product_rating']
    },
    {
      text: `Tình trạng sản phẩm`,
      id: 'product_status',
      paramsBE: ['product_status']
    },
    {
      text: `Tài chính`,
      id: 'finance',
      paramsBE: ['new_shop_balance', 'shop_pending_balance'] // chưa có
    },
    {
      text: `Tín nhiệm EMSO`,
      id: 'trust_emso',
      paramsBE: [''] // chưa có
    },
    {
      text: `Khuyến mãi`,
      id: 'promotion',
      paramsBE: ['promotion'] // thử notification_template new_campaign
    }
  ];

  const handleChangeTab = (event: React.ChangeEvent<{}>, newValue: number) => {
    let newKeyValue = listMenu[newValue];
    setKeyTab(newKeyValue);
    history.push(
      `/marketplace/shop/noti_store?page_id=${idPage}&type_noti=${newKeyValue.id}`
    );
  };

  return (
    <Box className={classes.containerNoti}>
      <TabSocial
        value={keyTab.id}
        style={{
          borderBottom: `3px solid ${buttonColor.newBackgroundColor}`,
          width: '16%'
        }}
        listTabs={listMenu?.map((el: any, idx) => ({
          ...el,
          text: (
            <Typography
              key={el.id}
              sx={{
                display: 'flex',
                alignItems: 'start',
                gap: '8px',
                fontSize: 15,
                color:
                  keyTab.id === el.id
                    ? buttonColor.newBackgroundColor
                    : '#65676B',
                fontWeight: 500
              }}
            >
              {el.text}{' '}
            </Typography>
          )
        }))}
        styleTab={{
          width: '16%',
          marginRight: 0
        }}
        handleChange={handleChangeTab}
      />
      <Divider />

      <Box id="header-tab" className={classes.headerTab}>
        <Typography variant="h4">
          {keyTab.id === 'update_order_status' ? 'Đơn hàng' : ''}
        </Typography>
        <Box
          className={classes.buttonReadAll}
          onClick={() => {
            console.log('Hello');
          }}
        >
          <Typography>Đánh dấu đã đọc tất cả</Typography>
        </Box>
      </Box>

      <SocialInfinityScroll
        firstLoad={true}
        renderItem={(item: any) => (
          <Grid item xs={12} container className={classes.notiItem}>
            <Grid item xs={1} className={classes.notiItemInfo}>
              <CardMedia
                component="img"
                loading="lazy"
                src={IconNotification}
                sx={{
                  width: '56px'
                }}
              />
            </Grid>
            <Grid item xs={11} className={classes.notiItemInfo}>
              <ShowContent type={keyTab.id} element={item} />
            </Grid>
          </Grid>
        )}
        typeLoadMore="maxId"
        limit={10}
        loaderLength={5}
        scrollThreshold="45%"
        apiGetData={getNotificationApi}
        params={{
          type: keyTab.paramsBE,
          page_id: keyTab.paramsBE[0] !== 'promotion' ? idPage : undefined
        }}
        reLoadData={keyTab.id}
        styleRoot={{
          boxSizing: 'border-box',
          backgroundColor: 'transparent',
          boxShadow: 'unset !important',
          border: 'unset'
        }}
        // loader={renderLoaderCardProduct()}
      />
    </Box>
  );
};

export default NotiStore;
