import {
  Box,
  CardMedia,
  Checkbox,
  Chip,
  ListItemText,
  PaginationItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { makeStyles, useTheme, withStyles } from '@mui/styles';
import React from 'react';
import { buttonColor, WebkitScrollbarRGB } from 'src/constants/styles';
import moneyReduction from 'src/assets/images/marketPlace/moneyReduction.png';
import percentageReduction from 'src/assets/images/marketPlace/percentageReduction.png';
import { handlePrice } from 'src/helpers/string';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import noProduct from 'src/assets/images/marketPlace/box.png';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import { useDispatch, useSelector } from 'react-redux';
import { resetProduct } from 'src/store/action/socialProductAction';
import { useHistory } from 'react-router-dom';
import moment from 'moment';
const useStyles = makeStyles((theme: any) => ({
  wrapTableContainer: {
    overflow: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' })
  },
  cellSticky: {
    // position: 'sticky',
    left: 0,
    zIndex: 1
  },
  wrapCheckbox: {
    padding: '0 12px 0 20px',
    display: 'flex',
    flexDirection: 'row-reverse',
    minWidth: '58px',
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
  },

  wideColumn: {
    minWidth: '120px' // Chỉnh độ rộng mong muốn của cột ở đây
  },
  borderCell: {
    '&.MuiTableCell-root': {
      borderBottom: theme.palette.border.light
    }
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
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  cellStickyRight: {
    position: 'sticky',
    right: 0,
    background: '#fff',
    padding: '6px !important',
    zIndex: 1,
    boxShadow: '-1px 2px 5px grey'
  },
  stickyBg: {
    backgroundColor:
      theme.palette.mode === 'dark'
        ? '#242526 !important'
        : '#f1f2f5 !important'
  }
}));
const StickyTableCell = withStyles(theme => ({
  head: {
    // width: '1000px',
    background: '#f1f2f5',
    color: '#fff',
    left: 0,
    top: 0,
    position: 'sticky',
    padding: '6px !important',
    zIndex: 3
  },
  body: {
    padding: '6px !important',
    backgroundColor: '#fff',
    zIndex: '2 !important' as any,
    left: 0,
    position: 'sticky',
    width: 'fit-content(20em)'
  }
}))(TableCell);
interface TableVoucher {
  total: number;
  isLoading: boolean;
  loaderProduct: any;
  data: any[];
  handleChangeRowsPerPage: (event: any) => void;
  handleChangePage: (event: any, value: any) => void;
  setOpenDialogConfirmDelete: React.Dispatch<any>;
  setIsMultipleSelected: React.Dispatch<React.SetStateAction<boolean>>;
  setVoucherSelected: React.Dispatch<any>;
  setOpenDialogDeleteVoucher: React.Dispatch<any>;
  page: number;
  limit: number;
  setListProductSelected: React.Dispatch<any>;
  listProductSelected: any;
}

const TableVoucher: React.FC<TableVoucher> = ({
  isLoading,
  total,
  loaderProduct,
  data,
  handleChangeRowsPerPage,
  handleChangePage,
  setOpenDialogConfirmDelete,
  setOpenDialogDeleteVoucher,
  setVoucherSelected,
  setIsMultipleSelected,
  limit,
  page,
  listProductSelected,
  setListProductSelected
}) => {
  const classes = useStyles();
  const theme: any = useTheme();
  const history = useHistory();
  const dispatch = useDispatch();
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  return (
    <Box sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer className={classes.wrapTableContainer}>
        <Table aria-label="simple table">
          <TableHead>
            <TableRow>
              {columns.map(column => {
                if (column.id === 'code') {
                  return (
                    <StickyTableCell className={classes.stickyBg}>
                      <TableCell>
                        <Box className={classes.wrapCheckbox}>
                          <Checkbox
                            inputProps={{ 'aria-label': 'controlled' }}
                            className={classes.checkBox}
                            indeterminate={
                              listProductSelected?.length > 0 &&
                              limit > listProductSelected?.length
                            }
                            checked={
                              limit === listProductSelected?.length && limit > 0
                            }
                            onChange={() => {
                              if (limit === listProductSelected?.length) {
                                setListProductSelected(() => []);
                              } else {
                                setListProductSelected(() => data);
                              }
                            }}
                          />
                        </Box>
                      </TableCell>
                      <TableCell
                        key={column.id}
                        align={column.align}
                        className={classes.stickyBg}
                        style={{
                          minWidth: column.minWidth
                        }}
                      >
                        {column.label}
                      </TableCell>
                    </StickyTableCell>
                  );
                } else {
                  return (
                    <TableCell
                      key={column.id}
                      align={column.align}
                      style={{
                        minWidth: column.minWidth
                      }}
                      className={`${
                        column.id === 'action' && classes.cellStickyRight
                      } ${classes.stickyBg}`}
                    >
                      {column.label}
                    </TableCell>
                  );
                }
              })}
            </TableRow>
          </TableHead>
          {isLoading ? (
            Array.from(Array(5).keys())?.map((el, index) => (
              <TableRow key={index}>
                <TableCell colSpan={12}>{loaderProduct()}</TableCell>
              </TableRow>
            ))
          ) : data?.length ? (
            <TableBody>
              {data?.map(voucher => {
                return (
                  <TableRow key={voucher?.id}>
                    <StickyTableCell
                      className={`${classes.borderCell} ${classes.cellSticky} ${classes.stickyBg}`}
                    >
                      <TableCell>
                        <Box className={classes.wrapCheckbox}>
                          <Checkbox
                            inputProps={{ 'aria-label': 'controlled' }}
                            className={classes.checkBox}
                            checked={
                              !!listProductSelected.find(
                                item => item?.id === voucher?.id
                              )
                            }
                            onChange={e => {
                              if (e.target.checked) {
                                setListProductSelected(prev => [
                                  ...prev,
                                  voucher
                                ]);
                              } else {
                                setListProductSelected(prev =>
                                  prev.filter(item => item?.id !== voucher.id)
                                );
                              }
                            }}
                          />
                        </Box>
                      </TableCell>
                      <TableCell component="th" scope="row">
                        <Box className={classes.wrapCard}>
                          <CardMedia
                            sx={{
                              width: '60px',
                              height: '60px'
                            }}
                            component="img"
                            src={
                              voucher.discount_type === 'fix_amount'
                                ? moneyReduction
                                : percentageReduction
                            }
                            alt="voucher"
                          />
                          <ListItemText
                            sx={{ marginLeft: '10px !important' }}
                            primary={
                              <Typography
                                className={classes.lineClamp}
                                sx={{
                                  fontSize: '14px !important'
                                }}
                              >
                                {voucher?.title}
                              </Typography>
                            }
                            secondary={
                              <Typography fontSize={13}>
                                Mã voucher:{' '}
                                <span
                                  style={{
                                    color: '#ee4d2d',
                                    fontWeight: 500
                                  }}
                                >
                                  {voucher?.code.toUpperCase()}
                                </span>
                              </Typography>
                            }
                          />
                        </Box>
                      </TableCell>
                    </StickyTableCell>

                    <TableCell
                      sx={{
                        '&.MuiTableCell-root': {
                          borderBottom: theme.palette.border.light
                        }
                      }}
                      className={classes.wideColumn}
                    >
                      <Typography fontSize={14}>
                        {voucher.voucher_type === 'shop_voucher'
                          ? 'Mã giảm giá toàn Shop'
                          : 'Mã giảm giá trên sản phẩm'}
                      </Typography>
                    </TableCell>

                    <TableCell
                      align="left"
                      sx={{
                        '&.MuiTableCell-root': {
                          borderBottom: theme.palette.border.light
                        }
                      }}
                      className={classes.wideColumn}
                    >
                      <Typography>
                        {voucher.applicable_products === 'all_products'
                          ? 'Tất cả sản phẩm'
                          : `Tổng cộng ${
                              voucher.products?.length || 0
                            } sản phẩm`}
                      </Typography>
                    </TableCell>

                    <TableCell
                      align="left"
                      sx={{
                        '&.MuiTableCell-root': {
                          borderBottom: theme.palette.border.light
                        }
                      }}
                      className={classes.wideColumn}
                    >
                      <Typography>Tất cả người mua</Typography>
                    </TableCell>

                    <TableCell
                      sx={{
                        textAlign: 'left',
                        '&.MuiTableCell-root': {
                          borderBottom: theme.palette.border.light
                        }
                      }}
                      className={classes.wideColumn}
                    >
                      <Typography>
                        {voucher.discount_type === 'fix_amount'
                          ? handlePrice(voucher.amount)
                          : `${voucher.amount}%GIẢM`}
                      </Typography>
                    </TableCell>

                    <TableCell
                      sx={{
                        textAlign: 'center',
                        '&.MuiTableCell-root': {
                          borderBottom: theme.palette.border.light
                        }
                      }}
                      className={classes.wideColumn}
                    >
                      <Typography>{voucher.usage_quantity}</Typography>
                    </TableCell>

                    <TableCell
                      sx={{
                        textAlign: 'center',
                        '&.MuiTableCell-root': {
                          borderBottom: theme.palette.border.light
                        }
                      }}
                      className={classes.wideColumn}
                    >
                      <Typography>{voucher.used_count}</Typography>
                    </TableCell>

                    <TableCell
                      sx={{
                        textAlign: 'center',
                        '&.MuiTableCell-root': {
                          borderBottom: theme.palette.border.light
                        }
                      }}
                      className={classes.wideColumn}
                    >
                      <Chip
                        color={
                          voucher.status === 'now'
                            ? 'success'
                            : voucher.status === 'past'
                            ? 'error'
                            : 'warning'
                        }
                        label={
                          voucher.status === 'now'
                            ? 'Đang diễn ra'
                            : voucher.status === 'past'
                            ? 'Đã kết thúc'
                            : 'Sắp diễn ra'
                        }
                      />
                    </TableCell>

                    <TableCell
                      align="center"
                      className={`${classes.borderCell} ${classes.cellStickyRight} ${classes.stickyBg}`}
                    >
                      <IconButtonOptions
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
                        style={{ margin: '0px 0px 0px 7px' }}
                        options={[
                          [
                            {
                              id: 'view',
                              label: 'Xem chi tiết',
                              icon: 'fa-light fa-eye',
                              action: () => {
                                history.push(
                                  `/marketplace/shop/vouchers/${voucher?.id}?page_id=${productOwner?.page_owner_id}&view=true`
                                );
                              },
                              hidden:
                                voucher.status !== 'now' &&
                                voucher.status !== 'past'
                            },
                            {
                              id: 'update',
                              label: 'Cập nhật',
                              icon: 'fa-light fa-pen',
                              action: () => {
                                dispatch(resetProduct());
                                history.push(
                                  `/marketplace/shop/vouchers/${voucher?.id}?page_id=${productOwner?.page_owner_id}`
                                );
                              },
                              hidden: voucher.status !== 'upcoming'
                            },
                            {
                              id: 'end',
                              label: 'Kết thúc',
                              icon: 'fa-regular fa-hourglass-end',
                              action: () => {
                                setVoucherSelected(voucher);
                                setOpenDialogConfirmDelete(true);
                                setIsMultipleSelected(false);
                              },
                              hidden: voucher.status !== 'now'
                            },
                            {
                              id: 'delete',
                              label: 'Xoá',
                              icon: 'fa-light fa-trash',
                              action: () => {
                                setVoucherSelected(voucher);
                                setOpenDialogDeleteVoucher(true);
                                setIsMultipleSelected(false);
                              },
                              hidden: voucher.status !== 'upcoming'
                            }
                          ]
                        ]}
                        disablePortal={false}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          ) : (
            <TableRow>
              <TableCell colSpan={9}>
                <Box className={classes.noProduct}>
                  <img src={noProduct} alt="noProduct" />
                  <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                    Không có Mã giảm giá nào
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          )}
        </Table>
      </TableContainer>
      <SocialPagination
        count={Math.ceil(total / limit)}
        page={page}
        rowsPerPage={limit}
        onChangeRowsPerPage={handleChangeRowsPerPage}
        onChange={handleChangePage}
        renderItem={item => <PaginationItem {...item} />}
      />
    </Box>
  );
};

export default TableVoucher;

interface Column {
  id: string;
  label: string;
  minWidth?: number;
  align?: 'center' | 'right' | 'left';
}

const columns: readonly Column[] = [
  { id: 'code', label: 'Mã voucher', minWidth: 170 },
  { id: 'type', label: 'Loại mã', minWidth: 170 },
  {
    id: 'product',
    label: 'Sản phẩm áp dụng',
    minWidth: 170,
    align: 'left'
  },
  {
    id: 'scope',
    label: 'Người mua mục tiêu',
    minWidth: 170,
    align: 'left'
  },
  {
    id: 'price',
    label: 'Giá',
    minWidth: 100,
    align: 'left'
  },

  {
    id: 'total',
    label: 'Tổng lượt sử dụng tối đa',
    minWidth: 120,
    align: 'center'
  },
  {
    id: 'used',
    label: 'Đã dùng',
    minWidth: 170,
    align: 'center'
  },
  {
    id: 'status',
    label: 'Trạng thái',
    minWidth: 170,
    align: 'center'
  },
  {
    id: 'action',
    label: 'Thao tác',
    minWidth: 120,
    align: 'center'
  }
];
