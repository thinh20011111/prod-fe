import DeleteIcon from '@mui/icons-material/Delete';
import {
  Box,
  CardMedia,
  IconButton,
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import ButtonCustom from 'src/components/Button/Button';
import { convertMoneyToVietnameseDongString } from 'src/helpers/string';

const useStyles = makeStyles((theme: any) => ({
  rootDiv: { width: '100%' },
  wrapRow: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '-6px'
  },
  tableContainer: {
    width: '100%',
    height: '100%',
    margin: '10px 0px',
    border: '1px solid #ccc'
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
  }
}));

const TableProduct = props => {
  const {
    selectedProducts,
    setSelectedProducts,
    setOpenSelectProduct,
    readOnly
  } = props;
  const classes = useStyles();
  const [page, setPage] = React.useState(1);

  return (
    <Box className={classes.rootDiv}>
      <Box className={classes.wrapRow}>
        <Typography fontSize={14}>
          {selectedProducts.length > 0 ? selectedProducts.length : 0} Sản phẩm
          được chọn
        </Typography>
        {!readOnly && (
          <ButtonCustom
            label="Thêm sản phẩm"
            icon={<i className="fa-light fa-plus"></i>}
            style={{ width: '25%' }}
            action={() => {
              setOpenSelectProduct(true);
            }}
          />
        )}
      </Box>

      <TableContainer component={Box} className={classes.tableContainer}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell width="350px" className={classes.borderCell}>
                Sản phẩm
              </TableCell>
              <TableCell className={classes.borderCell}>Giá</TableCell>
              <TableCell className={classes.borderCell}>Tồn kho</TableCell>
              {!readOnly && (
                <TableCell align="center" className={classes.borderCell}>
                  Thao tác
                </TableCell>
              )}
            </TableRow>
          </TableHead>
          {selectedProducts?.length ? (
            <TableBody>
              {selectedProducts?.length
                ? selectedProducts
                    .slice((page - 1) * 5, (page - 1) * 5 + 5)
                    ?.map(product => {
                      const priceRange: any = product.product_variants?.map(
                        item => item.price
                      );

                      let priceMin;
                      let priceMax;
                      if (priceRange?.length) {
                        priceMin = Math.min(...priceRange);
                        priceMax = Math.max(...priceRange);
                      }
                      const inventory = product.product_variants?.reduce(
                        (total, product) => total + product.inventory_quantity,
                        0
                      );
                      return (
                        <TableRow key={product?.id}>
                          <TableCell className={classes.borderCell}>
                            <Box className={classes.wrapCard}>
                              <CardMedia
                                sx={{
                                  width: '60px',
                                  height: '60px',
                                  cursor: 'pointer'
                                }}
                                component="img"
                                src={
                                  product?.product_image_attachments?.[0]
                                    ?.attachment?.preview_url
                                }
                                alt="product"
                              />
                              <Typography
                                className={classes.lineClamp}
                                sx={{
                                  fontSize: '14px !important',
                                  marginLeft: '10px',
                                  '&:hover': {
                                    cursor: 'pointer'
                                  }
                                }}
                                onClick={() => {}}
                              >
                                {product?.title}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell className={classes.borderCell}>
                            <Typography noWrap>
                              {priceMin === priceMax ? (
                                `${convertMoneyToVietnameseDongString(
                                  priceMin
                                )}`
                              ) : (
                                <span>
                                  {`${convertMoneyToVietnameseDongString(
                                    priceMin
                                  )} -`}
                                  <br />
                                  {`${convertMoneyToVietnameseDongString(
                                    priceMax
                                  )}`}
                                </span>
                              )}
                            </Typography>
                          </TableCell>
                          <TableCell className={classes.borderCell}>
                            <Typography noWrap>{inventory}</Typography>
                          </TableCell>
                          {!readOnly && (
                            <TableCell
                              className={classes.borderCell}
                              align="center"
                            >
                              <IconButton
                                aria-label="delete"
                                onClick={() => {
                                  setSelectedProducts(
                                    selectedProducts.filter(
                                      el => el.id !== product.id
                                    )
                                  );
                                }}
                              >
                                <DeleteIcon />
                              </IconButton>
                            </TableCell>
                          )}
                        </TableRow>
                      );
                    })
                : null}
            </TableBody>
          ) : null}
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4} align="right">
                <Pagination
                  count={Math.ceil(selectedProducts?.length / 5)}
                  onChange={(e, value) => setPage(value)}
                  page={page}
                  sx={{
                    '&.MuiPagination-root': {
                      display: 'flex',
                      justifyContent: 'flex-end'
                    }
                  }}
                />
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default TableProduct;
