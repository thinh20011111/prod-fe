import { DateRangePicker, LocalizationProvider } from '@mui/lab';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import {
  Box,
  Card,
  CardContent,
  Divider,
  Grid,
  InputBase,
  Link,
  ListItem,
  ListItemAvatar,
  ListItemText,
  MenuItem,
  PaginationItem,
  Select,
  Skeleton,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tabs,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import noProduct from 'src/assets/images/marketPlace/box.png';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  getAccountBalance,
  getBankAccount,
  getHistoryPaymentMoney
} from 'src/apis/socialPayment.api';
import group_default from 'src/assets/images/group_cover.png';
import { convertISO8086toLDate } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { PATHS } from 'src/constants/paths';
import { buttonColor, WebkitScrollbarRGB } from 'src/constants/styles';
import { handleNumber, handlePrice, handleTimeShow } from 'src/helpers/string';
import { withStyles } from '@mui/styles';
import { createTheme } from '@mui/material/styles';
import { differenceInDays } from 'date-fns';
import { isNaN } from 'lodash';
import LoadingTable from 'src/pages/Marketplaces/MarketComponents/LoadingTable';
import moment from 'moment';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import { number } from 'yup';
const theme = createTheme();

const BootstrapInput = withStyles(() => ({
  root: {
    'label + &': {
      marginTop: theme.spacing(3)
    }
  },

  input: {
    borderRadius: 4,
    position: 'relative',
    backgroundColor: theme.palette.background.paper,
    border: '1px solid #ced4da',
    fontSize: 16,
    padding: '10px 26px 10px 12px',
    transition: theme.transitions.create(['border-color', 'box-shadow']),
    // Use the system font instead of the default Roboto font.
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"'
    ].join(','),
    '&:focus': {
      borderRadius: 4,
      borderColor: '#80bdff',
      boxShadow: '0 0 0 0.2rem rgba(0,123,255,.25)'
    }
  }
}))(InputBase);

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    tableContainer: {
      marginTop: 16,
      // maxHeight: 650,
      overflow: 'auto',
      border: '1px solid #ccc',
      borderRadius: '8px',
      ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' })
    },
    paddingCell: {
      padding: '10px !important'
    },
    noProduct: {
      height: '500px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      '& img': {
        width: '120px'
      }
    },
    paymentHistory: {
      width: '100%',
      height: 'auto',
      backgroundColor: theme.palette.mode === 'dark' ? '#4D4D4D' : '#fff',
      marginBottom: '30px',
      padding: '10px 20px 20px',
      borderRadius: '10px'
    },
    cssIndicator: {
      '& .MuiTabs-indicator': {
        backgroundColor: buttonColor.backgroundColor /* Đổi màu của indicator */
      }
    },
    itemHistory: {
      width: '100%',
      height: 'auto',
      backgroundColor: theme.palette.mode === 'dark' ? '#121212' : '#ebebeb',
      marginTop: '25px',
      padding: '30px 10px',
      border: '1px solid #ccc',
      borderRadius: '6px'
    },
    itemPayment: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    textBold: {
      fontSize: '20px !important',
      fontWeight: '700 !important',
      color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
    },
    linkShow: {
      fontSize: '16px !important',
      fontWeight: '500 !important',
      textDecoration: 'none !important',
      color: `${buttonColor.backgroundColor} !important`
    },

    ecointPayment: {
      display: 'flex'
    },
    titleEcoint: {
      fontSize: '16px !important',
      fontWeight: 'bold !important',
      color: theme.palette.mode === 'dark' ? '#fff ' : '#050505'
    },
    itemText: {
      fontSize: '12px !important',
      opacity: '0.8'
    },

    allHistory: {
      paddingLeft: '0px !important'
    },
    titleName: {
      display: '-webkit-box',
      WebkitLineClamp: '2',
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
      color: 'text.primary',
      fontWeight: '600 !important',
      '&:hover': {
        textDecoration: 'underline',
        cursor: 'pointer'
      },
      padding: '0px 10px 10px 0px !important'
    },
    deviderPayment: {
      '&:last-child': {
        border: 'none !important'
      }
    },
    titleHistory: {
      fontSize: '22px !important',
      fontWeight: 'bold !important',
      color: '#808080 !important',
      marginTop: '10px !important'
    },
    itemFlex: {
      display: 'flex',
      alignItems: 'center'
    },
    lineClamp: {
      display: '-webkit-box',
      WebkitLineClamp: '1',
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    },
    filterDate: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      margin: '20px 0px 0px',
      paddingBottom: '26px'
    },
    textInput: {
      width: '50%',
      '& .MuiOutlinedInput-root': {
        height: '40px'
      },
      '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: '#ccc'
      }
    }
  })
);

