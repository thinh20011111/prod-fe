import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Button,
  CardMedia,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  ListItemText,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { getProductManageShop } from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import {
  buttonColor,
  WebkitScrollbarRGB,
  modalBackdrop
} from 'src/constants/styles';
import { convertMoneyToVietnameseDongString } from 'src/helpers/string';
import noProduct from 'src/assets/images/marketPlace/box.png';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
    maxWidth: '1180px'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

const useStyles = makeStyles((theme: any) => ({
  tableContainer: {
    width: '100%',
    height: '100%',
    margin: '20px 0px',
    border: '1px solid #ccc'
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
    overflow: 'hidden',
    wordBreak: 'break-word'
  },
  itemFlex: {
    display: 'flex',
    alignItems: 'center'
  },
  wrapCheckbox: {
    padding: '0 12px 0 20px',
    display: 'flex',
    flexDirection: 'row-reverse',
    minWidth: '58px',
    boxSizing: 'border-box'
  },
  checkBox: {
    color: 'rgb(0 0 0 / 14%) !important',
    '&.Mui-checked': {
      color: `${buttonColor.backgroundColor} !important`
    }
  },
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  textCategories: {
    color: theme.palette.mode === 'dark' ? '#ced4da' : 'rgba(0,0,0,0.37)',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  borderCell: {
    '&.MuiTableCell-root': {
      borderBottom: theme.palette.border.light
    }
  },
  cellPadding: {
    '&.MuiTableCell-root': {
      padding: 0
    }
  },
  hoverRow: {
    '&:hover': {
      backgroundColor: theme.palette.background.rgba,
      cursor: 'pointer'
    }
  }
}));

export default function CustomizedDialogs(props) {
  const {
    open,
    handleClose,
    action,
    colorButton,
    loading,
    setLoading,
    alignText,
    hiddenButton,
    styleDialogContent,
    maxWidth,
    productOwner,
    selectedProducts,
    setSelectedProducts
  } = props;
  const classes = useStyles();
  const [typeFilter, setTypeFilter] = React.useState<any>('name_product');
  const [keyword, setKeyword] = React.useState<any>('');
  const [rowsPerPage, setRowsPerPage] = React.useState<any>(5);
  const [totalProductList, setTotalProductList] = React.useState<any>(0);
  const [page, setPage] = React.useState<any>(1);
  const [productList, setProductList] = React.useState<any>([]);
  const [hasMore, setHasMore] = React.useState<any>(true);

  const listFilterNameProduct = [
    [
      {
        id: 'name_product',
        label: 'Tên Sản phẩm',
        styleLabel: {
          marginLeft: '16px'
        },
        checkbox: true,
        action: () => {
          setTypeFilter('name_product');
        }
      },
      {
        id: 'code_product',
        label: 'Mã Sản phẩm',
        styleLabel: {
          marginLeft: '16px'
        },
        checkbox: true,
        action: () => {
          setTypeFilter('code_product');
        }
      }
    ]
  ];

  const getListProduct = async params => {
    try {
      const response = await getProductManageShop(
        params,
        productOwner?.page_owner_id
      );
      if (response.status === 200) {
        // setIsLoading(false);
        setProductList(response.data.data);
        setTotalProductList(response.data.meta.total);
        setHasMore(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    if (productOwner?.page_owner_id) {
      getListProduct({
        page_id: productOwner?.page_owner_id,
        limit: rowsPerPage,
        offset: page > 1 ? rowsPerPage * (page - 1) : 0,
        status: 'activated',
        sort_by: 'latest_product',
        q: typeFilter === 'name_product' && keyword !== '' ? keyword : null,
        sku: typeFilter === 'sku_product' && keyword !== '' ? keyword : null
      });
    }
  }, [page, rowsPerPage, typeFilter]);

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  const loaderProduct = () => {
    return (
      <Box className={classes.itemFlex}>
        <Grid item container xl={1} lg={1} md={1} sm={1}>
          <Skeleton variant="rectangular" width={80} height={70} />
        </Grid>
        <Grid
          item
          container
          xl={11}
          lg={11}
          md={11}
          sm={11}
          sx={{ flexDirection: 'column', marginLeft: '10px' }}
        >
          <Skeleton sx={{ marginBottom: '16px', borderRadius: 'unset' }} />
          <Skeleton sx={{ borderRadius: ' unset' }} animation="wave" />
        </Grid>
      </Box>
    );
  };

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        maxWidth={maxWidth ?? undefined}
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 20 }}
            textAlign={alignText ?? 'start'}
          >
            Chọn sản phẩm
          </Typography>
        </BootstrapDialogTitle>
        <Divider />
        <DialogContent
          // dividers={!hiddenButton}
          style={{
            ...styleDialogContent,
            ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' }),
            maxHeight: '100%'
          }}
        >
          <Box>
            <IconButtonOptions
              name={listFilterNameProduct?.map(
                el => el.find(item => item.id === typeFilter)?.label
              )}
              icon={
                <i
                  style={{ fontSize: '16px', color: 'text.primary' }}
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
                width: '170px'
              }}
              options={listFilterNameProduct}
            />
            <TextField
              placeholder="Nhập vào"
              sx={{
                '& .MuiOutlinedInput-input': {
                  height: '4px',
                  width: '340px'
                },
                marginLeft: '-1px',
                '& .MuiOutlinedInput-root': {
                  borderRadius: '4px !important',
                  borderTopLeftRadius: 'unset !important',
                  borderBottomLeftRadius: 'unset !important'
                }
              }}
              value={keyword}
              onChange={event => setKeyword(event.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  // handleFilterSubmit();
                }
              }}
            />
          </Box>
          <TableContainer component={Paper} className={classes.tableContainer}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  {productList?.length ? (
                    <TableCell
                      className={`${classes.borderCell} ${classes.cellPadding}`}
                    >
                      {/* <Box className={classes.wrapCheckbox}>
                        <Checkbox
                          inputProps={{ 'aria-label': 'controlled' }}
                          className={classes.checkBox}
                          checked={false}
                          onChange={() => {
                            // if (totalProductApi === totalProductSelected) {
                            //   setListProductSelected(() => []);
                            // } else {
                            //   setListProductSelected(() => productList);
                            // }
                          }}
                        />
                      </Box> */}
                    </TableCell>
                  ) : null}
                  <TableCell width="350px" className={classes.borderCell}>
                    Sản phẩm
                  </TableCell>
                  <TableCell className={classes.borderCell}>Doanh số</TableCell>
                  <TableCell align="center" className={classes.borderCell}>
                    Giá
                  </TableCell>
                  <TableCell align="center" className={classes.borderCell}>
                    Tồn kho
                  </TableCell>
                </TableRow>
              </TableHead>
              {hasMore ? (
                Array.from(Array(3).keys())?.map((el, index) => (
                  <TableRow key={index}>
                    <TableCell colSpan={12} className={classes.borderCell}>
                      {loaderProduct()}
                    </TableCell>
                  </TableRow>
                ))
              ) : productList?.length ? (
                <TableBody>
                  {productList?.length
                    ? productList?.map(product => {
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
                          (total, product) =>
                            total + product.inventory_quantity,
                          0
                        );
                        return (
                          <TableRow
                            key={product?.id}
                            onClick={() => {
                              if (
                                selectedProducts.find(
                                  el => el.id === product.id
                                )
                              ) {
                                setSelectedProducts(
                                  selectedProducts.filter(
                                    el => el.id !== product.id
                                  )
                                );
                              } else {
                                setSelectedProducts([
                                  ...selectedProducts,
                                  product
                                ]);
                              }
                            }}
                            className={classes.hoverRow}
                          >
                            <TableCell
                              className={`${classes.borderCell} ${classes.cellPadding}`}
                            >
                              <Box className={classes.wrapCheckbox}>
                                <Checkbox
                                  inputProps={{ 'aria-label': 'controlled' }}
                                  className={classes.checkBox}
                                  checked={
                                    !!selectedProducts.find(
                                      el => el.id === product.id
                                    )
                                  }
                                  onChange={(event: React.ChangeEvent<any>) => {
                                    if (
                                      selectedProducts.find(
                                        el => el.id === product.id
                                      )
                                    ) {
                                      setSelectedProducts(
                                        selectedProducts.filter(
                                          el => el.id !== product.id
                                        )
                                      );
                                    } else {
                                      setSelectedProducts([
                                        ...selectedProducts,
                                        product
                                      ]);
                                    }
                                  }}
                                />
                              </Box>
                            </TableCell>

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
                                  onClick={() => {}}
                                  alt="product"
                                />
                                <ListItemText
                                  sx={{ marginLeft: '10px !important' }}
                                  primary={
                                    <Typography
                                      className={classes.lineClamp}
                                      sx={{
                                        fontSize: '14px !important',
                                        '&:hover': {
                                          cursor: 'pointer'
                                        }
                                      }}
                                      onClick={() => {}}
                                    >
                                      {product?.title}
                                    </Typography>
                                  }
                                  secondary={`Mã: ${product?.id}`}
                                />
                              </Box>
                            </TableCell>
                            <TableCell className={classes.borderCell}>
                              <Typography noWrap>{product?.sold}</Typography>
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
                          </TableRow>
                        );
                      })
                    : null}
                </TableBody>
              ) : (
                <TableRow>
                  <TableCell colSpan={10} className={classes.borderCell}>
                    <Box className={classes.noProduct}>
                      <img src={noProduct} alt="noProduct" />
                      <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                        Không tìm thấy sản phẩm
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </Table>

            <SocialPagination
              count={Math.ceil(totalProductList / rowsPerPage)}
              page={page}
              rowsPerPage={rowsPerPage}
              onChangeRowsPerPage={handleChangeRowsPerPage}
              onChange={(e, value) => {
                setHasMore(true);
                setPage(value);
              }}
            />
          </TableContainer>
        </DialogContent>
        {!hiddenButton && (
          <DialogActions>
            <ButtonInherit
              action={() => {
                handleClose();
              }}
              color={colorButton || buttonColor.backgroundColor}
              style={{ fontSize: '14px' }}
              label="Xác nhận"
              // loading={loading}
            />
          </DialogActions>
        )}
      </BootstrapDialog>
    </div>
  );
}
