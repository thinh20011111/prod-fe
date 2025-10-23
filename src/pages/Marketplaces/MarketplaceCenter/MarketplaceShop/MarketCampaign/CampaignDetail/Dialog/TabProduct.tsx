import {
  Box,
  CardMedia,
  Checkbox,
  Grid,
  PaginationItem,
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
import { makeStyles, useTheme } from '@mui/styles';
import { pickBy } from 'lodash';
import moment from 'moment';
import * as React from 'react';
import { useSelector } from 'react-redux';
import {
  getPageDetailProductCategories,
  getProductManageShop
} from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import Cascader from 'src/components/Cascader/Cascader';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import { WebkitScrollbarRGB, buttonColor } from 'src/constants/styles';
import { convertMoneyToVietnameseDongString } from 'src/helpers/string';
import noProduct from 'src/assets/images/marketPlace/box.png';

const CustomCheckbox = styled(Checkbox)({
  '&.Mui-checked, &.MuiCheckbox-indeterminate': {
    color: buttonColor.backgroundColor
  },
  '&.MuiCheckbox-root.Mui-disabled': {
    color: '#ccc'
  }
});

const useStyles = makeStyles((theme: any) => ({
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    wordBreak: 'break-word'
  }
}));

interface HeadCell {
  id: string;
  label: string;
  numeric: boolean;
}

const headCells: readonly HeadCell[] = [
  {
    id: 'name',
    numeric: false,
    label: 'Sản phẩm'
  },
  {
    id: 'calories',
    numeric: true,
    label: 'Doanh số'
  },
  {
    id: 'fat',
    numeric: true,
    label: 'Giá'
  },
  {
    id: 'carbs',
    numeric: true,
    label: 'Kho hàng'
  }
];

interface TabProductProps {
  open?: any;
  handleCloseDialogCUProductCamp?: any;
  listProductsSelected: any;
  setListProductsSelected: any;
  maxQuantity?: any;
  paramProps?: any;
  setValueTab?: any;
  listSaleProductVariants?: any;
  selectedChildCampaign?: any;
  setNoti: any;
  setOpenSnackbar: any;
  setHasValueNotSave: any;
  productCategoryIds: string[];
}

