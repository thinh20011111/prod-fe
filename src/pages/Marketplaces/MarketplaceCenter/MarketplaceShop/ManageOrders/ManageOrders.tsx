import {
  Box,
  CardMedia,
  Chip,
  Divider,
  Grid,
  Link,
  ListItemText,
  PaginationItem,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import AlarmIcon from '@mui/icons-material/Alarm';
import {
  createServices,
  createTransport,
  getOrderPage,
  leadTime,
  printOrderTransport,
  updateStatusOrder
} from 'src/apis/socialMarketplace.api';
import noProduct from 'src/assets/images/marketPlace/box.png';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import {
  default as DialogPrintSelected,
  default as DialogTransport
} from 'src/components/Dialog/DialogConfirmDelete';
import { DialogConfirm, DialogOrder } from 'src/components/Dialog/DialogOrder';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { buttonColor } from 'src/constants/styles';
import { handlePrice } from 'src/helpers/string';
import { resetProduct } from 'src/store/action/socialProductAction';
import DialogComplain from './DialogComplain';
import {
  removeEmptyFields,
  toNumberOrDefault,
  validateDateFormat
} from 'src/common/dataConversion';
import TabSocial from 'src/components/Tabs/TabSocial';
import { listMenuOrder } from 'src/constants/marketPlace';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import queryString from 'querystring';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import DateRangePicker from '@mui/lab/DateRangePicker';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogSettingFullScreen from 'src/components/Dialog/DialogSettingFullScreen';
import moment from 'moment';
import OrderStatusLogs from 'src/pages/Marketplaces/MarketComponents/OrderStatusLogs';
import {
  handleRenderTime,
  handleReturnStatusSeller,
  renderStatusOrder
} from 'src/common/string';

const useStyles = makeStyles((theme: any) => ({
  buttonAction: {
    padding: '4px',
    textAlign: 'center',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  tableContainer: {
    width: '100%',
    height: '100%',
    marginTop: '10px',
    padding: '0px 40px 60px ',
    backgroundColor: theme.palette.background.primary
  },

  itemFlex: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  listOrder: {
    width: '100%',
    padding: '20px 26px'
  },
  boxOrder: {
    marginTop: '24px',
    border: '1px solid #ccc',
    borderRadius: '4px'
  },
  boxPerson: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: '56px',
    backgroundColor: theme.palette.background.secondary,
    borderBottom: '1px solid #ccc',
    padding: '0 20px',
    borderRadius: '4px 4px 0 0'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    wordBreak: 'break-word'
  },
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  infoOrder: {
    marginTop: '4px',
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    backgroundColor: theme.palette.background.secondary
  },
  infoTransport: {
    marginTop: '4px',
    padding: '10px',
    borderRadius: '4px',
    backgroundColor: theme.palette.background.secondary
  },
  contentDialog: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column'
  },
  wrapButtonPrint: {
    display: 'flex',
    gap: '20px',
    marginTop: '10px'
  },
  headCell: {
    margin: '24px 0 0',
    backgroundColor: theme.palette.background.secondary,
    border: '1px solid #ccc',
    width: '100%',
    borderRadius: '4px'
  },
  containerItemOrder: {
    display: 'flex',
    alignItems: 'center',
    width: '100%'
  },
  textTabMenu: {
    fontSize: '16px !important',
    fontWeight: '500 !important'
  },
  filterInput: {
    display: 'flex',
    marginTop: '20px'
  },
  wrapFilterDate: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '20px'
  },
  filterDate: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'start'
  },
  textInput: {
    width: '45%',
    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ccc'
    }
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
  wrapButtonFilter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'start'
  },
  avatarBuyer: {
    width: '50px !important',
    height: '50px',
    cursor: 'pointer',
    borderRadius: '8px',
    flexShrink: 0
  }
}));

