import React from 'react';
import {
  Box,
  Chip,
  CircularProgress,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  IconButton,
  InputAdornment,
  Link,
  PaginationItem,
  Radio,
  RadioGroup,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import {
  boxShadow,
  buttonColor,
  WebkitScrollbarRGB
} from 'src/constants/styles';
import { handlePrice, handleTimeShow } from 'src/helpers/string';
import TabSocial from 'src/components/Tabs/TabSocial';
import SearchIcon from '@mui/icons-material/Search';
import {
  getShopBalance,
  getShopTransactionHistory
} from 'src/apis/socialMarketplace.api';
import { useLocation } from 'react-router-dom';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import { DateRangePicker } from '@mui/lab';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import moment from 'moment';
import noProduct from 'src/assets/images/marketPlace/box.png';
import { filter } from 'lodash';
import { differenceInDays } from 'date-fns';
import { openInNewTab } from 'src/helpers/common';

const useStyle = makeStyles((theme: Theme) => ({
  basicInformation: {
    padding: '24px',
    marginBottom: '20px',
    borderRadius: '10px',
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526',
    ...boxShadow
  },
  textTabMenu: {
    fontSize: '15px !important',
    fontWeight: '500 !important',
    color: theme.palette.mode === 'dark' ? '#fff' : '#333'
  },
  wrapTableContainer: {
    maxHeight: 650,
    marginTop: '20px',
    overflow: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' })
  },
  cellSticky: {
    position: 'sticky',
    left: 0,
    zIndex: 1,
    backgroundColor: 'white'
  },
  wideColumn: {
    width: '120px'
  },
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  timeSlot: {
    display: 'flex',
    margin: '32px 0',
    alignItems: 'center'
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
  }
}));
export default function ManageFinance(props) {
  const { loaderProduct, pageId } = props;
  const classes = useStyle();
  const theme = useTheme();
  const query = useQuery();
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const [valueInput, setValueInput] = React.useState('');
  const [isInvalidDate, setIsInvalidDate] = React.useState<boolean>(false);
  const listMenu = [
    { name: `Doanh thu chờ xử lý`, id: 'pending' },
    { name: `Doanh thu khả dụng`, id: 'paid' },
    {
      name: `Giao dịch thất bại`,
      id: 'failed'
    }
  ];

  const columnNameTimes = [
    {
      id: 'pending',
      name: 'Thời gian người mua thanh toán'
    },
    {
      id: 'paid',
      name: 'Thời gian emso thanh toán'
    },
    {
      id: 'failed',
      name: 'Thời gian emso thanh toán'
    }
  ];
  const now = new Date();
  const fromDate = new Date(now);
  fromDate.setDate(now.getDate() - 30);
  const dateRangeInit = [fromDate.getTime(), now.getTime()];

  const [filters, setFilters] = React.useState<any>({
    status: 'pending',
    order_id: null,
    page: 1,
    limit: 5,
    start_date: dateRangeInit[0],
    end_date: dateRangeInit[1],
    isNeedsApiCall: true
  });
  const handleChangeKeyTab = (
    event: React.ChangeEvent<{}>,
    newValue: number
  ) => {
    const newKeyValue = listMenu[newValue].id;
    setFilters(prev => ({
      ...prev,
      status: newKeyValue,
      isNeedsApiCall: true
    }));
  };

  const handleChangeRowsPerPage = event => {
    setFilters(prev => ({
      ...prev,
      limit: parseInt(event.target.value, 10),
      page: 1,
      isNeedsApiCall: true
    }));
  };

  const handleChangePage = (event, value) => {
    setFilters(prev => ({
      ...prev,
      page: parseInt(value),
      isNeedsApiCall: true
    }));
  };
  const handleSubmit = () => {
    if (filters.page == 1) {
      fetchShopTransactionHistory();
    } else {
      setFilters(prev => ({
        ...prev,
        page: 1,
        isNeedsApiCall: true
      }));
    }
  };

  const handleReset = () => {
    setFilters(prev => ({
      ...prev,
      page: 1,
      order_id: null,
      start_date: dateRangeInit[0],
      end_date: dateRangeInit[1],
      isNeedsApiCall: true
    }));
    setIsInvalidDate(false);
  };

  const [isLoading, setIsLoading] = React.useState(false);
  const [data, setData] = React.useState<any>([]);
  const [dataBalance, setDataBalance] = React.useState<any>([]);

  const fetchShopBalance = async pageId => {
    try {
      const res = await getShopBalance(pageId);
      if (res.status === 200) {
        setDataBalance(() => [
          {
            name: 'Tổng doanh thu đang chờ xử lý',
            total: res.data?.pending_balance
          },
          {
            name: 'Tổng doanh thu khả dụng',
            total: res.data?.balance
          },
          {
            name: 'Tổng giao dịch thất bại',
            total: res.data?.fail_total_amount
          }
        ]);
      }
    } catch (error) {}
  };
  const fetchShopTransactionHistory = async () => {
    try {
      setIsLoading(true);
      const updatedParams = {
        ...filters,
        start_date: moment(filters.start_date).format('DD-MM-YYYY'),
        end_date: moment(filters.end_date).format('DD-MM-YYYY')
      };

      const res = await getShopTransactionHistory(
        pageId || query.get('page_id'),
        updatedParams
      );
      if (res.status === 200) {
        setData(() => res.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  const renderFilterStatus = () => {
    return (
      <TabSocial
        value={filters.status}
        style={{
          borderBottom: `3px solid ${buttonColor.backgroundColor}`
        }}
        listTabs={listMenu?.map((el: any) => ({
          ...el,
          text: (
            <Typography
              color={`${
                filters.status === el.id
                  ? buttonColor.backgroundColor
                  : '#65676B'
              }`}
              className={classes.textTabMenu}
            >
              {el.name}
            </Typography>
          )
        }))}
        styleTab={{
          marginRight: 0
        }}
        handleChange={handleChangeKeyTab}
      />
    );
  };

  React.useEffect(() => {
    if (filters.isNeedsApiCall) {
      fetchShopTransactionHistory();
    }
  }, [JSON.stringify(filters), pageId]);

  React.useEffect(() => {
    if (pageId || query.get('page_id')) {
      fetchShopBalance(pageId || query.get('page_id'));
    }
  }, [pageId]);
  const showPaymentTime = item => {
    if (filters.status == 'pending') {
      return item.order.payment_time
        ? moment(item.order.payment_time).format('DD/MM/YYYY HH:mm:ss')
        : null;
    } else if (filters.status == 'paid') {
      return item.updated_at
        ? moment(item.updated_at).format('DD/MM/YYYY HH:mm:ss')
        : null;
    } else {
      return '';
    }
  };

  const handleCheckMaxDate = date => {
    if (date) {
      const maxDate = new Date(date);
      maxDate.setDate(maxDate.getDate() + 30);
      return maxDate;
    }
    return null;
  };

  const handleChangeDateRange = date => {
    const [start, end] = date;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const isValidStart = !isNaN(startDate.getTime());
    const isValidEnd = !isNaN(endDate.getTime());
    const daysDifference = differenceInDays(endDate, startDate);
    setIsInvalidDate(
      !isValidStart ||
        !isValidEnd ||
        isNaN(daysDifference) ||
        daysDifference <= 0 ||
        daysDifference >= 31
    );
    setFilters(prev => ({
      ...prev,
      start_date: start,
      end_date: end,
      isNeedsApiCall: false
    }));
  };

  const changeInput = event => {
    setFilters(prev => ({
      ...prev,
      order_id: event.target.value,
      isNeedsApiCall: false
    }));
  };

  const handleClickOrderCode = order => {
    if (order.status === 'return' && order?.refund_request) {
      window.open(
        `/products/return_for_refund/${order?.refund_request?.id}`,
        '_blank'
      );
    } else {
      window.open(
        `/marketplace/shop/product_order/${order?.id}?page_id=${
          pageId || query.get('page_id')
        }`,
        '_blank'
      );
    }
  };

  return (
    <Box sx={{ marginTop: '20px' }}>
      <Box className={classes.basicInformation}>
        <Typography fontSize="20px" fontWeight={500}>
          Tổng quan
        </Typography>

        <Grid container marginTop={'4px'} spacing={2}>
          {dataBalance?.map((item, index) => {
            return (
              <Grid item sm={4} key={index}>
                <Typography fontSize="16px" fontWeight={500}>
                  {item.name}
                </Typography>
                <Typography fontSize="25px" fontWeight={500}>
                  {handlePrice(item.total || 0)}
                </Typography>
              </Grid>
            );
          })}
        </Grid>
      </Box>
      <Box className={classes.basicInformation}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography fontSize="20px" fontWeight={500}>
            Báo cáo chi tiết
          </Typography>
        </Box>
        {renderFilterStatus()}
        <Divider />
        <Box className={classes.timeSlot}>
          <Typography fontSize={14} pr={2}>
            Đơn hàng
          </Typography>
          <TextField
            placeholder={'Tìm kiếm đơn hàng'}
            size="small"
            sx={{
              '& .MuiOutlinedInput-input': {
                height: '100%'
              },
              marginLeft: '-1px',
              marginRight: '32px',
              '& .MuiOutlinedInput-root': {
                borderRadius: '4px !important',
                borderTopLeftRadius: 'unset !important',
                borderBottomLeftRadius: 'unset !important'
              },
              height: '100%'
            }}
            value={filters.order_id}
            onChange={event => changeInput(event)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              )
            }}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                const target = e.currentTarget as HTMLInputElement;
                fetchShopTransactionHistory();
              }
            }}
          />
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography fontSize={14} pr={2}>
                Khung giờ
              </Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DateRangePicker
                  maxDate={handleCheckMaxDate(filters.start_date)}
                  startText="Ngày bắt đầu"
                  endText="Ngày kết thúc"
                  inputFormat={'dd/MM/yyyy'}
                  value={[filters.start_date, filters.end_date]}
                  onChange={(date: any) => handleChangeDateRange(date)}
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
            </Box>
            {isInvalidDate && (
              <Box
                sx={{
                  color: '#ff0000',
                  marginBottom: '-30px',
                  textAlign: 'center'
                }}
              >
                Khoảng thời gian phải nhỏ hơn 30 ngày
              </Box>
            )}
          </Box>
          <Box>
            <ButtonInherit
              label="Tìm kiếm"
              action={handleSubmit}
              disabled={isInvalidDate}
            />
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
                  <TableCell style={{ maxWidth: '250px' }}>
                    Mã đơn hàng
                  </TableCell>
                  <TableCell style={{ maxWidth: '100px' }} align="right">
                    {listMenu?.find(el => el.id === filters.status).name}
                  </TableCell>
                  <TableCell style={{ maxWidth: '150px' }} align="center">
                    {columnNameTimes.find(el => el.id === filters.status).name}
                  </TableCell>
                  <TableCell style={{ maxWidth: '150px' }} align="center">
                    Thanh toán tới tài khoản
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {isLoading ? (
                  Array.from(Array(5).keys())?.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell colSpan={12}>{loaderProduct()}</TableCell>
                    </TableRow>
                  ))
                ) : data.data?.length > 0 ? (
                  <>
                    <TableRow key={'total'}>
                      <TableCell align="left" sx={{ fontWeight: 600, fontSize: '16px' }}>
                        Tổng số
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600, fontSize: '16px' }}>
                        {handlePrice(data?.meta?.total_amount)}
                      </TableCell>

                      <TableCell colSpan={3}></TableCell>
                    </TableRow>
                    {data.data?.map(item => (
                      <TableRow>
                        <TableCell style={{ maxWidth: '250px' }}>
                          <Link>
                            <Typography
                              sx={{ cursor: 'pointer' }}
                              onClick={() => handleClickOrderCode(item?.order)}
                            >
                              Mã đơn hàng {item?.order.id}
                            </Typography>
                          </Link>
                        </TableCell>
                        <TableCell style={{ maxWidth: '100px' }} align="right">
                          {handlePrice(item?.amount || 0)}
                        </TableCell>
                        <TableCell style={{ maxWidth: '250px' }} align="center">
                          {showPaymentTime(item)}
                        </TableCell>
                        <TableCell style={{ maxWidth: '150px' }} align="center">
                          <Typography
                            onClick={() => {
                              openInNewTab(`/user/${item?.account?.id}`);
                            }}
                            sx={{
                              cursor: 'pointer'
                            }}
                          >
                            {item?.account?.display_name}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </>
                ) : (
                  <TableRow>
                    <TableCell colSpan={10}>
                      <Box className={classes.noProduct}>
                        <img src={noProduct} alt="noProduct" />
                        <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                          Không có dữ liệu
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <SocialPagination
              count={Math.ceil(data?.meta?.total / filters.limit)}
              page={filters.page}
              rowsPerPage={filters.limit}
              onChangeRowsPerPage={handleChangeRowsPerPage}
              onChange={handleChangePage}
              renderItem={item => <PaginationItem {...item} />}
            />
          </TableContainer>
        </Box>
      </Box>
    </Box>
  );
}
