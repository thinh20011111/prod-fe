import {
  Box,
  Divider,
  Grid,
  Skeleton,
  Tab,
  Tabs,
  TextField,
  Theme,
  Typography,
  TableCell,
  Table,
  TableBody,
  TableRow,
  TableHead,
  Paper,
  TableContainer,
  Chip,
  PaginationItem,
  Select,
  MenuItem,
  createTheme,
  Tooltip,
  IconButton,
  FormControlLabel,
  Switch,
  alpha
} from '@mui/material';
import { createStyles, makeStyles, styled } from '@mui/styles';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import moment from 'moment';
import React from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

import { DateRangePicker, LocalizationProvider } from '@mui/lab';
import { buttonColor } from 'src/constants/styles';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { pickBy } from 'lodash';
import queryString from 'querystring';
import {
  getAccountBalance,
  getBankAccount,
  getMerchantPayment,
  updateAccountBalance
} from 'src/apis/socialPayment.api';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import PopperRefundPayment from '../PopperPayment/createRefundPayment';
import PopperMerchantPayment from '../PopperPayment/createMerchantPayment';
import {
  convertMoneyToVietnameseDongString,
  handlePrice
} from 'src/helpers/string';
import noProduct from 'src/assets/images/marketPlace/box.png';
import { collapseString } from 'src/common/string';

const theme = createTheme();
interface paymentProps {
  typePayment: 'merchant_payment';
}
const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    paymentHistory: {
      width: '100%',
      height: 'auto',
      backgroundColor: theme.palette.mode === 'dark' ? '#4D4D4D' : '#fff',
      marginBottom: '30px',
      padding: '10px 20px 20px',
      borderRadius: '10px'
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
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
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
        // height: '40px'
      },
      '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: '#ccc'
      }
    }
  })
);
const statusPaymentRequests = [
  {
    id: 'pending',
    name: 'Chờ xử lý'
  },
  {
    id: 'approved',
    name: 'Thành công'
  },
  {
    id: 'rejected',
    name: 'Bị từ chối'
  }
];

const EmsoSwitch = styled(Switch)(() => ({
  '& .MuiSwitch-switchBase.Mui-checked': {
    color: '#7165E0',
    '&:hover': {
      backgroundColor: alpha('#7165E0', theme.palette.action.hoverOpacity)
    }
  },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
    backgroundColor: '#7165E0'
  }
}));

