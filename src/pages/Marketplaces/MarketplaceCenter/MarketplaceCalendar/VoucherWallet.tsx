import { Box, Grid, SxProps, Theme, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import {
  deleteMyVoucherApi,
  getListVoucherApi,
  getListVoucherShopApi,
  listVoucherApi,
  saveVoucherApi
} from 'src/apis/socialMarketplace.api';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import InputText from 'src/components/Input/SocialInput/InputText';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import TabSocial from 'src/components/Tabs/TabSocial';
import { buttonColor, lineClamp } from 'src/constants/styles';
import { removeVietnameseAccents } from 'src/helpers/string';

import queryString from 'querystring';
import { KeyboardEvent } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import Loading from 'src/components/Loading/Loading';
import Voucher from '../../MarketComponents/Voucher';
import { isMobile } from 'react-device-detect';

const useStyles = makeStyles((theme: Theme) => ({
  rootVoucherWallet: {
    width: '100%',
    height: '100vh'
  },
  textHeader: {
    margin: '24px 0 0px !important',
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    padding: '18px',
    borderBottom: '1px solid rgba(0,0,0,0.10)',
    borderRadius: '8px 8px 0 0'
  },
  wrapInputCode: {
    height: '100px',
    padding: '28px 44px',
    backgroundColor: theme.palette.background.primary,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '10px',
    borderBottom: '1px solid rgba(0,0,0,0.10)'
  },
  lineClamp: {
    ...(lineClamp(2) as SxProps)
  },
  buttonSaved: {
    backgroundColor: 'transparent',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '5px',
    cursor: 'pointer'
  },
  wrapFilter: {
    height: '40px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    margin: '10px 0px'
  },
  filterItem: {
    height: '40px',
    padding: '0px 44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  textFilter: {
    cursor: 'pointer'
  }
}));

const VoucherWallet = props => {
  const { renderNoProduct } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const history = useHistory();

  const [openDialogConfirmDelete, setOpenDialogConfirmDelete] =
    React.useState<any>(false);
  const [loading, setLoading] = React.useState(false);
  const [voucherSelected, setVoucherSelected] = React.useState('');
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [listVoucher, setListVoucher] = React.useState<any>([]);
  const [hasMore, setHasMore] = React.useState<any>(true);
  const [offset, setOffset] = React.useState<any>(0);
  const [isLoadingVouchers, setIsLoadingVouchers] = React.useState(false);
  const [value, setValue] = React.useState('');

  function useQuery() {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  let query = useQuery();
  let filterTime: any = query.get('time');
  let voucherType: any = query.get('voucher_type');
  const [reLoadData, setReLoadData] = React.useState<any>({
    keyTab: query.get('voucher_type') || 'all',
    filterTime: query.get('time') || 'all',
    isReload: false
  });

  let listMenu = [
    { text: `Tất cả`, id: 'all' },
    {
      text: `Emsocial`,
      id: 'emso_voucher'
    },
    {
      text: `Shop`,
      id: 'shop_voucher'
    },
    {
      text: 'Voucher của tôi',
      id: 'my_vouchers'
    }
  ];
  const listTime = [
    {
      text: 'Tất cả',
      id: 'all'
    },
    {
      text: 'Đang diễn ra',
      id: 'now'
    },
    {
      text: 'Sắp diễn ra',
      id: 'upcoming'
    }
  ];

  const pushUrl = object => {
    const queryParams = queryString.parse(
      history.location.search.replace('?', '')
    );
    const newQueryParams = {
      ...queryParams,
      ...object
    };
    const queryUrl = '?' + queryString.stringify(newQueryParams);
    history.push(queryUrl);
  };

  const handleChangeKeyTab = (key: any) => {
    pushUrl({
      voucher_type: key
    });
    setReLoadData({
      ...reLoadData,
      keyTab: key
    });
  };

  const handleChange = (event: React.ChangeEvent<{}>, newValue: number) => {
    let newKeyValue = listMenu[newValue].id;
    handleChangeKeyTab(newKeyValue);
  };

  const handleDeleteVoucher = async () => {
    setLoading(true);
    try {
      const res = await deleteMyVoucherApi(voucherSelected);
      if (res.status === 200) {
        setNoti({
          code: 200,
          message: 'Xóa voucher thành công'
        });
        setReLoadData(prev => ({
          ...prev,
          isReload: !prev.isReload
        }));
      } else {
        setNoti({
          code: 400,
          message: 'Xóa voucher thất bại'
        });
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error.response?.data?.error || 'Xóa voucher thất bại'
      });
    } finally {
      setLoading(false);
      setOpenDialogConfirmDelete(false);
      setOpenSnackbar(true);
    }
  };

  const handleLClickFilterTime = value => {
    pushUrl({
      time: value
    });
    setReLoadData({
      ...reLoadData,
      filterTime: value
    });
  };

  const limitGetVoucher = 20;
  const getListVoucher = async param => {
    try {
      setIsLoadingVouchers(true);
      const params = {
        buyer_voucher: voucherType === 'all' ? true : null,
        admin_vouchers: voucherType === 'emso_voucher' ? true : null,
        applicable_object: voucherType === 'emso_voucher' ? 'buyer' : null,
        shop_voucher: voucherType === 'shop_voucher' ? true : null,
        time: filterTime !== 'all' ? filterTime : null,
        limit: limitGetVoucher,
        q: value ? value : null,
        ...param
      };

      const paramsMyVouchers = {
        limit: limitGetVoucher,
        q: value ? value : null,
        time: filterTime !== 'all' ? filterTime : null,
        ...param
      };

      let res;

      if (voucherType !== 'my_vouchers') {
        res = await getListVoucherApi(params);
      } else {
        res = await listVoucherApi(paramsMyVouchers);
      }

      if (res.status === 200) {
        setListVoucher((prev: any) => {
          if (!value) {
            return [...prev, ...res.data?.data];
          } else {
            return res.data?.data;
          }
        });
        setHasMore(res.data?.data?.length >= limitGetVoucher);
      }
    } catch (error) {
    } finally {
      setIsLoadingVouchers(false);
    }
  };

  const funcLoad = () => {
    const newOffSet = offset + limitGetVoucher;
    setOffset(newOffSet);

    getListVoucher({
      offset: newOffSet
    });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === 'Enter' || e.key === 'Return') && value) {
      getListVoucher({});
    }
  };

  React.useEffect(() => {
    setListVoucher([]);
    setOffset(0);
    setHasMore(true);
    getListVoucher({
      offset: 0
    });
  }, [filterTime, voucherType]);

  return (
    <Box className={classes.rootVoucherWallet}>
      <Typography fontSize={20} fontWeight={700} className={classes.textHeader}>
        Kho Voucher
      </Typography>
      <Box className={classes.wrapInputCode}>
        <InputText
          placeholder="Nhập mã code voucher tại đây"
          style={{ width: '400px' }}
          value={value}
          handleKeyDown={handleKeyDown}
          action={e => {
            setValue(removeVietnameseAccents(e).toUpperCase());
          }}
        />
        <ButtonInherit
          color={buttonColor.backgroundColor}
          disabled={!value}
          label={isMobile ? <i className="far fa-search"></i> : 'Tìm kiếm'}
          action={() => {
            getListVoucher({});
          }}
          style={{ width: '100px', height: '44px' }}
        />
      </Box>
      <Box
        sx={{
          width: '100%',
          backgroundColor: 'background.primary',
          borderRadius: '0 0 8px 8px'
        }}
      >
        <TabSocial
          disabled={isLoadingVouchers}
          value={reLoadData.keyTab}
          style={{
            borderBottom: `3px solid ${buttonColor.backgroundColor}`,
            width: '30%'
          }}
          listTabs={listMenu?.map((el: any) => ({
            ...el,
            text: (
              <Typography
                key={el.id}
                style={{
                  fontSize: 15,
                  color:
                    reLoadData.keyTab === el.id
                      ? buttonColor.backgroundColor
                      : '#65676B',
                  fontWeight: 500
                }}
              >
                {el.text}
              </Typography>
            )
          }))}
          styleTab={{
            width: '25%',
            marginRight: 0
          }}
          handleChange={handleChange}
        />
        <Box className={classes.wrapFilter}>
          {listTime.map((item: any) => (
            <Box className={classes.filterItem} key={item.text}>
              <Typography
                className={classes.textFilter}
                fontSize={14}
                onClick={() => {
                  if (!isLoadingVouchers) handleLClickFilterTime(item.id);
                }}
                sx={{
                  color:
                    filterTime === item.id
                      ? buttonColor.backgroundColor
                      : 'inherit',
                  pointerEvents: isLoadingVouchers ? 'none' : 'initial'
                }}
              >
                {item.text}
              </Typography>
            </Box>
          ))}
        </Box>

        {listVoucher?.length === 0 && !hasMore && (
          <Box
            style={{
              display: 'flex',
              width: '100%',
              justifyContent: 'center'
            }}
          >
            {renderNoProduct({
              labelButton: 'Tới trang chủ',
              text: 'Chưa có Mã giảm giá',
              action: () => history.push('/marketplace/home')
            })}
          </Box>
        )}
        <InfiniteScroll
          dataLength={listVoucher?.length}
          scrollThreshold={'85%'}
          next={funcLoad}
          hasMore={hasMore}
          loader={
            <Loading color="primary" style={{ margin: '30px 0 20px 0' }} />
          }
        >
          <Grid p={2} container spacing={2}>
            {listVoucher?.map(voucher => (
              <Grid key={voucher?.title} item sm={6} lg={4}>
                <Voucher
                  listVoucher={listVoucher}
                  setListVoucher={setListVoucher}
                  voucher={voucher}
                />
              </Grid>
            ))}
          </Grid>
        </InfiniteScroll>
      </Box>
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
      {openDialogConfirmDelete && (
        <DialogConfirmDelete
          open={openDialogConfirmDelete}
          handleClose={() => setOpenDialogConfirmDelete(false)}
          action={() => {
            handleDeleteVoucher();
            setOpenDialogConfirmDelete(false);
          }}
          title="Xóa voucher"
          text={`Bạn có muốn xóa voucher này không?`}
          labelButton="Xóa"
          loading={loading}
          setLoading={setLoading}
        />
      )}
    </Box>
  );
};

export default VoucherWallet;
