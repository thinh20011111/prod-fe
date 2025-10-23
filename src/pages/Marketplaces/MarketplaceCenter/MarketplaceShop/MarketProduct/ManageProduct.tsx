import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import {
  Box,
  CardMedia,
  Checkbox,
  Divider,
  Grid,
  InputAdornment,
  MenuItem,
  PaginationItem,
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
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useHistory, useLocation } from 'react-router-dom';
import {
  fastUpdate,
  hiddenProductApi,
  getListReportCategories,
  deleteMultiProductApi
} from 'src/apis/socialMarketplace.api';
import ButtonCustom from 'src/components/Button/Button';
import { handlePrice } from 'src/helpers/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogCategories from 'src/components/Dialog/DialogCategories';
import DialogConfirm from 'src/components/Dialog/DialogConfirm';
import DialogConfirmPage from 'src/components/Dialog/DialogConfirmDelete';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogHiddenAndShow from 'src/components/Dialog/DialogConfirmDelete';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import { boxShadow, buttonColor } from 'src/constants/styles';
import {
  resetProduct,
  getProductDetailRequest
} from 'src/store/action/socialProductAction';
import CarouselList from '../MarketCampaign/CampaignCarouselList/CarouselList';

import { COLOR } from 'src/constants/styles';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import NumericFormatCustom from 'src/components/Input/CurrencyTextField';
import TabSocial from 'src/components/Tabs/TabSocial';
import TableViolet from './TableViolet';
import noProduct from 'src/assets/images/marketPlace/box.png';

const useStyles = makeStyles((theme: any) => ({
  wrapProduct: {
    width: '100%',
    marginBottom: '8px',
    paddingBottom: '20px',
    borderRadius: '10px'
  },
  tableContainer: {
    width: 'auto !important',
    height: '100%',
    marginTop: '30px',
    overflow: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px'
  },
  wrapCard: {
    display: 'flex',
    alignItems: 'center'
  },

  lineClamp: {
    width: '15vw',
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
    padding: ' 0 !important',
    display: 'flex',
    flexDirection: 'row-reverse',
    boxSizing: 'border-box'
  },
  checkBox: {
    color:
      theme.palette.mode === 'dark' ? '#fff' : 'rgb(0 0 0 / 14%) !important',
    '&.Mui-checked': {
      color: `${buttonColor.backgroundColor} !important`
    }
  },
  wrapSticky: {
    position: 'fixed',
    bottom: 0,
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    width: '-webkit-fill-available',
    boxSizing: 'border-box',
    backgroundColor: theme.palette.background.primary,
    boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
    justifyContent: 'space-between',
    height: '70px',
    padding: '0px 96px',
    marginRight: '10px',
    borderRadius: '8px',
    transition: 'all 0.4s ease'
  },
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  },
  textCategoriesValue: {
    display: 'flex',
    alignItems: 'center',
    paddingLeft: '8px',
    color: theme.palette.text.primary,
    '&:hover': {
      cursor: 'pointer'
    }
  },
  textCategories: {
    display: 'flex',
    alignItems: 'center',
    paddingLeft: '8px',
    color: theme.palette.text.primary,
    '&:hover': {
      cursor: 'pointer'
    }
  },
  expanded: {
    cursor: 'pointer'
  },
  wrapDivider: {
    display: 'flex',
    borderColor: 'red'
  },
  borderCell: {
    '&.MuiTableCell-root': {
      borderBottom: theme.palette.border.light
    }
  },
  nonBorder: {
    border: 'none !important'
  },
  textField: {
    '& .MuiOutlinedInput-root.Mui-focused fieldset': {
      borderColor: buttonColor.backgroundColor
    }
  },
  loaderMarketShop: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}));

interface infoProduct {
  priceNew: number;
  quantityNew: number;
}

