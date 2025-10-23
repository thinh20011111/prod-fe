import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Checkbox,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  SxProps,
  TextField,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import {
  deleteVoucherShopApi,
  endVoucherShopApi,
  getListVoucherShopApi
} from 'src/apis/socialMarketplace.api';
import voucherBanner from 'src/assets/images/marketPlace/voucherBanner.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import {
  default as DialogEndVoucher,
  default as DialogDeleteVoucher
} from 'src/components/Dialog/DialogConfirmDelete';
import { buttonColor, lineClamp } from 'src/constants/styles';
import { toNumberOrDefault } from 'src/common/dataConversion';
import { listStatusTimeShop } from 'src/constants/marketPlace';
import TabSocial from 'src/components/Tabs/TabSocial';
import TableVoucher from './TableVoucher';
const useStyles = makeStyles((theme: any) => ({
  rootFilter: {
    marginTop: '30px'
  },
  wrapProduct: {
    width: '100%',
    margin: '16px 0 20px',
    paddingBottom: '20px',
    borderRadius: '10px'
  },
  tableContainer: {
    width: '100%',
    height: '100%',
    margin: '30px 0px',
    border: '1px solid #ccc'
  },

  itemFlex: {
    display: 'flex',
    alignItems: 'center'
  },
  iconCard: {
    color: buttonColor.backgroundColor,
    marginRight: '10px'
  },
  buttonCreate: {
    width: '100%',
    padding: '10px',
    borderTop: theme.palette.border.invisible,
    color: buttonColor.backgroundColor,
    display: 'flex',
    justifyContent: 'center'
  },
  cardAction: {
    '&.MuiCardActions-root': {
      padding: 'unset'
    }
  },
  wrapCardVoucher: {
    '&.MuiCard-root': {
      boxShadow: 'unset',
      backgroundColor: 'transparent'
    },
    border: theme.palette.border.invisible,
    cursor: 'pointer',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    '&:hover': {
      background: theme.palette.background.custom,
      transition: 'all 0.3s ease'
    }
  },
  textContentCard: {
    ...(lineClamp(2) as SxProps)
  },
  wrapWhyCol: {
    height: '187px',
    border: theme.palette.border.invisible,
    backgroundColor: '#fff',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: '10px',
    boxSizing: 'border-box',
    marginTop: '16px',
    backgroundSize: 'contain',
    backgroundRepeat: 'no-repeat',
    backgroundImage:
      'url(https://deo.shopeemobile.com/shopee/shopee-seller-live-sg/mmf_portal_seller_root_dir/static/modules/vouchers/image/education-banner.fbb3b6f.png)'
  },
  hideScrollbar: {
    '&::-webkit-scrollbar': {
      display: 'none'
    },
    scrollbarWidth: 'none',
    '-ms-overflow-style': 'none'
  },
  wrapIconList: {
    '&.MuiListItemIcon-root': {
      minWidth: '20px',
      marginRight: '8px'
    }
  },
  cursorPointer: {
    cursor: 'pointer'
  },
  wrapSearch: {
    margin: '20px 0',
    display: 'flex',
    alignItems: 'center'
  },
  textTabMenu: {
    fontSize: '15px !important',
    fontWeight: '500 !important'
  },
  wrapSticky: {
    position: 'fixed',
    bottom: 0,
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    width: '-webkit-fill-available',
    boxSizing: 'border-box',
    backgroundColor: theme.palette.background.primary,
    boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
    justifyContent: 'space-between',
    height: '70px',
    padding: '0px 96px',
    marginRight: '10px',
    borderRadius: '8px',
    transition: 'all 0.4s ease'
  },
  wrapCheckbox: {
    padding: ' 0 !important',
    display: 'flex',
    flexDirection: 'row-reverse',
    boxSizing: 'border-box'
  },
  checkBox: {
    color:
      theme.palette.mode === 'light'
        ? 'rgb(0 0 0 / 14%) !important'
        : 'rgb(255 255 255 / 14%) !important',
    '&.Mui-checked, &.MuiCheckbox-indeterminate': {
      color: `${buttonColor.backgroundColor} !important`
    }
  }
}));
interface ManageVoucherProps {
  loaderProduct: any;
  setOpenSnackbar: any;
  setNoti: any;
}
const ManageVoucher: React.FC<ManageVoucherProps> = props => {
  const { setOpenSnackbar, setNoti } = props;
  const classes = useStyles();
  const history = useHistory();
  const theme: any = useTheme();
  const now = new Date();
  const [listProductSelected, setListProductSelected] = React.useState<any>([]);
  const [isMultipleSelected, setIsMultipleSelected] = React.useState(true);
  const [typeFilter, setTypeFilter] = React.useState<any>('code_voucher');
  const [openDialogConfirmDelete, setOpenDialogConfirmDelete] =
    React.useState<any>(false);
  const [openDialogDeleteVoucher, setOpenDialogDeleteVoucher] =
    React.useState<any>(false);
  const [isLoadingAction, setIsLoadingAction] = React.useState(false);
  const [voucherSelected, setVoucherSelected] = React.useState<any>(null);

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  const query = useQuery();
  const initPage = query.get('page');
  const initLimit = query.get('limit');
  const initStatus = query.get('status');
  const initKeyword = query.get('keyword');
  const handleChangeRowsPerPage = event => {
    setParams(prev => ({
      ...prev,
      limit: parseInt(event.target.value, 10),
      page: 1
    }));
  };

  const handleChangePage = (event, value) => {
    setParams(prev => ({
      ...prev,
      page: parseInt(value)
    }));
  };
  const isValidStatus = status => {
    const statusSelected = listStatusTimeShop.find(item => item.id === status);
    if (statusSelected) {
      return statusSelected.id;
    }
    return 'all';
  };
  const [valueSearch, setValueSearch] = React.useState(initKeyword || '');
  const [total, setTotal] = React.useState(0);
  const [data, setData] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [params, setParams] = React.useState({
    page_id: null as any,
    page: toNumberOrDefault(initPage, 1),
    limit: toNumberOrDefault(initLimit, 5),
    status: isValidStatus(initStatus),
    keyword: initKeyword || ''
  });

  const fetchListVoucher = async (arg: typeof params) => {
    setIsLoading(true);
    try {
      const res = await getListVoucherShopApi(arg.page_id, {
        time: arg.status === 'all' ? null : arg.status,
        page: arg.page,
        limit: arg.limit,
        q: arg.keyword ? arg.keyword : null
      });

      if (res.status === 200) {
        const newRes = res.data?.data?.map(item => {
          const start_time = new Date(item.start_time);
          const end_time = new Date(item.end_time);
          const status =
            start_time.getTime() > now.getTime()
              ? 'upcoming'
              : start_time.getTime() <= now.getTime() &&
                now.getTime() <= end_time.getTime()
              ? 'now'
              : 'past';
          return {
            ...item,
            status
          };
        });
        setData(() => newRes || []);
        setTotal(() => res?.data?.meta?.total || 0);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (params.page_id) {
      fetchListVoucher(params);
      setListProductSelected(() => []);
    }
  }, [JSON.stringify(params)]);

  React.useEffect(() => {
    if (productOwner?.id) {
      setParams(prev => ({
        ...prev,
        page_id: productOwner?.id
      }));
    }
  }, [productOwner?.id]);

  const listFilterNameVoucher = [
    [
      {
        id: 'code_voucher',
        label: 'Mã Voucher',
        styleLabel: {
          marginLeft: '16px'
        },
        checkbox: true,
        action: () => {
          setTypeFilter('code_voucher');
        }
      }
    ]
  ];

  const handleChangeStatus = (_: React.ChangeEvent<{}>, newValue: number) => {
    const newKeyValue = listStatusTimeShop[newValue].id;
    setParams(prev => ({
      ...prev,
      page: 1,
      status: newKeyValue
    }));
  };

  const handleSubmit = () => {
    setParams(prev => ({
      ...prev,
      keyword: valueSearch,
      page: 1
    }));
  };

  const handleReset = () => {
    setParams(prev => ({
      ...prev,
      keyword: '',
      page: 1
    }));
  };
  const handleEndVoucher = async () => {
    setIsLoadingAction(true);
    try {
      let res;
      if (isMultipleSelected) {
        const arr = listProductSelected.map(async item => {
          const resItem = await endVoucherShopApi(
            item.id,
            productOwner?.page_owner_id
          );
          return resItem.status;
        });
        res = await Promise.all(arr);
      } else {
        res = await endVoucherShopApi(
          voucherSelected?.id,
          productOwner?.page_owner_id
        );
      }

      setData(prev =>
        prev?.map(item => {
          if (
            (!!isMultipleSelected &&
              !!listProductSelected.find(
                itemSelected => itemSelected.id === item.id // trường hợp chọn nhiều thì tìm từng id trong mảng
              )) ||
            (!isMultipleSelected && item.id === voucherSelected?.id) // trường hợp chọn ít thì tìm id của voucher selected
          ) {
            return {
              ...item,
              status: 'past'
            };
          }
          return item;
        })
      );
      fetchListVoucher(params);
      setNoti({
        code: 200,
        message: 'Cập nhật thành công'
      });
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Kết thúc voucher thất bại'
      });
    } finally {
      setOpenSnackbar(true);
      setListProductSelected(() => []);
      setOpenDialogConfirmDelete(false);
      setIsLoadingAction(false);
    }
  };

  const handleDeleteVoucher = async () => {
    try {
      setIsLoadingAction(true);
      let res;
      if (isMultipleSelected) {
        const arr = listProductSelected.map(async item => {
          const resItem = await deleteVoucherShopApi(
            item.id,
            productOwner?.page_owner_id
          );
          return resItem.status;
        });
        res = await Promise.all(arr);
      } else {
        res = await deleteVoucherShopApi(
          voucherSelected?.id,
          productOwner?.page_owner_id
        );
      }
      fetchListVoucher(params);
      setNoti({
        code: 200,
        message: 'Cập nhật thành công'
      });
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Xóa voucher thất bại'
      });
    } finally {
      setOpenSnackbar(true);
      setListProductSelected(() => []);
      setOpenDialogDeleteVoucher(false);
      setIsLoadingAction(false);
    }
  };

  const renderFilterStatus = (
    settingDesign: React.CSSProperties | undefined = undefined
  ) => {
    return (
      <Box>
        <TabSocial
          value={params.status}
          style={{
            borderBottom: `3px solid ${buttonColor.backgroundColor}`,
            border: settingDesign?.border ? settingDesign : 'none',
            width: '12%'
          }}
          listTabs={listStatusTimeShop?.map((el: any) => ({
            ...el,
            text: (
              <Typography
                color={`${
                  params.status === el.id
                    ? buttonColor.backgroundColor
                    : '#65676B'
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
          handleChange={handleChangeStatus}
          disabled={isLoading}
        />
      </Box>
    );
  };

  const renderCardVoucher = (icon, title, content, code) => {
    return (
      <Card className={classes.wrapCardVoucher}>
        <CardContent>
          <Typography sx={{ fontSize: 15 }} gutterBottom>
            <span className={classes.iconCard}>{icon}</span>
            {title}
          </Typography>
          <Typography
            className={classes.textContentCard}
            fontSize={14}
            sx={{ mb: 1.5 }}
            color="text.secondary"
          >
            {content}
          </Typography>
        </CardContent>
        <CardActions className={classes.cardAction}>
          <Box
            className={classes.buttonCreate}
            onClick={() =>
              history.push(
                `/marketplace/shop/vouchers/${code}?page_id=${productOwner?.page_owner_id}`
              )
            }
          >
            Tạo Voucher {'>'}
          </Box>
        </CardActions>
      </Card>
    );
  };

  const renderButtonCheckBoxAll = () => (
    <Box
      className={classes.wrapSticky}
      sx={{
        transform: `translateY(${listProductSelected?.length > 0 ? 0 : '100%'})`
      }}
    >
      <Box className={classes.itemFlex}>
        <Box className={classes.wrapCheckbox}>
          <Checkbox
            inputProps={{ 'aria-label': 'controlled' }}
            className={classes.checkBox}
            indeterminate={
              listProductSelected?.length > 0 &&
              params.limit > listProductSelected?.length
            }
            checked={
              params.limit === listProductSelected?.length && params.limit > 0
            }
            onChange={() => {
              if (params.limit === listProductSelected?.length) {
                setListProductSelected(() => []);
              } else {
                setListProductSelected(() => data);
              }
            }}
          />
        </Box>

        <Typography fontWeight={500} fontSize={16}>
          Chọn tất cả
        </Typography>
      </Box>
      <Box className={classes.itemFlex} gap={1}>
        <Typography fontSize={16} mr={2}>
          {listProductSelected?.length} voucher đã được chọn
        </Typography>
        <ButtonInherit
          label="Xóa"
          style={{
            width: '100px',
            backgroundColor: 'transparent',
            border: '1px solid #33333324',
            marginLeft: '10px'
          }}
          action={() => {
            if (
              !listProductSelected.every(item => item.status === 'upcoming')
            ) {
              setNoti({
                code: 400,
                message: 'Vui lòng chọn voucher sắp diễn ra'
              });
              setOpenSnackbar(true);
              return;
            }
            setIsMultipleSelected(true);
            setOpenDialogDeleteVoucher(true);
          }}
        />
        <ButtonInherit
          label="Kết thúc"
          style={{
            width: '100px',
            backgroundColor: 'transparent',
            border: '1px solid #33333324',
            marginLeft: '10px'
          }}
          action={() => {
            if (!listProductSelected.every(item => item.status === 'now')) {
              setNoti({
                code: 400,
                message: 'Vui lòng chọn voucher đang diễn ra'
              });
              setOpenSnackbar(true);
              return;
            }
            setIsMultipleSelected(true);
            setOpenDialogConfirmDelete(true);
          }}
        />
      </Box>
    </Box>
  );
  return (
    <Box>
      <Typography
        fontSize={28}
        fontWeight={600}
        sx={{ mb: '50px', mt: '12px' }}
      >
        Mã Giảm Giá Của Shop
      </Typography>
      <Box
        className={classes.wrapProduct}
        sx={{
          backgroundColor: theme.palette.background.primary
        }}
      >
        <Grid container spacing={3} sx={{ padding: '10px 30px 10px 30px' }}>
          <Grid item xs={3}>
            <Typography fontSize={24} fontWeight={700} gutterBottom>
              Tạo ngay Voucher để tăng đơn hàng cho Shop của bạn!
            </Typography>
            <Typography fontSize={13} gutterBottom>
              Cơ hội tăng đến{' '}
              <span style={{ color: buttonColor.backgroundColor }}>43%</span>{' '}
              đơn hàng và{' '}
              <span style={{ color: buttonColor.backgroundColor }}>28%</span>{' '}
              doanh thu khi tạo Voucher ưu đãi cho Khách hàng.
            </Typography>
            <ButtonInherit
              label="Tạo Voucher ngay!"
              endIcon={<i className="fa-light fa-circle-arrow-right"></i>}
              fullWidth
              action={() =>
                history.push(
                  `/marketplace/shop/vouchers/shop_voucher?page_id=${productOwner?.page_owner_id}`
                )
              }
              style={{
                height: '50px',
                backgroundColor: buttonColor.backgroundColor,
                color: '#fff'
              }}
            />
          </Grid>
          <Grid
            item
            xs={9}
            sx={{
              display: 'flex',
              justifyContent: 'flex-end'
            }}
          >
            <CardMedia
              component="img"
              src={voucherBanner}
              width="100%"
              height="100%"
            />
          </Grid>
        </Grid>
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={9}>
          <Box
            className={`${classes.wrapProduct} ${classes.hideScrollbar}`}
            sx={{
              backgroundColor: theme.palette.background.primary,
              padding: '20px',
              height: '487px',
              overflowY: 'scroll'
            }}
          >
            <Typography
              fontSize={18}
              gutterBottom
              sx={{ marginBottom: '15px' }}
              fontWeight={500}
            >
              Cải thiện tỷ lệ chuyển đổi
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={4}>
                {renderCardVoucher(
                  <i className="fa-solid fa-store"></i>,
                  'Voucher toàn shop',
                  'Voucher áp dụng cho tất cả sản phẩm trong Shop của bạn',
                  'shop_voucher'
                )}
              </Grid>
              <Grid item xs={4}>
                {renderCardVoucher(
                  <i className="fa-solid fa-bag-shopping"></i>,
                  'Voucher sản phẩm',
                  'Voucher chỉ áp dụng cho những sản phẩm nhất định mà Shop chọn',
                  'product_voucher'
                )}
              </Grid>
            </Grid>
          </Box>
        </Grid>
        <Grid item xs={3}>
          <Box
            className={classes.wrapProduct}
            sx={{
              backgroundColor: theme.palette.background.primary,
              padding: '20px',
              height: '487px'
            }}
          >
            <Typography>Hiệu quả khi tạo Voucher ưu đãi</Typography>
            <Box className={classes.wrapWhyCol}>
              <Typography color="#000">
                Tại sao nên tạo Voucher ưu đãi?
              </Typography>
              <List>
                <ListItem disablePadding>
                  <Typography color="#000">
                    • Tăng{' '}
                    <span style={{ color: buttonColor.backgroundColor }}>
                      43%
                    </span>{' '}
                    đơn hàng
                  </Typography>
                </ListItem>
                <ListItem disablePadding>
                  <Typography color="#000">
                    • Tăng{' '}
                    <span style={{ color: buttonColor.backgroundColor }}>
                      28%
                    </span>{' '}
                    doanh thu
                  </Typography>
                </ListItem>
              </List>
            </Box>
            <List>
              {/* <ListItem className={classes.cursorPointer}>
                <ListItemIcon className={classes.wrapIconList}>
                  <i className="fa-solid fa-badge-percent"></i>
                </ListItemIcon>
                <ListItemText>
                  <Typography fontSize={14}>Cách tạo voucher</Typography>
                </ListItemText>
                <ChevronRightIcon fontSize="small" color="disabled" />
              </ListItem> */}
              <ListItem
                className={classes.cursorPointer}
                onClick={() => {
                  if (productOwner?.page_owner_id) {
                    history.push(
                      `/marketplace/shop/campaign?page_id=${productOwner?.page_owner_id}&type=all`
                    );
                  }
                }}
              >
                <ListItemIcon className={classes.wrapIconList}>
                  <i className="fa-solid fa-tag"></i>
                </ListItemIcon>
                <ListItemText>
                  <Typography fontSize={14}>
                    Đăng ký tham gia các Chương trình Khuyến mãi cùng Shopee
                    ngay để có cơ hội tăng hiển thị Voucher tới Người mua
                  </Typography>
                </ListItemText>
                <ChevronRightIcon fontSize="small" color="disabled" />
              </ListItem>
            </List>
          </Box>
        </Grid>
      </Grid>

      <Box
        className={classes.wrapProduct}
        sx={{
          backgroundColor: theme.palette.background.primary,
          padding: '10px 30px'
        }}
      >
        <Typography fontSize={18} fontWeight={500} gutterBottom>
          Danh sách mã giảm giá
        </Typography>
        <Typography fontSize={14} color="#999" gutterBottom>
          Tạo Mã giảm giá toàn shop hoặc Mã giảm giá sản phẩm ngay bây giờ để
          thu hút người mua.{' '}
          <span
            style={{ color: buttonColor.backgroundColor }}
            className={classes.cursorPointer}
            onClick={() => {}}
          >
            Tìm hiểu thêm
          </span>
        </Typography>
        {renderFilterStatus()}
        <Divider />
        <Box className={classes.wrapSearch}>
          <IconButtonOptions
            name={listFilterNameVoucher?.map(
              el => el.find(item => item.id === typeFilter)?.label
            )}
            icon={
              <i
                style={{ fontSize: '16px', color: 'text.primary' }}
                className="fa-solid fa-caret-down"
              ></i>
            }
            openPopup={true}
            style={{
              padding: '16px 26px',
              margin: '0px',
              width: 'auto',
              height: '37px',
              backgroundColor: 'transparent',
              border: '1px solid #ccc',
              borderTopRightRadius: 'unset',
              borderBottomRightRadius: 'unset'
            }}
            stylePopup={{
              width: '170px'
            }}
            options={listFilterNameVoucher}
          />
          <TextField
            placeholder="Nhập vào"
            sx={{
              '& .MuiOutlinedInput-input': {
                height: '4px',
                width: '340px'
              },
              marginLeft: '-1px',
              '& .MuiOutlinedInput-root': {
                borderRadius: '4px !important',
                borderTopLeftRadius: 'unset !important',
                borderBottomLeftRadius: 'unset !important',
                '&.Mui-focused fieldset': {
                  borderColor: theme.palette.mode === 'dark' ? '#fff' : '#333',
                  borderWidth: '1px'
                }
              }
            }}
            value={valueSearch}
            onChange={event => setValueSearch(event.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                handleSubmit();
              }
            }}
          />
          <Box
            sx={{
              marginLeft: '10px'
            }}
          >
            <ButtonInherit label="Tìm kiếm" action={handleSubmit} />
            <ButtonInherit label="Xóa" action={handleReset} />
          </Box>
        </Box>
        <TableVoucher
          isLoading={isLoading}
          total={total}
          data={data}
          handleChangeRowsPerPage={handleChangeRowsPerPage}
          handleChangePage={handleChangePage}
          limit={params.limit}
          page={params.page}
          setOpenDialogConfirmDelete={setOpenDialogConfirmDelete}
          setIsMultipleSelected={setIsMultipleSelected}
          setVoucherSelected={setVoucherSelected}
          setOpenDialogDeleteVoucher={setOpenDialogDeleteVoucher}
          listProductSelected={listProductSelected}
          setListProductSelected={setListProductSelected}
          {...props}
        />
      </Box>
      {renderButtonCheckBoxAll()}
      {openDialogConfirmDelete && (
        <DialogEndVoucher
          open={openDialogConfirmDelete}
          handleClose={() => setOpenDialogConfirmDelete(false)}
          action={() => {
            handleEndVoucher();
          }}
          title="Kết thúc voucher"
          text={`Bạn có muốn kết thúc voucher này không?`}
          labelButton="Kết thúc"
          loading={isLoadingAction}
        />
      )}
      {openDialogDeleteVoucher && (
        <DialogDeleteVoucher
          open={openDialogDeleteVoucher}
          handleClose={() => setOpenDialogDeleteVoucher(false)}
          action={() => handleDeleteVoucher()}
          title="Xoá voucher"
          text={`Bạn có muốn xoá voucher này không?`}
          labelButton="Xoá"
          loading={isLoadingAction}
        />
      )}
    </Box>
  );
};

export default ManageVoucher;