export default function PaymentComponent({ typePayment }: paymentProps) {
  const query = useQuery();

  const classes = useStyles();
  const history = useHistory();
  const initStatus = query.get('status') || 'all';
  const initStartDate: any = query.get('start_date');
  const initDueDate = query.get('due_date');
  const [accountBalance, setAccountBalance] = React.useState(0);
  const [autoPayment, setAutoPayment] = React.useState(true);
  const [bankAccountOptions, setBankAccountOptions] = React.useState<any>([]);
  const [defaultBankAccount, setDefaultBankAccount] = React.useState<any>(null);
  const [openPopperMerchantPayment, setOpenPopperMerchantPayment] =
    React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState<any>({});

  const [paramsFilter, setParamsFilter] = React.useState<any>({
    limit: 10,
    offset: 0,
    code: null,
    status: ['pending', 'approved', 'rejected'].includes(initStatus)
      ? initStatus
      : 'all',
    start_date: moment(initStartDate, 'DD-MM-YYYY', true).isValid()
      ? initStartDate
      : null || null,
    due_date: moment(initDueDate, 'DD-MM-YYYY', true).isValid()
      ? initDueDate
      : null || null,
    needsApiCall: true
  });

  const fetchBankAccount = async () => {
    try {
      const res = await getBankAccount();
      if (res.status === 200) {
        const data = res.data.data;
        const newData = data?.map(el => ({ ...el, label: el.bank.bank_name }));
        setBankAccountOptions(newData);
        setDefaultBankAccount(newData.find(el => el.default));
      }
    } catch (error) {}
  };

  const fetchAccountBalane = async () => {
    const response = await getAccountBalance();
    if (response.status === 200) {
      setAccountBalance(
        response.data?.payable_outstanding - response.data?.payable_paid
      );
      setAutoPayment(response.data?.auto_payment);
    }
  };

  function a11yProps(index: String) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`
    };
  }
  function useQuery() {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setParamsFilter({
      ...paramsFilter,
      offset: 0,
      status: newValue
    });
  };
  const handleChangeRowsPerPage = event => {
    setParamsFilter({
      ...paramsFilter,
      limit: parseInt(event.target.value, 10),
      offset: 0,
      needsApiCall: true
    });
  };
  const handleChangePage = (event, value) => {
    setParamsFilter({
      ...paramsFilter,
      offset: (parseInt(value) - 1) * paramsFilter.limit,
      needsApiCall: true
    });
  };
  const handleDateChange = date => {
    setParamsFilter(prevParams => ({
      ...prevParams,
      start_date: date[0],
      due_date: date[1],
      needsApiCall: false
    }));
  };
  const handleSubmit = () => {
    fetchPaymentUser(paramsFilter);
  };
  const handleReset = () => {
    setParamsFilter({
      ...paramsFilter,
      offset: 0,
      status: 'all',
      start_date: null,
      due_date: null,
      needsApiCall: true
    });
  };
  const renderLoader = () => {
    return (
      <>
        {Array.from(new Array(5)).map((_, _index) => (
          <TableCell align="left" key={_index}>
            <Skeleton variant="text" sx={{ fontSize: '1rem', width: '100%' }} />
          </TableCell>
        ))}
      </>
    );
  };

  const fetchPaymentUser = async params => {
    try {
      setLoading(true);
      let updateParams = {
        ...params,
        isUpdate: null,
        status: paramsFilter.status === 'all' ? null : paramsFilter.status
      };
      const res = await getMerchantPayment(updateParams);
      if (res.status === 200) {
        setData(res.data);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const updateAutoPayment = async value => {
    try {
      const res = await updateAccountBalance({ auto_payment: value });
      if (res.status === 200) {
        setAutoPayment(res?.data.auto_payment);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Cập nhật thành công'
        });
      }
    } catch (error) {
    } finally {
    }
  };
  React.useEffect(() => {
    const queryParams = queryString.parse(
      history.location.search.replace('?', '')
    );
    const newQueryParams = { ...queryParams, ...paramsFilter };
    const _newQueryParams = pickBy(
      newQueryParams,
      value =>
        value !== null &&
        value !== undefined &&
        (!Array.isArray(value) || value.length !== 0) &&
        (typeof value !== 'string' || value !== '') &&
        typeof value !== 'boolean'
    );
    const queryUrl = '?' + queryString.stringify(_newQueryParams);
    history.push(queryUrl);
    if (paramsFilter.needsApiCall) {
      fetchPaymentUser(paramsFilter);
    }
  }, [JSON.stringify(paramsFilter), typePayment]);

  React.useEffect(() => {
    fetchAccountBalane();
    fetchBankAccount();
  }, []);

  return (
    <>
      <Grid>
        <Box className={classes.paymentHistory}>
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
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Typography
                  gutterBottom
                  variant="h4"
                  component="div"
                  sx={{ fontWeight: 600, marginRight: 4 }}
                >
                  {handlePrice(accountBalance)}
                </Typography>
                <ButtonInherit
                  label="Yêu cầu thanh toán"
                  color={buttonColor.backgroundColor}
                  action={() => {
                    setOpenPopperMerchantPayment(true);
                  }}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <FormControlLabel
                  control={
                    <EmsoSwitch
                      checked={autoPayment}
                      onChange={() => {
                        updateAutoPayment(!autoPayment);
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontWeight: 500 }}>
                      Tự động thanh toán
                      <Tooltip
                        title={
                          'Nếu bật chế độ tự động rút tiền, toàn bộ số dư của bạn sẽ được EMSO thanh toán tự động vào ngày 15 hàng tháng. '
                        }
                      >
                        <IconButton size="small" sx={{ padding: 0 }}>
                          <HelpOutlineIcon sx={{ fontSize: '16px' }} />
                        </IconButton>
                      </Tooltip>
                    </Typography>
                  }
                  labelPlacement="start"
                />
              </Box>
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
          <Grid className={classes.itemPayment}></Grid>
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
                value={paramsFilter.code}
                onChange={event =>
                  setParamsFilter(prevParams => ({
                    ...prevParams,
                    code: event.target.value,
                    needsApiCall: false
                  }))
                }
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    const target = e.currentTarget as HTMLInputElement;
                    if (paramsFilter.offset == 0) {
                      fetchPaymentUser(paramsFilter);
                    } else {
                      setParamsFilter(prevParams => ({
                        ...prevParams,
                        offset: 0,
                        needsApiCall: true
                      }));
                    }
                  }
                }}
              />
            </Grid>
            <Grid item md={4.5} sx={{ display: 'flex', alignItems: 'center' }}>
              <Box
                sx={{
                  padding: '0 4px',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <Typography
                  sx={{ fontWeight: 500, fontSize: '0.875rem', marginRight: 2 }}
                >
                  Thời gian
                </Typography>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DateRangePicker
                    startText="Ngày bắt đầu"
                    endText="Ngày kết thúc"
                    value={[paramsFilter.start_date, paramsFilter.due_date]}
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
            </Grid>
            <Grid
              md={2.5}
              sm={4}
              sx={{ display: 'flex', alignItems: 'center' }}
            >
              <Grid md={3}>
                <Typography sx={{ fontWeight: 500, fontSize: '0.875rem' }}>
                  Trạng thái
                </Typography>
              </Grid>
              <Grid md={9}>
                <Select
                  size="small"
                  labelId="srequest_status-label"
                  name="request_status"
                  fullWidth
                  value={paramsFilter.status}
                  onChange={e => {
                    setParamsFilter(prevParams => ({
                      ...prevParams,
                      status: e.target.value,
                      needsApiCall: false
                    }));
                  }}
                >
                  {statusPaymentRequests.map(item => (
                    <MenuItem value={item?.id}>{item?.name}</MenuItem>
                  ))}
                </Select>
              </Grid>
            </Grid>
            <Grid
              item
              md={2.5}
              className={classes.itemFlex}
              sx={{ justifyContent: 'end' }}
            >
              <ButtonInherit
                label="Tìm kiếm"
                color={buttonColor.backgroundColor}
                action={handleSubmit}
                style={{ width: '100px' }}
              />
              <ButtonInherit
                label="Đặt lại "
                action={handleReset}
                style={{ width: '100px' }}
              />
            </Grid>
            <Grid
              item
              md={4}
              className={classes.itemFlex}
              sx={{ justifyContent: 'end' }}
            ></Grid>
          </Grid>

          <Divider sx={{ margin: '10px 0px' }} />

          <TableContainer>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell align="center">Mã giao dịch</TableCell>
                  <TableCell align="center">Thời gian</TableCell>
                  <TableCell align="left" sx={{ width: '20%' }}>
                    Nội dung yêu cầu
                  </TableCell>
                  <TableCell align="right" sx={{ width: '20%' }}>
                    Số tiền
                  </TableCell>

                  <TableCell align="center" sx={{ width: '20%' }}>
                    Trạng thái
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {loading ? (
                  Array.from(new Array(paramsFilter?.limit || 5)).map(
                    (_, index) => (
                      <TableRow key={index}>{renderLoader()}</TableRow>
                    )
                  )
                ) : data.data?.length > 0 ? (
                  data.data?.map((item: any) => (
                    <TableRow
                      sx={{
                        '&:last-child td, &:last-child th': {
                          border: 0
                        },
                        width: '100%'
                      }}
                      key={item.id}
                    >
                      <TableCell
                        component="th"
                        scope="row"
                        align="center"
                        sx={{ fontSize: 12 }}
                      >
                        <Typography>{item.code}</Typography>
                      </TableCell>
                      <TableCell
                        component="th"
                        scope="row"
                        sx={{ fontSize: 12 }}
                        align="center"
                      >
                        <Typography>
                          {moment(item.created_at).format(
                            'DD/MM/YYYY HH:mm:ss'
                          )}
                        </Typography>
                      </TableCell>

                      <TableCell
                        align="left"
                        sx={{
                          fontSize: '0.75 rem',
                          overflow: 'hidden',
                          overflowWrap: 'break-word'
                        }}
                      >
                        <Typography
                          sx={{
                            width: '100%'
                          }}
                        >
                          <p style={{ width: 450 }}>
                            {collapseString(item.description + '', 250)}
                          </p>
                        </Typography>
                      </TableCell>

                      <TableCell align="right" sx={{ fontSize: '0.75 rem' }}>
                        <Typography>{handlePrice(item.amount)}</Typography>
                      </TableCell>

                      <TableCell align="center" sx={{ fontSize: '0.75 rem' }}>
                        {
                          statusPaymentRequests.find(el => el.id == item.status)
                            ?.name
                        }
                        {item.note_admin && item.status == 'rejected' ? (
                          <Tooltip title={item.note_admin}>
                            <IconButton size="small">
                              <HelpOutlineIcon sx={{ fontSize: '18px' }} />
                            </IconButton>
                          </Tooltip>
                        ) : null}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5}>
                      <Box sx={{ textAlign: 'center', margin: '100px 0' }}>
                        <img src={noProduct} alt="noProduct" />
                        <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                          Chưa có yêu cầu thanh toán
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <SocialPagination
            count={Math.ceil(Number(data?.meta?.total) / paramsFilter?.limit)}
            page={paramsFilter?.offset / paramsFilter?.limit + 1}
            rowsPerPage={paramsFilter?.limit}
            onChangeRowsPerPage={handleChangeRowsPerPage}
            onChange={handleChangePage}
            renderItem={item => <PaginationItem {...item} />}
          />
        </Box>
      </Grid>
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}

      {openPopperMerchantPayment && (
        <PopperMerchantPayment
          type="merchant"
          title="Yêu cầu thanh toán"
          open={openPopperMerchantPayment}
          setOpen={setOpenPopperMerchantPayment}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          setParamsFilter={setParamsFilter}
          paramsFilter={paramsFilter}
          pendingRequestAmount={data?.meta?.pending_request_amount}
          accountBalance={accountBalance}
          bankAccountOptions={bankAccountOptions}
        />
      )}
    </>
  );
}