const ManageProduct = props => {
  const {
    categories,
    setCategories,
    productList,
    setProductList,
    productSelected,
    setProductSelected,
    setOpenDialogDelete,
    renderFilterStatus,
    hasMore,
    setHasMore,
    keyword,
    setKeyword,
    loaderProduct,
    keyTab,
    productInfo,
    setTypeAction,
    typeFilter,
    setTypeFilter,
    totalProductList,
    setTotalProductList,
    rowsPerPage,
    setRowsPerPage,
    minSale,
    setMinSale,
    maxSale,
    setMaxSale,
    sortBy,
    setSortBy,
    sortByURL,
    page_owner_id,
    flashSale,
    filterUrl,
    setFilterUrl,
    setReloadProductList,
    setNoti,
    setOpenSnackbar,
    handleGetProductList,
    setFilterViolet,
    filterViolet,
    isLoadingProduct
  } = props;

  const classes = useStyles();
  const history = useHistory();
  const theme: any = useTheme();
  const dispatch = useDispatch();

  const { listPage: pageMarketList } =
    useSelector((state: any) => state.productReducer.myPageMarket) ?? {};
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const [listReport, setListReport] = React.useState<any>([]);
  const [listProductSelected, setListProductSelected] = React.useState<any>([]);
  const [openCategories, setOpenCategories] = React.useState(false);
  const [openRevenue, setOpenRevenue] = React.useState<any>([]);
  const [openDialogConfirmDelete, setOpenDialogConfirmDelete] =
    React.useState<any>(false);
  const [openDialogHiddenAndShow, setOpenDialogHiddenAndShow] =
    React.useState<any>(false);
  const [openDialogConfirm, setOpenDialogConfirm] =
    React.useState<boolean>(false);
  const [openDialogSettingPriceQuantity, setOpenDialogSettingPriceQuantity] =
    React.useState<'price' | 'quantity'>('price');
  const [openDialogConfirmPage, setOpenDialogConfirmPage] =
    React.useState<any>(null);
  const [nameProduct, setNameProduct] = React.useState<string | ''>('');
  const [saleError, setSaleError] = React.useState<boolean>(false);
  const [negativeSaleError, setNegativeSaleError] =
    React.useState<boolean>(false);
  const [productCategory, setProductCategory] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [newInformation, setNewInformation] = React.useState<any>({});

  const listFilterNameProduct = React.useMemo(() => {
    return [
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
        // {
        //   id: 'code_product',
        //   label: 'Mã sản phẩm',
        //   styleLabel: {
        //     marginLeft: '16px'
        //   },
        //   checkbox: true,
        //   action: () => {
        //     setTypeFilter('code_product');
        //   }
        // }
        {
          id: 'sku_product',
          label: 'SKU sản phẩm',
          styleLabel: {
            marginLeft: '16px'
          },
          checkbox: true,
          action: () => {
            setTypeFilter('sku_product');
          }
        }
      ]
    ];
  }, []);

  const listFilterPrototypeProduct = React.useMemo(() => {
    return [
      [
        {
          id: 'latest_product',
          label: 'Tạo gần nhất',
          styleLabel: {
            marginLeft: '16px'
          },
          checkbox: true,
          action: () => {
            setSortBy('latest_product');
          }
        },
        {
          id: 'oldest_product',
          label: 'Tạo sớm nhất',
          styleLabel: {
            marginLeft: '16px'
          },
          checkbox: true,
          action: () => {
            setSortBy('oldest_product');
          }
        },
        {
          id: 'latest_update',
          label: 'Cập nhật gần nhất',
          styleLabel: {
            marginLeft: '16px'
          },
          checkbox: true,
          action: () => {
            setSortBy('latest_update');
          }
        },
        {
          id: 'oldest_update',
          label: 'Cập nhật cũ nhất',
          styleLabel: {
            marginLeft: '16px'
          },
          checkbox: true,
          action: () => {
            setSortBy('oldest_update');
          }
        },
        {
          id: 'small_quantity',
          label: 'Số lượng ít',
          styleLabel: {
            marginLeft: '16px'
          },
          checkbox: true,
          action: () => {
            setSortBy('small_quantity');
          }
        },
        {
          id: 'low_to_high',
          label: 'Giá thấp tới cao',
          styleLabel: {
            marginLeft: '16px'
          },
          checkbox: true,
          action: () => {
            setSortBy('low_to_high');
          }
        },
        {
          id: 'high_to_low',
          label: 'Giá cao tới thấp',
          styleLabel: {
            marginLeft: '16px'
          },
          checkbox: true,
          action: () => {
            setSortBy('high_to_low');
          }
        }
      ]
    ];
  }, []);

  const totalProductApi = productList?.length ?? 0;
  const totalProductSelected = listProductSelected?.length ?? 0;

  let queryURL = new URLSearchParams(useLocation().search);
  const page = parseInt(queryURL.get('page') || '1', 10);
  const typeParams = queryURL.get('type');
  const validateInfoProduct = Yup.object().shape({
    priceNew: Yup.string()
      .nullable()
      .transform(value => value ?? '')
      .test('isNumber', 'Số tiền không hợp lệ', value => {
        const cleanedValue = (value ?? '').replace(/,/g, '');
        return /^\d+(\.\d+)?$/.test(cleanedValue);
      })
      .typeError('Giá tiền phải là số, không chứa ký tự đặc biệt')
      .test('maxPrice', 'Giá không được quá 120 triệu VNĐ', value => {
        const price = parseInt((value ?? '').replace(/,/g, ''), 10);
        return price <= 120000000;
      })
      .test('minPrice', 'Giá trị phải ít nhất 1000', value => {
        const price = parseInt((value ?? '').replace(/,/g, ''), 10);
        return price >= 1000;
      })
      .required('Vui lòng nhập số tiền'),
    quantityNew: Yup.number()
      .integer('Số lượng trong kho hàng phải là số,không chứa ký tự đặc biệt')
      .max(9999, 'Tối đa tồn kho 9999 sản phẩm')
      .typeError(
        'Số lượng trong kho hàng nhập không hợp lệ.Vui lòng nhập lại!!'
      )
      .min(0, 'Số lượng không được âm')
      .required('Vui lòng nhập số lượng trong kho hàng')
  });

  const infoProduct: any = useFormik<infoProduct>({
    initialValues: {
      priceNew: null as any,
      quantityNew: null as any
    },
    validationSchema: validateInfoProduct,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: values => {
      // infoProduct.setFieldValue('priceNew', 0);
      // infoProduct.setFieldValue('quantityNew', 0);
    }
  });

  const findMinMaxPrice = listVariant => {
    const maxPrice = Math.max(...listVariant.map(o => o.price));
    const minPrice = Math.min(...listVariant.map(o => o.price));
    return [minPrice, maxPrice];
  };

  const sumQuantity = listVariant =>
    listVariant.reduce((total, item) => total + item.inventory_quantity, 0);

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(parseInt(event.target.value, 10));
    handleFilterSubmit();
  };

  const handleHiddenAndShowProduct = async () => {
    try {
      if (listProductSelected?.length <= 0) return;

      setIsLoading(true);
      const res = await hiddenProductApi(
        productOwner?.id,
        productSelected?.id,
        {
          status: keyTab === 'is_active' ? 'hidden' : 'activated',
          product_ids: listProductSelected?.map(item => item?.id)
        }
      );

      if (res.status === 200) {
        setOpenDialogHiddenAndShow(false);
        setListProductSelected([]);
        handleGetProductList();
        setNoti({
          code: 200,
          message: `${
            keyTab === 'is_active' ? 'Ẩn' : 'Hiện'
          } sản phẩm thành công`
        });
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message:
          error?.response?.data?.error ??
          `${keyTab === 'is_active' ? 'Ẩn' : 'Hiện'} sản phẩm thất bại`
      });
    } finally {
      setOpenSnackbar(true);
      setIsLoading(false);
    }
  };

  const handleChangeCheckBoxProduct = (event, value, product) => {
    if (
      event.target &&
      !listProductSelected?.find(item => item?.page?.id === product?.page?.id)
    ) {
      setListProductSelected(prev => [...prev, product]);
    } else if (
      event.target &&
      !listProductSelected?.find(item => item?.id === product?.id)
    ) {
      setListProductSelected(prev => [...prev, product]);
    } else {
      setListProductSelected(prev =>
        prev.filter(item => item?.id !== product?.id)
      );
    }
  };

  const deleteVariousCart = async () => {
    try {
      const product_ids = listProductSelected.flatMap(item => Number(item.id));
      const response = await deleteMultiProductApi(
        { product_ids },
        page_owner_id
      );
      if (response.status === 200) {
        const newProductList = productList.filter(
          item => !product_ids.includes(Number(item?.id))
        );
        setProductList(newProductList);
        setTotalProductList(prev => prev - product_ids.length);
        setOpenDialogDelete(false);
        setOpenDialogConfirmDelete(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Xóa sản phẩm thành công'
        });
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Lỗi không thể xoá sản phẩm'
      });
    } finally {
      setOpenDialogDelete(false);
    }
  };

  const handleCloseDialogFastUpdate = () => {
    setOpenDialogConfirm(false);
    setNameProduct('');
    infoProduct.setTouched({}, false);
    infoProduct.handleReset();
  };

  const handleFastUpdate = async (type: 'price' | 'quantity') => {
    try {
      const formData =
        type === 'price'
          ? {
              price: infoProduct.values.priceNew
            }
          : {
              inventory_quantity: infoProduct.values.quantityNew
            };
      const res = await fastUpdate(
        newInformation.product_id,
        newInformation.id,
        formData
      );
      if (res.status === 200) {
        setReloadProductList(prev => !prev);
        infoProduct.handleReset();
        setNoti({
          code: 200,
          message: `Cập nhật ${
            type === 'price' ? 'giá' : 'số lượng'
          } sản phẩm thành công`
        });
        setOpenDialogConfirm(false);
        setOpenSnackbar(true);
      }
    } catch (e: any) {
      setNoti({
        code: 400,
        message: e?.response?.data?.error || 'Xảy ra sự cố'
      });
      setOpenSnackbar(true);
    }
  };

  const handleFilterSubmit = () => {
    if (Number(minSale) < 0 || Number(maxSale) < 0) {
      setNegativeSaleError(true);
    } else if (Number(minSale) > Number(maxSale) && maxSale) {
      setSaleError(true);
    } else {
      let filterObj = {
        category: categories.length > 0 && categories[categories.length - 1].id,
        min_sales: minSale,
        max_sales: maxSale,
        sort_by: sortBy
      };
      filterObj[typeFilter] = keyword;
      let filterArray = Object.entries(filterObj)
        .map(([key, value]) => {
          if (value) {
            return `${key}=${value}`;
          } else {
            return '';
          }
        })
        .filter(item => item !== '');
      let filterUrl = filterArray.reduce((result: string, value, index) => {
        if (index !== filterArray.length - 1) {
          return (result += value + '&');
        } else {
          return (result += value);
        }
      }, '');
      setFilterUrl(`&${filterUrl}`);
      history.push(
        `/marketplace/shop/product_hosting?page_id=${page_owner_id}&page=1&type=${keyTab}&type_filter=${typeFilter}&${filterUrl}`
      );
    }
  };

  const renderButtonCheckBoxAll = () => {
    return (
      <Box
        className={classes.wrapSticky}
        sx={{ transform: `translateY(${totalProductSelected ? 0 : '100%'})` }}
      >
        <Box className={classes.itemFlex}>
          <Box className={classes.wrapCheckbox}>
            <Checkbox
              inputProps={{ 'aria-label': 'controlled' }}
              className={classes.checkBox}
              checked={totalProductApi === totalProductSelected}
              onChange={() => {
                if (totalProductApi === totalProductSelected) {
                  setListProductSelected(() => []);
                } else {
                  setListProductSelected(() => productList);
                }
              }}
            />
          </Box>

          <Typography fontWeight={500} fontSize={16}>
            Chọn tất cả
          </Typography>
        </Box>
        <Box className={classes.itemFlex} gap={1}>
          <Typography fontSize={16} mr={2}>
            {totalProductSelected} sản phẩm đã được chọn
          </Typography>
          <ButtonInherit
            label="Xóa"
            style={{
              width: '100px',
              backgroundColor: 'transparent',
              border: '1px solid #33333324',
              marginLeft: '10px'
            }}
            action={() => {
              setOpenDialogConfirmDelete(true);
            }}
          />

          {['is_active', 'visibility'].includes(keyTab) && !hasMore && (
            <ButtonInherit
              label={keyTab === 'is_active' ? 'Ẩn' : 'Hiện'}
              style={{
                width: '100px',
                backgroundColor: 'transparent',
                border: '1px solid #33333324'
              }}
              action={() => setOpenDialogHiddenAndShow(true)}
            />
          )}
        </Box>
      </Box>
    );
  };

  const renderRow = (title, content) => {
    return (
      <Grid container marginY={'10px'}>
        <Grid
          item
          xs={12}
          display={'flex'}
          alignItems={'center'}
          marginBottom={'6px'}
        >
          <Typography className={classes.lineClamp}>{title}</Typography>
        </Grid>
        <Grid item xs={12}>
          {content}
        </Grid>
      </Grid>
    );
  };

  const ContentDialogPrice = () => {
    return renderRow(
      <Typography>Giá</Typography>,
      <TextField
        fullWidth
        size="small"
        name={'priceNew'}
        value={infoProduct.values.priceNew}
        onChange={async e => {
          await infoProduct.setFieldValue('priceNew', e.target.value);
          await infoProduct.validateField('priceNew');
        }}
        InputProps={{
          inputComponent: NumericFormatCustom as any
        }}
        onBlur={() => infoProduct.validateForm()}
        error={!!infoProduct.errors.priceNew}
        helperText={infoProduct.errors.priceNew}
        className={classes.textField}
      />
    );
  };

  const [valueSearchNameViolet, setValueSearchNameViolet] = React.useState('');
  const [valueTypeViolet, setValueTypeViolet] = React.useState<any>(null);
  const typeVioletOptions = [
    {
      id: 'rejected',
      text: (
        <Typography
          style={{
            fontWeight: 500,
            fontSize: 15,
            color:
              filterViolet.status === 'rejected'
                ? buttonColor.backgroundColor
                : '#65676B'
          }}
        >
          Trả lại sản phẩm tạo mới
        </Typography>
      )
    },
    {
      id: 'violated',
      text: (
        <Typography
          style={{
            fontWeight: 500,
            fontSize: 15,
            color:
              filterViolet.status === 'violated'
                ? buttonColor.backgroundColor
                : '#65676B'
          }}
        >
          Đã tạm khóa
        </Typography>
      )
    },
    {
      id: 'warning',
      text: (
        <Typography
          style={{
            fontWeight: 500,
            fontSize: 15,
            color:
              filterViolet.status === 'warning'
                ? buttonColor.backgroundColor
                : '#65676B'
          }}
        >
          Hạn chế hiển thị
        </Typography>
      )
    }
  ];
  const handleChangeChildrenStatus = (e, newValue) => {
    const childStatusSelected = typeVioletOptions[newValue];
    if (childStatusSelected.id !== filterViolet.status) {
      setFilterViolet(prev => ({
        ...prev,
        status: childStatusSelected.id,
        q: '',
        typeViolet: null
      }));
      setValueSearchNameViolet('');
      setValueTypeViolet(null);
    }
  };
  const ContentDialogQuantity = () => {
    return renderRow(
      <Typography>Kho hàng</Typography>,
      <TextField
        fullWidth
        size="small"
        name={'quantityNew'}
        value={infoProduct.values.quantityNew}
        onChange={async e => {
          await infoProduct.setFieldValue('quantityNew', e.target.value);
          await infoProduct.validateField('quantityNew');
        }}
        error={!!infoProduct.errors.quantityNew}
        helperText={infoProduct.errors.quantityNew}
        className={classes.textField}
      />
    );
  };
  const renderFilterChildStatusViolet = () => {
    return (
      <Box
        sx={{
          margin: '20px 20px'
        }}
      >
        <Box
          sx={{
            borderBottom: '1px solid #333'
          }}
        >
          <TabSocial
            value={filterViolet.status}
            style={{
              borderBottom: `3px solid ${buttonColor.backgroundColor}`,
              width: 'fit-content'
            }}
            listTabs={typeVioletOptions}
            styleTab={{
              width: 'fit-content',
              marginRight: '5px',
              border: '1px solid #333',
              borderBottom: 'unset',
              borderTopLeftRadius: '10px',
              borderTopRightRadius: '10px',
              padding: '0 50px'
            }}
            handleChange={handleChangeChildrenStatus}
            disabled={hasMore}
          />
        </Box>
        <Grid container width={'100%'} spacing={1} mt={'10px'}>
          <Grid item sm={4}>
            <TextField
              placeholder="Nhập vào"
              size="small"
              value={valueSearchNameViolet}
              onChange={e => setValueSearchNameViolet(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography
                      fontWeight={600}
                      fontSize={'18px'}
                      sx={{
                        borderRight: '1px #333 solid',
                        paddingRight: '10px'
                      }}
                    >
                      Tên sản phẩm
                    </Typography>
                  </InputAdornment>
                )
              }}
              sx={{ width: '100%' }}
            />
          </Grid>
          <Grid item sm={4}>
            <TextField
              placeholder="Chọn"
              select
              size="small"
              value={valueTypeViolet}
              onChange={e => setValueTypeViolet(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography
                      fontWeight={600}
                      fontSize={'18px'}
                      sx={{
                        borderRight: '1px #333 solid',
                        paddingRight: '10px'
                      }}
                    >
                      Loại vi phạm
                    </Typography>
                  </InputAdornment>
                )
              }}
              sx={{ width: '100%' }}
            >
              {listReport?.map(option => (
                <MenuItem key={option.id} value={option.id}>
                  {option.text}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item sm={4} display={'flex'} gap={2}>
            <ButtonCustom
              label={'Tìm kiếm'}
              style={{ color: '#e4e6eb', width: '150px' }}
              solid={true}
              action={() => {
                setFilterViolet(prev => ({
                  ...prev,
                  q: valueSearchNameViolet,
                  typeViolet: valueTypeViolet
                }));
              }}
            />

            <ButtonInherit
              label={'Nhập lại'}
              style={{
                width: '150px',
                backgroundColor: 'transparent',
                border: '1px solid #33333324'
              }}
              action={() => {
                setFilterViolet(prev => ({
                  ...prev,
                  q: '',
                  typeViolet: null
                }));
                setValueSearchNameViolet('');
                setValueTypeViolet(null);
              }}
            />
          </Grid>
        </Grid>
      </Box>
    );
  };
  React.useEffect(() => {
    setListProductSelected([]);
  }, [useLocation().search]);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  React.useEffect(() => {
    setSaleError(false);
    setNegativeSaleError(false);
  }, [minSale, maxSale]);

  React.useEffect(() => {
    if (openDialogConfirm && newInformation) {
      infoProduct.setFieldValue(
        'priceNew',
        String(newInformation?.price).replace(/,/g, '')
      );
      infoProduct.setFieldValue(
        'quantityNew',
        Number(newInformation?.inventory_quantity)
      );
    }
  }, [openDialogConfirm, newInformation]);

  React.useEffect(() => {
    const getListReport = async () => {
      try {
        const response = await getListReportCategories({ product: true });

        if (response.status === 200) {
          setListReport(response.data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    getListReport();
  }, []);

  if (isLoadingProduct) {
    return (
      <Box className={classes.loaderMarketShop}>
        <Box className="loader"></Box>
      </Box>
    );
  }

  return (
    <>
      <Box
        className={classes.wrapProduct}
        sx={{
          backgroundColor: theme.palette.background.primary,
          ...boxShadow
        }}
      >
        {renderFilterStatus({ border: 'none' })}
        <Divider />
        {typeParams === 'violet_product' ? (
          <>
            <Typography
              sx={{
                fontSize: '25px',
                fontWeight: 600,
                padding: '25px 25px'
              }}
            >
              {totalProductList} sản phẩm
            </Typography>
            {renderFilterChildStatusViolet()}
          </>
        ) : (
          <>
            <Grid
              container
              alignItems="center"
              spacing={2}
              margin={0}
              width={'100%'}
              padding="0 30px 0 12px"
            >
              <Grid
                container
                item
                flexDirection={'column'}
                xl={4}
                lg={4}
                md={12}
                sm={12}
              >
                <Grid>
                  <Typography>Tên/SKU sản phẩm</Typography>
                </Grid>
                <Grid>
                  <Box sx={{ display: 'flex', width: '100%' }}>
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
                      optionCheckDefault={typeFilter}
                      openPopup={true}
                      style={{
                        minWidth: '145px',
                        padding: '0',
                        margin: '0px',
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
                      fullWidth
                      sx={{
                        '& .MuiOutlinedInput-input': {
                          height: '4px',
                          width: '100%'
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
                          handleFilterSubmit();
                        }
                      }}
                    />
                  </Box>
                </Grid>
              </Grid>
              <Grid
                container
                item
                flexDirection={'column'}
                xl={5.5}
                lg={5.5}
                md={6}
                sm={12}
              >
                <Grid>
                  <Typography>Ngành hàng</Typography>
                </Grid>
                <Grid
                  height={37}
                  borderRadius={'4px'}
                  display={'flex'}
                  alignContent={'center'}
                  sx={{
                    border: '1px solid #ccc',
                    '&:hover': {
                      borderColor: '#000'
                    }
                  }}
                  onClick={() => {
                    setOpenCategories(true);
                  }}
                >
                  <Typography
                    fontWeight={500}
                    className={
                      categories?.length || productInfo?.product_category
                        ? classes.textCategoriesValue
                        : classes.textCategories
                    }
                  >
                    {productInfo?.product_category?.length > 0
                      ? productInfo.product_category
                          .map(el => el.text)
                          .join(' > ')
                      : categories?.length > 0
                      ? categories.map(el => el.text).join(' > ')
                      : 'Chọn ngành hàng'}
                  </Typography>
                </Grid>
              </Grid>
              <Grid
                container
                flexDirection={'column'}
                item
                xl={2.5}
                lg={2.5}
                md={6}
                sm={12}
              >
                <Grid>
                  <Typography sx={{ marginRight: '10px' }}>Sắp xếp </Typography>
                </Grid>
                <Grid>
                  <Box sx={{ display: 'flex' }}>
                    <IconButtonOptions
                      name={listFilterPrototypeProduct?.map(
                        el => el.find(item => item.id === sortBy)?.label
                      )}
                      icon={
                        <i
                          style={{ fontSize: '16px', color: 'text.primary' }}
                          className="fa-solid fa-caret-down"
                        ></i>
                      }
                      optionCheckDefault={sortBy}
                      openPopup={true}
                      style={{
                        minWidth: '145px',
                        width: '100%',
                        padding: '0',
                        paddingLeft: '8px',
                        margin: '0px',
                        height: '37px',
                        backgroundColor: 'transparent',
                        border: '1px solid #ccc',
                        justifyContent: 'flex-start'
                      }}
                      stylePopup={{
                        width: 'inherit'
                      }}
                      options={listFilterPrototypeProduct}
                    />
                  </Box>
                </Grid>
              </Grid>
            </Grid>
            <Grid
              item
              display={'flex'}
              justifyContent={'space-between'}
              mt="30px"
            >
              <Grid marginLeft={'30px'} display={'flex'} alignItems={'center'}>
                <Typography align="center" fontSize={20}>
                  {totalProductList} sản phẩm
                </Typography>
              </Grid>
              <Grid
                item
                display={'flex'}
                justifyContent={'flex-end'}
                paddingRight={'30px'}
              >
                <ButtonCustom
                  disabled={isLoading}
                  label="Thêm sản phẩm mới"
                  action={() => {
                    if (!pageMarketList?.length) {
                      setOpenDialogConfirmPage(
                        'Bạn vui lòng tạo Trang để có thể bán hàng trên Không gian thương mại!'
                      );
                      return;
                    }
                    if (pageMarketList?.length) {
                      dispatch(resetProduct());
                      history.push(
                        `/marketplace/shop/create_product?page_id=${page_owner_id}`
                      );
                    }
                  }}
                  style={{ color: '#e4e6eb', width: '210px' }}
                  solid={true}
                  icon={<i className="far fa-plus"></i>}
                />

                <ButtonInherit
                  label="Tìm kiếm"
                  color={buttonColor.backgroundColor}
                  style={{
                    marginRight: '10px',
                    marginLeft: '20px',
                    minWidth: '80px'
                  }}
                  action={() => {
                    handleFilterSubmit();
                  }}
                  disabled={
                    !keyword &&
                    !categories?.length &&
                    (sortByURL
                      ? sortByURL === sortBy
                      : sortBy === 'latest_product')
                  }
                />
                <ButtonInherit
                  label="Nhập lại"
                  style={{
                    marginRight: 0,
                    marginLeft: '6px',
                    minWidth: '80px'
                  }}
                  action={() => {
                    setKeyword('');
                    setCategories([]);
                    setSortBy('latest_product');
                    setFilterUrl('');
                    setMinSale('');
                    setMaxSale('');
                    history.push(
                      `/marketplace/shop/product_hosting?page_id=${page_owner_id}&page=1&type=${keyTab}`
                    );
                  }}
                />
              </Grid>
            </Grid>
          </>
        )}
        <Box
          className={classes.wrapProduct}
          sx={{
            backgroundColor: theme.palette.background.primary,
            padding: '0 30px'
          }}
        >
          {typeParams === 'violet_product' ? (
            <TableViolet
              productList={productList}
              loaderProduct={loaderProduct}
              hasMore={hasMore}
              page_owner_id={page_owner_id}
              setProductSelected={setProductSelected}
              setTypeAction={setTypeAction}
              setOpenDialogDelete={setOpenDialogDelete}
            />
          ) : (
            <TableContainer className={classes.tableContainer}>
              <Table aria-label="simple table" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <Box className={classes.wrapCheckbox}>
                        <Checkbox
                          disabled={hasMore || productList?.length === 0}
                          inputProps={{ 'aria-label': 'controlled' }}
                          className={classes.checkBox}
                          checked={
                            totalProductApi === totalProductSelected &&
                            productList?.length > 0
                          }
                          onChange={() => {
                            if (totalProductApi === totalProductSelected) {
                              setListProductSelected(() => []);
                            } else {
                              setListProductSelected(() => productList);
                            }
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell width="340px">Thông tin sản phẩm</TableCell>
                    <TableCell sx={{ minWidth: '92px' }}>Phân loại</TableCell>
                    <TableCell sx={{ minWidth: '120px' }} align="center">
                      Giá
                    </TableCell>
                    <TableCell sx={{ minWidth: '80px' }} align="center">
                      Tồn kho
                    </TableCell>
                    {typeParams === 'rejected' && (
                      <TableCell align="center">Lý do từ chối</TableCell>
                    )}
                    {typeParams === 'product_waiting' && (
                      <TableCell align="center">Lý do vi phạm</TableCell>
                    )}
                    {typeParams === 'all' && (
                      <TableCell align="center">Trạng thái</TableCell>
                    )}
                    <TableCell align="center">Thao tác</TableCell>
                  </TableRow>
                </TableHead>
                {hasMore ? (
                  Array.from(Array(5).keys())?.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell colSpan={12}>{loaderProduct()}</TableCell>
                    </TableRow>
                  ))
                ) : productList?.length ? (
                  <TableBody>
                    {productList?.length
                      ? productList?.map(product => {
                          // các phân loại hàng (chưa test trường hợp phân loại có nhiều giá tiền khác nhau. Khả năng
                          // có lỗi ở tính min max price)
                          const [minPrice, maxPrice] =
                            product?.product_variants?.length > 1
                              ? findMinMaxPrice(product?.product_variants)
                              : [0, 0];
                          // unshift làm thay đổi dữ liệu ban đầu. Nếu mảng chỉ chiều dài bằng 2,3
                          // mảng variant không được làm mới. unshift khiến mảng variant này tăng lên obj rỗng ở đầu

                          //có option thêm {} ở đầu
                          let variants =
                            product?.product_variants?.length > 1
                              ? [{}, ...product?.product_variants]
                              : product?.product_variants;

                          //độ dài option độ dài > 3 thì thêm {} ở cuối
                          variants =
                            product?.product_variants?.length >= 3
                              ? variants.concat({})
                              : variants;
                          return variants?.map((item, index) => (
                            <TableRow key={item?.id}>
                              {index === 0 ? (
                                <TableCell
                                  className={
                                    product?.product_variants?.length > 1
                                      ? classes.nonBorder
                                      : classes.borderCell
                                  }
                                >
                                  <Box className={classes.wrapCheckbox}>
                                    <Checkbox
                                      inputProps={{
                                        'aria-label': 'controlled'
                                      }}
                                      className={classes.checkBox}
                                      checked={Boolean(
                                        listProductSelected?.find(
                                          val => val?.id === product?.id
                                        )
                                      )}
                                      onChange={(
                                        event: React.ChangeEvent<any>
                                      ) => {
                                        handleChangeCheckBoxProduct(
                                          event,
                                          item,
                                          product
                                        );
                                      }}
                                    />
                                  </Box>
                                </TableCell>
                              ) : null}

                              {/* img product */}
                              {index === 0 ? (
                                <TableCell
                                  sx={{ minWidth: '340px !important' }}
                                  className={
                                    product?.product_variants?.length > 1
                                      ? classes.nonBorder
                                      : classes.borderCell
                                  }
                                >
                                  <Box className={classes.wrapCard}>
                                    <CardMedia
                                      sx={{
                                        borderRadius: '8px',
                                        width: '60px',
                                        height: '60px',
                                        cursor:
                                          product?.status !== 'activated'
                                            ? 'pointer'
                                            : 'auto'
                                      }}
                                      component="img"
                                      src={
                                        product?.product_image_attachments?.[0]
                                          ?.attachment?.preview_url
                                      }
                                      onClick={() => {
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
                                        if (product?.status === 'restricted') {
                                          history.push(
                                            `/product/${product?.id}/about`
                                          );
                                        }
                                      }}
                                      alt="product"
                                    />
                                    <div>
                                      <Typography
                                        className={classes.lineClamp}
                                        sx={{
                                          marginLeft: '10px !important',
                                          fontSize: '14px !important',
                                          fontWeight: '700',
                                          '&:hover': {
                                            cursor:
                                              product?.status !== 'pending'
                                                ? 'pointer'
                                                : 'auto'
                                          }
                                        }}
                                        onClick={() => {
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
                                          if (
                                            product?.status === 'restricted'
                                          ) {
                                            history.push(
                                              `/product/${product?.id}/about`
                                            );
                                          }
                                        }}
                                      >
                                        {product?.title}
                                      </Typography>
                                      {item?.sku && (
                                        <Typography sx={{ marginLeft: '10px' }}>
                                          SKU : {item.sku}
                                        </Typography>
                                      )}
                                    </div>
                                  </Box>
                                </TableCell>
                              ) : null}

                              {index === 2 && variants?.length === 3 ? (
                                <TableCell
                                  className={classes.borderCell}
                                ></TableCell>
                              ) : (
                                index >= 1 &&
                                index <= 2 && (
                                  <TableCell
                                    className={classes.nonBorder}
                                  ></TableCell>
                                )
                              )}

                              {index < 3 ||
                              (openRevenue.length !== 0 &&
                                index ===
                                  variants.length -
                                    1) ? null : openRevenue?.find(
                                  el => el === product.id
                                ) ? (
                                <TableCell
                                  className={classes.nonBorder}
                                ></TableCell>
                              ) : null}

                              {index === 2 && variants?.length === 3 ? (
                                <TableCell
                                  sx={{ minWidth: '340px !important' }}
                                  className={classes.borderCell}
                                >
                                  <Box className={classes.wrapCard}>
                                    <CardMedia
                                      sx={{
                                        borderRadius: '8px',
                                        width: '45px',
                                        height: '45px',
                                        cursor:
                                          product?.status !== 'pending'
                                            ? 'pointer'
                                            : 'auto',
                                        marginLeft: '15px'
                                      }}
                                      component="img"
                                      src={
                                        item?.image?.preview_url ||
                                        item?.image?.url ||
                                        product?.product_image_attachments?.[0]
                                          ?.attachment?.preview_url
                                      }
                                      onClick={() => {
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
                                      }}
                                      alt="product"
                                    />
                                    <Typography
                                      className={classes.lineClamp}
                                      sx={{
                                        marginLeft: '10px !important',
                                        fontSize: '14px !important',
                                        '&:hover': {
                                          cursor:
                                            product?.status !== 'pending'
                                              ? 'pointer'
                                              : 'auto'
                                        }
                                      }}
                                      onClick={() => {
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
                                      }}
                                    >
                                      {product?.title}
                                    </Typography>
                                  </Box>
                                </TableCell>
                              ) : (
                                index >= 1 &&
                                index <= 2 && (
                                  <TableCell
                                    sx={{ minWidth: '340px !important' }}
                                    className={classes.nonBorder}
                                  >
                                    <Box className={classes.wrapCard}>
                                      <CardMedia
                                        sx={{
                                          borderRadius: '8px',
                                          width: '45px',
                                          height: '45px',
                                          cursor:
                                            product?.status !== 'pending'
                                              ? 'pointer'
                                              : 'auto',
                                          marginLeft: '15px'
                                        }}
                                        component="img"
                                        src={
                                          item?.image?.preview_url ||
                                          item?.image?.url ||
                                          product
                                            ?.product_image_attachments?.[0]
                                            ?.attachment?.preview_url
                                        }
                                        onClick={() => {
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
                                        }}
                                        alt="product"
                                      />
                                      <div>
                                        <Typography
                                          className={classes.lineClamp}
                                          sx={{
                                            marginLeft: '10px !important',
                                            fontSize: '14px !important',
                                            '&:hover': {
                                              cursor:
                                                product?.status !== 'pending'
                                                  ? 'pointer'
                                                  : 'auto'
                                            }
                                          }}
                                          onClick={() => {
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
                                          }}
                                        >
                                          {product?.title}
                                        </Typography>
                                        {item?.sku && (
                                          <Typography
                                            sx={{ marginLeft: '10px' }}
                                          >
                                            SKU : {item.sku}
                                          </Typography>
                                        )}
                                      </div>
                                    </Box>
                                  </TableCell>
                                )
                              )}

                              {index < 3 ||
                              (openRevenue.length !== 0 &&
                                index ===
                                  variants.length -
                                    1) ? null : openRevenue?.find(
                                  el => el === product.id
                                ) ? (
                                <TableCell
                                  sx={{ minWidth: '340px !important' }}
                                  className={classes.nonBorder}
                                >
                                  <Box className={classes.wrapCard}>
                                    <CardMedia
                                      sx={{
                                        borderRadius: '8px',
                                        width: '45px',
                                        height: '45px',
                                        cursor:
                                          product?.status !== 'pending'
                                            ? 'pointer'
                                            : 'auto',
                                        marginLeft: '15px'
                                      }}
                                      component="img"
                                      src={
                                        item?.image?.preview_url ||
                                        item?.image?.url ||
                                        product?.product_image_attachments?.[0]
                                          ?.attachment?.preview_url
                                      }
                                      onClick={() => {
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
                                      }}
                                      alt="product"
                                    />
                                    <div>
                                      <Typography
                                        className={classes.lineClamp}
                                        sx={{
                                          marginLeft: '10px !important',
                                          fontSize: '14px !important',
                                          '&:hover': {
                                            cursor:
                                              product?.status !== 'pending'
                                                ? 'pointer'
                                                : 'auto'
                                          }
                                        }}
                                        onClick={() => {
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
                                        }}
                                      >
                                        {product?.title}
                                      </Typography>
                                      {item?.sku && (
                                        <Typography sx={{ marginLeft: '10px' }}>
                                          SKU : {item.sku}
                                        </Typography>
                                      )}
                                    </div>
                                  </Box>
                                </TableCell>
                              ) : null}

                              {index < 3 && index < variants.length - 1 ? (
                                <>
                                  <TableCell
                                    width={92}
                                    className={classes.nonBorder}
                                  >
                                    <Typography noWrap>
                                      {item?.option1}{' '}
                                      {`${item?.option2 ? item?.option2 : ''}`}
                                    </Typography>
                                  </TableCell>
                                  {/* <TableCell
                                sx={{
                                  textAlign: 'center',
                                  '&.MuiTableCell-root': {
                                    borderBottom:
                                      index ===
                                        product?.product_variants?.length - 1 &&
                                      product?.product_variants?.length <= 3
                                        ? theme.palette.border.light
                                        : 'unset'
                                  }
                                }}
                              >
                                <Typography>{item?.sku}</Typography>
                              </TableCell> */}
                                  {/* giá */}
                                  <TableCell className={classes.nonBorder}>
                                    <Typography
                                      align="center"
                                      noWrap
                                      display={'flex'}
                                      alignItems={'center'}
                                      justifyContent={'center'}
                                    >
                                      {item?.price
                                        ? handlePrice(item?.price)
                                        : `${handlePrice(
                                            minPrice
                                          )} - ${handlePrice(maxPrice)}`}
                                      {(index === 0 &&
                                        product?.product_variants.length ===
                                          1) ||
                                      index > 0
                                        ? product?.status !== 'pending' && (
                                            <Box
                                              className="box-wrap"
                                              paddingLeft={'4px'}
                                            >
                                              <Box
                                                sx={{
                                                  display: 'flex',
                                                  justifyContent: 'center',
                                                  alignItems: 'center',
                                                  opacity: 0.7,
                                                  width: '100%',
                                                  height: '30px',
                                                  color:
                                                    theme.palette.mode ===
                                                    'dark'
                                                      ? '#fff'
                                                      : '#000'
                                                }}
                                              >
                                                <i
                                                  className="fa-solid fa-pencil"
                                                  style={{
                                                    cursor: 'pointer'
                                                  }}
                                                  onClick={() => {
                                                    setNewInformation(
                                                      variants[index]
                                                    );
                                                    setNameProduct(
                                                      variants[index]?.title
                                                    );
                                                    setOpenDialogConfirm(true);
                                                    setOpenDialogSettingPriceQuantity(
                                                      'price'
                                                    );
                                                  }}
                                                ></i>
                                              </Box>
                                            </Box>
                                          )
                                        : null}
                                    </Typography>
                                  </TableCell>
                                  {/* quantity */}
                                  <TableCell
                                    className={classes.nonBorder}
                                    sx={{
                                      textAlign: 'center'
                                    }}
                                  >
                                    <Typography
                                      display={'flex'}
                                      alignItems={'center'}
                                      justifyContent={'center'}
                                      color={
                                        item?.inventory_quantity === 0
                                          ? '#ee4d2d'
                                          : 'inherit'
                                      }
                                    >
                                      {index === 0 && (
                                        <Typography
                                          color={
                                            +sumQuantity(
                                              product?.product_variants
                                            ) === 0
                                              ? '#ee4d2d'
                                              : 'inherit'
                                          }
                                        >
                                          {sumQuantity(
                                            product?.product_variants
                                          ) || 'Hết hàng'}
                                        </Typography>
                                      )}

                                      {item?.inventory_quantity === 0
                                        ? 'Hết hàng'
                                        : item?.inventory_quantity}

                                      {(index === 0 &&
                                        product?.product_variants.length ===
                                          1) ||
                                      index > 0
                                        ? product?.status !== 'pending' && (
                                            <Box
                                              className="box-wrap"
                                              paddingLeft={'4px'}
                                            >
                                              <Box
                                                sx={{
                                                  display: 'flex',
                                                  justifyContent: 'center',
                                                  alignItems: 'center',
                                                  opacity: 0.7,
                                                  width: '100%',
                                                  height: '30px',
                                                  color:
                                                    theme.palette.mode ===
                                                    'dark'
                                                      ? '#fff'
                                                      : '#000'
                                                }}
                                              >
                                                <i
                                                  className="fa-solid fa-pencil"
                                                  style={{
                                                    cursor: 'pointer'
                                                  }}
                                                  onClick={() => {
                                                    setNewInformation(
                                                      variants[index]
                                                    );
                                                    setNameProduct(
                                                      product?.title
                                                    );
                                                    setOpenDialogConfirm(true);
                                                    setOpenDialogSettingPriceQuantity(
                                                      'quantity'
                                                    );
                                                  }}
                                                ></i>
                                              </Box>
                                            </Box>
                                          )
                                        : null}
                                    </Typography>
                                  </TableCell>
                                </>
                              ) : null}

                              {index < 3 && index === variants.length - 1 ? (
                                <>
                                  <TableCell
                                    width={92}
                                    className={classes.borderCell}
                                  >
                                    <Typography noWrap>
                                      {item?.option1}{' '}
                                      {`${item?.option2 ? item?.option2 : ''}`}
                                    </Typography>
                                  </TableCell>
                                  {/* <TableCell
                                sx={{
                                  textAlign: 'center',
                                  '&.MuiTableCell-root': {
                                    borderBottom:
                                      index ===
                                        product?.product_variants?.length - 1 &&
                                      product?.product_variants?.length <= 3
                                        ? theme.palette.border.light
                                        : 'unset'
                                  }
                                }}
                              >
                                <Typography>{item?.sku}</Typography>
                              </TableCell> */}
                                  {/* giá */}
                                  <TableCell className={classes.borderCell}>
                                    <Typography
                                      align="center"
                                      noWrap
                                      display={'flex'}
                                      alignItems={'center'}
                                      justifyContent={'center'}
                                    >
                                      {item?.price
                                        ? handlePrice(item?.price)
                                        : `${handlePrice(
                                            minPrice
                                          )} - ${handlePrice(maxPrice)}`}
                                      {(index === 0 &&
                                        product?.product_variants.length ===
                                          1) ||
                                      index > 0
                                        ? product?.status !== 'pending' && (
                                            <Box
                                              className="box-wrap"
                                              paddingLeft={'4px'}
                                            >
                                              <Box
                                                sx={{
                                                  display: 'flex',
                                                  justifyContent: 'center',
                                                  alignItems: 'center',
                                                  opacity: 0.7,
                                                  width: '100%',
                                                  height: '30px',
                                                  color:
                                                    theme.palette.mode ===
                                                    'dark'
                                                      ? '#fff'
                                                      : '#000'
                                                }}
                                              >
                                                <i
                                                  className="fa-solid fa-pencil"
                                                  style={{
                                                    cursor: 'pointer'
                                                  }}
                                                  onClick={() => {
                                                    setNewInformation(
                                                      variants[index]
                                                    );
                                                    setNameProduct(
                                                      product?.title
                                                    );
                                                    setOpenDialogConfirm(true);
                                                    setOpenDialogSettingPriceQuantity(
                                                      'price'
                                                    );
                                                  }}
                                                ></i>
                                              </Box>
                                            </Box>
                                          )
                                        : null}
                                    </Typography>
                                  </TableCell>
                                  {/* quantity */}
                                  <TableCell
                                    className={classes.borderCell}
                                    sx={{
                                      textAlign: 'center'
                                    }}
                                  >
                                    <Typography
                                      display={'flex'}
                                      alignItems={'center'}
                                      justifyContent={'center'}
                                      color={
                                        item?.inventory_quantity === 0
                                          ? '#ee4d2d'
                                          : 'inherit'
                                      }
                                    >
                                      {
                                        item?.inventory_quantity === 0
                                          ? 'Hết hàng'
                                          : item?.inventory_quantity
                                        // ? sumQuantity(product?.product_variants)
                                        //   : null
                                      }
                                      {(index === 0 &&
                                        product?.product_variants.length ===
                                          1) ||
                                      index > 0
                                        ? product?.status !== 'pending' && (
                                            <Box
                                              className="box-wrap"
                                              paddingLeft={'4px'}
                                            >
                                              <Box
                                                sx={{
                                                  display: 'flex',
                                                  justifyContent: 'center',
                                                  alignItems: 'center',
                                                  opacity: 0.7,
                                                  width: '100%',
                                                  height: '30px',
                                                  color:
                                                    theme.palette.mode ===
                                                    'dark'
                                                      ? '#fff'
                                                      : '#000'
                                                }}
                                              >
                                                <i
                                                  className="fa-solid fa-pencil"
                                                  style={{
                                                    cursor: 'pointer'
                                                  }}
                                                  onClick={() => {
                                                    setNewInformation(
                                                      variants[index]
                                                    );
                                                    setNameProduct(
                                                      product?.title
                                                    );
                                                    setOpenDialogConfirm(true);
                                                    setOpenDialogSettingPriceQuantity(
                                                      'quantity'
                                                    );
                                                  }}
                                                ></i>
                                              </Box>
                                            </Box>
                                          )
                                        : null}
                                    </Typography>
                                  </TableCell>
                                </>
                              ) : index >= 3 && index < variants?.length - 1 ? (
                                <>
                                  {index === 3 &&
                                  !openRevenue?.find(
                                    el => el === product.id
                                  ) ? (
                                    <>
                                      <TableCell
                                        className={classes.borderCell}
                                      ></TableCell>
                                      <TableCell
                                        colSpan={5}
                                        sx={{
                                          '&.MuiTableCell-root': {
                                            borderBottom:
                                              theme.palette.border.light
                                          }
                                        }}
                                      >
                                        <Divider
                                          onClick={() => {
                                            setOpenRevenue(prev => [
                                              ...prev,
                                              product.id
                                            ]);
                                          }}
                                          className={classes.expanded}
                                        >
                                          <Box
                                            className={classes.wrapDivider}
                                            style={{ borderColor: 'red' }}
                                          >
                                            <Typography>
                                              {variants?.length - 4} phân loại
                                              hàng khác
                                            </Typography>
                                            <ExpandMore />
                                          </Box>
                                        </Divider>
                                      </TableCell>
                                      <TableCell
                                        className={classes.borderCell}
                                      ></TableCell>
                                    </>
                                  ) : null}
                                  {openRevenue?.find(
                                    el => el === product.id
                                  ) ? (
                                    <>
                                      <TableCell
                                        width={92}
                                        className={classes.nonBorder}
                                      >
                                        <Typography noWrap>
                                          {item?.option1}{' '}
                                          {`${
                                            item?.option2 ? item?.option2 : ''
                                          }`}
                                        </Typography>
                                      </TableCell>

                                      <TableCell className={classes.nonBorder}>
                                        <Typography
                                          align="center"
                                          noWrap
                                          display={'flex'}
                                          alignItems={'center'}
                                          justifyContent={'center'}
                                        >
                                          {handlePrice(item?.price)}
                                          {product?.status !== 'pending' && (
                                            <Box
                                              className="box-wrap"
                                              paddingLeft={'4px'}
                                            >
                                              <Box
                                                sx={{
                                                  display: 'flex',
                                                  justifyContent: 'center',
                                                  alignItems: 'center',
                                                  opacity: 0.7,
                                                  width: '100%',
                                                  height: '30px',
                                                  color:
                                                    theme.palette.mode ===
                                                    'dark'
                                                      ? '#fff'
                                                      : '#000'
                                                }}
                                              >
                                                <i
                                                  className="fa-solid fa-pencil"
                                                  style={{
                                                    cursor: 'pointer'
                                                  }}
                                                  onClick={() => {
                                                    setNewInformation(
                                                      variants[index]
                                                    );
                                                    setNameProduct(
                                                      product?.title
                                                    );
                                                    setOpenDialogConfirm(true);
                                                    setOpenDialogSettingPriceQuantity(
                                                      'price'
                                                    );
                                                  }}
                                                ></i>
                                              </Box>
                                            </Box>
                                          )}
                                        </Typography>
                                      </TableCell>
                                      <TableCell className={classes.nonBorder}>
                                        <Typography
                                          noWrap
                                          display={'flex'}
                                          alignItems={'center'}
                                          justifyContent={'center'}
                                          color={
                                            item?.inventory_quantity === 0
                                              ? '#ee4d2d'
                                              : 'inherit'
                                          }
                                        >
                                          {item?.inventory_quantity === 0
                                            ? 'Hết hàng'
                                            : item?.inventory_quantity}
                                          {product?.status !== 'pending' && (
                                            <Box
                                              className="box-wrap"
                                              paddingLeft={'4px'}
                                            >
                                              <Box
                                                sx={{
                                                  display: 'flex',
                                                  justifyContent: 'center',
                                                  alignItems: 'center',
                                                  opacity: 0.7,
                                                  width: '100%',
                                                  height: '30px',
                                                  color:
                                                    theme.palette.mode ===
                                                    'dark'
                                                      ? '#fff'
                                                      : '#000'
                                                }}
                                              >
                                                <i
                                                  className="fa-solid fa-pencil"
                                                  style={{
                                                    cursor: 'pointer'
                                                  }}
                                                  onClick={() => {
                                                    setNewInformation(
                                                      variants[index]
                                                    );
                                                    setNameProduct(
                                                      product?.title
                                                    );
                                                    setOpenDialogConfirm(true);
                                                    setOpenDialogSettingPriceQuantity(
                                                      'quantity'
                                                    );
                                                  }}
                                                ></i>
                                              </Box>
                                            </Box>
                                          )}
                                        </Typography>
                                      </TableCell>
                                      {/* <TableCell sx={{ textAlign: 'center' }}>
                                      <Typography>{item?.sku}</Typography>
                                    </TableCell> */}
                                    </>
                                  ) : null}
                                </>
                              ) : index === variants.length - 1 &&
                                openRevenue?.find(el => el === product.id) ? (
                                <>
                                  <TableCell
                                    className={classes.borderCell}
                                  ></TableCell>
                                  <TableCell
                                    colSpan={5}
                                    className={classes.borderCell}
                                  >
                                    <Divider
                                      onClick={() => {
                                        setOpenRevenue(
                                          openRevenue?.filter(
                                            el => el !== product?.id
                                          )
                                        );
                                      }}
                                      className={classes.expanded}
                                    >
                                      <Box className={classes.wrapDivider}>
                                        <Typography>Đóng</Typography>
                                        <ExpandLessIcon />
                                      </Box>
                                    </Divider>
                                  </TableCell>
                                  <TableCell
                                    className={classes.borderCell}
                                  ></TableCell>
                                </>
                              ) : null}

                              {typeParams === 'rejected' && (
                                <TableCell
                                  align="center"
                                  className={classes.borderCell}
                                >
                                  <Typography>
                                    {product?.note_admin || ''}
                                  </Typography>
                                </TableCell>
                              )}

                              {typeParams === 'product_waiting' && (
                                <TableCell
                                  align="center"
                                  className={classes.borderCell}
                                  sx={{
                                    color: '#ffac69'
                                  }}
                                >
                                  {
                                    product?.report_violation?.report_category
                                      ?.text
                                  }
                                </TableCell>
                              )}

                              {/* state product */}
                              {typeParams === 'all' && index === 0 ? (
                                <TableCell
                                  sx={{
                                    textAlign: 'center',
                                    '&.MuiTableCell-root': {
                                      borderBottom:
                                        index ===
                                          product?.product_variants?.length -
                                            1 &&
                                        product?.product_variants?.length <= 3
                                          ? theme.palette.border.light
                                          : 'unset'
                                    }
                                  }}
                                >
                                  {(() => {
                                    switch (product?.status) {
                                      case 'activated':
                                        return (
                                          <Typography color={'#2e7d32'} noWrap>
                                            Đang hoạt động
                                          </Typography>
                                        );
                                      case 'pending':
                                        return (
                                          <Typography color={'#ffbe5e'} noWrap>
                                            Chờ duyệt
                                          </Typography>
                                        );
                                      case 'rejected':
                                        return (
                                          <Typography color={'#ff2020'} noWrap>
                                            Trả lại
                                          </Typography>
                                        );
                                      case 'draft':
                                        return (
                                          <Typography color={COLOR.BLUE} noWrap>
                                            Nháp
                                          </Typography>
                                        );
                                      case 'violated':
                                        return (
                                          <Typography color={'#ff2020'} noWrap>
                                            Đã tạm khóa
                                          </Typography>
                                        );
                                      case 'hidden':
                                        return (
                                          <Typography noWrap>Đã ẩn</Typography>
                                        );

                                      case 'warning':
                                        return (
                                          <Typography noWrap>
                                            Hạn chế hiển thị
                                          </Typography>
                                        );

                                      default:
                                        return null;
                                    }
                                  })()}
                                </TableCell>
                              ) : typeParams === 'all' &&
                                index < 3 &&
                                index === variants.length - 1 ? (
                                <TableCell
                                  className={classes.borderCell}
                                ></TableCell>
                              ) : null}

                              {/* btn option edit product */}
                              {index === 0 ? (
                                <TableCell
                                  className={
                                    product?.product_variants?.length > 1
                                      ? classes.nonBorder
                                      : classes.borderCell
                                  }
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
                                          label:
                                            product?.status !== 'pending'
                                              ? 'Cập nhật'
                                              : 'Chi tiết sản phẩm',
                                          icon: 'fa-light fa-pen',
                                          // hidden:
                                          //   product?.status === 'pending'
                                          //     ? true
                                          //     : false,
                                          action: () => {
                                            // if (product?.status !== 'pending') {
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
                                            // }
                                          }
                                        },
                                        {
                                          id: 'visibility',
                                          label:
                                            product?.status === 'activated'
                                              ? 'Ẩn'
                                              : 'Hiện',
                                          hidden: ![
                                            'activated',
                                            'hidden'
                                          ].includes(product?.status),

                                          icon: 'fa-solid fa-eye-slash',
                                          action: () => {
                                            setTypeAction(
                                              product?.status === 'activated'
                                                ? 'hidden'
                                                : 'activated'
                                            );
                                            setOpenDialogDelete(true);
                                          }
                                        },
                                        {
                                          id: 'copy',
                                          label: 'Sao chép liên kết',
                                          icon: 'fa-light fa-copy',
                                          action: () => {
                                            let originLocation =
                                              window.location.origin;
                                            navigator.clipboard.writeText(
                                              `${originLocation}/product/${product.id}/about`
                                            );
                                          }
                                        }
                                      ],
                                      [
                                        {
                                          id: 'preview',
                                          label: 'Xem trước',
                                          icon: 'fa-solid fa-eye',
                                          action: () => {
                                            dispatch(resetProduct());
                                            history.push(
                                              `/product/${product?.id}/about`
                                            );
                                          }
                                        },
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
                              ) : index < 3 && index === variants.length - 1 ? (
                                <TableCell
                                  className={classes.borderCell}
                                ></TableCell>
                              ) : null}
                            </TableRow>
                          ));
                        })
                      : null}
                  </TableBody>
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
              </Table>

              <SocialPagination
                count={Math.ceil(totalProductList / rowsPerPage)}
                page={page}
                rowsPerPage={rowsPerPage}
                onChangeRowsPerPage={handleChangeRowsPerPage}
                onChange={() => setHasMore(true)}
                renderItem={item => (
                  <PaginationItem
                    component={Link}
                    to={`/marketplace/shop/product_hosting?page_id=${page_owner_id}&page=${item.page}&type=${keyTab}${filterUrl}`}
                    {...item}
                  />
                )}
              />
            </TableContainer>
          )}
        </Box>
      </Box>
      {/* Khung giờ flash Sale */}
      {!flashSale && <CarouselList typeCard="flash_sale" />}

      {/* Khung giờ flash Sale
      {!flashSale && <FlashSaleList />} */}

      {renderButtonCheckBoxAll()}

      {openCategories && (
        <DialogCategories
          open={openCategories}
          handleClose={() => setOpenCategories(false)}
          categories={categories}
          setCategories={setCategories}
          productCategory={productCategory}
          setProductCategory={setProductCategory}
        />
      )}

      {openDialogConfirmDelete && (
        <DialogConfirmDelete
          open={openDialogConfirmDelete}
          handleClose={() => setOpenDialogConfirmDelete(false)}
          action={() => {
            deleteVariousCart();
          }}
          title="Xóa sản phẩm"
          text={`Bạn có muốn bỏ những sản phẩm này?`}
          labelButton="Xóa"
        />
      )}

      {openDialogHiddenAndShow && (
        <DialogHiddenAndShow
          open={openDialogHiddenAndShow}
          handleClose={() => setOpenDialogHiddenAndShow(false)}
          title={`${keyTab === 'is_active' ? 'Ẩn' : 'Hiện'} sản phẩm`}
          action={handleHiddenAndShowProduct}
          loading={isLoading}
          text={`Bạn có muốn ${keyTab === 'is_active' ? 'ẩn' : 'hiện'} ${
            listProductSelected?.length
          } sản phẩm này?`}
          labelButton="Đồng ý"
        />
      )}

      {openDialogConfirm && (
        <DialogConfirm
          open={openDialogConfirm}
          handleClose={handleCloseDialogFastUpdate}
          // action={() => {
          //   deleteVariousCart();
          // }}
          title={
            openDialogSettingPriceQuantity === 'price'
              ? 'Cập nhật giá'
              : 'Cập nhật kho hàng'
          }
          text={nameProduct}
          contentDialog={
            openDialogSettingPriceQuantity === 'price'
              ? ContentDialogPrice()
              : ContentDialogQuantity()
          }
          styleDialogContent={{
            minHeight: '150px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}
          hiddenButton={true}
          optionDialog={2}
          labelButton={['Hủy', 'Cập nhật']}
          actionOption={[
            () => {
              handleCloseDialogFastUpdate();
            },
            () => {
              handleFastUpdate(openDialogSettingPriceQuantity);
            }
          ]}
          btnDisabled={[
            false,
            openDialogSettingPriceQuantity === 'price'
              ? !(
                  infoProduct?.values?.priceNew &&
                  !infoProduct?.errors?.priceNew
                )
              : !(
                  infoProduct?.values?.quantityNew &&
                  !infoProduct?.errors?.quantityNew
                )
          ]}
          colorButton={[
            theme.palette.mode === 'dark' ? '#4b4b4b' : '#eeeeee',
            ''
          ]}
          styleInBtn={[
            {
              color: theme.palette.mode === 'dark' ? '#e4e6ea' : '#050505'
            },
            {}
          ]}
          styleHover={[
            '',
            {
              opacity: 0.8,
              backgroundColor: buttonColor.backgroundColor
            }
          ]}
        />
      )}

      {!!openDialogConfirmPage && (
        <DialogConfirmPage
          title="Cảnh báo"
          contentDialog={openDialogConfirmPage}
          open={!!openDialogConfirmPage}
          handleClose={() => setOpenDialogConfirmPage(null)}
          action={() => {
            if (!pageMarketList?.length) {
              history.push('/pages/creation');
              return;
            } else {
              history.push(`/page/${page_owner_id}/edit_page_info`);
            }
          }}
          labelButton={!pageMarketList?.length ? 'Tạo trang ngay' : 'Cập nhật'}
        />
      )}
    </>
  );
};

export default ManageProduct;