export const TabProduct = (props: TabProductProps) => {
  const {
    handleCloseDialogCUProductCamp,
    listProductsSelected,
    setListProductsSelected,
    maxQuantity = 10,
    paramProps = {},
    setValueTab,
    selectedChildCampaign,
    setNoti,
    setOpenSnackbar,
    setHasValueNotSave,
    productCategoryIds
  } = props;
  // const listChildCampaignPromotionsId =
  //   selectedChildCampaign?.child_campaign_promotions?.map(item => item?.id);

  const classes = useStyles();
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const theme: any = useTheme();

  const [typeFilter, setTypeFilter] = React.useState<any>('name_product');
  const [keyword, setKeyword] = React.useState<any>();
  const [filterParams, setFilterParams] = React.useState<any>({
    limit: 5,
    offset: 0,
    q: '',
    product_category_id: 'all',
    except_products: true,
    start_date: moment(selectedChildCampaign?.start_date).format(
      'HH:mm DD-MM-yyyy'
    ),
    due_date: moment(selectedChildCampaign?.due_date).format(
      'HH:mm DD-MM-yyyy'
    ),
    in_stock: true,
    status: 'activated',
    sort_by: 'latest_product',
    product_id: ''
  });
  const [selectedItems, setSelectedItems] = React.useState<any>([
    {
      id: 'all',
      text: 'Tất cả ngành hàng',
      level: 1
    }
  ]);
  const [data, setData] = React.useState<any>([
    {
      id: 'all',
      text: 'Tất cả ngành hàng',
      level: 1
    }
  ]);
  const [productSelected, setProductSelected] = React.useState<any>([]);
  const [listProducts, setListProducts] = React.useState<any>();
  const [isLoading, setIsLoading] = React.useState(false);

  const fetchListProduct = async params => {
    try {
      setIsLoading(true);
      const res = await getProductManageShop(
        {
          ...params,
          ...paramProps
        },
        productOwner?.page_owner_id
      );
      if (res.status === 200) {
        setListProducts(() => res.data);
      } else {
        setNoti({
          code: 400,
          message: 'Lỗi'
        });
        setOpenSnackbar(true);
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Lỗi'
      });
      setOpenSnackbar(true);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPageDetailProductCategories = async params => {
    try {
      const res = await getPageDetailProductCategories(params);
      if (res.status === 200 && res.data?.length > 0) {
        if (productCategoryIds.length > 0) {
          const dataFilterd = res.data.filter(item =>
            productCategoryIds.includes(item.id.toString())
          );
          setData(dataFilterd);
        } else {
          setData(() => [...data, ...res.data]);
        }
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Lỗi'
      });
      setOpenSnackbar(true);
    }
  };

  const listFilterNameProduct = [
    [
      {
        id: 'name_product',
        label: 'Tên sản phẩm',
        styleLabel: {
          marginLeft: '16px'
        },
        checkbox: true,
        action: () => {
          setTypeFilter('name_product');
        }
      },
      {
        id: 'product_id',
        label: 'ID sản phẩm',
        styleLabel: {
          marginLeft: '16px'
        },
        checkbox: true,
        action: () => {
          setTypeFilter('product_id');
        }
      }
    ]
  ];

  const handleChangeRowsPerPage = event => {
    setFilterParams({
      ...filterParams,
      limit: parseInt(event.target.value, 10),
      offset: 0
    });
  };

  const handleChangePage = (event, value) => {
    setFilterParams({
      ...filterParams,
      offset: (parseInt(value) - 1) * filterParams.limit
    });
  };

  const handleSubmit = () => {
    if (productSelected.length > 0 && productSelected.length <= maxQuantity) {
      setValueTab('edit_product');
      setListProductsSelected(productSelected);
    }
  };

  const handleClickCheckBox = (evemt, product) => {
    if (!!productSelected?.find(item => item?.id === product?.id)) {
      const newProductSelected = productSelected.filter(
        item => item.id !== product.id
      );
      setProductSelected(newProductSelected);
    } else {
      if (productSelected.length >= maxQuantity) {
        setNoti({
          code: 400,
          message: `Chọn tối đa ${maxQuantity} sản phẩm`
        });
        setOpenSnackbar(true);
      } else {
        setProductSelected([...productSelected, product]);
      }
    }
  };

  const handleSelectAllClick = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.checked) {
      const _listProducts = listProducts?.data.filter(
        item =>
          !listProductsSelected.some(
            productItem => item.id.toString() === productItem.id.toString()
          )
      );

      if (_listProducts?.length + productSelected.length > maxQuantity) {
        setNoti({
          code: 400,
          message: `Chọn tối đa ${maxQuantity} sản phẩm`
        });
        setOpenSnackbar(true);
        return;
      }
      setProductSelected(prev => [...prev, ..._listProducts]);
      return;
    }

    setProductSelected(prev =>
      prev.filter(
        productItem =>
          !listProducts?.data?.some(
            item => item.id.toString() === productItem.id.toString()
          ) ||
          listProductsSelected.some(
            item => item.id.toString() === productItem.id.toString()
          )
      )
    );
  };

  const renderFilterCategory = () => (
    <Box display={'flex'} alignItems={'center'}>
      <Typography fontWeight={500} paddingRight={'10px'} fontSize={14}>
        Ngành hàng
      </Typography>
      <Cascader
        data={data}
        selectedItems={selectedItems}
        children={'children'}
        level={'level'}
        label={'text'}
        setSelectedItems={setSelectedItems}
        titleButton={'Chọn ngành hàng'}
        styleRoot={{
          width: '280px'
        }}
        styleTextButton={{
          color: theme.palette.mode === 'dark' ? '#fff' : '#333'
        }}
        styleMenuItem={{
          paddingBottom: '10px',
          paddingTop: '10px'
        }}
        styleWrapperMenuItem={{
          maxWidth: '200px'
        }}
      />
    </Box>
  );

  const renderSearchProduct = () => (
    <Box display={'flex'} alignItems={'center'} justifyContent={'start'}>
      <Typography fontWeight={500} paddingRight={'10px'} fontSize={14}>
        Tìm
      </Typography>
      <IconButtonOptions
        optionCheckDefault={'name_product'}
        name={
          listFilterNameProduct?.map(
            el => el.find(item => item.id === typeFilter)?.label
          ) || ''
        }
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
          width: '150px',
          height: '37px',
          backgroundColor: 'transparent',
          border: '1px solid #ccc',
          borderTopRightRadius: 'unset',
          borderBottomRightRadius: 'unset'
        }}
        styleNameButton={{
          fontSize: '12px'
        }}
        stylePopup={{
          width: '170px',
          maxHeight: '110px'
        }}
        options={listFilterNameProduct}
      />
      <TextField
        placeholder="Tìm kiếm tên hoặc ID sản phẩm"
        sx={{
          '& .MuiOutlinedInput-input': {
            height: '4px'
          },
          marginLeft: '-1px',
          '& .MuiOutlinedInput-root': {
            borderRadius: '4px !important',
            borderTopLeftRadius: 'unset !important',
            borderBottomLeftRadius: 'unset !important'
          }
        }}
        fullWidth
        value={keyword}
        onChange={event => setKeyword(event.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter') {
            setFilterParams({
              ...filterParams,
              q: typeFilter === 'product_id' ? null : keyword,
              product_id: typeFilter === 'product_id' ? keyword : null,
              offset: 0
            });
          }
        }}
      />
    </Box>
  );

  const renderButtonACtion = () => (
    <>
      <ButtonInherit
        label="Tìm"
        color={buttonColor.backgroundColor}
        style={{
          marginRight: '16px',
          minWidth: '80px',
          height: '100%'
        }}
        action={() => {
          setFilterParams({
            ...filterParams,
            q: typeFilter === 'product_id' ? null : keyword,
            product_id: typeFilter === 'product_id' ? keyword : null,
            offset: 0
          });
        }}
      />
      <ButtonInherit
        label="Nhập lại"
        style={{ marginRight: 0, minWidth: '80px', height: '100%' }}
        action={() => {
          setKeyword('');
          setFilterParams({
            ...filterParams,
            q: ''
          });
        }}
      />
    </>
  );

  const renderLoadingProduct = () => (
    <>
      {Array.from(Array(filterParams.limit).keys())?.map((item, index) => (
        <TableRow key={index}>
          <TableCell padding="checkbox">
            <Skeleton variant="rectangular" width={25} height={25} />
          </TableCell>
          <TableCell>
            <Grid container>
              <Grid item sm={3}>
                <Skeleton variant="rectangular" width={60} height={60} />
              </Grid>
              <Grid item sm={9}>
                <Grid container>
                  <Grid item sm={12}>
                    <Skeleton
                      variant="text"
                      sx={{ fontSize: '1rem', width: '50px' }}
                    />
                  </Grid>
                  <Grid item sm={12}>
                    <Skeleton
                      variant="text"
                      sx={{ fontSize: '1rem', width: '50px' }}
                    />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </TableCell>
          <TableCell>
            <Typography>
              <Skeleton
                variant="text"
                sx={{ fontSize: '1rem', width: '50px' }}
              />
            </Typography>
          </TableCell>
          <TableCell>
            <Typography>
              <Skeleton
                variant="text"
                sx={{ fontSize: '1rem', width: '50px' }}
              />
            </Typography>
          </TableCell>
          <TableCell>
            <Typography>
              <Skeleton
                variant="text"
                sx={{ fontSize: '1rem', width: '50px' }}
              />
            </Typography>
          </TableCell>
        </TableRow>
      ))}
    </>
  );

  const renderTableProduct = () => (
    <Paper sx={{ width: '100%', pb: '5px' }}>
      <TableContainer
        sx={{
          ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' }),
          maxHeight: '400px'
        }}
      >
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <CustomCheckbox
                  color="primary"
                  indeterminate={
                    productSelected?.filter(productItem =>
                      listProducts?.data?.some(
                        item => item.id === productItem.id
                      )
                    ).length > 0 &&
                    productSelected.filter(productItem =>
                      listProducts.data?.some(
                        item => item.id === productItem.id
                      )
                    ).length < listProducts?.data?.length
                  }
                  checked={
                    listProducts?.data?.length > 0 &&
                    productSelected.filter(productItem =>
                      listProducts.data?.some(
                        item => item.id === productItem.id
                      )
                    ).length === listProducts?.data?.length
                  }
                  onChange={handleSelectAllClick}
                  disabled={isLoading}
                />
              </TableCell>
              {headCells.map(headCell => (
                <TableCell key={headCell.id}>{headCell.label}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              renderLoadingProduct()
            ) : listProducts?.data.length > 0 ? (
              listProducts?.data?.map(product => {
                const priceRange: any = product.product_variants?.map(
                  item => item.price
                );
                let priceMin, priceMax;
                if (priceRange?.length) {
                  priceMin = Math.min(...priceRange);
                  priceMax = Math.max(...priceRange);
                }
                const totalInventory = product?.product_variants.reduce(
                  (total, item) => total + item.inventory_quantity,
                  0
                );

                return (
                  <TableRow key={product?.id}>
                    <TableCell padding="checkbox">
                      <CustomCheckbox
                        onClick={event => handleClickCheckBox(event, product)}
                        checked={
                          !!productSelected?.find(
                            item => +item.id === +product.id
                          )
                        }
                        disabled={
                          !!listProductsSelected.find(
                            item => +item.id === +product.id
                          )
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <Grid container spacing={1}>
                        <Grid item sm={2} display={'flex'}>
                          <CardMedia
                            height="100px"
                            component="img"
                            src={
                              product?.product_image_attachments?.[0]
                                ?.attachment?.preview_url
                            }
                            alt={product?.title}
                          />
                        </Grid>
                        <Grid item sm={10}>
                          <Grid container>
                            <Grid item sm={12}>
                              <Typography className={classes.lineClamp}>
                                {product?.title}
                              </Typography>
                            </Grid>
                            <Grid item sm={12}>
                              <Typography>Mã: {product?.id}</Typography>
                            </Grid>
                          </Grid>
                        </Grid>
                      </Grid>
                    </TableCell>
                    <TableCell>
                      <Typography> {product.sold}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography>
                        {priceMin === priceMax
                          ? `${convertMoneyToVietnameseDongString(priceMin)}`
                          : `${convertMoneyToVietnameseDongString(
                              priceMin
                            )} - ${convertMoneyToVietnameseDongString(
                              priceMax
                            )}`}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography> {totalInventory}</Typography>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={10}>
                  <Box className={classes.noProduct}>
                    <img src={noProduct} alt="noProduct" />
                    <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                      Không tìm thấy sản phấm phù hợp.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <SocialPagination
        count={Math.ceil(listProducts?.meta?.total / filterParams?.limit)}
        page={filterParams?.offset / filterParams?.limit + 1}
        rowsPerPage={filterParams?.limit}
        onChangeRowsPerPage={handleChangeRowsPerPage}
        onChange={handleChangePage}
        renderItem={item => <PaginationItem {...item} />}
      />
    </Paper>
  );

  React.useEffect(() => {
    setProductSelected(listProductsSelected);
  }, [listProductsSelected]);

  React.useEffect(() => {
    setHasValueNotSave(productSelected?.length > 0);
  }, [productSelected]);

  React.useEffect(() => {
    if (selectedItems?.length > 0) {
      setFilterParams({
        ...filterParams,
        offset: 0,
        product_category_id:
          selectedItems.length > 1
            ? selectedItems[selectedItems.length - 1].id
            : productCategoryIds[0]
      });
    }
  }, [selectedItems, productCategoryIds]);

  React.useEffect(() => {
    const _filterParams = pickBy(
      filterParams,
      value =>
        value !== null &&
        value !== undefined &&
        (typeof value !== 'string' || value.trim() !== '')
    );
    fetchListProduct({
      ..._filterParams,
      product_category_id:
        _filterParams.product_category_id === 'all'
          ? null
          : _filterParams.product_category_id,
      page_id: productOwner?.page_owner_id
    });
  }, [JSON.stringify(filterParams), productOwner?.page_owner_id]);

  React.useEffect(() => {
    if (productOwner?.page_owner_id) {
      fetchPageDetailProductCategories({
        page_id: productOwner?.page_owner_id
      });
    }
  }, [productOwner?.page_owner_id]);

  return (
    <div>
      <Grid container spacing={2} paddingTop={1}>
        <Grid item sm={5}>
          {renderFilterCategory()}
        </Grid>
        <Grid item sm={4.5}>
          {renderSearchProduct()}
        </Grid>
        <Grid item sm={2.5}>
          {renderButtonACtion()}
        </Grid>
        <Grid item sm={12}>
          <Grid container spacing={1}>
            <Grid item sm={12}>
              <Typography p="8px 0">
                Sản phẩm được tìm thấy:{' '}
                <b>{`${listProducts?.meta?.total ?? 0}`}</b>
              </Typography>
            </Grid>
            <Grid item sm={12}>
              {renderTableProduct()}
            </Grid>
          </Grid>
        </Grid>
        <Grid item sm={12} sx={{ display: 'flex', justifyContent: 'end' }}>
          <ButtonInherit
            action={() => {
              handleCloseDialogCUProductCamp();
            }}
            style={{ fontSize: '14px' }}
            label={'Hủy'}
          />

          <ButtonInherit
            action={() => {
              handleSubmit();
            }}
            color={buttonColor.backgroundColor}
            disabled={productSelected.length === 0}
            style={{ fontSize: '14px' }}
            label={'Xác nhận'}
          />
        </Grid>
      </Grid>
    </div>
  );
};