const ManageOrders = props => {
  const {
    setOpenSnackbar,
    setNoti,
    productSelected,
    setProductSelected,
    loaderProduct
  } = props;

  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const theme: any = useTheme();
  const location = useLocation();
  const {
    params: { key }
  }: any = useRouteMatch();

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const [openOrder, setOpenOrder] = React.useState<any>(false);
  const [openConfirm, setOpenConfirm] = React.useState<any>(false);
  const [openTransport, setOpenTransport] = React.useState<any>(false);
  const [openPrint, setOpenPrint] = React.useState<any>(false);
  const [openDialogComplain, setOpenDialogComplain] = React.useState(false);
  const [openDialogSetup, setOpenDialogSetup] = React.useState<any>(false);

  const querySearchParams = new URLSearchParams(window.location.search);
  const initPage: any = querySearchParams.get('page');
  const initLimit: any = querySearchParams.get('limit');
  const initStatus = querySearchParams.get('status');
  const initChildStatus = querySearchParams.get('child');
  const initStartDate: any = querySearchParams.get('start_date');
  const initDueDate: any = querySearchParams.get('due_date');
  const initKeyword = querySearchParams.get('keyword');
  const initTypeFilter: any = querySearchParams.get('type_filter');
  const [data, setData] = React.useState<any[]>([]);
  const [total, setTotal] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<any>([
    validateDateFormat(initStartDate),
    validateDateFormat(initDueDate)
  ]);
  const [valueInput, setValueInput] = React.useState<string>(initKeyword || '');

  const isPageReturn = initStatus === 'return';
  const isPageConfirm = initStatus === 'pending';
  const isWaitingForDeliver = initStatus === 'waiting_for_delivery';
  const isShipping = initStatus === 'shipping';
  const headCell = React.useMemo(
    () => [
      { id: 1, title: 'Sản phẩm', xs: 3 },
      {
        id: 2,
        title: isPageReturn ? 'Số tiền hoàn lại' : 'Tổng cộng',
        xs: 1.5
      },
      {
        id: 3,
        title: isPageReturn ? 'Phương thức' : 'Trạng thái đơn',
        xs: 2
      },
      // debug
      {
        id: 4,
        title:
          initStatus === 'return'
            ? 'Trạng thái | Đếm ngược'
            : initStatus === 'delivery_failed'
            ? 'Trạng thái bồi thường'
            : 'Đếm ngược',
        xs: 2.5
      },
      {
        id: 5,
        title: isPageReturn ? 'Lý do trả hàng' : 'ĐVVC',
        xs: 1.5
      },
      { id: 6, title: 'Thao tác', xs: 1.5 }
    ],
    [initStatus]
  );
  const listFilterNameOrder = [
    {
      id: 'order_code',
      label: 'Mã đơn hàng',
      styleLabel: {
        marginLeft: '16px'
      },
      checkbox: true,
      placeholders: 'Nhập Mã đơn hàng',

      action: () => {
        setTypeFilter('order_code');
      }
    },
    {
      id: 'person_order',
      label: 'Tên người mua',
      styleLabel: {
        marginLeft: '16px'
      },
      checkbox: true,
      placeholders: 'Nhập tên người mua',
      action: () => {
        setTypeFilter('person_order');
      }
    },
    {
      id: 'product_title',
      label: 'Tên sản phẩm',
      styleLabel: {
        marginLeft: '16px'
      },
      checkbox: true,
      placeholders: 'Nhập tên sản phẩm',
      action: () => {
        setTypeFilter('product_title');
      }
    }
    // {
    //   id: 'product_sku',
    //   label: 'SKU sản phẩm',
    //   styleLabel: {
    //     marginLeft: '16px'
    //   },
    //   checkbox: true,
    //   placeholders: 'Nhập SKU/phân loại',
    //   action: () => {
    //     setTypeFilter('product_sku');
    //   }
    // }
  ] as const;

  const isValidStatus = status => {
    const statusSelected = listMenuOrder.find(item => item.id === status);
    if (statusSelected) {
      return statusSelected.id;
    }
    return 'all';
  };

  const isValidChildStatus = (childStatus, status) => {
    const checkChildStatus = (value: 2 | 6 | 7) => {
      const childStatusSelected = listMenuOrder[value].child_status.find(
        item => item.id === childStatus
      );
      if (childStatusSelected) {
        return childStatusSelected.id;
      } else {
        return listMenuOrder[value]?.child_status?.[0]?.id;
      }
    };

    if (status === 'waiting_for_delivery') {
      return checkChildStatus(2);
    }
    if (status === 'return') {
      return checkChildStatus(6);
    }
    if (status === 'delivery_failed') {
      return checkChildStatus(7);
    }
    return null;
  };

  const isValidTypeFilter = typeFilter => {
    const typeFilterSelected = listFilterNameOrder.find(
      item => item.id === typeFilter
    );
    if (typeFilterSelected) {
      return typeFilterSelected.id;
    }
    return 'order_code';
  };

  const [typeFilter, setTypeFilter] = React.useState(
    isValidTypeFilter(initTypeFilter)
  );
  const [params, setParams] = React.useState({
    key: key,
    page_id: productOwner?.id,
    page: toNumberOrDefault(initPage, 1),
    limit: toNumberOrDefault(initLimit, 5),
    status: isValidStatus(initStatus),
    child: isValidChildStatus(initChildStatus, initStatus),
    start_date: validateDateFormat(initStartDate),
    due_date: validateDateFormat(initDueDate),
    keyword: initKeyword || ''
  });

  const fetchData = async (arg: typeof params) => {
    setIsLoading(true);
    try {
      const typeFilterSelected = listFilterNameOrder.find(
        item => item.id === typeFilter
      );
      const paramStatus = listMenuOrder.find(item => item.id === arg.status);
      let newStatus = paramStatus?.status
        ? `[${paramStatus.status?.join(',')}]`
        : null;
      let paramsChildStatus: any = null;
      if (arg?.child && paramStatus) {
        //@ts-ignore
        const childStatusSelected = paramStatus?.child_status?.find(
          item => item.id === arg.child
        );
        if (typeof childStatusSelected.status === 'object') {
          newStatus = `[${childStatusSelected.status?.join(',')}]`;
        } else {
          paramsChildStatus = childStatusSelected.status;
        }
      }
      const res = await getOrderPage(arg.page_id, {
        limit: arg.limit,
        page: arg.page,
        status: newStatus,
        child_status: paramsChildStatus,
        start_date: arg.start_date,
        due_date: arg.due_date,
        ...(typeFilterSelected && {
          [typeFilterSelected?.id]: !!arg.keyword ? arg.keyword : null
        })
      });
      if (res.status === 200) {
        setData(() => res?.data?.data || []);
        setTotal(() => res?.data?.meta?.total || 0);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (params?.page_id) {
      fetchData(params);

      if (
        params.limit !== toNumberOrDefault(initLimit, 1) ||
        params.page !== toNumberOrDefault(initPage, 5) ||
        params.status !== isValidStatus(initStatus) ||
        params.child !== isValidChildStatus(initChildStatus, initStatus) ||
        params.start_date !== validateDateFormat(initStartDate) ||
        params.due_date !== validateDateFormat(initDueDate) ||
        params.keyword !== (initKeyword || '')
      ) {
        const { key, ...newParams } = params;
        const paramsUrl = {
          ...newParams,
          type_filter: !!newParams?.keyword ? typeFilter : null
        };
        const queryUrl =
          '?' + queryString.stringify(removeEmptyFields(paramsUrl));
        if (params?.status === 'waiting_for_delivery') {
          history.push(`/marketplace/shop/product_shipping${queryUrl}`);
        } else {
          history.push(`/marketplace/shop/product_order${queryUrl}`);
        }
      }
    }
  }, [JSON.stringify(params), typeFilter]);

  React.useEffect(() => {
    if (
      params.limit !== toNumberOrDefault(initLimit, 1) ||
      params.page !== toNumberOrDefault(initPage, 5) ||
      params.status !== isValidStatus(initStatus) ||
      params.child !== isValidChildStatus(initChildStatus, initStatus) ||
      params.start_date !== validateDateFormat(initStartDate) ||
      params.due_date !== validateDateFormat(initDueDate) ||
      params.keyword !== (initKeyword || '')
    ) {
      setParams(prev => ({
        ...prev,
        page: toNumberOrDefault(initPage, 1),
        limit: toNumberOrDefault(initLimit, 5),
        status: isValidStatus(initStatus),
        child: isValidChildStatus(initChildStatus, initStatus),
        start_date: validateDateFormat(initStartDate),
        due_date: validateDateFormat(initDueDate),
        keyword: initKeyword || ''
      }));
      setDateRange([
        validateDateFormat(initStartDate),
        validateDateFormat(initDueDate)
      ]);
      setValueInput(initKeyword || '');
    }
  }, [location.search]);

  React.useEffect(() => {
    if (params.key !== key) {
      setParams(prev => ({
        ...prev,
        key: key,
        page_id: productOwner?.id,
        page: toNumberOrDefault(initPage, 1),
        limit: toNumberOrDefault(initLimit, 5),
        status: isValidStatus(initStatus),
        child: isValidChildStatus(initChildStatus, initStatus)
      }));
    }
  }, [key]);

  const listChildTabs = React.useMemo(() => {
    const targetKey =
      params?.status === 'waiting_for_delivery'
        ? 2
        : params?.status === 'return'
        ? 6
        : 7;

    const targetMenu = listMenuOrder[targetKey];
    //@ts-ignore
    const childTabs = targetMenu?.child_status;
    return childTabs?.map(el => ({
      ...el,
      text: (
        <Typography
          style={{
            fontWeight: 500,
            fontSize: 15,
            color:
              params?.child === el.id ? buttonColor.backgroundColor : '#65676B'
          }}
        >
          {el.text}
        </Typography>
      )
    }));
  }, [params?.child, params?.status]);

  const handleDateChange = date => {
    setDateRange(date);
  };

  const placeholders = () => {
    return listFilterNameOrder.find(item => item.id === typeFilter)
      ?.placeholders;
  };

  const handleSubmit = () => {
    if (dateRange[0] || dateRange[1]) {
      setParams(prev => ({
        ...prev,
        page: 1,
        start_date: dateRange[0]
          ? moment(dateRange[0]).format('DD-MM-YYYY')
          : null,
        due_date: dateRange[1]
          ? moment(dateRange[1]).format('DD-MM-YYYY')
          : null,
        keyword: valueInput ? valueInput : ''
      }));
    } else {
      setParams(prev => ({
        ...prev,
        page: 1,
        keyword: valueInput ? valueInput : ''
      }));
    }
  };

  const handleReset = () => {
    setDateRange([null, null]);
    setValueInput('');
    setParams(prev => ({
      ...prev,
      page: 1,
      start_date: null,
      due_date: null,
      keyword: ''
    }));
  };

  const renderFilterOrder = () => {
    return (
      <Box>
        <Box className={classes.wrapFilterDate}>
          <Box className={classes.filterDate}>
            <Typography sx={{ marginRight: '10px' }}>Ngày đặt hàng</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateRangePicker
                startText="Ngày bắt đầu"
                endText="Ngày kết thúc"
                value={dateRange}
                onChange={handleDateChange}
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
                inputFormat={'dd/MM/yyyy'}
              />
            </LocalizationProvider>
          </Box>
          {/* <Box className={classes.wrapButtonFilter}>
            <ButtonInherit
              label="Cài đặt vận chuyển"
              action={() => {
                setOpenDialogSetup(true);
              }}
              style={{ minWidth: '80px', height: '40px' }}
            />
            <ButtonInherit
              style={{
                width: '180px',
                height: '40px',
                marginRight: '0px'
              }}
              color={buttonColor.backgroundColor}
              label="Giao hàng loạt"
            />
          </Box> */}
        </Box>
        <Grid
          container
          sx={{
            marginTop: '20px',
            justifyContent: 'space-between',
            alignItems: 'center',
            display: 'flex',
            flexWrap: 'nowrap'
          }}
        >
          <Grid item sm={10} className={classes.itemFlex}>
            <IconButtonOptions
              optionCheckDefault={typeFilter}
              name={[listFilterNameOrder]?.map(
                el => el?.find(item => item?.id === typeFilter)?.label
              )}
              icon={
                <i
                  style={{ fontSize: '16px', color: '#000' }}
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
                width: '200px'
              }}
              options={[listFilterNameOrder]}
            />
            <TextField
              placeholder={placeholders()}
              sx={{
                '& .MuiOutlinedInput-input': {
                  height: '4px'
                },
                marginLeft: '-1px',
                '& .MuiOutlinedInput-root': {
                  borderRadius: '4px !important',
                  borderTopLeftRadius: 'unset !important',
                  borderBottomLeftRadius: 'unset !important'
                },
                width: '100%'
              }}
              value={valueInput}
              onChange={event => setValueInput(event.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  setParams(prev => ({
                    ...prev,
                    page: 1,
                    keyword: valueInput ? valueInput : ''
                  }));
                }
              }}
            />
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <ButtonInherit
              label="Tìm kiếm"
              color={buttonColor.backgroundColor}
              style={{
                minWidth: '91px'
              }}
              action={handleSubmit}
            />
            <ButtonInherit
              label="Đặt lại"
              style={{ minWidth: '80px', marginRight: '0px' }}
              action={handleReset}
            />
          </Box>
        </Grid>
      </Box>
    );
  };

  const renderFilterStatus = () => {
    return (
      <TabSocial
        value={params.status}
        style={{
          borderBottom: `3px solid ${buttonColor.backgroundColor}`,
          width: '14%'
        }}
        listTabs={listMenuOrder?.map(el => ({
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
          marginRight: 0,
          padding: '12px 0'
        }}
        handleChange={handleChangeKeyTab}
        // disabled={isLoading}
      />
    );
  };

  const renderChildStatus = () => {
    return (
      <Box mt={2}>
        <TabSocial
          value={params?.child}
          style={{
            borderBottom: `3px solid ${buttonColor.backgroundColor}`,
            width: '14%'
          }}
          listTabs={listChildTabs}
          styleTab={{
            width: '14%',
            marginRight: 0
          }}
          handleChange={handleChangeChildStatus}
        />
      </Box>
    );
  };

  const handleChangeChildStatus = (
    event: React.ChangeEvent<{}>,
    newValue: number
  ) => {
    const newChildStatus = listMenuOrder.find(
      item => item.id === params?.status
      //@ts-ignore
    )?.child_status?.[newValue]?.id;
    setParams(prev => ({
      ...prev,
      child: newChildStatus,
      page: 1
    }));
  };

  const handleChangeKeyTab = (
    event: React.ChangeEvent<{}>,
    newValue: number
  ) => {
    const newKeyValue = listMenuOrder[newValue];

    setParams(prev => ({
      ...prev,
      status: newKeyValue.id,
      child:
        // @ts-ignore
        newKeyValue?.child_status?.[0]?.id || null,
      page: 1,
      key:
        newKeyValue.id === 'waiting_for_delivery'
          ? 'product_shipping'
          : 'product_order'
    }));
  };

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

  const handleChangeStatus = async (item: any) => {
    try {
      let status = '';
      switch (item.status) {
        case 'pending':
          status = 'order_confirmed';
          break;
        case 'order_confirmed':
          status = 'wait_shipping_units';
          break;
        case 'wait_shipping_units':
          status = 'shipping_units_picked_up';
          break;
        case 'shipping_units_picked_up':
          status = 'shipping';
          break;
        case 'shipping':
          status = 'delivered';
          break;
        default:
          status = 'delivered';
          break;
      }
      let res: any = await updateStatusOrder(productOwner?.id, item.id, {
        status: status
      });

      if (res.status === 200) {
        let resStatus = res.data.status;
        let message = '';
        switch (resStatus) {
          case 'order_confirmed':
            message = `Đơn hàng #${res.data.id} đã được Xác nhận`;
            break;
          case 'wait_shipping_units':
            message = `Đã chuẩn bị hàng thành công`;
            getService(res.data.id);
            break;
          case 'shipping_units_picked_up':
            message = `Shipper đã đến lấy Đơn hàng #${res.data.id}`;
            break;
          case 'shipping':
            message = `Đơn hàng #${res.data.id} đang được vận chuyển`;
            break;
          case 'delivered':
            message = `Đơn hàng #${res.data.id} đã được giao`;
            break;
        }
        setData(prev =>
          prev?.map(el =>
            el?.id === item.id
              ? {
                  ...el,
                  status: res.data.status
                }
              : el
          )
        );
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: message
        });
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: err.response.data.error
      });
    }
  };

  const getService = async data => {
    try {
      let res = await createServices({ order_id: data });
      if (res.status === 200) {
        createShippings(data, res.data.data[0].service_id);
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: err.response.data.error
      });
    }
  };

  const getLeadTime = async data => {
    try {
      let res = await leadTime(data);
      if (res.status === 200) {
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: err.response.data.error
      });
    }
  };

  const handlePrint = async type => {
    try {
      const data = {
        order_ids: [productSelected.id],
        print_type: type
      };
      let res = await printOrderTransport(data);
      if (res.status === 200) {
        window.open(res.data.url, '_blank');
        setOpenPrint(false);
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: err.response.data.error
      });
    }
  };

  const createShippings = async (data, serviceId) => {
    try {
      let res = await createTransport({
        order_id: data,
        required_note: 'CHOXEMHANGKHONGTHU',
        service_id: serviceId,
        weight: 10,
        length: 20,
        width: 50,
        height: 50
      });
      if (res.status === 200) {
        setData(prev =>
          prev?.map(el =>
            el?.id?.toString() === data.toString()
              ? {
                  ...el,
                  shipping_code: res.data?.data?.order_code || null
                }
              : el
          )
        );
        getLeadTime({
          order_id: data,
          service_id: serviceId
        });
        setNoti({
          code: 200,
          message: res.data.message_display
        });
        setOpenSnackbar(true);
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: err.response.data.error
      });
    }
  };

  const renderOrderStatus = React.useMemo(() => {
    return (orderStatus, unpaidOnline, refund) => {
      switch (orderStatus) {
        case 'pending':
          return unpaidOnline ? 'Chưa thanh toán' : 'Xác nhận đơn';
        case 'order_confirmed':
          return 'Chuẩn bị hàng';
        case 'wait_shipping_units':
          return 'Đơn vị vận chuyển đang lấy hàng';
        case 'shipping_units_picked_up':
          return 'Đơn vị vận chuyển đã lấy hàng';
        case 'shipping':
          return 'Đang giao hàng';
        case 'finished':
          return 'Rate';
        case 'return':
          return refund?.status === 'shop_waiting'
            ? 'Xác nhận ngay'
            : 'Xem chi tiêt';
        default:
          return 'Xem chi tiết';
      }
    };
  }, []);

  const handleClickDetailProduct = itemOrder => {
    dispatch(resetProduct());
    const productId = itemOrder?.product_variant?.product_id;
    window.open(`/product/${productId}/about`, '_blank');
  };

  const handleClickOrderCode = order => {
    if (order.status === 'return') {
      window.open(
        `/products/return_for_refund/${order?.refund_request?.id}`,
        '_blank'
      );
    } else {
      window.open(
        `/marketplace/shop/product_order/${order?.id}?page_id=${productOwner?.page_owner_id}`,
        '_blank'
      );
    }
  };

  const handleClickDetailOrder = order => {
    switch (order.status) {
      case 'return':
        window.open(
          `/products/return_for_refund/${order?.refund_request?.id}`,
          '_blank'
        );
        break;
      case 'cancelled':
        setProductSelected(order);
        window.open(
          `/marketplace/shop/product_order/${order?.id}?page_id=${productOwner?.page_owner_id}`,
          '_blank'
        );
        break;
      case 'order_confirmed':
        setOpenOrder(true);
        setProductSelected(order);
        break;
      case 'pending':
        setOpenConfirm(true);
        setProductSelected(order);
        break;
      case 'wait_shipping_units':
        handleChangeStatus(order);
        break;
      case 'shipping_units_picked_up':
        handleChangeStatus(order);
        break;
      case 'shipping':
        handleChangeStatus(order);
        break;
      // case 'delivered':
      //   setOpenTransport(true);
      //   setProductSelected(order);
      // break;

      default:
        history.push(
          `/marketplace/shop/product_order/${order?.id}?page_id=${productOwner?.page_owner_id}`
        );
    }
  };

  const renderChildStatusCancel = childStatus => {
    switch (childStatus) {
      case 'buyer_cancelled':
        return 'Đã huỷ bởi người mua';
      case 'shop_cancelled':
        return 'Đã huỷ bởi bạn';
      case 'emso_cancelled':
        return 'Đã huỷ tự động bởi hệ thống EMSO';

      default:
        return '';
    }
  };

  return (
    <Box>
      <Box sx={{ padding: '0px 5px' }}> {renderFilterStatus()}</Box>

      <Box className={classes.listOrder}>
        {renderFilterOrder()}

        <Typography variant="h6" sx={{ margin: '10px 0px' }}>
          {`${total} ${params.status === 'return' ? 'Yêu cầu' : 'Đơn hàng'}`}
        </Typography>

        {['waiting_for_delivery', 'delivery_failed', 'return'].includes(
          params.status
        ) ? (
          <>
            {renderChildStatus()}
            <Divider />
          </>
        ) : null}

        <Grid container className={classes.headCell}>
          {headCell.map(item => (
            <Grid key={item.id} item xs={item.xs} p={2}>
              {item.title}
            </Grid>
          ))}
        </Grid>
        {isLoading ? (
          Array.from(Array(5).keys())?.map(el => loaderProduct())
        ) : data?.length > 0 ? (
          data?.map((order: any) => {
            const {
              id,
              account,
              order_items,
              order_total,
              refund_request,
              status,
              payment_status,
              shipping_method_id,
              shipping_code,
              child_status
            } = order ?? {};

            const isRefund = refund_request?.refund_type === 'refund';
            const textRefundRequest = isRefund
              ? 'Hoàn tiền'
              : 'Trả hàng & Hoàn tiền';
            const textResonRefund = `${refund_request?.complain_reason?.text}`;
            const isPageAllWithStatusReturn =
              !isPageReturn && status === 'return';
            const unpaidOnline =
              status === 'pending' &&
              payment_status === 'unpaid' &&
              shipping_method_id !== 'COD';
            const isShowButtonAct = status !== 'delivered';
            const isShowButtonPrint = [
              'wait_shipping_units',
              'shipping_units_picked_up',
              'shipping',
              'delivered'
            ].includes(status);

            return (
              <Box key={order?.id} className={classes.boxOrder}>
                {/* Info User */}
                <Box className={classes.boxPerson}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <AvatarSocial
                      type="feed"
                      avatarObj={account?.avatar_url}
                      style={{
                        width: '28px',
                        height: '28px',
                        marginRight: '10px'
                      }}
                      isPopup={false}
                      object={account}
                    />
                    <NameSocial
                      name={account?.display_name}
                      object={account}
                      isPopup={false}
                      style={{ color: 'text.primary' }}
                    />
                  </Box>
                  <Link>
                    <Typography
                      sx={{ cursor: 'pointer' }}
                      onClick={() => handleClickOrderCode(order)}
                    >
                      Mã đơn hàng {id}
                    </Typography>
                  </Link>
                </Box>

                <Grid
                  container
                  sx={{ display: 'flex', alignItems: 'center', py: 2 }}
                >
                  {/* Info Product */}
                  <Grid
                    item
                    xs={3}
                    px={1}
                    flexDirection="column"
                    className={classes.itemFlex}
                  >
                    {order_items?.map(item => (
                      <Box className={classes.containerItemOrder}>
                        <CardMedia
                          className={classes.avatarBuyer}
                          component="img"
                          src={item?.image?.preview_url}
                          onClick={() => handleClickDetailProduct(item)}
                          alt="product"
                        />
                        <Tooltip title={item?.title}>
                          <Typography
                            sx={{ cursor: 'pointer', mx: '10px' }}
                            className={classes.lineClamp}
                            onClick={() => handleClickDetailProduct(item)}
                          >
                            {item?.title}
                          </Typography>
                        </Tooltip>
                        <Typography ml="auto" color="#666">
                          x{item?.quantity}
                        </Typography>
                      </Box>
                    ))}
                  </Grid>
                  {/* Money */}
                  <Grid item xs={1.5} px="10px">
                    {isPageReturn ? (
                      <ListItemText
                        primary={handlePrice(refund_request?.total_amount)}
                        secondary="Số dư TK EMSO"
                      />
                    ) : (
                      <ListItemText
                        primary={handlePrice(order_total)}
                        secondary={
                          shipping_method_id === 'VNPAY'
                            ? 'VNPAY'
                            : shipping_method_id === 'VTCPAY'
                            ? 'VTCPAY'
                            : 'Thanh toán khi nhận hàng'
                        }
                      />
                    )}
                  </Grid>
                  <Grid item xs={2} px={1}>
                    {isPageReturn ? (
                      <Typography>{textRefundRequest}</Typography>
                    ) : isPageAllWithStatusReturn ? (
                      <ListItemText
                        primary={textRefundRequest}
                        secondary={handleReturnStatusSeller(refund_request)}
                      />
                    ) : (
                      <ListItemText
                        primary={renderStatusOrder(order, 'seller')}
                        secondary={renderChildStatusCancel(child_status)}
                      />
                    )}
                  </Grid>

                  {/* Countdown */}
                  <Grid item xs={2.5} px={1}>
                    {/* Tab hoàn tiền */}
                    {isPageReturn && (
                      <>
                        {/* Thời gian shop xác nhận yêu cầu hoàn tiền */}
                        {'shop_waiting' === refund_request?.status && (
                          <Chip
                            icon={<AlarmIcon />}
                            color={
                              handleRenderTime(
                                refund_request,
                                'remaining',
                                'days',
                                2
                              ) === 2
                                ? 'warning'
                                : 'error'
                            }
                            label={`Phản hồi trong ${handleRenderTime(
                              refund_request,
                              'remaining',
                              'days',
                              2
                            )} ngày`}
                          />
                        )}
                        {/* Thời gian người mua trả hàng trong yêu cầu hoàn tiền */}
                        {'shop_approval' === refund_request?.status &&
                          refund_request?.refund_type ===
                            'return_and_refund' && (
                            <Chip
                              icon={<AlarmIcon />}
                              color={
                                handleRenderTime(
                                  refund_request,
                                  'remaining',
                                  'days',
                                  2
                                ) === 2
                                  ? 'warning'
                                  : 'error'
                              }
                              label={`Phản hồi trong ${handleRenderTime(
                                refund_request,
                                'remaining',
                                'days',
                                2
                              )} ngày`}
                            />
                          )}
                        {/* Thời gian shop đưa ra quyết định sau khi nhận được hàng từ đvvc */}
                        {'received_product_refund' ===
                          refund_request?.status && (
                          <Chip
                            icon={<AlarmIcon />}
                            color={
                              handleRenderTime(
                                refund_request,
                                'remaining',
                                'days',
                                2
                              ) === 2
                                ? 'warning'
                                : 'error'
                            }
                            label={`Phản hồi trong ${handleRenderTime(
                              refund_request,
                              'remaining',
                              'days',
                              2
                            )} ngày`}
                          />
                        )}
                        {/* Thời gian EMSO xử lý yêu cầu */}
                        {'buyer_rejected' === refund_request?.status && (
                          <Chip
                            icon={<AlarmIcon />}
                            color={
                              handleRenderTime(
                                refund_request,
                                'remaining',
                                'days',
                                3
                              ) === 2
                                ? 'warning'
                                : 'error'
                            }
                            label={`Phản hồi trong ${handleRenderTime(
                              refund_request,
                              'remaining',
                              'days',
                              3
                            )} ngày`}
                          />
                        )}
                        <Typography my="2px">
                          {handleReturnStatusSeller(refund_request)}
                        </Typography>
                        <Typography
                          fontSize={12}
                          color={theme.palette.text.secondary}
                        >
                          {handleRenderTime(refund_request, 'reply', 'days', 2)}
                        </Typography>
                      </>
                    )}
                    {/* Tab xác nhận đơn hàng của shop */}
                    {isPageConfirm && (
                      <Chip
                        icon={<AlarmIcon />}
                        color={
                          handleRenderTime(order, 'remaining', 'hours', 24) ===
                          2
                            ? 'warning'
                            : 'error'
                        }
                        label={`Phản hồi trong ${handleRenderTime(
                          order,
                          'remaining',
                          'hours',
                          24
                        )} giờ`}
                      />
                    )}
                    {/* Tab chuẩn bị hàng */}
                    {isWaitingForDeliver && (
                      <>
                        {'order_confirmed' === status && (
                          <Chip
                            icon={<AlarmIcon />}
                            color={
                              handleRenderTime(
                                order,
                                'remaining',
                                'days',
                                2
                              ) === 2
                                ? 'warning'
                                : 'error'
                            }
                            label={`Phản hồi trong ${handleRenderTime(
                              order,
                              'remaining',
                              'days',
                              2
                            )} ngày`}
                          />
                        )}
                      </>
                    )}
                    {/* Tab vận chuyển hàng */}
                    {isShipping && (
                      <Chip
                        icon={<AlarmIcon />}
                        color={
                          handleRenderTime(order, 'remaining', 'days', 7) === 2
                            ? 'warning'
                            : 'error'
                        }
                        label={`Phản hồi trong ${handleRenderTime(
                          order,
                          'remaining',
                          'days',
                          7
                        )} ngày`}
                      />
                    )}
                  </Grid>
                  <Grid item xs={1.5} px={1}>
                    <Typography>
                      {isPageReturn ? textResonRefund : 'Giao hàng nhanh'}
                    </Typography>
                  </Grid>
                  {/* Button Action */}
                  <Grid
                    item
                    px={1}
                    xs={1.5}
                    display="flex"
                    flexDirection="column"
                    gap="4px"
                  >
                    {isShowButtonAct && (
                      <ButtonInherit
                        label={renderOrderStatus(
                          status,
                          unpaidOnline,
                          refund_request
                        )}
                        action={() => handleClickDetailOrder(order)}
                        disabled={unpaidOnline}
                        color={
                          status === 'pending' ||
                          refund_request?.status === 'shop_waiting'
                            ? buttonColor.newBackgroundColor
                            : buttonColor.backgroundColor
                        }
                        style={{
                          margin: 0,
                          width: '100%',
                          height: 'auto'
                        }}
                        styleText={{ fontSize: '14px', fontWeight: 400 }}
                      />
                    )}

                    {isShowButtonPrint && (
                      <ButtonInherit
                        label="In phiếu giao"
                        style={{
                          margin: 0,
                          width: '100%',
                          height: 'auto'
                        }}
                        icon={
                          <i
                            className="fa-light fa-print"
                            style={{ fontSize: 14 }}
                          ></i>
                        }
                        styleText={{ fontSize: '14px', fontWeight: 400 }}
                        action={() => {
                          if (!shipping_code) {
                            setNoti({
                              code: 400,
                              message: 'Đơn hàng này không in được phiếu giao'
                            });
                            setOpenSnackbar(true);
                            return;
                          }
                          setOpenPrint(true);
                          setProductSelected(order);
                        }}
                      />
                    )}

                    {status === 'delivery_failed' && (
                      <ButtonCustom
                        label={
                          <Typography
                            fontSize={15}
                            className={classes.buttonAction}
                            color={buttonColor.backgroundColor}
                          >
                            <i
                              style={{ marginRight: '8px' }}
                              className="fa-regular fa-flag"
                            ></i>
                            Khiếu nại
                          </Typography>
                        }
                        style={{
                          backgroundColor: 'transparent',
                          height: 'fit-content'
                        }}
                        action={() => {
                          setOpenDialogComplain(true);
                          setProductSelected(order);
                        }}
                      />
                    )}
                  </Grid>
                </Grid>
              </Box>
            );
          })
        ) : (
          <Box className={classes.noProduct}>
            <img src={noProduct} alt="noProduct" />
            <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
              Không tìm thấy đơn hàng
            </Typography>
          </Box>
        )}

        <SocialPagination
          count={Math.ceil(total / params.limit)}
          page={params.page}
          rowsPerPage={params.limit}
          onChangeRowsPerPage={handleChangeRowsPerPage}
          onChange={handleChangePage}
          renderItem={item => <PaginationItem {...item} />}
        />
      </Box>

      {openConfirm && (
        <DialogConfirm
          open={openConfirm}
          setOpen={setOpenConfirm}
          handleClose={() => setOpenConfirm(false)}
          order={productSelected}
          handleChangeStatus={handleChangeStatus}
        />
      )}

      {openOrder && (
        <DialogOrder
          open={openOrder}
          setOpen={setOpenOrder}
          handleClose={() => setOpenOrder(false)}
          order={productSelected}
          handleChangeStatus={handleChangeStatus}
        />
      )}

      {openTransport && (
        <DialogTransport
          open={openTransport}
          setOpen={setOpenTransport}
          handleClose={() => setOpenTransport(false)}
          title="Chi tiết"
          labelButton="In phiếu giao"
          notCancel
          action={() => setOpenPrint(true)}
          contentDialog={
            <Box>
              <Typography fontWeight={500}>Địa chỉ nhận hàng</Typography>
              <Typography
                gutterBottom
                sx={{ color: theme.palette.text.secondary }}
              >
                Họ và tên:{' '}
                {!!productSelected?.delivery_address?.name
                  ? `${productSelected.delivery_address.name.charAt(
                      0
                    )}*****${productSelected.delivery_address.name.slice(-1)}`
                  : ''}
              </Typography>
              <Typography
                gutterBottom
                sx={{ color: theme.palette.text.secondary }}
              >
                Số điện thoại:{' '}
                {productSelected?.delivery_address?.phone_number
                  ? `${'*'.repeat(
                      productSelected.delivery_address.phone_number?.length - 2
                    )}${productSelected.delivery_address.phone_number.slice(
                      -2
                    )}`
                  : 'Không có số điện thoại nhận hàng'}
              </Typography>
              <Typography
                gutterBottom
                sx={{ color: theme.palette.text.secondary }}
              >
                Địa chỉ:{' '}
                {productSelected?.detail_addresses
                  ? `${productSelected.detail_addresses.charAt(
                      0
                    )}*****${productSelected.detail_addresses.slice(-1)}`
                  : ''}
                {!!productSelected?.ward && `, ${productSelected?.ward}`}
                {!!productSelected?.district &&
                  `, ${productSelected?.district}`}
                {!!productSelected?.province &&
                  `, ${productSelected?.province}`}
              </Typography>
              <Box className={classes.infoTransport}>
                <OrderStatusLogs order={productSelected} />
              </Box>
            </Box>
          }
        />
      )}

      {openPrint && (
        <DialogPrintSelected
          open={openPrint}
          handleClose={() => setOpenPrint(false)}
          hiddenButton
          title={`In vận đơn cho mã đơn hàng #${productSelected.id}`}
          contentDialog={
            <Box className={classes.contentDialog}>
              <Typography fontStyle="italic">
                Lưu ý: khổ 52 x 70 mm và khổ 80 x 80 mm chỉ dành cho máy in
                nhiệt, in và dán trực tiếp lên món hàng
              </Typography>
              <Box className={classes.wrapButtonPrint}>
                <ButtonInherit
                  style={{
                    width: 'auto',
                    paddingLeft: '10px',
                    paddingRight: '10px'
                  }}
                  label="In khổ A5"
                  action={() => {
                    handlePrint('A5');
                  }}
                />
                <ButtonInherit
                  style={{
                    width: 'auto',
                    paddingLeft: '10px',
                    paddingRight: '10px'
                  }}
                  label="In khổ 52x70mm"
                  action={() => {
                    handlePrint('50x72');
                  }}
                />
                <ButtonInherit
                  style={{
                    width: 'auto',
                    paddingLeft: '10px',
                    paddingRight: '10px'
                  }}
                  label="In khổ 80x80mm"
                  action={() => {
                    handlePrint('80x80');
                  }}
                />
              </Box>
            </Box>
          }
        />
      )}

      {openDialogComplain && (
        <DialogComplain
          order={productSelected}
          open={openDialogComplain}
          setOpen={setOpenDialogComplain}
          complainType="seller_complain"
        />
      )}

      {openDialogSetup && (
        <DialogSettingFullScreen
          open={openDialogSetup}
          handleClose={() => setOpenDialogSetup(false)}
        />
      )}
    </Box>
  );
};

export default ManageOrders;
