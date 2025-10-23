import {
  Box,
  CardMedia,
  Checkbox,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  Switch,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import React from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import { CSSProperties, makeStyles } from '@mui/styles';
import { useTheme } from '@mui/material/styles';
import { convertMoneyToVietnameseDongString } from 'src/helpers/string';
import { buttonColor, lineClamp } from 'src/constants/styles';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import * as yup from 'yup';
import { useFormik } from 'formik';
const useStyles = makeStyles((theme: any) => ({
  textHeadCell: {
    color: theme.palette.mode === 'dark' ? '#fff' : '#666',
    fontSize: '14px !important',
    fontWeight: '500 !important'
  },
  subTextHeadCell: {
    color: theme.palette.mode === 'dark' ? '#eaeaea' : '#999',
    fontSize: '12px !important',
    fontWeight: '500 !important'
  }
}));
const schema = yup.object().shape({
  valuePromotion: yup
    .number()
    .min(5, 'Giá trị phải lớn hơn hoặc bằng 5')
    .max(90, 'Giá trị phải nhỏ hơn hoặc bằng 90')
    .nullable(),
  valuepromotionalProductQuantity: yup
    .number()
    .min(1, 'Vui lòng nhập vào giá trị giữa 1 và 1000')
    .max(1000, 'Vui lòng nhập vào giá trị giữa 1 và 1000')
    .nullable(),
  valueOrderLimit: yup
    .number()
    .min(1, 'Vui lòng nhập vào giá trị giữa 1 và 200000')
    .max(199999, 'Vui lòng nhập vào giá trị giữa 1 và 200000')
    .nullable()
});
interface HeadCell {
  id: number;
  title: string;
  sm: number;
  xs: number;
  align?: 'center' | 'left' | 'right';
  display?: 'block' | 'none' | 'flex';
}

export default function TableProductFlashSale(props) {
  const {
    listProductsSelected,
    setListProductsSelected,
    currentListProductsSelected,
    setCurrentListProductsSelected,
    canEdit
  } = props;
  const classes = useStyles();
  const theme = useTheme();
  const [openDialogConfirmDelete, setOpenDialogConfirmDelete] =
    React.useState<any>(false);
  const [openDialogConfirmDeleteSelected, setOpenDialogConfirmDeleteSelected] =
    React.useState<any>(false);
  const [productSelected, setProductSelected] = React.useState<any>();
  const [variantsSelected, setVariantsSelected] = React.useState<any>([]);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);

  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const formik = useFormik({
    initialValues: {
      valuePromotion: '',
      valuepromotionalProductQuantity: '',
      valueOrderLimit: ''
    },
    validationSchema: schema,
    onSubmit: () => {
      handleUpdateAll();
    }
  });
  const headCell: readonly HeadCell[] = [
    {
      id: 1,
      title: 'Phân loại hàng',
      sm: 16,
      xs: 10
    },
    {
      id: 2,
      title: 'Giá gốc',
      sm: 10,
      xs: 10,
      align: 'center'
    },
    {
      id: 3,
      title: 'Giá đã giảm',
      sm: !canEdit ? 15 : 10,
      xs: 10
    },
    {
      id: 4,
      title: 'Khuyến mãi',
      sm: 10,
      xs: 10
    },
    {
      id: 5,
      title: 'SL sản phẩm khuyến mãi',
      sm: 10,
      xs: 10
    },
    {
      id: 6,
      title: 'Kho hàng',
      sm: 10,
      xs: 10,
      align: 'center'
    },
    {
      id: 7,
      title: 'Giới hạn đặt hàng',
      sm: !canEdit ? 17 : 13,
      xs: 10
    },
    {
      id: 8,
      title: 'Bật/Tắt',
      sm: 8,
      xs: 10,
      align: 'center'
    },
    {
      id: 9,
      title: 'Hành động',
      sm: 8,
      xs: 10,
      align: 'center',
      display: !canEdit ? 'none' : 'block'
    }
  ];
  const handleDeleteProduct = () => {
    const _variantsSelected = variantsSelected.filter(
      variant => variant.product_id.toLocaleString() !== productSelected
    );
    setVariantsSelected(_variantsSelected);

    const _listProductsSelected = listProductsSelected.filter(
      product => product.id !== productSelected
    );
    setListProductsSelected(_listProductsSelected);
  };

  const handleSwicth = (event, item, indexProduct, indexItem) => {
    let _currentListProductsSelected: any;
    if (item.isSwitch) {
      _currentListProductsSelected = currentListProductsSelected.map(
        (product, index) => ({
          ...product,
          product_variants: product.product_variants.map((item, _index) => {
            if (index === indexProduct && _index === indexItem) {
              return {
                ...item,
                inventory_quantity:
                  parseInt(item.inventory_quantity) +
                  parseInt(item.promotionalProductQuantity),
                isSwitch: false
              };
            }
            return {
              ...item
            };
          })
        })
      );
      setCurrentListProductsSelected(_currentListProductsSelected);
    } else {
      //kiểm tra xem giá giảm có lớn hơn giá gốc và bé hơn 1000 không, số lượng khuyến mãi có lơn hơn số lượng hiện tại và bé hơn 1 không
      //=> nếu có báo lỗi
      const _promotion =
        (parseInt(item.price) - parseInt(item.discount)) / parseInt(item.price);
      if (
        item.discount >= item.price ||
        item.promotionalProductQuantity > item.inventory_quantity ||
        item.discount < 1000 ||
        item.promotionalProductQuantity < 1 ||
        _promotion < 0.05 ||
        _promotion > 0.9
      ) {
        _currentListProductsSelected = currentListProductsSelected.map(
          (product, index) => ({
            ...product,
            product_variants: product.product_variants.map(
              (variant, _index) => {
                if (index === indexProduct && _index === indexItem) {
                  return {
                    ...variant,
                    errorPrice: variant.discount
                      ? parseInt(variant.discount) < 1000
                        ? 'Giá trị thấp nhất nên là 1.000'
                        : parseInt(variant.discount) >= parseInt(variant.price)
                        ? 'Giá khuyến mãi phải thấp hơn giá trị niêm yết của sản phẩm'
                        : _promotion < 0.05 || _promotion > 0.9
                        ? 'Giá khuyến mãi phải nằm trong khoảng 5% đến 90%'
                        : null
                      : 'Không được để trống ô',
                    errorQuantity: variant.promotionalProductQuantity
                      ? parseInt(variant.promotionalProductQuantity) < 1
                        ? ` Số lượng kho phải lớn hơn 1 và nhỏ hơn ${variant.inventory_quantity}`
                        : parseInt(variant.promotionalProductQuantity) >
                          parseInt(variant.inventory_quantity)
                        ? ` Số lượng kho phải lớn hơn 1 và nhỏ hơn ${variant.inventory_quantity}`
                        : parseInt(variant.promotionalProductQuantity) > 1000
                        ? ` Số lượng kho phải bé hơn 1000`
                        : null
                      : 'Không được để trống ô'
                  };
                }
                return {
                  ...variant
                };
              }
            )
          })
        );
      } else {
        _currentListProductsSelected = currentListProductsSelected.map(
          (product, index) => ({
            ...product,
            product_variants: product.product_variants.map((item, _index) => {
              if (index === indexProduct && _index === indexItem) {
                return {
                  ...item,
                  inventory_quantity:
                    parseInt(item.inventory_quantity) -
                    parseInt(item.promotionalProductQuantity),
                  isSwitch: true,
                  errorPrice: null,
                  errorQuantity: null
                };
              }
              return {
                ...item
              };
            })
          })
        );
      }
    }
    setCurrentListProductsSelected(_currentListProductsSelected);
  };
  const handleUpdateAll = () => {
    if (variantsSelected.length > 0) {
      const _currentListProductsSelected = currentListProductsSelected.map(
        product => {
          return {
            ...product,
            //kiểm tra các variant có variant đã switch hoặc không được cheked sẽ giữ nguyên giá trị
            purchase_limit: !!product.product_variants.find(
              item =>
                item.isSwitch ||
                !variantsSelected.find(variant => variant.id === item.id)
            )
              ? product.purchase_limit
              : formik.values.valueOrderLimit,
            product_variants: product.product_variants.map(item => {
              if (variantsSelected.find(variant => variant.id === item.id)) {
                if (item.isSwitch) return item;
                let newDiscount = item.discount;
                let newPromotion = item.promotion;
                let newPromotionalProductQuantity =
                  item.promotionalProductQuantity;
                if (formik.values.valuePromotion) {
                  newDiscount = Math.max(
                    0,
                    Math.floor(
                      (parseInt(item.price) *
                        (100 - parseInt(formik.values.valuePromotion))) /
                        100
                    )
                  );
                  newPromotion = formik.values.valuePromotion;
                }
                if (formik.values.valuepromotionalProductQuantity) {
                  newPromotionalProductQuantity =
                    formik.values.valuepromotionalProductQuantity;
                }
                return {
                  ...item,
                  promotionalProductQuantity: newPromotionalProductQuantity,
                  promotion: newPromotion,
                  discount: newDiscount,
                  errorPrice: null,
                  errorQuantity: item?.errorQuantity
                    ? newPromotionalProductQuantity
                      ? parseInt(newPromotionalProductQuantity) < 1
                        ? ` Số lượng kho phải lớn hơn 1 và nhỏ hơn ${item.inventory_quantity}`
                        : parseInt(newPromotionalProductQuantity) >
                          parseInt(item.inventory_quantity)
                        ? ` Số lượng kho phải lớn hơn 1 và nhỏ hơn ${item.inventory_quantity}`
                        : parseInt(newPromotionalProductQuantity) > 1000
                        ? 'Số lượng trong kho phải bé hơn 1000'
                        : null
                      : 'Không được để trống ô'
                    : null
                };
              }
              return item;
            })
          };
        }
      );
      setCurrentListProductsSelected(_currentListProductsSelected);
    } else {
      const _currentListProductsSelected = currentListProductsSelected.map(
        product => {
          return {
            ...product,
            purchase_limit: !!product.product_variants.find(
              item => item.isSwitch
            )
              ? product.purchase_limit
              : formik.values.valueOrderLimit,
            product_variants: product.product_variants.map(item => {
              if (item.isSwitch) return item;
              let newDiscount = item.discount;
              let newPromotion = item.promotion;
              let newPromotionalProductQuantity =
                item.promotionalProductQuantity;
              if (formik.values.valuePromotion) {
                newDiscount = Math.max(
                  0,
                  Math.floor(
                    (parseInt(item.price) *
                      (100 - parseInt(formik.values.valuePromotion))) /
                      100
                  )
                );
                newPromotion = formik.values.valuePromotion;
              }
              if (formik.values.valuepromotionalProductQuantity) {
                newPromotionalProductQuantity =
                  formik.values.valuepromotionalProductQuantity;
              }
              return {
                ...item,
                promotionalProductQuantity: newPromotionalProductQuantity,
                promotion: newPromotion,
                discount: newDiscount,
                errorPrice: null,
                errorQuantity: item?.errorQuantity
                  ? newPromotionalProductQuantity
                    ? parseInt(newPromotionalProductQuantity) < 1
                      ? ` Số lượng kho phải lớn hơn 1 và nhỏ hơn ${item.inventory_quantity}`
                      : parseInt(newPromotionalProductQuantity) >
                        parseInt(item.inventory_quantity)
                      ? ` Số lượng kho phải lớn hơn 1 và nhỏ hơn ${item.inventory_quantity}`
                      : parseInt(newPromotionalProductQuantity) > 1000
                      ? 'Số lượng trong kho phải bé hơn 1000'
                      : null
                    : 'Không được để trống ô'
                  : null
              };
            })
          };
        }
      );
      setCurrentListProductsSelected(_currentListProductsSelected);
    }
  };
  const handleCheckBoxVariants = (event, item) => {
    if (
      variantsSelected.find(variant => {
        return variant.id === item.id;
      })
    ) {
      const _variantsSelected = variantsSelected.filter(
        variant => variant.id !== item.id
      );

      setVariantsSelected(_variantsSelected);
    } else {
      setVariantsSelected([
        ...variantsSelected,
        {
          id: item.id,
          product_id: item.product_id
        }
      ]);
    }
  };
  const handleCheckBoxProduct = (
    event: React.ChangeEvent<HTMLInputElement>,
    product
  ) => {
    if (event.target.checked) {
      const _variantsSelected = product.product_variants.map(variant => ({
        id: variant.id,
        product_id: variant.product_id
      }));
      setVariantsSelected([
        ...variantsSelected.filter(
          variant => variant.product_id.toLocaleString() !== product.id
        ),
        ..._variantsSelected
      ]);

      return;
    }
    setVariantsSelected([
      ...variantsSelected.filter(
        variant => variant.product_id.toLocaleString() !== product.id
      )
    ]);
  };
  const handleCheckBoxAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setVariantsSelected(
        currentListProductsSelected
          .flatMap(item => item.product_variants)
          .map(variant => ({
            id: variant.id,
            product_id: variant.product_id
          }))
      );
      return;
    }
    setVariantsSelected([]);
  };

  const handleInputChange = (event, type, productIndex, itemIndex) => {
    let _currentListProductsSelected;

    if (type === 'discount') {
      _currentListProductsSelected = currentListProductsSelected.map(
        (product, index) => ({
          ...product,
          product_variants: product.product_variants.map((item, _index) => {
            if (index === productIndex && _index === itemIndex) {
              const _promotion = Math.max(
                0,
                Math.floor(
                  ((parseInt(item.price) - parseInt(event.target.value || 0)) *
                    100) /
                    parseInt(item.price)
                )
              );

              return {
                ...item,
                promotion: _promotion,
                discount: event.target.value
                  ? parseInt(event.target.value)
                  : '',
                errorPrice: event.target.value
                  ? parseInt(event.target.value || 0) < 1000
                    ? 'Giá trị thấp nhất nên là 1.000'
                    : parseInt(event.target.value || 0) >= parseInt(item.price)
                    ? 'Giá khuyến mãi phải thấp hơn giá trị niêm yết của sản phẩm'
                    : _promotion < 5 || _promotion > 90
                    ? 'Giá khuyến mãi phải nằm trong khoảng 5% đến 90%'
                    : null
                  : 'Không được để trống ô'
              };
            }
            return {
              ...item
            };
          })
        })
      );
    } else if (type === 'promotion') {
      _currentListProductsSelected = currentListProductsSelected.map(
        (product, index) => ({
          ...product,
          product_variants: product.product_variants.map((item, _index) => {
            if (index === productIndex && _index === itemIndex) {
              return {
                ...item,
                promotion: event.target.value
                  ? parseInt(event.target.value)
                  : '',
                discount: Math.max(
                  0,
                  Math.floor(
                    (parseInt(item.price) *
                      (100 - parseInt(event.target.value || 0))) /
                      100
                  )
                ),
                errorPrice: event.target.value
                  ? parseInt(event.target.value || 0) < 1
                    ? 'Giá khuyến mãi phải thấp hơn giá trị niêm yết của sản phẩm'
                    : parseInt(event.target.value || 0) >= 100
                    ? 'Giá trị thấp nhất nên là 1.000'
                    : parseInt(event.target.value) < 5 ||
                      parseInt(event.target.value) > 90
                    ? 'Giá khuyến mãi phải nằm trong khoảng 5% đến 90%'
                    : null
                  : 'Không được để trống ô'
              };
            }
            return {
              ...item
            };
          })
        })
      );
    } else if (type === 'promotionalProductQuantity') {
      _currentListProductsSelected = currentListProductsSelected?.map(
        (product, index) => ({
          ...product,
          product_variants: product.product_variants.map((item, _index) => {
            if (index === productIndex && _index === itemIndex) {
              return {
                ...item,
                promotionalProductQuantity: event.target.value
                  ? parseInt(event.target.value)
                  : '',
                errorQuantity: event.target.value
                  ? parseInt(event.target.value || 0) < 1
                    ? ` Số lượng kho phải lớn hơn 1 và nhỏ hơn ${item.inventory_quantity}`
                    : parseInt(event.target.value || 0) >
                      parseInt(item.inventory_quantity)
                    ? ` Số lượng kho phải lớn hơn 1 và nhỏ hơn ${item.inventory_quantity}`
                    : parseInt(event.target.value || 0) > 1000
                    ? 'Số lượng trong kho phải bé hơn 1000'
                    : null
                  : 'Không được để trống ô'
              };
            }
            return {
              ...item
            };
          })
        })
      );
    }
    setCurrentListProductsSelected(_currentListProductsSelected);
  };

  const handleChangePurchaseLimit = (event, indexProduct) => {
    const _currentListProductsSelected = currentListProductsSelected.map(
      (product, index) => {
        if (index === indexProduct) {
          return {
            ...product,
            purchase_limit: event.target.value || ''
          };
        }
        return product;
      }
    );
    setCurrentListProductsSelected(_currentListProductsSelected);
  };

  const handleTurnOnAllSelected = () => {
    if (variantsSelected.length > 0) {
      const _currentListProductsSelected = currentListProductsSelected.map(
        product => {
          return {
            ...product,
            product_variants: product.product_variants.map(item => {
              if (variantsSelected.find(variant => variant.id === item.id)) {
                if (item?.isSwitch) {
                  return item;
                }

                //kiểm tra xem giá giảm có lớn hơn giá gốc và bé hơn 1000 không, số lượng khuyến mãi có lơn hơn số lượng hiện tại và bé hơn 1 không
                //=> nếu có báo lỗi
                const _promotion =
                  (parseInt(item.price) - parseInt(item.discount)) /
                  parseInt(item.price);

                if (
                  item.discount >= item.price ||
                  item.promotionalProductQuantity > item.inventory_quantity ||
                  item.discount < 1000 ||
                  item.promotionalProductQuantity < 1 ||
                  _promotion < 0.05 ||
                  _promotion > 0.9
                ) {
                  return {
                    ...item,
                    errorPrice: item.discount
                      ? parseInt(item.discount) < 1000
                        ? 'Giá trị thấp nhất nên là 1.000'
                        : parseInt(item.discount) >= parseInt(item.price)
                        ? 'Giá khuyến mãi phải thấp hơn giá trị niêm yết của sản phẩm'
                        : _promotion < 0.05 || _promotion > 0.9
                        ? 'Giá khuyến mãi phải nằm trong khoảng 5% đến 90%'
                        : null
                      : 'Không được để trống ô',
                    errorQuantity: item.promotionalProductQuantity
                      ? parseInt(item.promotionalProductQuantity) < 1
                        ? ` Số lượng kho phải lớn hơn 1 và nhỏ hơn ${item.inventory_quantity}`
                        : parseInt(item.promotionalProductQuantity) >
                          parseInt(item.inventory_quantity)
                        ? ` Số lượng kho phải lớn hơn 1 và nhỏ hơn ${item.inventory_quantity}`
                        : parseInt(item.promotionalProductQuantity) > 1000
                        ? 'Số lượng trong kho phải bé hơn 1000'
                        : null
                      : 'Không được để trống ô'
                  };
                } else {
                  return {
                    ...item,
                    inventory_quantity:
                      parseInt(item.inventory_quantity) -
                      parseInt(item.promotionalProductQuantity),
                    isSwitch: true
                  };
                }
              }
              return item;
            })
          };
        }
      );
      setCurrentListProductsSelected(_currentListProductsSelected);
    }
  };

  const handleTurnOffAllSelected = () => {
    if (variantsSelected.length > 0) {
      const _currentListProductsSelected = currentListProductsSelected.map(
        product => {
          return {
            ...product,
            product_variants: product.product_variants.map(item => {
              const itemSelected = variantsSelected.find(
                variant => variant.id === item.id
              );
              if (!!itemSelected && item?.isSwitch) {
                return {
                  ...item,
                  inventory_quantity:
                    parseInt(item.inventory_quantity) +
                    parseInt(item.promotionalProductQuantity),
                  isSwitch: false
                };
              }
              return item;
            })
          };
        }
      );
      setCurrentListProductsSelected(_currentListProductsSelected);
    }
  };

  const handleDeleteAllSelected = () => {
    if (variantsSelected.length > 0) {
      const _listProductsSelected = listProductsSelected
        .map(product => {
          return {
            ...product,
            product_variants: product.product_variants.filter(
              item => !variantsSelected.find(variant => variant.id === item.id)
            )
          };
        })
        .filter(product => product.product_variants.length > 0);
      setListProductsSelected(_listProductsSelected);
      setVariantsSelected([]);
    }
  };
  const handleKeyPress = event => {
    const charCode = event.which || event.keyCode;
    // Kiểm tra xem phím được nhấn có phải là số không
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  };
  const handlePaste = e => {
    e.preventDefault(); // Ngăn chặn hành động dán mặc định
  };
  return (
    <Box>
      <Grid container>
        {!!canEdit && (
          <Grid
            item
            sm={12}
            style={{
              border: '1px solid #e5e5e5',
              borderRadius: '10px',
              padding: '10px 5px',
              margin: '10px 0px',
              backgroundColor:
                theme.palette.mode === 'dark' ? '#6d6d6d' : '#f6f6f6'
            }}
          >
            <Grid container spacing={1} padding={'10px'}>
              <Grid item sm={12}>
                <Grid container spacing={1} columns={100}>
                  <Grid item sm={20}>
                    <Typography className={classes.textHeadCell}>
                      Chỉnh sửa hàng loạt
                    </Typography>
                    <Typography className={classes.subTextHeadCell}>
                      đã chọn {variantsSelected.length} phân loại hàng
                    </Typography>
                  </Grid>
                  <Grid item sm={10}>
                    <Typography
                      className={classes.textHeadCell}
                      textAlign={'left'}
                    >
                      Khuyến Mãi
                    </Typography>
                  </Grid>
                  <Grid item sm={10}>
                    <Typography
                      className={classes.textHeadCell}
                      textAlign={'left'}
                    >
                      SL sản phẩm khuyến mãi
                    </Typography>
                  </Grid>
                  <Grid item sm={10}>
                    <Typography
                      className={classes.textHeadCell}
                      textAlign={'left'}
                    >
                      Giới hạn đặt hàng
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item sm={12}>
                <Grid container spacing={2} columns={100}>
                  <Grid item sm={20}></Grid>
                  <Grid item sm={10}>
                    <TextField
                      id="valuePromotion"
                      name="valuePromotion"
                      size="small"
                      value={formik.values.valuePromotion}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      onKeyPress={handleKeyPress}
                      onPaste={handlePaste}
                      error={
                        formik.touched.valuePromotion &&
                        Boolean(formik.errors.valuePromotion)
                      }
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="start">
                            <Typography
                              style={{
                                borderLeft: '1px solid #ccc',
                                paddingLeft: '6px',
                                fontSize: '10px'
                              }}
                            >
                              % GIẢM
                            </Typography>
                          </InputAdornment>
                        )
                      }}
                    />
                  </Grid>
                  <Grid item sm={10}>
                    <TextField
                      size="small"
                      id="valuepromotionalProductQuantity"
                      name="valuepromotionalProductQuantity"
                      value={formik.values.valuepromotionalProductQuantity}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      onKeyPress={handleKeyPress}
                      onPaste={handlePaste}
                      error={
                        formik.touched.valuepromotionalProductQuantity &&
                        Boolean(formik.errors.valuepromotionalProductQuantity)
                      }
                    />
                  </Grid>
                  <Grid item sm={10}>
                    <TextField
                      size="small"
                      id="valueOrderLimit"
                      name="valueOrderLimit"
                      value={formik.values.valueOrderLimit}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      onKeyPress={handleKeyPress}
                      onPaste={handlePaste}
                      error={
                        formik.touched.valueOrderLimit &&
                        Boolean(formik.errors.valueOrderLimit)
                      }
                    />
                  </Grid>
                  <Grid item sm={15}>
                    <ButtonInherit
                      label={
                        variantsSelected.length > 0
                          ? 'Cập nhật được chọn'
                          : 'Cập nhật hàng loạt'
                      }
                      style={{
                        fontSize: '12px',
                        color: theme.palette.mode === 'dark' ? '#fff' : '#666'
                      }}
                      action={formik.handleSubmit}
                    />
                  </Grid>
                  <Grid item sm={10}>
                    <ButtonInherit
                      label="Bật"
                      disabled={variantsSelected.length === 0}
                      action={handleTurnOnAllSelected}
                      style={{
                        fontSize: '12px',
                        color: theme.palette.mode === 'dark' ? '#fff' : '#666',
                        width: '100%'
                      }}
                    />
                  </Grid>
                  <Grid item sm={10}>
                    <ButtonInherit
                      label="Tắt"
                      action={handleTurnOffAllSelected}
                      disabled={variantsSelected.length === 0}
                      style={{
                        fontSize: '12px',
                        color: theme.palette.mode === 'dark' ? '#fff' : '#666'
                      }}
                    />
                  </Grid>
                  <Grid item sm={10}>
                    <ButtonInherit
                      label="Xóa"
                      action={() => setOpenDialogConfirmDeleteSelected(true)}
                      disabled={variantsSelected.length === 0}
                      style={{
                        fontSize: '12px',
                        color: theme.palette.mode === 'dark' ? '#fff' : '#666'
                      }}
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item sm={12}>
                <Grid container spacing={2} columns={100}>
                  <Grid item sm={20}></Grid>
                  <Grid item sm={10}>
                    <FormHelperText
                      error={
                        formik.touched.valuePromotion &&
                        Boolean(formik.errors.valuePromotion)
                      }
                      style={{
                        fontSize: '10px',
                        fontWeight: '500'
                      }}
                    >
                      {formik.touched.valuePromotion &&
                        formik.errors.valuePromotion}
                    </FormHelperText>
                  </Grid>
                  <Grid item sm={10}>
                    <FormHelperText
                      error={
                        formik.touched.valuepromotionalProductQuantity &&
                        Boolean(formik.errors.valuepromotionalProductQuantity)
                      }
                      style={{
                        fontSize: '10px',
                        fontWeight: '500'
                      }}
                    >
                      {formik.touched.valuepromotionalProductQuantity &&
                        formik.errors.valuepromotionalProductQuantity}
                    </FormHelperText>
                  </Grid>
                  <Grid item sm={10}>
                    <FormHelperText
                      error={
                        formik.touched.valueOrderLimit &&
                        Boolean(formik.errors.valueOrderLimit)
                      }
                      style={{
                        fontSize: '10px',
                        fontWeight: '500'
                      }}
                    >
                      {formik.touched.valueOrderLimit &&
                        formik.errors.valueOrderLimit}
                    </FormHelperText>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        )}
        <Grid
          item
          sm={12}
          style={{
            border: '1px solid #e5e5e5',
            borderRadius: '10px',
            padding: '10px 5px',
            margin: '10px 0px',
            backgroundColor:
              theme.palette.mode === 'dark' ? '#6d6d6d' : '#f6f6f6'
          }}
        >
          <Grid
            container
            columns={100}
            style={{
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {!!canEdit ? (
              <Grid item sm={4}>
                <Checkbox
                  checked={
                    currentListProductsSelected.flatMap(
                      item => item.product_variants
                    ).length > 0 &&
                    variantsSelected.length ===
                      currentListProductsSelected.flatMap(
                        item => item.product_variants
                      ).length
                  }
                  indeterminate={
                    variantsSelected.length > 0 &&
                    variantsSelected.length <
                      currentListProductsSelected.flatMap(
                        item => item.product_variants
                      ).length
                  }
                  onChange={handleCheckBoxAll}
                />
              </Grid>
            ) : (
              <Grid item sm={1}></Grid>
            )}
            {headCell.map(item => (
              <Grid
                key={item.id}
                item
                sm={item.sm}
                xs={item.xs}
                display={item?.display}
              >
                <Typography
                  className={classes.textHeadCell}
                  textAlign={item.align ? item.align : 'left'}
                >
                  {item.title}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Grid>
        {currentListProductsSelected.length > 0 &&
          currentListProductsSelected?.map((product, indexProduct) => {
            return (
              <Grid
                item
                sm={12}
                style={{
                  border: '1px solid #e5e5e5',
                  borderRadius: '10px',

                  margin: '10px 0px'
                }}
              >
                <Grid container>
                  <Grid
                    item
                    sm={12}
                    style={{
                      backgroundColor:
                        theme.palette.mode === 'dark' ? '#6d6d6d' : '#fafafa',
                      padding: '10px 5px',
                      borderTopRightRadius: '10px',
                      borderTopLeftRadius: '10px'
                    }}
                  >
                    <Grid
                      container
                      columns={100}
                      style={{
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      {!!canEdit ? (
                        <Grid item sm={4}>
                          <Checkbox
                            checked={
                              product.product_variants.length > 0 &&
                              product.product_variants.length ===
                                variantsSelected.filter(
                                  variant =>
                                    variant.product_id.toLocaleString() ===
                                    product.id
                                ).length
                            }
                            indeterminate={
                              variantsSelected.filter(
                                variant =>
                                  variant.product_id.toLocaleString() ===
                                  product.id
                              ).length > 0 &&
                              product.product_variants.length >
                                variantsSelected.filter(
                                  variant =>
                                    variant.product_id.toLocaleString() ===
                                    product.id
                                ).length
                            }
                            onChange={e => handleCheckBoxProduct(e, product)}
                          />
                        </Grid>
                      ) : (
                        <Grid item sm={1}></Grid>
                      )}
                      <Grid item sm={26}>
                        <Grid container spacing={1}>
                          <Grid
                            item
                            sm={20}
                            display={'flex'}
                            alignItems={'center'}
                          >
                            <CardMedia
                              sx={{
                                width: '100%',
                                objectFit: 'contain'
                              }}
                              component="img"
                              src={
                                product?.product_image_attachments?.[0]
                                  ?.attachment?.preview_url
                              }
                              alt={product?.title || 'img_product'}
                            />
                          </Grid>
                          <Grid
                            item
                            sm={80}
                            display={'flex'}
                            alignItems={'center'}
                          >
                            <Tooltip title={product?.title}>
                              <Typography
                                className={classes.textHeadCell}
                                style={{
                                  ...(lineClamp(2) as CSSProperties)
                                }}
                              >
                                {product?.title}
                              </Typography>
                            </Tooltip>
                          </Grid>
                        </Grid>
                      </Grid>
                      <Grid item sm={!canEdit ? 45 : 40}></Grid>

                      <Grid item sm={18}>
                        <TextField
                          size="small"
                          value={product?.purchase_limit || ''}
                          disabled={
                            !canEdit ||
                            !!product?.product_variants?.find(
                              item => item.isSwitch
                            )
                          }
                          onChange={event =>
                            handleChangePurchaseLimit(event, indexProduct)
                          }
                          placeholder="Không hạn mức"
                          onKeyPress={handleKeyPress}
                          onPaste={handlePaste}
                        />
                      </Grid>
                      <Grid item sm={2}></Grid>
                      <Grid
                        item
                        sm={8}
                        display={!canEdit ? 'none' : 'block'}
                        sx={{ textAlign: 'center' }}
                      >
                        <IconButton
                          aria-label="delete"
                          onClick={() => {
                            setProductSelected(product.id);
                            setOpenDialogConfirmDelete(true);
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Grid>
                    </Grid>
                  </Grid>
                  {product?.product_variants?.map((item, indexItem) => {
                    const startIndexProductTitle =
                      item.title.indexOf(product.title) + product.title.length;
                    let extractedSubstringItemTitle = item.title.substring(
                      startIndexProductTitle
                    );
                    if (extractedSubstringItemTitle.trim() === '') {
                      extractedSubstringItemTitle = product.title;
                    }

                    return (
                      <Grid
                        item
                        sm={12}
                        style={{
                          padding: '10px 5px'
                        }}
                      >
                        <Grid
                          container
                          columns={100}
                          style={{
                            display: 'flex',
                            alignItems: 'center'
                          }}
                          spacing={1}
                        >
                          {!!canEdit ? (
                            <Grid item sm={4}>
                              <Checkbox
                                checked={
                                  !!variantsSelected.find(
                                    variant =>
                                      variant.id.toLocaleString() ===
                                      item.id.toLocaleString()
                                  )
                                }
                                onChange={e => handleCheckBoxVariants(e, item)}
                              />
                            </Grid>
                          ) : (
                            <Grid item sm={1}></Grid>
                          )}
                          <Grid item sm={16}>
                            <Tooltip title={item.title}>
                              <Typography
                                className={classes.textHeadCell}
                                style={{
                                  ...(lineClamp(1) as CSSProperties)
                                }}
                              >
                                {extractedSubstringItemTitle}
                              </Typography>
                            </Tooltip>
                          </Grid>
                          <Grid item sm={10}>
                            <Typography
                              className={classes.textHeadCell}
                              textAlign={'center'}
                            >
                              {convertMoneyToVietnameseDongString(item.price)}
                            </Typography>
                          </Grid>
                          <Grid item sm={!canEdit ? 15 : 10}>
                            <TextField
                              size="small"
                              value={item.discount}
                              disabled={item.isSwitch || !canEdit}
                              onChange={event =>
                                handleInputChange(
                                  event,
                                  'discount',
                                  indexProduct,
                                  indexItem
                                )
                              }
                              onKeyPress={handleKeyPress}
                              onPaste={handlePaste}
                              error={!!item?.errorPrice}
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <Typography
                                      style={{
                                        borderRight: '1px solid #ccc',
                                        paddingRight: '6px'
                                      }}
                                    >
                                      đ
                                    </Typography>
                                  </InputAdornment>
                                )
                              }}
                            />
                          </Grid>
                          <Grid item sm={10}>
                            <TextField
                              size="small"
                              value={item.promotion}
                              disabled={item.isSwitch || !canEdit}
                              onChange={event =>
                                handleInputChange(
                                  event,
                                  'promotion',
                                  indexProduct,
                                  indexItem
                                )
                              }
                              onKeyPress={handleKeyPress}
                              onPaste={handlePaste}
                              error={!!item?.errorPrice}
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position="start">
                                    <Typography
                                      style={{
                                        borderLeft: '1px solid #ccc',
                                        paddingLeft: '6px',
                                        fontSize: '10px'
                                      }}
                                    >
                                      % GIẢM
                                    </Typography>
                                  </InputAdornment>
                                )
                              }}
                            />
                          </Grid>
                          <Grid item sm={10}>
                            <TextField
                              size="small"
                              value={item?.promotionalProductQuantity}
                              disabled={item.isSwitch || !canEdit}
                              onKeyPress={handleKeyPress}
                              onPaste={handlePaste}
                              onChange={event =>
                                handleInputChange(
                                  event,
                                  'promotionalProductQuantity',
                                  indexProduct,
                                  indexItem
                                )
                              }
                              error={!!item?.errorQuantity}
                            />
                          </Grid>
                          <Grid item sm={10}>
                            <Typography
                              className={classes.textHeadCell}
                              textAlign={'center'}
                            >
                              {item.inventory_quantity}
                            </Typography>
                          </Grid>
                          <Grid item sm={14}></Grid>

                          <Grid item sm={!canEdit ? 13 : 8}>
                            {!canEdit ? (
                              <Typography
                                className={classes.textHeadCell}
                                textAlign={'center'}
                              >
                                {item.isSwitch ? 'Bật' : 'Tắt'}
                              </Typography>
                            ) : (
                              <Switch
                                checked={item.isSwitch}
                                onChange={event =>
                                  handleSwicth(
                                    event,
                                    item,
                                    indexProduct,
                                    indexItem
                                  )
                                }
                                style={{ color: buttonColor.backgroundColor }}
                              />
                            )}
                          </Grid>
                          <Grid item sm={!!canEdit ? 30 : 27}></Grid>
                          <Grid item sm={30}>
                            <FormHelperText error={!!item?.errorPrice}>
                              {item?.errorPrice}
                            </FormHelperText>
                          </Grid>
                          <Grid item sm={20}>
                            <FormHelperText error={!!item?.errorQuantity}>
                              {item?.errorQuantity}
                            </FormHelperText>
                          </Grid>
                        </Grid>
                      </Grid>
                    );
                  })}
                </Grid>
              </Grid>
            );
          })}
      </Grid>
      {openDialogConfirmDelete && (
        <DialogConfirmDelete
          open={openDialogConfirmDelete}
          handleClose={() => setOpenDialogConfirmDelete(false)}
          action={() => {
            handleDeleteProduct();
            setOpenDialogConfirmDelete(false);
          }}
          title="Xóa sản phẩm"
          text={`Bạn có chắc chắn muốn xóa sản phẩm này?`}
          labelButton="Xóa"
        />
      )}

      <DialogConfirmDelete
        open={openDialogConfirmDeleteSelected}
        handleClose={() => setOpenDialogConfirmDeleteSelected(false)}
        action={() => {
          handleDeleteAllSelected();
          setOpenDialogConfirmDeleteSelected(false);
        }}
        title="Xóa tất cả lựa chọn"
        text={`Bạn có chắc chắn muốn xóa tất cả lựa chọn không?`}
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
