import { DateRangePicker } from '@mui/lab';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import {
  Box,
  Chip,
  Divider,
  Grid,
  PaginationItem,
  Stack,
  Switch,
  SxProps,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { isEqual, pickBy } from 'lodash';
import moment from 'moment';
import queryString from 'querystring';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import {
  deleteFlashSaleApi,
  getListFlashSaleApi,
  getShopFlashSales,
  updateFlashSaleApi
} from 'src/apis/socialMarketplace.api';
import {
  convertObjectValuesToString,
  removeEmptyFields,
  toNumberOrDefault,
  validateDateFormat
} from 'src/common/dataConversion';
import { convertISOToFormattedDate } from 'src/common/string';
import Button from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import TabSocial from 'src/components/Tabs/TabSocial';
import {
  buttonColor,
  lineClamp,
  WebkitScrollbarRGB
} from 'src/constants/styles';
import noProduct from 'src/assets/images/marketPlace/box.png';

const useStyles = makeStyles((theme: any) => ({
  wrapTableContainer: {
    maxHeight: 650,
    overflow: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' })
  },
  textTabMenu: {
    fontSize: '15px !important',
    fontWeight: '500 !important'
  },
  textInput: {
    width: '45%',

    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ccc'
    }
  },
  textDate: {
    color: '#999',
    fontSize: 14,
    fontWeight: 400,
    marginLeft: 10
  },
  wrapInfoImportant: {
    width: '100%',
    margin: '16px 0 0',
    padding: '20px',
    borderRadius: '10px',
    backgroundColor: theme.palette.background.primary
  },
  tableContainer: {
    width: '100%',
    height: '100%',
    margin: '30px 0px',
    border: '1px solid #ccc'
  },
  wrapCard: {
    display: 'flex',
    alignItems: 'center'
  },
  lineClamp: {
    width: '10vw',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  itemFlex: {
    display: 'flex',
    alignItems: 'center'
  },
  wrapCheckbox: {
    padding: '0 12px 0 20px',
    display: 'flex',
    flexDirection: 'row-reverse',
    minWidth: '58px',
    boxSizing: 'border-box'
  },
  checkBox: {
    color: 'rgb(0 0 0 / 14%) !important',
    '&.Mui-checked': {
      color: `${buttonColor.backgroundColor} !important`
    }
  },
  paginationProduct: {
    display: 'flex',
    justifyContent: 'end',
    margin: '20px 0px'
  },
  wrapSticky: {
    position: 'fixed',
    bottom: 0,
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    maxWidth: '1180px',
    width: '100%',
    boxSizing: 'border-box',
    backgroundColor: theme.palette.background.primary,
    boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
    justifyContent: 'space-between',
    height: '56px',
    padding: '0px 20px'
  },
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  wrapCategories: {
    width: '100%',
    height: '37px',
    borderRadius: '4px',
    border:
      theme.palette.mode === 'dark' ? '1px solid #ced4da' : '1px solid #ccc',
    display: 'flex',
    alignItems: 'center',
    padding: '10px 12px',
    '&:hover': {
      border: theme.palette.border.light,
      cursor: 'pointer'
    }
  },
  textCategoriesValue: {
    color: theme.palette.text.primary,
    '&:hover': {
      cursor: 'pointer'
    }
  },
  textCategories: {
    color: theme.palette.mode === 'dark' ? '#ced4da' : 'rgba(0,0,0,0.37)',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  expanded: {
    cursor: 'pointer'
  },
  wrapDivider: {
    display: 'flex',
    borderColor: 'red'
  },
  borderCell: {
    '&.MuiTableCell-root': {
      borderBottom: theme.palette.border.light
    }
  },
  inputSales: {
    '& .MuiOutlinedInput-input': {
      height: '4px',
      maxWidth: '150px',
      width: '100%',
      borderRadius: '4px'
    }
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
    cursor: 'pointer'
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
    }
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
  timeSlot: {
    display: 'flex',
    margin: '26px 0',
    alignItems: 'center'
  },
  cellSticky: {
    position: 'sticky',
    left: 0,
    zIndex: 1,
    backgroundColor: 'transparent'
  },
  wideColumn: {
    width: '120px' // Chỉnh độ rộng mong muốn của cột ở đây
  },
  endDate: {
    '& .MuiOutlinedInput-notchedOutline ': {
      borderLeft: 'none',
      borderRadius: '0 8px 8px 0'
    },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ccc',
      border: '1px solid #ccc',
      borderLeft: 'unset'
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderTopLeftRadius: 'unset',
        borderBottomLeftRadius: 'unset',
        borderColor: theme.palette.mode === 'dark' ? '#fff' : '#ccc'
      }
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: theme.palette.mode === 'dark' ? '#fff' : '#333'
    }
  },
  startDate: {
    '& .MuiOutlinedInput-notchedOutline ': {
      borderRight: 'none',
      borderRadius: '8px 0 0 8px'
    },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ccc',
      border: '1px solid #ccc',
      borderRight: 'unset'
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderTopRightRadius: 'unset',
        borderBottomRightRadius: 'unset',
        borderColor: theme.palette.mode === 'dark' ? '#fff' : '#ccc'
      }
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: theme.palette.mode === 'dark' ? '#fff' : '#333'
    }
  },
  textAction: {
    cursor: 'pointer',
    color: '#2673dd'
  },
  titleFlasSale: {
    color: theme.palette.mode === 'dark' ? '#fff' : '#333',
    fontWeight: '500 !important'
  },
  subTitleFlasSale: {
    color: '#999',
    fontSize: '12px !important'
  }
}));

