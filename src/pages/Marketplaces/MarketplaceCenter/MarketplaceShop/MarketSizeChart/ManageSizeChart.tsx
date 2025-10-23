import {
  Box,
  Collapse,
  Divider,
  IconButton,
  PaginationItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import queryString from 'querystring';
import Button from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';

import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { isEqual } from 'lodash';
import React from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import {
  deleteSizeChartApi,
  getListSizeChartOfPageApi
} from 'src/apis/socialMarketplace.api';
import noProduct from 'src/assets/images/marketPlace/box.png';
import {
  convertObjectValuesToString,
  removeEmptyFields,
  toNumberOrDefault
} from 'src/common/dataConversion';
import { convertISO8086toLDate } from 'src/common/string';
import InputText from 'src/components/Input/SocialInput/InputText';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import CustomizedSnackBars from 'src/components/Snackbar/SnackbarSocial';
import { WebkitScrollbarRGB } from 'src/constants/styles';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: '100%',
    margin: '16px 0 0',
    padding: '20px',
    borderRadius: '10px',
    backgroundColor: theme.palette.background.primary
  },
  textTabMenu: {
    fontSize: '15px !important',
    fontWeight: '500 !important'
  },
  searchNameSize: {
    margin: '24px 0 '
  },
  tableContainer: {
    maxHeight: 650,
    overflow: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' })
  },
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  textEditDelete: {
    cursor: 'pointer',
    fontSize: '14px !important',
    color: '#2673dd'
  },
  wrapperSearch: {
    display: 'flex',
    alignItems: 'center',
    gap: 5
  }
}));

