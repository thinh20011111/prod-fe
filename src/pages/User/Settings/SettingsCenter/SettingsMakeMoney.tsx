import SearchIcon from '@mui/icons-material/Search';
import {
  Box,
  Card,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
  Skeleton,
  Tab,
  Tabs,
  TextField,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { getListPagesApi } from 'src/apis/socialPages.api';
import {
  getAccountGeneralInformation,
  getListVerificationUser,
  openCriteriaMoney,
  updateCriteriaMoney
} from 'src/apis/socialUser';
import btvv from 'src/assets/images/BVTT.svg';
import comment from 'src/assets/images/Binhluan.svg';
import trademark from 'src/assets/images/Congtacthuonghieu.svg';
import follow from 'src/assets/images/Dangkytheodoi.svg';
import advertise from 'src/assets/images/Quangcaotrongluong.svg';
import star from 'src/assets/images/Tangsao.svg';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { lineClamp } from 'src/constants/styles';
import CustomTabPanel from './component/CustomTabPanel';
import IdentityVerification from './component/IdentityVerification';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { updateNotifyVerifyPageName } from 'src/store/action/socialPageAction';
import { updateInfoMe } from 'src/store/action/userAction';
import PagePersonalNotIdentityVerification from './component/PagePersonalNotIdentityVerification';
import PagePersonalIdentityVerification from './component/PagePersonalIdentityVerification';

const useStyles = makeStyles((theme: any) => ({
  root: {
    padding: '10px 5px 5px 20px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    marginBottom: 30,
    borderRadius: 10,
    width: '100%',
    border: '1px solid rgba(0,0,0,0.10)',
    boxShadow: '0 1px 2px rgb(0 0 0 / 20%) !important',
    marginTop: 10,
    minWidth: 550
  },
  listItem: {
    '&.MuiListItemButton-root': {
      cursor: 'text',
      '&:hover': {
        backgroundColor: '#fff'
      },
      '&:focus': {
        backgroundColor: '#fff'
      },
      '&.Mui-focusVisible': {
        '&:focus': {
          backgroundColor: '#fff'
        }
      }
    }
  },
  list: {
    '&.MuiListItem-root': {
      display: 'flex !important',
      padding: '0px 5px 0px 0px'
    }
  },
  firstListItem: {
    '&.MuiListItemText-root': {
      fontWeight: 'bold',
      margin: '0px'
    }
  },
  lineClamp: {
    ...(lineClamp(1) as any),
    fontWeight: '600 !important'
  },
  listItemCriteria: {
    display: 'flex',
    alignItems: 'flex-start',
    paddingLeft: '16px',
    position: 'relative',
    '&::before': {
      content: '"\\2022"',
      position: 'absolute',
      left: 0,
      top: '50%',
      transform: 'translateY(-50%)'
    }
  },
  criteriaMoney: {
    marginTop: '10px',
    padding: '0px 10px'
  },
  titleCriteria: {
    fontSize: '16px !important',
    fontWeight: '500 !important'
  },
  cardItems: {
    width: '96%',
    height: '60px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '0 5px',
    marginBottom: '10px',
    boxShadow: 'none !important',
    border: '1px solid #ced0d4',
    borderRadius: 2
  },
  loaderItem: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    marginTop: '10px'
  },
  boxItems: {
    height: '100%',
    width: '100%',
    overflowY: 'scroll',
    display: 'flex',
    flexDirection: 'column',
    '&::-webkit-scrollbar': {
      width: '10px'
    },
    '&::-webkit-scrollbar-track': {
      background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
      borderRadius: '100px'
    }
  },
  boxItemsOptions: {
    paddingBottom: '58.8px',
    height: '100%',
    width: '100%',
    paddingRight: '10px',
    paddingLeft: '15px',
    overflow: 'auto',
    '&::-webkit-scrollbar': {
      width: '10px'
    },
    '&::-webkit-scrollbar-track': {
      background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
      borderRadius: '100px'
    }
  },
  gridItem: {
    margin: '10px 4px !important',
    padding: '10px',
    height: '100%',
    maxHeight: 'calc(100vh - 140px)',
    overflow: 'hidden',
    width: '100%',
    borderRadius: '10px',
    boxShadow: 'rgba(0, 0, 0, 0.24) 0px 3px 8px',
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526'
  },
  inputSearch: {
    borderRadius: '10px !important',
    width: '100%',
    '&:hover': {
      cursor: 'text'
    }
  },
  searchIcon: {
    marginRight: 10
  },
  cssOutlinedInput: {
    '&$cssFocused $notchedOutline': {
      borderColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C'
    },
    '& fieldset': {
      display: 'none'
    },
    '&:hover': {
      backgroundColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C'
    },
    backgroundColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C',
    borderRadius: '10px !important',
    width: '100%'
  },
  notchedOutline: {
    borderRadius: '10px'
  },
  multilineColor: {
    fontSize: 13
  },
  tab: {
    '&.MuiTab-root': {
      textTransform: 'none',
      fontSize: '18px'
    }
  }
}));
const SettingsMakeMoney = () => {
  const classes = useStyles();
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [generalInfor, setGeneralInfor] = React.useState<any>(null);
  const pageNameVerify = useSelector(
    (state: any) => state.pageReducer.pageNameNotiVerify
  );
  const dispatch = useDispatch();

  const [hasMore, setHasMore] = React.useState<any>(false);
  const [keyword, setKeyword] = React.useState<any>(null);
  const [itemSelected, setItemSelected] = React.useState<any>(meInfo);
  const [value, setValue] = React.useState<
    'earn_money' | 'identity_verification'
  >('identity_verification');

  const [listAllItemTurnOn, setListAllItemTurnOn] = React.useState([meInfo]);
  // update data identity verification user in redux
  const getDataIdentityVerificationUser = async () => {
    try {
      const res = await getListVerificationUser();
      if (res.status === 200) {
        const data = { status_identity_verification: res.data };
        dispatch(updateInfoMe(data));
      }
    } catch (e) {}
  };
  React.useEffect(() => {
    getDataIdentityVerificationUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  //
  React.useEffect(() => {
    setListAllItemTurnOn(prev => {
      const [, ...remainingElements] = prev;
      return [meInfo, ...remainingElements];
    });
  }, [meInfo]);
  React.useEffect(() => {
    setItemSelected(listAllItemTurnOn[0]);
  }, [listAllItemTurnOn]);

  React.useEffect(() => {
    if (pageNameVerify) {
      setKeyword(pageNameVerify);
    }
    return () => {
      dispatch(updateNotifyVerifyPageName(''));
      setKeyword(null);
    };
  }, [pageNameVerify]);
  const [loadingCriteria, setLoadingCriteria] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const theme: any = useTheme();
  const [page, setPage] = React.useState(1);

  const [indexSelect, setIndexSelect] = React.useState<number>(0);
  const fetchPageAdmin = async params => {
    let response: any = await getListPagesApi({
      ...params,
      page_purpose: ['page_content', 'sell_products', 'sell_courses']
    });
    if (response.status === 200) {
      if (response.data.length) {
        // API đang trả về cả các page địa chỉ
        const data = response.data.filter(
          item =>
            item.page_relationship?.role === 'owner' ||
            item.page_relationship?.role === 'admin'
        );
        setListAllItemTurnOn(prev => [...prev, ...data]);
        setHasMore(response.data.length === 15);
      } else {
        setHasMore(false);
      }
    }
  };

  const handleChange = (
    event: React.SyntheticEvent,
    newValue: 'earn_money' | 'identity_verification'
  ) => {
    if (itemSelected?.page_type === 'personal') {
      setItemSelected(listAllItemTurnOn[0]);
    }
    setValue(newValue);
  };

  const funcLoad = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPageAdmin({ limit: 15, page: nextPage });
  };

  const handleSearchPage = async keyword => {
    if (keyword !== '') {
      const res: any = await getListPagesApi({
        keyword: keyword,
        page: 1,
        page_purpose: ['page_content', 'sell_products', 'sell_courses']
      });
      if (res.status === 200) {
        const data = res.data.filter(
          item =>
            item.page_relationship?.role === 'owner' ||
            item.page_relationship?.role === 'admin'
        );
        setListAllItemTurnOn(data);
      }
    }
  };

  const handleUpdateCriteriaMoney = async type => {
    try {
      let res = await updateCriteriaMoney(itemSelected?.status_earn_money?.id);
      if (res.status === 200) {
        listAllItemTurnOn[indexSelect].status_earn_money.status = 'pending';
        setListAllItemTurnOn(listAllItemTurnOn);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message:
            'Bạn đã gửi phê duyệt  thành công, chúng tôi sẽ xem xét và sớm gửi thông báo đến bạn!'
        });
        setLoadingCriteria(false);
      }
    } catch (err: any) {
      setLoadingCriteria(false);
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message:
          err.response.data.error || 'Đã có lỗi xảy ra vui lòng thử lại sau!'
      });
    }
  };

  const handleOpenCriteriaMoney = async type => {
    try {
      let res = await openCriteriaMoney({
        entity_id: itemSelected?.id,
        entity_type: type
      });
      if (res.status === 200) {
        listAllItemTurnOn[indexSelect].status_earn_money = {
          status: 'pending'
        };
        setListAllItemTurnOn(listAllItemTurnOn);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message:
            'Bạn đã gửi phê duyệt  thành công, chúng tôi sẽ xem xét và sớm gửi thông báo đến bạn!'
        });
        setLoadingCriteria(false);
      }
    } catch (err: any) {
      setLoadingCriteria(false);
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message:
          err.response.data.error || 'Đã có lỗi xảy ra vui lòng thử lại sau!'
      });
    }
  };

  const earningConditions = React.useMemo(() => {
    const today = moment();

    if (!itemSelected) return true; // không có user  => disable

    if (itemSelected?.earn_money) return true; //đã bật kiếm tiền  => disable

    if (itemSelected?.status_identity_verification?.status === 'pending')
      return true; // đang xác minh danh tính => disable

    if (itemSelected?.status_earn_money?.status === 'pending') return true; // đang đợi admin xác nhận bật kiếm tiền  => disable

    const createAt = moment(itemSelected?.created_at);
    if (today.diff(createAt, 'days') <= 30) return true; //nếu ngày tạo tài khoản bé hơn 30 ngày

    let age = 0;
    if (
      generalInfor?.birth_date &&
      generalInfor?.birth_month &&
      generalInfor?.birth_year
    ) {
      const birthDate = moment(
        `${generalInfor.birth_year}-${generalInfor.birth_month}-${generalInfor.birth_date}`,
        'YYYY-MM-DD'
      );
      age = today.diff(birthDate, 'years'); // tính tuổi người dùng
    }

    if (age <= 18) return true; // người dùng bé hơn 18 tuổi => disable

    if (itemSelected?.display_name && itemSelected?.acct) {
      // kiểm tra là người dùng

      if (itemSelected?.followers_count < 1000) return true; // nếu người dùng có người fl ít hơn 1000 => disable
    } else {
      // nếu kp người dùng => trang
      if (itemSelected?.follow_count < 5000) return true; // nếu trang có người fl ít hơn 5000 => disable
    }

    return false;
  }, [itemSelected, generalInfor]);

  React.useEffect(() => {
    setPage(1);
    if (keyword !== '' && !!keyword) {
      const timer = setTimeout(() => {
        handleSearchPage(keyword);
      }, 200);
      return () => {
        clearTimeout(timer);
      };
    } else if (keyword === '') {
      setListAllItemTurnOn([meInfo]);
      fetchPageAdmin({ limit: 15, page: 1 });
    }
  }, [keyword]);

  React.useEffect(() => {
    const fetchGeneralInformation = async () => {
      try {
        const res = await getAccountGeneralInformation();
        setGeneralInfor(() => res.data);
      } catch (error) {}
    };
    fetchGeneralInformation();
    fetchPageAdmin({ limit: 15, page });
  }, []);

  const color_chip_identity_verification = React.useCallback(
    (data): string => {
      switch (data?.status_identity_verification?.status) {
        case 'approved':
          return '#2e7d32';
        case 'pending':
          return '#ed6c02';
        default:
          if (data?.page_type === 'personal' && meInfo?.identity_verification)
            return '#2e7d32';
          return '#d32f2f';
      }
    },
    [meInfo?.identity_verification]
  );

  const color_chip_earn_money = React.useCallback((data): string => {
    switch (data?.status_earn_money?.status) {
      case 'approved':
        return '#2e7d32';
      case 'pending':
        return '#ed6c02';
      default:
        return '#d32f2f';
    }
  }, []);

  const chip_identity_verification = React.useCallback(
    (data): string => {
      switch (data?.status_identity_verification?.status) {
        case 'approved':
          return 'Đã xác minh';
        case 'pending':
          return 'Đang chờ xác minh';
        case 'rejected':
          return 'Từ chối xác minh';
        default:
          if (data?.page_type === 'personal' && meInfo?.identity_verification)
            return 'Đã xác minh';
          return 'Chưa xác minh';
      }
    },
    [meInfo?.identity_verification]
  );

  const chip_earn_money = React.useCallback((data): string => {
    switch (data?.status_earn_money?.status) {
      case 'approved':
        return 'Đã bật kiếm tiền';
      case 'pending':
        return 'Đang xử lý';
      case 'rejected':
        return 'Từ chối bật kiếm tiền';
      default:
        return 'Chưa bật kiếm tiền';
    }
  }, []);

  const renderItemUserOrPageOrGroup = (data: any, indexItem: number) => {
    return (
      <Card
        className={classes.cardItems}
        onClick={() => {
          setIndexSelect(indexItem);
          setItemSelected(data);
        }}
        sx={{
          backgroundColor:
            data?.id === itemSelected?.id
              ? theme.palette.mode === 'dark'
                ? '#393939'
                : '#eee'
              : theme.palette.mode === 'dark'
              ? '#000'
              : '#fff'
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <Box style={{ width: 36, height: 36, marginRight: 10 }}>
            <AvatarSocial
              type="feed"
              avatarObj={
                data?.avatar_media
                  ? data?.avatar_media
                  : data.avatar
                  ? data.avatar
                  : data.banner
              }
              style={{ width: 36, height: 36, marginRight: '20px' }}
            />
          </Box>

          <Typography
            className={classes.lineClamp}
            sx={{
              color: theme.palette.mode === 'dark' ? '#fff' : '#000',
              wordBreak: 'break-word'
            }}
          >
            {data?.display_name ?? data.title}
          </Typography>
        </Box>

        <Typography
          color={
            value === 'identity_verification'
              ? color_chip_identity_verification(data)
              : color_chip_earn_money(data)
          }
          sx={{
            fontSize: '10px'
          }}
        >
          {value === 'identity_verification'
            ? chip_identity_verification(data)
            : chip_earn_money(data)}
        </Typography>
      </Card>
    );
  };
  const listParent = [
    {
      id: 'one',
      icon: advertise,
      textTop: 'Quảng cáo trong luồng theo yêu cầu'
    },
    {
      id: 'two',
      icon: btvv,
      textTop: 'Kiếm tiền trong bài viết tức thì'
    },
    {
      id: 'three',
      icon: comment,
      textTop: 'Kiếm tiền trong bình luận'
    },
    {
      id: 'four',
      icon: star,
      textTop: 'Tặng Sao'
    },
    {
      id: 'five',
      icon: follow,
      textTop: 'Chương trình đăng ký theo dõi'
    },
    {
      id: 'six',
      icon: trademark,
      textTop: 'Cộng tác với thương hiệu'
    }
  ];

  const listCriteriaMoney = [
    {
      id: 'criteria_account',
      title: 'Tài khoản ít nhất phải hoạt động trên 30 ngày.'
    },
    {
      id: 'criteria_user',
      title: 'Người dùng phải đủ 18 tuổi trở lên.'
    },
    {
      id: 'criteria_friend',
      title: 'Người dùng bật tính năng kiếm tiền khi đủ 1000 Follower.'
    },
    {
      id: 'criteria_page',
      title: 'Trang bật tính năng kiếm tiền khi đủ 5000 Follower.'
    }
  ];

  const renderParent = (id: any, icon: any, textTop: any) => {
    return (
      <>
        <ListItem className={classes.list}>
          <ListItemText
            className={classes.firstListItem}
            sx={{ width: 'calc(100% - 110px)' }}
            primary={
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Box style={{ width: 50 }}>
                  <AvatarSocial
                    type="feed"
                    src={icon}
                    style={{
                      width: '50px ',
                      height: '50px '
                    }}
                  />
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    marginLeft: '20px'
                  }}
                >
                  <Typography
                    style={{
                      fontSize: 14,
                      fontWeight: 600
                    }}
                  >
                    {textTop}
                  </Typography>
                </Box>
              </Box>
            }
          />
        </ListItem>
      </>
    );
  };

  const renderCriteriaMoney = () => {
    return (
      <List>
        {listCriteriaMoney.map((item, index) => (
          <ListItem className={classes.listItemCriteria} key={index}>
            <ListItemText
              primary={
                <Typography sx={{ fontSize: '16px' }}>{item.title}</Typography>
              }
            />
          </ListItem>
        ))}
      </List>
    );
  };

  const handleBackToFirstItem = () => {
    setItemSelected(listAllItemTurnOn[0]);
    setValue('identity_verification');
  };

  const handleMoveEarnMoney = () => {
    setItemSelected(listAllItemTurnOn[indexSelect]);
    setValue('earn_money');
  };

  const actionPagePersonal = (identity_verification: boolean) => {
    if (identity_verification) {
      return (
        <PagePersonalIdentityVerification
          notifi={'Bạn đã xác minh thành công. Chuyển sang bật kiếm tiền'}
          action={handleMoveEarnMoney}
        />
      );
    } else {
      return (
        <PagePersonalNotIdentityVerification
          notifi={
            'Xác minh danh tính tài khoản cá nhân, trang cá nhân cũng sẽ được xác minh ngay lập tức'
          }
          action={handleBackToFirstItem}
        />
      );
    }
  };

  const renderLoader = () => {
    return (
      <Box className={classes.loaderItem}>
        <Skeleton variant="circular" width={40} height={40} />
        <Skeleton variant="text" sx={{ width: '100%', marginLeft: '10px' }} />
      </Box>
    );
  };

  const label_btn_earn_money = React.useCallback((): string => {
    switch (itemSelected?.status_earn_money?.status) {
      case 'approved':
        return 'Đã bật kiếm tiền';
      case 'pending':
        return 'Đang được phê duyệt kiếm tiền';
      default:
        return 'Bật kiếm tiền';
    }
  }, [itemSelected?.status_earn_money?.status]);

  const content_earn_money = () => {
    if (
      itemSelected?.page_type === 'personal' ||
      itemSelected?.page_relationship?.role !== 'admin' ||
      itemSelected?.page_relationship?.role !== 'owner'
    ) {
      if (!itemSelected?.identity_verification) {
        if (itemSelected?.status_identity_verification?.status === 'pending') {
          return (
            <PagePersonalNotIdentityVerification
              notifi={'Yêu cầu của bạn đang được xử lí. Vui lòng chờ'}
              action={undefined}
            />
          );
        } else {
          return (
            <PagePersonalNotIdentityVerification
              notifi={
                'Bạn chưa xác minh danh tính, vui vòng xác minh để bật kiếm tiền cho trang của bạn'
              }
              action={handleBackToFirstItem}
            />
          );
        }
      }
    }
    return (
      <>
        {listParent.map((item: any) => (
          <div>{renderParent(item.id, item.icon, item.textTop)}</div>
        ))}
        <Divider />
        <Box className={classes.criteriaMoney}>
          <Typography className={classes.titleCriteria}>
            Tiêu chí bật kiếm tiền
          </Typography>
          {renderCriteriaMoney()}
          <div style={{ display: 'flex', justifyContent: 'end' }}>
            <ButtonInherit
              label={label_btn_earn_money()}
              action={() => {
                if (!itemSelected?.identity_verification) {
                  if (itemSelected?.page_type !== 'personal')
                    setValue('identity_verification');
                } else {
                  setLoadingCriteria(true);
                  if (itemSelected?.status_earn_money?.status === 'rejected') {
                    handleUpdateCriteriaMoney(
                      ['admin', 'owner'].includes(
                        itemSelected?.page_relationship?.role
                      )
                        ? 'Page'
                        : 'Account'
                    );
                  } else
                    handleOpenCriteriaMoney(
                      ['admin', 'owner'].includes(
                        itemSelected?.page_relationship?.role
                      )
                        ? 'Page'
                        : 'Account'
                    );
                }
              }}
              loading={loadingCriteria}
              disabled={earningConditions} // EMSOW-327: enable button 'bật kiếm tiền' test chức năng
            />
          </div>
        </Box>
      </>
    );
  };
  return (
    <>
      <Grid container spacing={2} className={classes.gridItem}>
        <Grid item md={4} xs={12} sx={{ height: '100%', overflowY: 'hidden' }}>
          <Box className={classes.boxItems} id="cardItemUser">
            <Box sx={{ width: '96%', padding: '0px ', marginBottom: '10px' }}>
              <TextField
                classes={{ root: classes.inputSearch }}
                size="small"
                variant="outlined"
                placeholder="Tìm kiếm Trang"
                value={keyword}
                onChange={e => setKeyword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <SearchIcon
                      classes={{ root: classes.searchIcon }}
                      sx={{ marginLeft: '-5px' }}
                    />
                  ),
                  classes: {
                    root: classes.cssOutlinedInput,
                    notchedOutline: classes.notchedOutline
                  },
                  className: classes.multilineColor
                }}
              />
            </Box>
            <InfiniteScroll
              dataLength={listAllItemTurnOn.length - 1}
              next={funcLoad}
              hasMore={hasMore}
              loader={Array.from(Array(16).keys())?.map(el => renderLoader())}
              style={{ overflow: 'hidden' }}
              scrollableTarget="cardItemUser"
              scrollThreshold={0.75}
            >
              {listAllItemTurnOn?.length
                ? listAllItemTurnOn.map((el: any, index: number) =>
                    renderItemUserOrPageOrGroup(el, index)
                  )
                : !hasMore &&
                  !listAllItemTurnOn.length && (
                    <Typography sx={{ fontSize: '15px', textAlign: 'center' }}>
                      Không tìm thấy tên trang bạn cần tìm......
                    </Typography>
                  )}
            </InfiniteScroll>
          </Box>
        </Grid>
        <Grid
          item
          md={8}
          xs={12}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            overflowY: 'hidden'
          }}
        >
          <Box
            sx={{
              borderBottom: 1,
              borderColor: 'divider',
              marginBottom: '10px'
            }}
          >
            <Tabs
              value={value}
              onChange={handleChange}
              variant="fullWidth"
              sx={{
                '.Mui-selected': {
                  color: '#7165E0 !important'
                }
              }}
              TabIndicatorProps={{
                style: {
                  backgroundColor: '#7165E0'
                }
              }}
            >
              <Tab
                label="Xác minh danh tính"
                value={'identity_verification'}
                className={classes.tab}
              />
              <Tab
                label="Bật kiếm tiền"
                value={'earn_money'}
                className={classes.tab}
              />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={'identity_verification'}>
            {itemSelected?.page_type === 'personal' ? (
              actionPagePersonal(itemSelected?.identity_verification)
            ) : (
              <Box className={classes.boxItemsOptions}>
                <IdentityVerification
                  meInfo={meInfo}
                  itemSelected={itemSelected}
                  setNoti={setNoti}
                  setOpenSnackbar={setOpenSnackbar}
                  indexSelect={indexSelect}
                  listAllItemTurnOn={listAllItemTurnOn}
                  setListAllItemTurnOn={setListAllItemTurnOn}
                />
              </Box>
            )}
          </CustomTabPanel>
          <CustomTabPanel value={value} index={'earn_money'}>
            <Box className={classes.boxItemsOptions}>
              {content_earn_money()}
            </Box>
          </CustomTabPanel>
        </Grid>
      </Grid>

      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </>
  );
};

export default SettingsMakeMoney;
