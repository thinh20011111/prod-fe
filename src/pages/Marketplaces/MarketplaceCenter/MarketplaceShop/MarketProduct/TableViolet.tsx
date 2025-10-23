import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { buttonColor } from 'src/constants/styles';
import {
  getProductDetailRequest,
  resetProduct
} from 'src/store/action/socialProductAction';
import noProduct from 'src/assets/images/marketPlace/box.png';
import moment from 'moment';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
const useStyles = makeStyles((theme: any) => ({
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    wordBreak: 'break-word'
  },
  textAction: {
    '&.MuiTypography-root': {
      fontSize: '18px',
      fontWeight: '500',
      color: buttonColor.backgroundColor,
      cursor: 'pointer'
    }
  }
}));
interface Column {
  id: string;
  label: string;
  minWidth?: number;
  maxWidth?: number;
  align?: 'center' | 'right' | 'left';
  format?: (value: number) => string;
}

const columns: readonly Column[] = [
  {
    id: 'name',
    label: 'Tên sản phẩm',
    minWidth: 170,
    maxWidth: 300,
    align: 'center'
  },
  { id: 'time', label: 'Thời gian cập nhật', minWidth: 100, align: 'center' },
  {
    id: 'type',
    label: 'Loại vi phạm',
    minWidth: 170,
    align: 'center'
  },
  {
    id: 'reason',
    label: 'Lý do vi phạm',
    minWidth: 170,
    align: 'left'
  },
  {
    id: 'action',
    label: 'Thao tác',
    minWidth: 100,
    // maxWidth: 150,
    align: 'left'
  }
];
interface TableVioletProps {
  productList: any[];
  hasMore: any;
  loaderProduct: any;
  page_owner_id: any;
  setProductSelected: any;
  setTypeAction: any;
  setOpenDialogDelete: any;
}

const TableViolet: React.FC<TableVioletProps> = ({
  productList,
  hasMore,
  loaderProduct,
  page_owner_id,
  setProductSelected,
  setTypeAction,
  setOpenDialogDelete
}) => {
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  return (
    <TableContainer>
      <Table aria-label="violet table" stickyHeader>
        <TableHead>
          <TableRow>
            {columns.map(column => (
              <TableCell
                key={column.id}
                align={column.align}
                style={{ minWidth: column.minWidth, maxWidth: column.maxWidth }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {hasMore ? (
            Array.from(Array(5).keys())?.map((el, index) => (
              <TableRow key={index}>
                <TableCell colSpan={12}>{loaderProduct()}</TableCell>
              </TableRow>
            ))
          ) : productList?.length > 0 ? (
            productList.map(product => (
              <TableRow key={product?.id}>
                <TableCell
                  sx={{
                    maxWidth: '400px'
                  }}
                >
                  <Box display={'flex'} alignItems={'center'} gap={2}>
                    <img
                      src={
                        product?.product_image_attachments?.[0]?.attachment
                          ?.preview_url
                      }
                      alt="product"
                      style={{
                        width: '80px',
                        objectFit: 'contain',
                        borderRadius: '10px',
                        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: '14px'
                      }}
                      className={classes.lineClamp}
                    >
                      {product.title}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell align="center">
                  {moment(product?.updated_at).format('DD/MM/YYYY HH:mm')}
                </TableCell>
                <TableCell align="center">
                  {product?.report_violation?.report_category?.text}
                </TableCell>
                <TableCell align="left">
                  {product?.report_violation?.note_admin || product?.note_admin}
                </TableCell>
                <TableCell
                  align="left"
                  // className={
                  //   product?.product_variants?.length > 1
                  //     ? classes.nonBorder
                  //     : classes.borderCell
                  // }
                >
                  <IconButtonOptions
                    action={() => setProductSelected(product)}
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
                          id: 'update',
                          label: 'Cập nhật sản phẩm',
                          icon: 'fa-light fa-pen',
                          hidden: product?.status === 'pending' ? true : false,
                          action: () => {
                            if (product?.status !== 'pending') {
                              dispatch(resetProduct());
                              dispatch(
                                getProductDetailRequest(
                                  product?.id,
                                  'seller',
                                  page_owner_id
                                )
                              );
                              history.push(
                                `/marketplace/shop/edit_product?page_id=${page_owner_id}&id_product=${product?.id}`
                              );
                            }
                          }
                        },
                        // {
                        //   id: 'visibility',
                        //   label: 'Ẩn sản phẩm',
                        //   icon: 'fa-solid fa-eye-slash',
                        //   action: () => {
                        //     setTypeAction('hidden');
                        //     setOpenDialogDelete(true);
                        //   }
                        // },
                        {
                          id: 'delete',
                          label: 'Xóa',
                          icon: 'fa-light fa-trash',
                          action: () => {
                            setTypeAction('delete');
                            setOpenDialogDelete(true);
                          }
                        }
                      ]
                    ]}
                  />
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={10}>
                <Box className={classes.noProduct}>
                  <img src={noProduct} alt="noProduct" />
                  <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                    Không tìm thấy sản phẩm
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TableViolet;