interface ImportantDataProps {
  title: string;
  value: string | number;
  dayAgo: string;
  valueDayAgo: string;
  icon?: string;
}

const importantData: Array<ImportantDataProps> = [
  {
    title: 'Doanh Số',
    value: 0,
    dayAgo: 'so với 7 ngày trước',
    valueDayAgo: '0,00%',
    icon: '₫'
  },
  {
    title: 'Đơn hàng',
    value: 0,
    dayAgo: 'so với 7 ngày trước',
    valueDayAgo: '0,00%'
  },
  {
    title: 'Người mua',
    value: 0,
    dayAgo: 'so với 7 ngày trước',
    valueDayAgo: '0,00%'
  },
  {
    title: 'Tỷ lệ truy cập',
    value: '0.00 %',
    dayAgo: 'so với 7 ngày trước',
    valueDayAgo: '-%'
  }
];

let listMenuFlashSale = [
  { text: `Tất cả`, id: 'all' },
  {
    text: `Đang diễn ra`,
    id: 'now'
  },
  {
    text: `Sắp diễn ra`,
    id: 'upcoming'
  },
  {
    text: `Đã kết thúc`,
    id: 'past'
  }
];

const ManageFlashSale = props => {
  const { loaderProduct, pageId } = props;

  const classes = useStyles();
  const history = useHistory();
  const theme: any = useTheme();
  const dispatch = useDispatch();

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }

  let query = useQuery();
  const initPage: any = query.get('page');
  const initLimit: any = query.get('limit');
  const initStartDate: any = query.get('start_date');
  const initDueDate: any = query.get('due_date');
  const initStatus = query.get('status');
  const [pagination, setPagination] = React.useState<any>({
    page_id: pageId,
    page: toNumberOrDefault(initPage, 1),
    limit: toNumberOrDefault(initLimit, 5),
    start_date: validateDateFormat(initStartDate),
    due_date: validateDateFormat(initDueDate),
    status: initStatus || 'all'
  });
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [isOpenDialogDelete, setIsOpenDialogDelete] = React.useState(false);
  const [idFlashSaleSelected, setIdFlashSaleSelected] =
    React.useState<any>(null);
  const [isOpenDialogTurnOff, setIsOpenDialogTurnOff] = React.useState(false);
  const [isOpenDialogTurnOn, setIsOpenDialogTurnOn] = React.useState(false);
  const [flashSaleSelected, setFlashSaleSelected] = React.useState<any>({});
  const [dateRange, setDateRange] = React.useState<any>([
    moment(initStartDate, 'DD-MM-YYYY', true).isValid()
      ? moment(initStartDate, 'DD-MM-YYYY').toDate()
      : null,
    moment(initDueDate, 'DD-MM-YYYY', true).isValid()
      ? moment(initDueDate, 'DD-MM-YYYY').toDate()
      : null
  ]);
  const [flashCampaignList, setFlashCampaignList] = React.useState<any>({});

  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [isLoadingButton, setIsLoadingButton] = React.useState(false);

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const getListFlashSale = async (params: any) => {
    const { page, status, ..._params } = params;
    const newParams = {
      ..._params,
      offset: params.limit * (params.page - 1),
      status: params.status === 'all' ? null : params.status
    };

    try {
      setIsLoading(true);
      const response = await getShopFlashSales(newParams);
      if (response.status === 200) {
        setFlashCampaignList(() => response.data);
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error.response?.data?.error || 'Lỗi'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoading(false);
    }
  };

  const listActionButtonMore = flashsale => [
    {
      id: 'update',
      label: flashsale?.status === 'upcoming' ? 'Cập nhật' : 'Xem chi tiết',
      icon: 'fa-light fa-pen',
      action: () => {
        history.push(
          `/marketplace/shop/create_flash_shop?page_id=${
            productOwner?.page_owner_id
          }&start_date=${moment(flashsale?.start_date).format(
            'DD-MM-YYYY HH:mm'
          )}&due_date=${moment(flashsale?.due_date).format(
            'DD-MM-YYYY HH:mm'
          )} `
        );
      }
    },
    flashsale?.status === 'upcoming' && {
      id: 'delete',
      label: 'Xóa',
      icon: 'fa-light fa-trash',
      action: () => {
        setIsOpenDialogDelete(true);
      }
    }
  ];

  const generateNewQueryUrl = () => {
    const queryParams = queryString.parse(
      history.location.search.replace('?', '')
    );
    const newQueryParams = { ...queryParams, ...pagination, page_id: pageId };
    const _newQueryParams = removeEmptyFields(newQueryParams);
    const queryUrl = '?' + queryString.stringify(_newQueryParams);
    const newPagination = convertObjectValuesToString(_newQueryParams);
    return !isEqual(queryParams, newPagination) ? queryUrl : undefined;
  };

  React.useEffect(() => {
    const queryUrl = generateNewQueryUrl();
    if (!!queryUrl) {
      history.push(queryUrl);
    }
    getListFlashSale({ ...pagination, page_id: pageId });
  }, [JSON.stringify(pagination), pageId]);

  React.useEffect(() => {
    const queryUrl = generateNewQueryUrl();
    if (!!queryUrl) {
      setPagination(prev => ({
        ...prev,
        page: toNumberOrDefault(initPage, 1),
        limit: toNumberOrDefault(initLimit, 5),
        start_date: validateDateFormat(initStartDate),
        due_date: validateDateFormat(initDueDate),
        status: initStatus || 'all'
      }));
      setDateRange([
        moment(initStartDate, 'DD-MM-YYYY', true).isValid()
          ? moment(initStartDate, 'DD-MM-YYYY').toDate()
          : null,
        moment(initDueDate, 'DD-MM-YYYY', true).isValid()
          ? moment(initDueDate, 'DD-MM-YYYY').toDate()
          : null
      ]);
    }
  }, [useLocation().search]);

  const handleChangeKeyTab = (
    event: React.ChangeEvent<{}>,
    newValue: number
  ) => {
    const newKeyValue = listMenuFlashSale[newValue].id;
    setPagination({
      ...pagination,
      status: newKeyValue,
      page: 1
    });
  };

  const renderFilterStatus = () => {
    return (
      <TabSocial
        value={pagination.status}
        style={{
          borderBottom: `3px solid ${buttonColor.backgroundColor}`,
          width: '14%'
        }}
        listTabs={listMenuFlashSale?.map((el: any) => ({
          ...el,
          text: (
            <Typography
              color={`${
                pagination.status === el.id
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
          width: '14%',
          marginRight: 0
        }}
        handleChange={handleChangeKeyTab}
        disabled={isLoading}
      />
    );
  };

  const handleChangeRowsPerPage = event => {
    setPagination({
      ...pagination,
      limit: parseInt(event.target.value, 10),
      page: 1
    });
  };

  const handleChangePage = (event, value) => {
    setPagination({
      ...pagination,
      page: parseInt(value)
    });
  };

  const handleSubmit = () => {
    if (dateRange[0] || dateRange[1]) {
      setPagination({
        ...pagination,
        page: 1,
        start_date: dateRange[0]
          ? moment(dateRange[0]).format('DD-MM-YYYY')
          : null,
        due_date: dateRange[1]
          ? moment(dateRange[1]).format('DD-MM-YYYY')
          : null
      });
    }
  };

  const handleReset = () => {
    setDateRange([null, null]);
    setPagination({
      ...pagination,
      page: 1,
      start_date: null,
      due_date: null
    });
  };

  const handleSwitch = (flashSale: any) => {
    setFlashSaleSelected(flashSale);
    if (!!flashSale?.active) {
      setIsOpenDialogTurnOff(true);
    } else {
      setIsOpenDialogTurnOn(true);
    }
  };

  const handleTurnOffFlashSale = async () => {
    const data = {
      active: `${!flashSaleSelected?.active}`
    };

    try {
      const res = await updateFlashSaleApi(flashSaleSelected.id, data);
      if (res.status === 200) {
        setNoti({
          code: 200,
          message: 'Cập nhật thành công'
        });
        setOpenSnackbar(true);
        getListFlashSale({ ...pagination, page_id: pageId });
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error.response?.data?.error || 'Cập nhật thất bại'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoadingButton(false);
      setIsOpenDialogTurnOff(false);
      setIsOpenDialogTurnOn(false);
    }
  };

  const handleDeleteFlashSale = async () => {
    try {
      const res = await deleteFlashSaleApi(idFlashSaleSelected?.id);
      if (res.status === 200) {
        getListFlashSale({ ...pagination, page_id: pageId });
        setNoti({
          code: 200,
          message: 'Xóa Flash Sale thành công'
        });
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error.response?.data?.error || 'Xóa Flash Sale thất bại'
      });
    } finally {
      setOpenSnackbar(true);
      setIsOpenDialogDelete(false);
      setIsLoadingButton(false);
    }
  };

  return (
    <Box>
      <Typography
        fontSize={28}
        fontWeight={600}
        sx={{ mb: '30px', mt: '12px' }}
      >
        Flash Sale Của Shop
      </Typography>

      <Box
        className={classes.wrapInfoImportant}
        sx={{
          backgroundColor: theme.palette.background.primary
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px'
          }}
        >
          <Typography fontSize={18} fontWeight={500}>
            Chỉ số quan trọng{' '}
            <span
              className={classes.textDate}
            >{`(Từ 19-07-2023 đến 26-07-2023GMT+7)`}</span>
          </Typography>
          <Typography
            sx={{
              color: buttonColor.backgroundColor,
              fontSize: 14,
              cursor: 'pointer'
            }}
          >
            <i className="fa-light fa-chart-line"></i> Phân tích bán hàng
          </Typography>
        </Box>
        <Grid container spacing={2}>
          {importantData.map((info, index) => {
            return (
              <Grid
                item
                xs={3}
                key={index}
                borderLeft={index !== 0 ? '1px solid #ccc' : ''}
              >
                <Typography fontSize={14} fontWeight={500}>
                  {info.title}
                </Typography>
                <Typography sx={{ m: '8px 0', fontWeight: 500 }}>
                  {info.icon ? info.icon : ''}{' '}
                  <span style={{ fontSize: 22 }}>{info.value}</span>
                </Typography>
                <Typography fontSize={12} color="#999">
                  {info.dayAgo}{' '}
                  <span style={{ color: '#333' }}>{info.valueDayAgo}</span>
                </Typography>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      <Box
        className={classes.wrapInfoImportant}
        sx={{
          padding: '20px 30px',
          mb: 4
        }}
      >
        <Stack direction="row" justifyContent="space-between">
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography fontSize={18} fontWeight={500} gutterBottom>
              Danh sách chương trình
            </Typography>
            <Typography fontSize={14} color="#999" gutterBottom>
              Chạy chương trình Flash Sale của riêng Shop để tăng doanh số!{' '}
              <span
                style={{ color: buttonColor.backgroundColor }}
                className={classes.cursorPointer}
                onClick={() => {}}
              >
                Tìm hiểu thêm
              </span>
            </Typography>
          </Box>

          <Button
            icon={<i className="fa-light fa-plus"></i>}
            label="Thêm mới Flash Sale"
            style={{ width: '200px', height: '40px' }}
            action={() => {
              history.push(
                `/marketplace/shop/create_flash_shop?page_id=${productOwner?.page_owner_id}`
              );
            }}
          />
        </Stack>

        {renderFilterStatus()}
        <Divider />

        <Box className={classes.timeSlot}>
          <Typography fontSize={14} pr={2}>
            Khung giờ
          </Typography>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DateRangePicker
              startText="Ngày bắt đầu"
              endText="Ngày kết thúc"
              inputFormat={'dd/MM/yyyy'}
              value={dateRange}
              onChange={(date: any) => setDateRange(date)}
              renderInput={(startProps, endProps) => (
                <React.Fragment>
                  <TextField
                    size="small"
                    {...startProps}
                    className={`${classes.textInput} ${classes.startDate}`}
                  />
                  <TextField
                    size="small"
                    {...endProps}
                    className={`${classes.textInput} ${classes.endDate}`}
                  />
                </React.Fragment>
              )}
            />
          </LocalizationProvider>
          <Box>
            <ButtonInherit label="Tìm kiếm" action={handleSubmit} />
            <ButtonInherit label="Xóa" action={handleReset} />
          </Box>
        </Box>

        <Box className={classes.wrapTableContainer}>
          <TableContainer
            sx={{ width: '100%', maxHeight: 540, overflowX: 'auto' }}
          >
            <Table aria-label="simple table" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell className={classes.cellSticky}>
                    Khung giờ
                  </TableCell>
                  <TableCell className={classes.cellSticky} align="center">
                    Sản phẩm{' '}
                  </TableCell>
                  <TableCell style={{ maxWidth: '150px' }} align="center">
                    Lượt mua
                  </TableCell>
                  {/* <TableCell style={{ maxWidth: '150px' }} align="center">
                    Lượt nhấp chuột/xem
                  </TableCell> */}
                  <TableCell className={classes.wideColumn} align="center">
                    Trạng thái
                  </TableCell>
                  <TableCell className={classes.wideColumn} align="center">
                    Bật/Tắt
                  </TableCell>
                  <TableCell className={classes.wideColumn} align="center">
                    Thao tác
                  </TableCell>
                </TableRow>
              </TableHead>
              {isLoading ? (
                Array.from(Array(3).keys())?.map((el, index) => (
                  <TableRow key={index}>
                    <TableCell colSpan={12}>{loaderProduct()}</TableCell>
                  </TableRow>
                ))
              ) : flashCampaignList?.meta?.total > 0 ? (
                <TableBody>
                  {flashCampaignList.data.map(item => (
                    <TableRow>
                      <TableCell className={classes.cellSticky}>
                        {`${convertISOToFormattedDate(
                          item?.start_date
                        )} - ${convertISOToFormattedDate(item?.due_date)}`}
                      </TableCell>

                      <TableCell align="center">
                        <Typography className={classes.titleFlasSale}>
                          {item?.count_products}
                        </Typography>
                      </TableCell>
                      <TableCell style={{ maxWidth: '180px' }} align="center">
                        {item?.sold_count}
                      </TableCell>
                      {/* <TableCell style={{ maxWidth: '150px' }} align="center">
                        -
                      </TableCell> */}
                      <TableCell className={classes.wideColumn} align="center">
                        <Chip
                          size="small"
                          label={
                            item.status === 'upcoming'
                              ? 'Sắp diễn ra'
                              : item.status === 'now'
                              ? 'Đang diễn ra'
                              : 'Đã kết thúc'
                          }
                          color={
                            item.status === 'upcoming'
                              ? 'primary'
                              : item.status === 'now'
                              ? 'warning'
                              : 'error'
                          }
                        />
                      </TableCell>
                      <TableCell className={classes.wideColumn} align="center">
                        <Switch
                          disabled={
                            item.status === 'past' || item.status === 'now'
                          }
                          checked={!!item?.active}
                          onChange={() => handleSwitch(item)}
                          style={{ color: buttonColor.backgroundColor }}
                        />
                      </TableCell>
                      <TableCell className={classes.wideColumn} align="center">
                        <IconButtonOptions
                          // disabled={item?.status !== 'upcoming'}
                          action={() => setIdFlashSaleSelected(item)}
                          icon={
                            <i
                              style={{
                                fontSize: '16px',
                                fontWeight: '500'
                              }}
                              className="fa-solid fa-ellipsis"
                            ></i>
                          }
                          openPopup={true}
                          options={[listActionButtonMore(item)]}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              ) : (
                <TableRow>
                  <TableCell colSpan={10}>
                    <Box className={classes.noProduct}>
                      <img src={noProduct} alt="noProduct" />
                      <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                        Không có Flash Sale nào
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </Table>
            <SocialPagination
              count={Math.ceil(
                (flashCampaignList?.meta?.total || 0) / pagination.limit
              )}
              page={pagination.page}
              rowsPerPage={pagination.limit}
              onChangeRowsPerPage={handleChangeRowsPerPage}
              onChange={handleChangePage}
              renderItem={item => <PaginationItem {...item} />}
            />
          </TableContainer>
        </Box>
      </Box>

      <DialogConfirmDelete
        open={isOpenDialogTurnOff}
        handleClose={() => setIsOpenDialogTurnOff(false)}
        action={handleTurnOffFlashSale}
        title="Vui lòng xác nhận bạn muốn Tắt Flash Sale của Shop."
        text={`Tắt chương trình này nghĩa là bạn đồng ý tắt tất cả các sản phẩm đã đăng ký Flash Sale của Shop.`}
        labelButton="Tắt"
        alignText="center"
        styleDialogContent={{
          textAlign: 'center'
        }}
        loading={isLoadingButton}
        setLoading={setIsLoadingButton}
      />
      <DialogConfirmDelete
        open={isOpenDialogTurnOn}
        handleClose={() => setIsOpenDialogTurnOn(false)}
        action={handleTurnOffFlashSale}
        title="Vui lòng xác nhận bạn muốn Bật Sale của Shop."
        text={`Bật chương trình này nghĩa là bạn đồng ý Bật tất cả các sản phẩm đã đăng ký Flash Sale của Shop.`}
        labelButton="Bật"
        alignText="center"
        styleDialogContent={{
          textAlign: 'center'
        }}
        loading={isLoadingButton}
        setLoading={setIsLoadingButton}
        // notCancel={true}
      />
      <DialogConfirmDelete
        open={isOpenDialogDelete}
        handleClose={() => setIsOpenDialogDelete(false)}
        action={handleDeleteFlashSale}
        title="Xóa Chương trình Flash Sale của shop"
        text={`Bạn có chắc chắn muốn xóa Chương trình Flash Sale của shop?`}
        loading={isLoadingButton}
        setLoading={setIsLoadingButton}
        labelButton="Xác nhận"
      />
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </Box>
  );
};

export default ManageFlashSale;
