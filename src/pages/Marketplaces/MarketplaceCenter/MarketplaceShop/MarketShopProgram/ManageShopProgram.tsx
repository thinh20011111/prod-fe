import { DateRangePicker } from '@mui/lab';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import {
  Avatar,
  AvatarGroup,
  Box,
  Chip,
  Divider,
  Grid,
  PaginationItem,
  Stack,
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
import { isEqual } from 'lodash';
import moment from 'moment';
import queryString from 'querystring';
import * as React from 'react';
import { useDispatch } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import {
  deleteShopProgramApi,
  getListShopProgramApi
} from 'src/apis/socialMarketplace.api';
import {
  convertObjectValuesToString,
  removeEmptyFields,
  toNumberOrDefault,
  validateDateFormat
} from 'src/common/dataConversion';
import Button from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import TabSocial from 'src/components/Tabs/TabSocial';
import { buttonColor, WebkitScrollbarRGB } from 'src/constants/styles';
import noProduct from 'src/assets/images/marketPlace/box.png';

const useStyles = makeStyles((theme: any) => ({
  wrapInfoImportant: {
    width: '100%',
    margin: '16px 0 0',
    padding: '20px',
    borderRadius: '10px'
  },
  textDate: {
    color: '#999',
    fontSize: 14,
    fontWeight: 400,
    marginLeft: 10
  },
  cursorPointer: {
    cursor: 'pointer'
  },
  timeSlot: {
    display: 'flex',
    margin: '26px 0',
    alignItems: 'center'
  },
  wrapTableContainer: {
    maxHeight: 650,
    overflow: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' })
  },
  cellSticky: {
    position: 'sticky',
    left: 0,
    zIndex: 1,
    backgroundColor: 'transparent'
  },
  wideColumn: {
    width: '120px'
  },
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  textAction: {
    fontSize: '14px !important',
    cursor: 'pointer',
    color: buttonColor.backgroundColor
  },
  titleFlasSale: {
    color: theme.palette.mode === 'dark' ? '#fff' : '#333'
  },
  subTitleFlasSale: {
    color: '#999',
    fontSize: '12px !important'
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
  moreImg: {
    position: 'relative',
    width: '30px',
    height: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    '&::after': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'black',
      opacity: '0.5'
    }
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
const listMenuCampaignShop = [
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
export default function ManageShopProgram(props: any) {
  const { loaderProduct, pageId } = props;
  const classes = useStyles();
  const history = useHistory();
  const theme: any = useTheme();
  const dispatch = useDispatch();
  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }

  let query = useQuery();
  const initKeyword: any = query.get('q');
  const initPage: any = query.get('page');
  const initLimit: any = query.get('limit');
  const initStartDate: any = query.get('start_date');
  const initDueDate: any = query.get('due_date');
  const initStatus = query.get('status');
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [isOpenDialogDelete, setIsOpenDialogDelete] = React.useState(false);
  const [idProgramSelected, setIdProgramSelected] = React.useState<any>();
  const [isLoading, setIsLoading] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [dateRange, setDateRange] = React.useState<any>([
    moment(initStartDate, 'DD-MM-YYYY', true).isValid()
      ? moment(initStartDate, 'DD-MM-YYYY').toDate()
      : null,
    moment(initDueDate, 'DD-MM-YYYY', true).isValid()
      ? moment(initDueDate, 'DD-MM-YYYY').toDate()
      : null
  ]);

  const [valueInput, setValueInput] = React.useState<string>(initKeyword || '');
  const [listProgramShop, setListProgramShop] = React.useState<any>({});
  const [pagination, setPagination] = React.useState<any>({
    page_id: pageId,
    page: toNumberOrDefault(initPage, 1),
    limit: toNumberOrDefault(initLimit, 5),
    start_date: validateDateFormat(initStartDate),
    due_date: validateDateFormat(initDueDate),
    status: initStatus || 'all',
    q: initKeyword || ''
  });

  const handleChangeKeyTab = (
    event: React.ChangeEvent<{}>,
    newValue: number
  ) => {
    const newKeyValue = listMenuCampaignShop[newValue].id;
    setPagination({
      ...pagination,
      status: newKeyValue,
      page: 1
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
          : null,
        q: valueInput ? valueInput : ''
      });
    } else {
      setPagination({
        ...pagination,
        page: 1,
        q: valueInput ? valueInput : ''
      });
    }
  };

  const handleReset = () => {
    setDateRange([null, null]);
    setValueInput('');
    setPagination({
      ...pagination,
      page: 1,
      start_date: null,
      due_date: null,
      q: ''
    });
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
  const renderFilterStatus = () => {
    return (
      <TabSocial
        value={pagination.status}
        style={{
          borderBottom: `3px solid ${buttonColor.backgroundColor}`,
          width: '14%'
        }}
        listTabs={listMenuCampaignShop?.map((el: any) => ({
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

  const getListShopProgram = async (params: any) => {
    const { page, status, ..._params } = params;
    const newParams = {
      ..._params,
      offset: params.limit * (params.page - 1),
      status: params.status === 'all' ? null : params.status,
      campaign_type: 'shop_campaign',
      q: params.q ? params.q : null
    };

    try {
      setIsLoading(true);
      const response = await getListShopProgramApi(newParams);
      if (response.status === 200) {
        setListProgramShop(() => response.data);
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

  const generateNewQueryUrl = () => {
    const queryParams = queryString.parse(
      history.location.search.replace('?', '')
    );
    const newQueryParams = { ...queryParams, ...pagination, page_id: pageId };
    const _newQueryParams = removeEmptyFields(newQueryParams);
    if (!_newQueryParams?.page_id) return undefined;
    const queryUrl = '?' + queryString.stringify(_newQueryParams);
    const newPagination = convertObjectValuesToString(_newQueryParams);
    return !isEqual(queryParams, newPagination) ? queryUrl : undefined;
  };

  const handleDeleteShopProgram = async () => {
    try {
      const res = await deleteShopProgramApi(idProgramSelected);
      if (res.status === 200) {
        getListShopProgram({ ...pagination, page_id: pageId });
        setNoti({
          code: 200,
          message: 'Xóa Chương trình thành công'
        });
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error.response?.data?.error || 'Xóa Chương trình thất bại'
      });
    } finally {
      setOpenSnackbar(true);
      setIsOpenDialogDelete(false);
    }
  };
  //code cũ hiển thị img sản phẩm
  // const renderAvatarGroup = program => {
  //   const listImageProduct = program?.campaign_products?.map(proVar => ({
  //     title: proVar.title,
  //     src:
  //       proVar.product?.product_image_attachments?.[0]?.attachment
  //         ?.preview_url ||
  //       proVar.product?.product_image_attachments?.[0]?.attachment?.url
  //   }));
  //   return listImageProduct?.length ? (
  //     <AvatarGroup sx={{ justifyContent: 'flex-end' }} max={4}>
  //       {listImageProduct?.map((image, idx) => (
  //         <Avatar key={idx} alt={image.title} src={image.src} />
  //       ))}
  //     </AvatarGroup>
  //   ) : (
  //     <Typography fontSize={14}>Chưa có sản phẩm nào</Typography>
  //   );
  // };

  const renderAvatarGroup = program => {
    return (
      <>
        {program?.total_product_quantity ? (
          <Typography fontSize={14}>
            {program?.total_product_quantity}
          </Typography>
        ) : (
          <Typography fontSize={14}>Chưa có sản phẩm nào</Typography>
        )}
      </>
    );
  };

  const renderAction = (status, id) => (
    <Box display={'flex'} flexDirection={'column'} alignItems={'flex-start'}>
      <Typography
        className={classes.textAction}
        onClick={() =>
          history.push(`/marketplace/shop/shop_program/${id}?page_id=${pageId}`)
        }
      >
        {status === 'upcoming' ? 'Chỉnh sửa' : 'Chi tiết'}
      </Typography>
      {status === 'upcoming' && (
        <Typography
          className={classes.textAction}
          onClick={() => {
            setIdProgramSelected(id);
            setIsOpenDialogDelete(true);
          }}
        >
          Xóa
        </Typography>
      )}
    </Box>
  );

  React.useEffect(() => {
    const queryUrl = generateNewQueryUrl();
    if (!!queryUrl) {
      history.push(queryUrl);
    }

    getListShopProgram({ ...pagination, page_id: pageId });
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
        status: initStatus || 'all',
        q: initKeyword || ''
      }));
      setDateRange([
        moment(initStartDate, 'DD-MM-YYYY', true).isValid()
          ? moment(initStartDate, 'DD-MM-YYYY').toDate()
          : null,
        moment(initDueDate, 'DD-MM-YYYY', true).isValid()
          ? moment(initDueDate, 'DD-MM-YYYY').toDate()
          : null
      ]);
      setValueInput(initKeyword || '');
    }
  }, [useLocation().search]);

  return (
    <Box>
      <Typography
        fontSize={28}
        fontWeight={600}
        sx={{ mb: '30px', mt: '12px' }}
      >
        Chương Trình Của Shop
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
            sx={{ color: '#2673dd', fontSize: 14, cursor: 'pointer' }}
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
          backgroundColor: theme.palette.background.primary,
          padding: '10px 30px'
        }}
      >
        <Stack direction="row" justifyContent="space-between">
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography fontSize={18} fontWeight={500} gutterBottom>
              Danh sách chương trình
            </Typography>
            <Typography fontSize={14} color="#999" gutterBottom>
              Hãy bắt đầu tạo Chương Trình Khuyến Mãi cho riêng Shop của bạn
              trên Emso! Bấm vào đây để được hướng dẫn chi tiết.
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
            label="Tạo"
            style={{ width: '82px', height: '40px' }}
            action={() => {
              history.push(
                `/marketplace/shop/shop_program/create?page_id=${pageId}`
              );
            }}
          />
        </Stack>

        {renderFilterStatus()}
        <Divider />

        <Box
          display={'flex'}
          alignItems={'stretch'}
          justifyContent={'space-between'}
        >
          <Box display={'flex'} alignItems={'center'} marginY={'26px'}>
            <Typography fontSize={14} pr={2}>
              Tìm kiếm
            </Typography>
            <TextField
              size="small"
              placeholder="Tên chương trình"
              sx={{
                marginLeft: '-1px',

                '& .MuiOutlinedInput-root': {
                  borderRadius: '4px !important',
                  '& fieldset': {
                    borderColor: theme.palette.mode === 'dark' ? '#fff' : '#ccc'
                  },
                  '&.Mui-focused fieldset': {
                    borderColor:
                      theme.palette.mode === 'dark' ? '#ccc' : '#333',
                    borderWidth: '1px'
                  }
                }
              }}
              value={valueInput}
              onChange={event => setValueInput(event.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  setPagination({
                    ...pagination,
                    page: 1,
                    q: valueInput ? valueInput : ''
                  });
                }
              }}
            />
          </Box>
          <Box className={classes.timeSlot}>
            <Typography fontSize={14} pr={2}>
              Thời gian khuyến mãi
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
              <ButtonInherit label="Lưu" action={handleSubmit} />
              <ButtonInherit label="Xóa" action={handleReset} />
            </Box>
          </Box>
        </Box>

        <Box className={classes.wrapTableContainer}>
          <TableContainer
            sx={{ width: '100%', maxHeight: 540, overflowX: 'auto' }}
          >
            <Table aria-label="simple table" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell align="left">Tên chương trình</TableCell>
                  <TableCell align="left">Số lượng</TableCell>
                  <TableCell align="left">Trạng thái</TableCell>
                  <TableCell align="left">Thời Gian</TableCell>
                  <TableCell align="left">Thao tác</TableCell>
                </TableRow>
              </TableHead>
              {isLoading ? (
                Array.from(Array(5).keys())?.map((el, index) => (
                  <TableRow key={index}>
                    <TableCell colSpan={12}>{loaderProduct()}</TableCell>
                  </TableRow>
                ))
              ) : listProgramShop?.meta?.total > 0 ? (
                <TableBody>
                  {listProgramShop.data.map((program: any, idxPro) => {
                    return (
                      <TableRow>
                        <TableCell>
                          <Typography fontSize={14}>{program.title}</Typography>
                        </TableCell>
                        <TableCell>{renderAvatarGroup(program)}</TableCell>
                        <TableCell>
                          <Chip
                            label={
                              program.status === 'upcoming'
                                ? 'Sắp diễn ra'
                                : program.status === 'now'
                                ? 'Đang diễn ra'
                                : 'Đã kết thúc'
                            }
                            color={
                              program.status === 'upcoming'
                                ? 'primary'
                                : program.status === 'now'
                                ? 'warning'
                                : 'error'
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <Typography fontSize={14}>{`${moment(
                            program.start_date
                          ).format('HH:mm DD-MM-YYYY')} -`}</Typography>
                          <Typography fontSize={14}>{`${moment(
                            program.due_date
                          ).format('HH:mm DD-MM-YYYY')}`}</Typography>
                        </TableCell>
                        <TableCell>
                          {renderAction(program.status, program.id)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              ) : (
                <TableRow>
                  <TableCell colSpan={10}>
                    <Box className={classes.noProduct}>
                      <img src={noProduct} alt="noProduct" />
                      <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                        Không có Chương trình nào của Shop
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </Table>
            <SocialPagination
              count={Math.ceil(
                (listProgramShop?.meta?.total || 0) / pagination.limit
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
        open={isOpenDialogDelete}
        handleClose={() => setIsOpenDialogDelete(false)}
        action={handleDeleteShopProgram}
        title="Xóa chương trình của Shop"
        text={`Bạn chắc chắn muốn xóa chương trình này?`}
        labelButton="Xóa"
      />

      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </Box>
  );
}