export default function ManageSizeChart(props) {
  const { loaderProduct, pageId } = props;

  const theme: any = useTheme();
  const classes = useStyles();
  const history = useHistory();

  const [loadingDelete, setLoadingDelete] = React.useState(false);
  const [sizeChartList, setSizeChartList] = React.useState<any>(null);
  const [openConfirm, setOpenConfirm] = React.useState(false);
  const [sizeChartSelected, setSizeChartSelected] = React.useState<any>({});
  const [valueSearch, setValueSearch] = React.useState('');

  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const useQuery = () => {
    return new URLSearchParams(useLocation().search);
  };
  const queryUrl = useQuery();
  const initPage: any = queryUrl.get('page');
  const initLimit: any = queryUrl.get('limit');

  const [isLoading, setIsLoading] = React.useState(false);
  const [pagination, setPagination] = React.useState({
    page_id: pageId,
    page: toNumberOrDefault(initPage, 1),
    limit: toNumberOrDefault(initLimit, 5),
    q: ''
    // status: queryUrl.get('status') || 'shirt'
  });

  const getListSizeChartOfPage = async params => {
    setIsLoading(true);
    try {
      const newParams = {
        ...params,
        offset: params.limit * (params.page - 1),
        q: params?.q || null
      };
      if (!pageId || pageId.length <= 0) return;
      const res = await getListSizeChartOfPageApi(newParams);
      if (res.status === 200) {
        setSizeChartList(res.data);
      }
    } catch (error: any) {
      console.log(error?.response?.data?.error);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    const queryParams = queryString.parse(
      history.location.search.replace('?', '')
    );

    const newQueryParams = { ...queryParams, ...pagination };
    const filterQueryParams = removeEmptyFields(newQueryParams);

    const queryUrl = '?' + queryString.stringify(filterQueryParams);

    const newPagination = convertObjectValuesToString(pagination);

    if (!isEqual(queryParams, newPagination)) {
      history.push(queryUrl);
    }

    getListSizeChartOfPage({ ...pagination, page_id: pageId });
  }, [pagination, pageId]);

  React.useEffect(() => {
    const queryParams = queryString.parse(
      history.location.search.replace('?', '')
    );
    const newPagination = convertObjectValuesToString(pagination);
    if (!isEqual(queryParams, newPagination)) {
      setPagination(prev => ({
        ...prev,
        page: toNumberOrDefault(initPage, 1),
        limit: toNumberOrDefault(initLimit, 5)
      }));
    }
  }, [useLocation().search]);

  // let listMenuFlashSale = [
  //   { text: `Áo`, id: 'shirt' },
  //   { text: 'Quần', id: 'trousers' }
  // ];
  // const handleChangeKeyTab = (event, newValue) => {
  //   const newKeyValue = listMenuFlashSale[newValue].id;
  //   setPagination({
  //     ...pagination,
  //     status: newKeyValue
  //   });
  // };

  // const renderFilterStatus = () => {
  //   return (
  //     <TabSocial
  //       value={pagination.status}
  //       style={{
  //         borderBottom: '3px solid #1876f2',
  //         width: '8%'
  //       }}
  //       listTabs={listMenuFlashSale?.map((el: any) => ({
  //         ...el,
  //         text: (
  //           <Typography
  //             color={`${pagination.status === el.id ? '#1876f2' : '#65676B'}`}
  //             className={classes.textTabMenu}
  //           >
  //             {el.text}
  //           </Typography>
  //         )
  //       }))}
  //       styleTab={{
  //         width: '8%',
  //         marginRight: 0
  //       }}
  //       handleChange={handleChangeKeyTab}
  //     />
  //   );
  // };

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

  const handleDeleteSizeChart = async () => {
    try {
      if (!sizeChartSelected.id) return;
      const res = await deleteSizeChartApi(sizeChartSelected.id);
      if (res.status === 200) {
        getListSizeChartOfPage({ ...pagination });
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Xoá Bảng quy đổi thất bại'
      });
      setOpenSnackbar(true);
    } finally {
      setOpenConfirm(false);
      setLoadingDelete(false);
    }
  };

  const handleDisplayUnit = item => {
    return !['Size (EU)', 'Size (UK)', 'Size (US)', 'Size (Quốc Tế)'].includes(
      item.title
    )
      ? `(${item.measurements_unit})`
      : '';
  };

  function Row(props) {
    const { sizeChart } = props;

    const headerTitleOfTable =
      sizeChart.size_chart_informations[0]?.informations.map(item => ({
        id: item.id,
        title: item.title,
        measurements_unit: sizeChart.measurements_unit
      }));

    const [open, setOpen] = React.useState(false);

    return (
      <React.Fragment>
        <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
          <TableCell>
            <IconButton
              aria-label="expand row"
              size="small"
              onClick={() => setOpen(!open)}
            >
              {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
            </IconButton>
          </TableCell>
          <TableCell component="th" scope="row">
            {sizeChart.title}
          </TableCell>
          <TableCell component="th" scope="row">
            {sizeChart.id}
          </TableCell>
          <TableCell component="th" scope="row">
            {sizeChart.products?.length || 0}
          </TableCell>
          <TableCell component="th" scope="row">
            {convertISO8086toLDate(sizeChart.update_at)}
          </TableCell>
          <TableCell sx={{ display: 'flex' }} component="th" scope="row">
            <Typography
              onClick={() =>
                history.push(
                  `/marketplace/shop/size_chart/${sizeChart.id}?page_id=${pageId}&size_chart_category_id=${sizeChart?.size_chart_category?.id}`
                )
              }
              className={classes.textEditDelete}
              mr={2}
            >
              Chỉnh sửa
            </Typography>
            <Typography
              className={classes.textEditDelete}
              onClick={() => {
                setOpenConfirm(true);
                setSizeChartSelected(sizeChart);
              }}
            >
              Xoá
            </Typography>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
            <Collapse in={open} timeout="auto" unmountOnExit>
              <Box sx={{ p: 1, borderRadius: 1, border: '1px solid #ccc' }}>
                <Table size="small" aria-label="collapsible table">
                  <TableHead>
                    <TableRow>
                      {headerTitleOfTable.length > 0 &&
                        headerTitleOfTable.map(item => (
                          <TableCell key={item.id}>
                            {item.title} {handleDisplayUnit(item)}
                          </TableCell>
                        ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {sizeChart.size_chart_informations.map(item => (
                      <TableRow>
                        {item.informations.map(item => (
                          <TableCell key={item.id}>{item.value}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </Collapse>
          </TableCell>
        </TableRow>
      </React.Fragment>
    );
  }

  return (
    <>
      <Typography fontWeight="600" fontSize="28px" mt={2}>
        Quản lý Bảng quy đổi kích cỡ
      </Typography>

      <Box className={classes.root}>
        <Typography fontWeight="500" fontSize="18px">
          Tổng quan về Bảng quy đổi kích cỡ được thiết lập cho các sản phẩm của
          Shop.
        </Typography>
        <Button
          solid
          style={{
            fontSize: 14,
            margin: '20px 0',
            width: '250px',
            color: '#e4e6eb'
          }}
          icon={<i className="fa-light fa-plus"></i>}
          label="Tạo Bảng quy đổi kích cỡ mới"
          action={() =>
            history.push(
              `/marketplace/shop/size_chart/create?page_id=${pageId}`
            )
          }
        />
        {/* {renderFilterStatus()} */}
        <Divider />
        <Box className={classes.searchNameSize}>
          <Typography m="16px 0 10px" fontSize={14} fontWeight={500}>
            Tên Bảng quy đổi kích cỡ
          </Typography>
          <Box className={classes.wrapperSearch}>
            <InputText
              value={valueSearch}
              action={e => setValueSearch(e)}
              style={{ width: '400px', marginRight: '10px' }}
              placeholder="Nhập tên bảng quy đổi..."
            />
            <ButtonInherit
              label="Cài đặt lại"
              action={() => {
                setValueSearch('');
                setPagination({
                  ...pagination,
                  page: 1,
                  q: ''
                });
              }}
            />
            <ButtonInherit
              label="Tìm kiếm"
              action={() => {
                setPagination(prev => ({
                  ...prev,
                  page: 1,
                  q: valueSearch
                }));
              }}
            />
          </Box>
        </Box>

        <TableContainer className={classes.tableContainer}>
          <Table aria-label="collapsible table" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell />
                <TableCell>Tên Bảng quy đổi</TableCell>
                <TableCell>Mã Bảng quy đổi</TableCell>
                <TableCell>Sản phẩm đã liên kết</TableCell>
                <TableCell>Thời gian cập nhật</TableCell>
                <TableCell>Thao tác</TableCell>
              </TableRow>
            </TableHead>
            {isLoading ? (
              Array.from(Array(5).keys()).map((el, idx) => (
                <TableRow key={idx}>
                  <TableCell colSpan={12}>{loaderProduct()}</TableCell>
                </TableRow>
              ))
            ) : sizeChartList?.data.length > 0 ? (
              <TableBody>
                {sizeChartList.data.map(sizeChart => (
                  <Row key={sizeChart.id} sizeChart={sizeChart} />
                ))}
              </TableBody>
            ) : (
              <TableRow>
                <TableCell colSpan={12}>
                  <Box className={classes.noProduct}>
                    <img src={noProduct} alt="noProduct" />
                    <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                      Không có Bảng quy đổi nào
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </Table>
          <SocialPagination
            count={Math.ceil(sizeChartList?.meta?.total / pagination.limit)}
            page={pagination.page}
            rowsPerPage={pagination.limit}
            onChangeRowsPerPage={handleChangeRowsPerPage}
            onChange={handleChangePage}
            renderItem={item => <PaginationItem {...item} />}
          />
        </TableContainer>
      </Box>

      {openConfirm && (
        <DialogConfirm
          loading={loadingDelete}
          setLoading={setLoadingDelete}
          open={openConfirm}
          handleClose={() => setOpenConfirm(false)}
          title="Xác nhận xóa vĩnh viễn?"
          text='Khi nhấn "Xác nhận", Bảng quy đổi kích cỡ này sẽ bị xóa vĩnh viễn.'
          labelButton="Xác nhận"
          action={() => {
            handleDeleteSizeChart();
          }}
        />
      )}

      <CustomizedSnackBars
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </>
  );
}