const LIMIT = 5;

const HistoryPaymentMoney = (props: any) => {
  const { type } = props;
  const history = useHistory();
  const [historyPayment, setHistoryPayment] = useState<any>([]);
  const classes = useStyles();
  const [loadingSearch, setLoadingSearch] = React.useState(false);
  const [loadingReset, setLoadingReset] = React.useState(false);
  const [loadingTable, setLoadingTable] = useState(false);
  const [defaultBankAccount, setDefaultBankAccount] = React.useState<any>(null);
  const now = new Date();
  const fromDate = new Date(now);
  fromDate.setDate(now.getDate() - 30);
  const dateRangeInit = [fromDate.getTime(), now.getTime()];
  const actionTypeOptions = [
    {
      id: 'revenue_order',
      name: 'Doanh thu đơn hàng'
    },
    {
      id: 'revenue_course',
      name: 'Doanh thu khoá học'
    },
    {
      id: 'payment_request',
      name: 'Yêu cầu thanh toán'
    },
    {
      id: 'auto_payment',
      name: 'Thanh toán tự động'
    },
    {
      id: 'adjust',
      name: 'Điều chỉnh'
    }
  ];
  const [total, setTotal] = useState<number>(0);
  const [total_amount, setTotalAmount] = useState<number>(0);
  const [accountBalance, setAccountBalance] = useState<number>(0);
  const [params, setParams] = useState<any>({
    page: 1,
    limit: LIMIT,
    code: null,
    debt_type: null,
    action_type: null,
    start_date: dateRangeInit[0],
    end_date: dateRangeInit[1],
    needsApiCall: true
  });
  const [isInvalidDate, setIsInvalidDate] = useState<boolean>(false);

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setParams(prevParams => ({
      ...prevParams,
      page: 1,
      debt_type: newValue,
      needsApiCall: true
    }));
  };

  function a11yProps(index: String) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`
    };
  }

  const fetchAccountBalane = async () => {
    const response = await getAccountBalance();
    if (response.status === 200) {
      setAccountBalance(
        response.data.payable_outstanding - response.data.payable_paid
      );
    }
  };
  const getHistoryPaymentUser = async (params: any) => {
    setLoadingSearch(true);
    let response;
    const updatedParams = {
      ...params,
      start_date: convertISO8086toLDate(params.start_date),
      end_date: convertISO8086toLDate(params.end_date)
    };

    response = await getHistoryPaymentMoney(updatedParams);
    if (response.status === 200) {
      setHistoryPayment(response.data.data);
      setTotal(response.data.meta.total);
      setTotalAmount(response.data.meta.total_amount || 0);
    }

    setLoadingSearch(false);
    setLoadingReset(false);
  };

  const handleDateChange = date => {
    if (date && date.length === 2) {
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
      setParams(prevParams => ({
        ...prevParams,
        start_date: date[0],
        end_date: date[1],
        needsApiCall: false
      }));
    }
  };

  const fetchBankAccount = async () => {
    try {
      const res = await getBankAccount();
      if (res.status === 200) {
        const data = res.data.data;
        const newData = data?.map(el => ({ ...el, label: el.bank.bank_name }));
        setDefaultBankAccount(newData.find(el => el.default));
      }
    } catch (error) {}
  };

  useEffect(() => {
    if (params.needsApiCall) {
      getHistoryPaymentUser(params);
    }
  }, [JSON.stringify(params)]);

   React.useEffect(() => {
    fetchAccountBalane();
    console.log(123213)
    fetchBankAccount();
  }, []);

  const renderLoader = () => {
    return (
      <Box className={classes.itemFlex} sx={{ marginTop: '10px' }}>
        <Skeleton variant="circular" width={40} height={40} />
        <Skeleton
          variant="text"
          sx={{ fontSize: '1rem', width: '100%', marginLeft: '10px' }}
        />
      </Box>
    );
  };

  const handleCheckMaxDate = date => {
    if (date) {
      const maxDate = new Date(date);
      maxDate.setDate(maxDate.getDate() + 30);
      return maxDate;
    }
    return null;
  };

  const handleChangePage = (e, newPage) => {
    setParams(prevParams => ({
      ...prevParams,
      page: newPage,
      needsApiCall: true
    }));
  };

  const handleChangelimit = event => {
    const numberRows = parseInt(event.target.value, 10);
    setParams(prevParams => ({
      ...prevParams,
      page: 1,
      needsApiCall: true,
      limit: numberRows
    }));
    console.log(numberRows);
  };

  const selectPage = () => {
    var listPage: any = [];
    if (total && params.limit) {
      for (var i = 0; i < Math.ceil(total / params.limit); i++) {
        listPage.push(
          <MenuItem key={i} value={i}>
            {i + 1}
          </MenuItem>
        );
      }
    }
    return listPage;
  };
  const changeActionType = e => {
    setParams(prevParams => ({
      ...prevParams,
      action_type: e.target.value,
      needsApiCall: false
    }));
  };

  return (
    <Grid sx={{ width: '100%' }}>
      <Box className={classes.paymentHistory}>
        <Grid className={classes.itemPayment}>
          <Typography className={classes.textBold}>Tổng quan</Typography>
        </Grid>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            marginTop: '12px',
            bgcolor: 'background.paper',
            color: 'text.secondary',
            '& svg': {
              m: 1
            }
          }}
        >
          <Box sx={{ width: '50%', padding: '20px' }}>
            <Typography gutterBottom variant="h6" component="div">
              Số dư
            </Typography>
            <Typography
              gutterBottom
              variant="h4"
              component="div"
              sx={{ fontWeight: 600 }}
            >
              {handlePrice(accountBalance)}
            </Typography>
          </Box>
          <Divider orientation="vertical" flexItem variant="middle" />
          <Box sx={{ width: '50%', padding: '20px' }}>
          <Typography gutterBottom variant="h6" component="div">
                Tài khoản ngân hàng liên kết
              </Typography>
              {defaultBankAccount ? (
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{ fontWeight: 600 }}
                  >
                    {`${defaultBankAccount.bank.bank_name} ${defaultBankAccount.bank_account_number}`}
                  </Typography>
                  {/* <ButtonInherit
                    label="Đổi tài khoản"
                    color={buttonColor.backgroundColor}
                    action={() => {}}
                  /> */}
                </Box>
              ) : (
                <ButtonInherit
                  label="+Thêm tài khoản liên kết"
                  color={buttonColor.backgroundColor}
                  action={() => {
                    history.push('/emso_payment/account_bank');
                  }}
                />
              )}
          </Box>
        </Box>
        <Box>
          <Tabs
            value={params.debt_type}
            onChange={handleChange}
            aria-label="basic tabs example"
            className={classes.cssIndicator}
          >
            {[
              { id: null, label: 'Toàn bộ' },
              {
                id: 'payable_outstanding',
                label: 'Doanh thu khả dụng'
              },
              {
                id: 'payable_paid',
                label: 'Khoản đã rút'
              }
            ].map((el, index) => (
              <Tab
                key={index}
                style={{
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '15px',
                  color:
                    params.value === el?.id
                      ? buttonColor.backgroundColor
                      : 'unset'
                }}
                label={el.label}
                value={el.id}
                {...a11yProps(el.id)}
              />
            ))}
          </Tabs>
        </Box>
        <Divider sx={{ margin: '10px 0px' }} />
        {loadingSearch ? (
          renderLoader()
        ) : (
          <>
            <Grid container className={classes.filterDate}>
              <Grid
                md={2.5}
                sm={4}
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <Typography
                  sx={{
                    marginRight: '3px',
                    fontWeight: 500,
                    fontSize: '0.875rem'
                  }}
                >
                  Mã giao dịch
                </Typography>
                <TextField
                  size="small"
                  placeholder="Tìm kiếm mã giao dịch"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '4px !important',
                      '& fieldset': {
                        borderColor:
                          theme.palette.mode === 'dark' ? '#fff' : '#ccc'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor:
                          theme.palette.mode === 'dark' ? '#ccc' : '#333',
                        borderWidth: '1px'
                      }
                    }
                  }}
                  value={params.code}
                  onChange={event =>
                    setParams(prevParams => ({
                      ...prevParams,
                      code: event.target.value,
                      needsApiCall: false
                    }))
                  }
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      const target = e.currentTarget as HTMLInputElement;
                      if (params.page == 1) {
                        getHistoryPaymentUser(params);
                      } else {
                        setParams(prevParams => ({
                          ...prevParams,
                          page: 1,
                          needsApiCall: true
                        }));
                      }
                    }
                  }}
                />
              </Grid>
              <Grid item md={4} sm={4} sx={{}}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    marginRight: 1
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: '0.875rem',
                      paddingRight: 0.5
                    }}
                  >
                    Thời gian
                  </Typography>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DateRangePicker
                      maxDate={handleCheckMaxDate(params.start_date)}
                      startText="Ngày bắt đầu"
                      endText="Ngày kết thúc"
                      value={[params.start_date, params.end_date]}
                      onChange={handleDateChange}
                      renderInput={(startProps, endProps) => (
                        <React.Fragment>
                          <TextField
                            {...startProps}
                            sx={{
                              '& .MuiOutlinedInput-notchedOutline ': {
                                borderRight: 'none',
                                borderRadius: 'unset'
                              },
                              '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
                                {
                                  borderColor: '#ccc',
                                  border: '1px solid #ccc',
                                  borderRight: 'unset'
                                },
                              '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                  borderTopRightRadius: 'unset',
                                  borderBottomRightRadius: 'unset'
                                }
                              }
                            }}
                            className={classes.textInput}
                          />
                          <TextField
                            {...endProps}
                            sx={{
                              '& .MuiOutlinedInput-notchedOutline ': {
                                borderLeft: 'none',
                                borderRadius: 'unset'
                              },
                              '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
                                {
                                  borderColor: '#ccc',
                                  border: '1px solid #ccc',
                                  borderLeft: 'unset'
                                },
                              '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                  borderTopLeftRadius: 'unset',
                                  borderBottomLeftRadius: 'unset'
                                }
                              }
                            }}
                            className={classes.textInput}
                          />
                        </React.Fragment>
                      )}
                      inputFormat={'dd/MM/yyyy'}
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
              </Grid>
              <Grid
                md={2.5}
                sm={3}
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <Grid md={4}>
                  <Typography sx={{ fontWeight: 500, fontSize: '0.875rem' }}>
                    Loại giao dịch
                  </Typography>
                </Grid>
                <Grid md={8}>
                  <Select
                    size="small"
                    labelId="simple-select-label"
                    id="action_type"
                    name="action_type"
                    fullWidth
                    value={params.action_type}
                    onChange={changeActionType}
                  >
                    {actionTypeOptions.map(item => (
                      <MenuItem value={item?.id}>{item?.name}</MenuItem>
                    ))}
                  </Select>
                </Grid>
              </Grid>
              <Grid
                item
                md={2.5}
                sm={12}
                className={classes.itemFlex}
                sx={{ justifyContent: 'end' }}
              >
                <ButtonInherit
                  label="Tìm kiếm"
                  action={() => {
                    setHistoryPayment([]);
                    getHistoryPaymentUser(params);
                    setLoadingSearch(true);
                  }}
                  loading={loadingSearch}
                  disabled={loadingReset || isInvalidDate}
                  style={{ width: '100px' }}
                />
                <ButtonInherit
                  label="Đặt lại"
                  action={() => {
                    setParams(prevParams => ({
                      ...prevParams,
                      page: 1,
                      code: null,
                      action_type: null,
                      start_date: dateRangeInit[0],
                      end_date: dateRangeInit[1],
                      needsApiCall: true
                    }));
                    setIsInvalidDate(false);
                    // setLoadingReset(true);
                  }}
                  style={{ width: '100px' }}
                  loading={loadingReset}
                  disabled={loadingSearch ? true : false}
                />
              </Grid>
            </Grid>
            <TableContainer className={classes.tableContainer}>
              <Table aria-label="collapsible table" stickyHeader>
                <TableHead>
                  <TableRow sx={{ fontWeight: 600 }}>
                    <TableCell align="center" className={classes.paddingCell}>
                      Thời gian
                    </TableCell>
                    <TableCell align="center" className={classes.paddingCell}>
                      Dòng tiền
                    </TableCell>
                    <TableCell align="center" className={classes.paddingCell}>
                      Loại giao dịch
                    </TableCell>
                    <TableCell align="right" className={classes.paddingCell}>
                      Số tiền
                    </TableCell>
                    <TableCell align="center" className={classes.paddingCell}>
                      Mã giao dịch
                    </TableCell>
                  </TableRow>
                </TableHead>

                {loadingTable ? (
                  Array.from(Array(8).keys()).map((el, idx) => (
                    <TableRow key={idx}>
                      <TableCell colSpan={12}>
                        <LoadingTable />
                      </TableCell>
                    </TableRow>
                  ))
                ) : historyPayment?.length > 0 ? (
                  <TableBody>
                    <TableRow key={'total'}>
                      <TableCell align="center" sx={{ fontWeight: 600 }}>
                        Tổng số
                      </TableCell>
                      <TableCell colSpan={2}></TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>
                        {handlePrice(total_amount)}
                      </TableCell>
                      <TableCell></TableCell>
                    </TableRow>

                    {historyPayment.map(debt => {
                      return (
                        <TableRow key={debt?.id}>
                          <TableCell align="center" sx={{ maxWidth: '300px' }}>
                            {moment(debt?.created_at).format(
                              'DD/MM/YYYY HH:mm:ss'
                            )}
                          </TableCell>
                          <TableCell align="center">
                            {[
                              'payable_outstanding',
                              'receivable_collected'
                            ].includes(debt.debt_type)
                              ? 'Tiền vào'
                              : 'Tiền ra'}
                          </TableCell>
                          <TableCell align="center">
                            {
                              actionTypeOptions.find(
                                el => el.id === debt.action_type
                              )?.name
                            }
                          </TableCell>
                          <TableCell align="right">
                            {handlePrice(debt.amount)}
                          </TableCell>
                          <TableCell align="center">{debt.code}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                ) : (
                  <TableRow>
                    <TableCell colSpan={12}>
                      <Box className={classes.noProduct}>
                        <img src={noProduct} alt="noProduct" />
                        <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                          Không có dữ liệu
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </Table>
              <SocialPagination
                count={Math.ceil((total || 0) / params.limit)}
                page={params.page}
                rowsPerPage={params.limit}
                onChangeRowsPerPage={handleChangelimit}
                onChange={handleChangePage}
                renderItem={item => <PaginationItem {...item} />}
              />
            </TableContainer>
          </>
        )}
      </Box>
    </Grid>
  );
};

export default HistoryPaymentMoney;
