import { DateRangePicker, LocalizationProvider } from '@mui/lab';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import {
  Box,
  Divider,
  Grid,
  InputBase,
  Link,
  ListItem,
  ListItemAvatar,
  ListItemText,
  MenuItem,
  Select,
  Skeleton,
  Tab,
  TablePagination,
  Tabs,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  getHistoryPaymentCoin,
  getHistoryPaymentMoney
} from 'src/apis/socialPayment.api';
import group_default from 'src/assets/images/group_cover.png';
import { convertISO8086toLDate } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { PATHS } from 'src/constants/paths';
import { buttonColor } from 'src/constants/styles';
import { handleNumber, handleTimeShow } from 'src/helpers/string';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import iconCoin from 'src/assets/images/icon-coin.svg';
import { withStyles } from '@mui/styles';
import { createTheme } from '@mui/material/styles';
import { differenceInDays } from 'date-fns';
import { isNaN } from 'lodash';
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
      margin: '20px 0px 0px'
    },
    textInput: {
      width: '40%',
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

const HistoryPayment = (props: any) => {
  const match: any = useRouteMatch();
  const { type } = props;
  const [historyPayment, setHistoryPayment] = useState<any>([]);
  const classes = useStyles();
  const history = useHistory();
  const [loadingSearch, setLoadingSearch] = React.useState(false);
  const [loadingReset, setLoadingReset] = React.useState(false);
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const now = new Date();
  const fromDate = new Date(now);
  fromDate.setDate(now.getDate() - 30);
  const dataRangeInit = [fromDate.getTime(), now.getTime()];
  const [dateRange, setDateRange] = React.useState<any>(dataRangeInit);
  const [value, setValue] = React.useState<any>('all');
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(0);
  const [isInvalidDate, setIsInvalidDate] = useState<boolean>(false);
  const [rowsPerPage, setRowsPerPage] = useState(LIMIT);

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setPage(1);
    setValue(newValue);
  };

  function a11yProps(index: String) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`
    };
  }

  const getHistoryPaymentUser = async (params: any, isReset?: boolean) => {
    setLoadingSearch(true);
    let response;
    params.start_date = isReset
      ? convertISO8086toLDate(dataRangeInit[0])
      : convertISO8086toLDate(dateRange[0]);
    params.end_date = isReset
      ? convertISO8086toLDate(dataRangeInit[1])
      : convertISO8086toLDate(dateRange[1]);
    if (match.path === PATHS.PAYMENT) {
      response = await getHistoryPaymentCoin(params);
      if (response.status === 200) {
        setHistoryPayment(response.data.data);
        setTotal(response.data.meta.total);
      }
    } else {
      response = await getHistoryPaymentMoney(params);
      if (response.status === 200) {
        setHistoryPayment(response.data.data);
        setTotal(response.data.meta.total);
      }
    }

    setLoadingSearch(false);
    setLoadingReset(false);
  };

  const onPageChange = (page: number, limit?: number) => {
    setPage(page);
    getHistoryPaymentUser({
      page: page + 1,
      limit: limit ?? LIMIT,
      transaction_type: value !== 'all' ? value : null
    });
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
      setDateRange(date);
    }
  };

  useEffect(() => {
    setPage(0);
    setRowsPerPage(LIMIT);
    setHistoryPayment([]);
    getHistoryPaymentUser({
      page: 1,
      limit: LIMIT,
      transaction_type: value !== 'all' ? value : null
    });
  }, [value, match.path]);

  const renderSubtext = item => {
    //new
    if (item?.source_transaction === 'donate_music') {
      return (
        <Typography>{`Đã donate cho bài hát ${item?.music?.name}`}</Typography>
      );
    }
    if (item?.source_transaction === 'donate_page') {
      return (
        <Typography>{`Đã donate cho bài viết ${item?.target_status?.id}`}</Typography>
      );
    }
    if (item?.source_transaction === 'donate_comment') {
      return <Typography>Đã donate từ bình luận</Typography>;
    }
    if (item?.source_transaction === 'donate_post') {
      return <Typography>Đã donate từ bài viết</Typography>;
    }

    //old
    if (item?.course && !item.course?.free) {
      return <Typography>Đã mua khóa học</Typography>;
    } else if (item?.course?.free) {
      return <Typography>Đã đăng ký khóa học</Typography>;
    } else if (item?.detail_type === 'invest_project') {
      return <Typography>Đã đầu tư dự án</Typography>;
    } else if (item?.detail_type === 'donate_project') {
      return <Typography>Đã ủng hộ dự án</Typography>;
    } else if (
      item?.source_transaction === 'donate' &&
      item?.target_account?.id === meInfo?.id
    ) {
      return (
        <Typography className={classes.lineClamp}>
          <strong style={{ fontWeight: 500 }}>
            {item?.account?.display_name}
          </strong>{' '}
          đã donate cho bạn
        </Typography>
      );
    } else if (item?.source_transaction === 'donate') {
      return (
        <Typography>
          Đã donate cho tài khoản{' '}
          <strong style={{ fontWeight: 500 }}>
            {item?.target_account?.display_name}
          </strong>
        </Typography>
      );
    } else if (item?.source_transaction === 'payment_course') {
      return <Typography>Đã thanh toán một đơn hàng</Typography>;
    } else if (item?.target_account) {
      return <Typography>Đã mua hàng</Typography>;
    } else {
      return <Typography>{item.note}</Typography>;
    }
  };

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
      maxDate.setDate(maxDate.getDate() + 31);
      return maxDate;
    }
    return null;
  };

  const formatPrice = (amount, transactionType) => {
    const formatAmount = handleNumber(amount);
    if (formatAmount === '0') {
      return `0`;
    }
    const prefix = transactionType === 'income' ? '+' : '-';
    return `${prefix}${formatAmount}`;
  };

  const handleChangePage = (e, newPage) => {
    setPage(newPage);
    onPageChange(newPage);
  };

  const handleChangeRowsPerPage = event => {
    const numberRows = parseInt(event.target.value, 10);
    setRowsPerPage(numberRows);
    setPage(0);
    onPageChange(0, numberRows);
  };

  const selectPage = () => {
    var listPage: any = [];
    if (total && rowsPerPage) {
      for (var i = 0; i < Math.ceil(total / rowsPerPage); i++) {
        listPage.push(
          <MenuItem key={i} value={i}>
            {i + 1}
          </MenuItem>
        );
      }
    }
    return listPage;
  };

  return (
    <Grid sx={{ width: '100%' }}>
      <Box className={classes.paymentHistory}>
        <Grid className={classes.itemPayment}>
          <Typography className={classes.textBold}>Hoạt động</Typography>

          {type === 'home_payment' && (
            <Link
              component="button"
              className={classes.linkShow}
              onClick={() => {
                history.push(PATHS.PAYMENT_HISTORY);
              }}
              sx={{ color: buttonColor.backgroundColor }}
            >
              Xem tất cả
            </Link>
          )}
        </Grid>
        <Grid container className={classes.filterDate}>
          <Grid item md={7}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateRangePicker
                maxDate={handleCheckMaxDate(dateRange[0])}
                startText="Ngày bắt đầu"
                endText="Ngày kết thúc"
                value={dateRange}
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
            {isInvalidDate && (
              <Box sx={{ color: '#ff0000' }}>
                Thông tin ngày tháng không hợp lệ
              </Box>
            )}
          </Grid>
          <Grid
            item
            md={5}
            className={classes.itemFlex}
            sx={{ justifyContent: 'end' }}
          >
            <ButtonInherit
              label="Tìm kiếm"
              action={() => {
                setPage(1);
                getHistoryPaymentUser({
                  page: 1,
                  limit: LIMIT,
                  transaction_type: value !== 'all' ? value : null
                });
                setLoadingSearch(true);
                setHistoryPayment([]);
              }}
              loading={loadingSearch}
              disabled={loadingReset || isInvalidDate}
              style={{ width: '100px' }}
            />
            <ButtonInherit
              label="Đặt lại"
              action={() => {
                setDateRange(dataRangeInit);
                setIsInvalidDate(false);
                setPage(1);
                getHistoryPaymentUser(
                  {
                    page: 1,
                    limit: LIMIT,
                    transaction_type: value !== 'all' ? value : null
                  },
                  true
                );
                setLoadingReset(true);
                setHistoryPayment([]);
              }}
              style={{ width: '100px' }}
              loading={loadingReset}
              disabled={loadingSearch ? true : false}
            />
          </Grid>
        </Grid>
        <Box>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
            className={classes.cssIndicator}
          >
            {[
              { id: 'all', label: 'Toàn bộ' },
              {
                id: 'income',
                label:
                  match.path === PATHS.PAYMENT
                    ? 'Tiền vào'
                    : 'Doanh thu khả dụng'
              },
              {
                id: 'expense',
                label: match.path === PATHS.PAYMENT ? 'Tiền ra' : 'Khoản đã rút'
              }
            ].map((el, index) => (
              <Tab
                key={index}
                style={{
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '15px',
                  color:
                    value === el?.id ? buttonColor.backgroundColor : 'unset'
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
            {historyPayment?.length ? (
              <>
                {historyPayment.map((item: any) => (
                  <React.Fragment key={item?.id}>
                    <Box>
                      <>
                        <ListItem key={item?.id} className={classes.allHistory}>
                          <ListItemAvatar>
                            <AvatarSocial
                              type={
                                item?.course
                                  ? 'course'
                                  : item?.project
                                  ? 'grow'
                                  : 'feed'
                              }
                              typePopup={
                                item?.course || item?.project ? 'payment' : ''
                              }
                              avatarObj={
                                item?.source_transaction === 'donate_comment' ||
                                item?.source_transaction === 'donate_post'
                                  ? item?.account?.avatar_media
                                  : item?.source_transaction === 'donate' &&
                                    item?.target_account?.id === meInfo?.id
                                  ? item?.account?.avatar_media
                                  : item?.course?.banner ??
                                    item?.project?.banner ??
                                    item?.target_account?.avatar_media
                                      ?.preview_url ??
                                    item?.account?.avatar_media ??
                                    group_default
                              }
                              style={{
                                width: 60,
                                height: 60,
                                marginRight: '15px'
                              }}
                              isPopup
                              object={
                                item?.source_transaction === 'donate_comment' ||
                                item?.source_transaction === 'donate_post'
                                  ? item?.account
                                  : item?.source_transaction === 'donate' &&
                                    item?.target_account?.id === meInfo?.id
                                  ? item?.account
                                  : item?.course ??
                                    item?.project ??
                                    item?.target_account ??
                                    item?.account ??
                                    null
                              }
                            />
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <>
                                <div className={classes.ecointPayment}>
                                  <NameSocial
                                    isPopup
                                    name={
                                      item?.source_transaction ===
                                        'donate_comment' ||
                                      item?.source_transaction === 'donate_post'
                                        ? item?.account?.display_name
                                        : item?.source_transaction ===
                                            'donate' &&
                                          item?.target_account?.id ===
                                            meInfo?.id
                                        ? item?.account?.display_name
                                        : item.course?.title ??
                                          item.project?.title ??
                                          item?.target_account?.display_name ??
                                          item?.account?.display_name ??
                                          null
                                    }
                                    object={
                                      item?.source_transaction ===
                                        'donate_comment' ||
                                      item?.source_transaction === 'donate_post'
                                        ? item?.account
                                        : item?.source_transaction ===
                                            'donate' &&
                                          item?.target_account?.id ===
                                            meInfo?.id
                                        ? item?.account
                                        : item?.course ??
                                          item?.project ??
                                          item?.target_account ??
                                          item?.account ??
                                          null
                                    }
                                    typePopup={
                                      item?.course || item?.project
                                        ? 'payment'
                                        : ''
                                    }
                                    type={
                                      item?.course
                                        ? 'course'
                                        : item?.project
                                        ? 'grow'
                                        : 'feed'
                                    }
                                  />
                                  <Typography
                                    className={classes.titleEcoint}
                                    sx={{
                                      color:
                                        item.transaction_type === 'income'
                                          ? '#008000eb'
                                          : '#ff0000',
                                      marginLeft: 'auto',
                                      display: 'flex',
                                      alignItems: 'center'
                                    }}
                                  >
                                    {formatPrice(
                                      match.path === PATHS.PAYMENT
                                        ? item.ecoin_amount
                                        : item.amount,
                                      item.transaction_type
                                    )}
                                    {match.path === PATHS.PAYMENT ? (
                                      <SocialCutImage
                                        image={iconCoin}
                                        item={{
                                          positionX: 0,
                                          positionY: 3
                                        }}
                                        zoom={0.8}
                                        style={{
                                          height: '41px',
                                          width: '41px'
                                        }}
                                      />
                                    ) : (
                                      <Box sx={{ marginLeft: 0.5 }}>VNĐ</Box>
                                    )}
                                  </Typography>
                                </div>
                                <div>
                                  {renderSubtext(item)}
                                  <Typography>
                                    {handleTimeShow(item?.updated_at)}
                                  </Typography>
                                </div>
                              </>
                            }
                          />
                        </ListItem>
                        <Divider className={classes.deviderPayment} />
                      </>
                    </Box>
                  </React.Fragment>
                ))}
                <Grid container spacing={2}>
                  {total > 0 && (
                    <>
                      <Grid
                        xs={2}
                        sx={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          fontSize: 14,
                          marginTop: '2px'
                        }}
                        item
                      >
                        Tổng: {total}
                      </Grid>
                      <Grid
                        xs={10}
                        item
                        sx={{
                          display: 'flex',
                          justifyContent: 'flex-end',
                          alignItems: 'center',
                          gap: 1
                        }}
                      >
                        {total && rowsPerPage && (
                          <>
                            <Typography variant="body2">Đến trang: </Typography>
                            <Select
                              id="demo-simple-select"
                              labelId="demo-customized-select-label"
                              value={page}
                              onChange={event => {
                                handleChangePage(event, event.target.value);
                              }}
                              input={<BootstrapInput />}
                            >
                              {selectPage()}
                            </Select>
                          </>
                        )}
                        <TablePagination
                          rowsPerPageOptions={[5, 10, 25]}
                          component="div"
                          labelRowsPerPage="Số hàng mỗi trang:"
                          count={total}
                          rowsPerPage={rowsPerPage}
                          page={page}
                          onPageChange={handleChangePage}
                          onRowsPerPageChange={handleChangeRowsPerPage}
                        />
                      </Grid>
                    </>
                  )}
                </Grid>
              </>
            ) : (
              !loadingSearch &&
              !historyPayment.length && (
                <Box className={classes.itemHistory}>
                  <Typography className={classes.titleEcoint}>
                    Chưa có lịch sử thanh toán
                  </Typography>
                  <Typography className={classes.itemText}>
                    Khi bạn mua hàng, lịch sử thanh toán của bạn sẽ hiển thị tại
                    đây.
                  </Typography>
                </Box>
              )
            )}
          </>
        )}
      </Box>
    </Grid>
  );
};

export default HistoryPayment;
