import {
  Box,
  CardMedia,
  Checkbox,
  Chip,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputAdornment,
  Radio,
  RadioGroup,
  TextField,
  Typography
} from '@mui/material';
import { makeStyles, styled, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import moment from 'moment';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  createVoucherShopApi,
  getAndUpdateDetailVoucherShopApi
} from 'src/apis/socialMarketplace.api';
import { convertISOToFormattedDate } from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogAddProductFlashSale from 'src/components/Dialog/DialogAddProductFlashSale';
import NumericFormatCustom from 'src/components/Input/CurrencyTextField';
import DateTimePickerComponent from 'src/components/TimeDate/DateTimePickerComponent';
import { buttonColor } from 'src/constants/styles';
import { removeVietnameseAccents } from 'src/helpers/string';
import * as yup from 'yup';
import TableProduct from './TableProduct';
const CustomRadio = styled(Radio)({
  '&.Mui-checked': {
    color: '#7165e0 !important'
  }
});

const CustomTextField = styled(TextField)(({ theme }: any) => ({
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: theme.palette.mode === 'dark' ? 'white' : 'none'
    },
    '&.Mui-focused fieldset': {
      borderColor: buttonColor.backgroundColor
    },
    '&.Mui-error fieldset': {
      borderColor: 'red'
    }
  }
}));

const CustomFormHelperText = styled(FormHelperText)({
  '&.MuiFormHelperText-root.Mui-error': {
    color: 'red',
    marginLeft: '12px'
  }
});

const useStyles = makeStyles((theme: any) => ({
  wrapProduct: {
    width: '100%',
    marginTop: '16px',
    paddingBottom: '20px',
    borderRadius: '10px'
  },
  root: {
    width: '100%',
    backgroundColor: theme.palette.background.primary,
    padding: '20px',
    borderRadius: '10px'
  },
  wrapCardVoucher: {
    border: 'none',
    boxShadow: '0 0 17px 0 #e2e2e2',
    width: '202px',
    height: '64px',
    padding: '12px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '4px',
    cursor: 'pointer',
    overflow: 'hidden'
  },
  wrapIconRight: {
    backgroundColor: buttonColor.backgroundColor,
    width: '28px',
    height: '28px',
    position: 'absolute',
    borderTopRightRadius: '4px',
    top: 0,
    right: 0
  },
  iconContainer: {
    position: 'absolute',
    borderTop: '28px solid transparent',
    borderLeft: '28px solid #fff'
  },
  iconStyle: {
    width: '16px',
    height: '16px',
    opacity: 1,
    color: '#fff',
    position: 'absolute',
    top: '-20px',
    right: 0
  },
  filterDate: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'start',
    flexDirection: 'column'
  },
  textInput: {
    width: '30%',
    '& .MuiOutlinedInput-root': {
      height: '40px'
    },
    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ccc'
    }
  },
  checkBox: {
    color:
      theme.palette.mode === 'dark' ? 'white' : 'rgb(0 0 0 / 14%) !important',
    '&.Mui-checked': {
      color: `${buttonColor.backgroundColor} !important`
    }
  },
  wrapTypeDiscount: {
    display: 'flex',
    alignItems: 'start'
  },
  wrapButton: {
    marginTop: '10px',
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px'
  }
}));

const CUVoucher = props => {
  const { setOpenSnackbar, setNoti } = props;
  const classes = useStyles();
  const history = useHistory();
  const theme: any = useTheme();
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [openSelectProduct, setOpenSelectProduct] =
    React.useState<boolean>(false);
  const [selectedProducts, setSelectedProducts] = React.useState<any>([]);
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const match: any = useRouteMatch();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const view = searchParams.get('view');

  const result = 49 / 24;
  const roundedValue1: any = result.toFixed(8);
  const roundedValue2 = 12 - roundedValue1;

  const validationSchema = yup.object({
    title: yup
      .string()
      .required('Không được để trống ô')
      .max(25, 'Tối đa 25 ký tự'),
    code: yup
      .string()
      .matches(/^[A-Za-z0-9]+$/, 'Chỉ nhập ký tự A-Z và số 0-9')
      .required('Không được để trống ô')
      .max(10, 'Tối đa 10 ký tự'),
    amount: yup
      .string()
      .test(
        'is-valid-amount-1',
        'Giá trị thấp nhất nên là 1.000',
        function (amount, context) {
          const { parent } = context;
          if (amount && parent.discount_type === 'fix_amount') {
            return Number(amount) > 999;
          }
          return true;
        }
      )
      .test(
        'is-valid-amount-2',
        'Vui lòng nhập vào giá trị giữa 1 và 99',
        function (amount, context) {
          const { parent } = context;
          if (amount && parent.discount_type === 'by_percentage') {
            return Number(amount) < 100 && Number(amount) > 0;
          }
          return true;
        }
      )
      .test(
        'is-valid-amount-3',
        'Mức khuyến mãi theo phần trăm đang lớn hơn 69%.',
        function (amount, context) {
          const { parent } = context;
          if (amount && parent.discount_type === 'by_percentage') {
            return Number(amount) < 70;
          }
          return true;
        }
      )
      .test(
        'is-valid-amount-4',
        'Giá đã vượt qua giá trị tối đa 120.000.000đ',
        function (amount, context) {
          const { parent } = context;
          if (amount && parent.discount_type === 'fix_amount') {
            return Number(amount) < 120000000;
          }
          return true;
        }
      )
      .test(
        'is-valid-amount-5',
        'Mức khuyến mãi không được lớn hơn 69% Giá trị đơn hàng tối thiểu.',
        function (amount, context) {
          const { parent } = context;
          if (amount && parent.discount_type === 'fix_amount') {
            // tính toán 69% của giá trị đơn hàng tối thiểu
            const newMinimumBasketPrice = (
              (Number(parent?.minimum_basket_price || 0) * 69) /
              100
            ).toFixed(2);
            return Number(amount) < Number(newMinimumBasketPrice);
          }
          return true;
        }
      )
      .required('Không được để trống ô'),
    minimum_basket_price: yup
      .number()
      .required('Không được để trống ô')

      .max(120000000, 'Giá đã vượt qua giá trị tối đa 120.000.000đ')

      .typeError('Dữ liệu không hợp lệ vui lòng nhập lại'),
    usage_quantity: yup
      .number()
      .max(200000, 'Vui lòng nhập vào giá trị giữa 1 và 200000 ')
      .required('Không được để trống ô')
      .typeError('Dữ liệu không hợp lệ vui lòng nhập lại'),
    max_distribution_per_buyer: yup
      .number()
      .max(
        5,
        'Lưu ý: Số lượt sử dụng tối đa của mỗi Người mua không được vượt quá 5 lượt'
      )
      .required('Không được để trống ô')
      .typeError('Dữ liệu không hợp lệ vui lòng nhập lại'),

    start_time: yup
      .date()
      .test(
        'is-after-current',
        'Thời gian bắt đầu sau ít nhất 1 giờ so với thời gian hiện tại.',
        function (value) {
          return moment(value).isAfter(moment().add(1, 'hour'));
        }
      )
      .required('Ngày bắt đầu là trường bắt buộc'),
    end_time: yup
      .date()
      .test(
        'is-after-start',
        'Chương trình phải kéo dài ít nhất là 1h kể từ khi bắt đầu',
        function (_, { from }: any) {
          //dùng moment tính số giờ của end_time trừ start_time
          const hourDifference = moment(from[0].value?.end_time).diff(
            moment(from[0].value?.start_time),
            'hours'
          );
          return hourDifference >= 1;
        }
      )
      .required('Ngày kết thúc là trường bắt buộc')
  });
  const formik = useFormik({
    initialValues: {
      title: '',
      code: '',
      start_time: moment().add(2, 'hours').format('YYYY-MM-DDTHH:mm'),
      end_time: moment().add(3, 'hours').format('YYYY-MM-DDTHH:mm'),
      display_voucher_early: false,
      start_save_time: moment().format('YYYY-MM-DDTHH:mm'),
      voucher_type: match.params.id,
      reward_type: 'discount',
      discount_type: 'fix_amount',
      amount: '',
      maximum_discount_price: null,
      minimum_basket_price: null,
      usage_quantity: 1,
      max_distribution_per_buyer: 1,
      display_setting: 'display_on_all_pages',
      applicable_products:
        match.params.id === 'shop_voucher'
          ? 'all_products'
          : 'specific_products',
      product_ids: []
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      if (match.params?.id === 'product_voucher') {
        if (selectedProducts?.length === 0) {
          setNoti({
            code: 400,
            message: 'Vui lòng thêm sản phẩm'
          });
          setOpenSnackbar(true);

          return;
        }
      }

      createUpdateVoucher(values);
    }
  });

  const createUpdateVoucher = async data => {
    try {
      setIsLoading(true);
      if (!['product_voucher', 'shop_voucher'].includes(match.params.id)) {
        const dataUpdate = {
          title: data.title,
          code: data.code,
          start_time: data.start_time,
          end_time: convertISOToFormattedDate(formik.values.end_time),
          display_voucher_early: data.display_voucher_early,
          start_save_time: data.display_voucher_early
            ? data?.start_save_time || moment().format('YYYY-MM-DDTHH:mm')
            : null,
          discount_type: data.discount_type,
          amount: data.amount,
          maximum_discount_price: data.maximum_discount_price,
          minimum_basket_price: data.minimum_basket_price,
          usage_quantity: data.usage_quantity,
          product_ids:
            selectedProducts?.length > 0
              ? selectedProducts.map(el => Number(el.id))
              : []
        };
        const res = await getAndUpdateDetailVoucherShopApi(
          match.params.id,
          'PATCH',
          dataUpdate,
          productOwner?.page_owner_id
        );

        if (res.status === 200) {
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message: 'Cập nhật Voucher thành công!'
          });
          history.push(
            `/marketplace/shop/vouchers?page_id=${productOwner?.page_owner_id}&page=1&type=all`
          );
        }
      } else {
        let res = await createVoucherShopApi(
          {
            ...data,
            start_time: convertISOToFormattedDate(formik.values.start_time),
            end_time: convertISOToFormattedDate(formik.values.end_time),
            page_id:
              match.params.id === 'shop_voucher'
                ? null
                : productOwner?.page_owner_id,
            product_ids:
              selectedProducts?.length > 0
                ? selectedProducts.map(el => Number(el.id))
                : [],
            start_save_time: data.display_voucher_early
              ? data.start_save_time
              : null
          },
          productOwner?.page_owner_id
        );

        if (res.status === 200) {
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message: 'Tạo Voucher thành công!'
          });
          history.push(
            `/marketplace/shop/vouchers?page_id=${productOwner?.page_owner_id}&page=1&type=all`
          );
        }
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error.response?.data.error
          ? error.response?.data.error
          : 'Tạo Voucher thất bại'
      });
    } finally {
      setIsLoading(false);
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
  const listTypeVoucher = [
    [
      {
        id: 'fix_amount',
        username: 'fix_amount',
        label: 'Theo số tiền',
        styleLabel: {
          marginLeft: '16px'
        },
        checkbox: true,
        action: () => {
          formik.setFieldValue('discount_type', 'fix_amount');
          formik.setFieldValue('amount', '');
        }
      },
      {
        id: 'by_percentage',
        username: 'by_percentage',
        label: 'Theo phần trăm',
        styleLabel: {
          marginLeft: '16px'
        },
        checkbox: true,
        action: () => {
          formik.setFieldValue('discount_type', 'by_percentage');
          formik.setFieldValue('amount', '');
        }
      }
    ]
  ];

  const renderRow = (label, input, error: any = null) => {
    return (
      <>
        <Grid item xs={3.5}>
          <Typography fontSize={14} sx={{ textAlign: 'right' }}>
            {label}
          </Typography>
        </Grid>
        <Grid item xs={8.5}>
          {input}
        </Grid>
        <Grid item xs={3.5}></Grid>
        <Grid item xs={8.5} sx={{ paddingTop: '0 !important' }}>
          {view !== 'true' ? error : ''}
        </Grid>
      </>
    );
  };

  const fetchDataVoucher = async id => {
    const res = await getAndUpdateDetailVoucherShopApi(
      id,
      'GET',
      null,
      productOwner?.page_owner_id
    );

    if (res.status === 200) {
      const { data }: any = res;

      const dataUpdate = {
        title: data.title,
        code: data.code,
        start_time: data.start_time.slice(0, 16),
        end_time: data.end_time.slice(0, 16),
        display_voucher_early: data.display_voucher_early,
        start_save_time: data.start_save_time,
        voucher_type: data.voucher_type,
        reward_type: data.reward_type,
        discount_type: data.discount_type,
        amount: data.amount,
        maximum_discount_price: data.maximum_discount_price,
        minimum_basket_price: data.minimum_basket_price,
        usage_quantity: data.usage_quantity,
        max_distribution_per_buyer: data.max_distribution_per_buyer,
        display_setting: data.display_setting,
        applicable_products: data.applicable_products,
        product_ids: data.products
      };

      setSelectedProducts(data.products?.flatMap(item => item.product));
      formik.setValues(dataUpdate);
    }
  };

  React.useEffect(() => {
    if (
      match.params.id !== 'shop_voucher' &&
      match.params.id !== 'product_voucher'
    ) {
      fetchDataVoucher(match.params.id);
    }
  }, [match.params.id]);

  return (
    <Box className={classes.wrapProduct}>
      <Typography fontSize={22} fontWeight={500} gutterBottom>
        {view === 'true' ? 'Xem thông tin mã giảm giá' : 'Tạo mã giảm giá mới'}
      </Typography>
      <Box className={classes.root}>
        <Typography fontSize={18} fontWeight={500} mb={3}>
          Thông tin cơ bản
        </Typography>
        <Grid container spacing={2}>
          <Grid
            container
            item
            xs={7}
            spacing={2}
            sx={{ display: 'flex', alignItems: 'center' }}
          >
            {renderRow(
              'Loại mã',
              <Box className={classes.wrapCardVoucher}>
                <i
                  className={`fa-solid ${
                    match.params.id === 'shop_voucher'
                      ? 'fa-store'
                      : 'fa-bag-shopping'
                  }`}
                  style={{
                    marginRight: '10px',
                    color: buttonColor.backgroundColor
                  }}
                ></i>
                <span>
                  {match.params.id === 'shop_voucher' ||
                  formik.values.voucher_type === 'shop_voucher'
                    ? 'Voucher toàn Shop'
                    : 'Voucher sản phẩm'}
                </span>
                <Box className={classes.wrapIconRight}>
                  <Box className={classes.iconContainer}>
                    <i
                      className={`fa-solid fa-check fa-sm ${classes.iconStyle}`}
                    ></i>
                  </Box>
                </Box>
              </Box>
            )}
            {renderRow(
              'Tên chương trình giảm giá',
              <CustomTextField
                fullWidth
                name="title"
                size="small"
                placeholder="Nhập vào"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.title && !!formik.errors.title}
                InputProps={{
                  inputProps: {
                    maxLength: 25
                  },
                  readOnly: view === 'true',
                  endAdornment: (
                    <InputAdornment position="start">
                      <Typography color="#999">{`${formik.values.title.length}/25`}</Typography>
                    </InputAdornment>
                  )
                }}
              />,
              <CustomFormHelperText
                error={formik.touched.title && Boolean(formik.errors.title)}
              >
                {formik.touched.title && formik.errors.title}
              </CustomFormHelperText>
            )}
            {renderRow(
              'Mã voucher',
              <CustomTextField
                fullWidth
                name="code"
                size="small"
                placeholder="Nhập vào"
                value={formik.values.code}
                onChange={e => {
                  if (
                    ['shop_voucher', 'product_voucher'].includes(
                      match.params.id
                    )
                  ) {
                    formik.setFieldValue(
                      'code',
                      removeVietnameseAccents(e.target.value).toUpperCase()
                    );
                  }
                }}
                onBlur={formik.handleBlur}
                error={formik.touched.code && !!formik.errors.code}
                InputProps={{
                  inputProps: {
                    maxLength: 10,
                    readOnly: view === 'true'
                  },
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{
                        ml: 1,
                        pr: 1,
                        borderRight: theme.palette.border.light,
                        height: '100%'
                      }}
                    >
                      CODE
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="start">
                      <Typography color="#999">{`${formik.values.code.length}/10`}</Typography>
                    </InputAdornment>
                  )
                }}
              />,
              <>
                <CustomFormHelperText
                  error={formik.touched.code && Boolean(formik.errors.code)}
                >
                  {formik.touched.code && formik.errors.code}
                </CustomFormHelperText>
                <FormHelperText>
                  Vui lòng chỉ nhập các kí tự chữ cái (A-Z), số (0-9); tối đa 10
                  kí tự.
                </FormHelperText>
              </>
            )}
            {renderRow(
              'Thời gian sử dụng mã',
              <Box className={classes.filterDate}>
                <Box
                  sx={{ display: 'flex', alignItems: 'center', width: '100%' }}
                >
                  <DateTimePickerComponent
                    dateTime={formik.values.start_time}
                    error={view !== 'true' && !!formik.errors.start_time}
                    field="start_time"
                    formik={formik}
                    styleButton={{
                      '&.MuiButton-outlinedError': {
                        borderColor: 'red'
                      }
                    }}
                    disabled={view === 'true'}
                  />
                  <Typography pl={1} pr={1}>
                    <i className="fa-light fa-minus"></i>
                  </Typography>
                  <DateTimePickerComponent
                    dateTime={formik.values.end_time}
                    error={view !== 'true' && !!formik.errors.end_time}
                    field="end_time"
                    formik={formik}
                    styleButton={{
                      '&.MuiButton-outlinedError': {
                        borderColor: 'red'
                      }
                    }}
                    disabled={view === 'true'}
                  />
                </Box>
              </Box>,
              <Box
                mt={1}
                sx={{
                  display: 'flex',

                  width: '100%'
                }}
              >
                <Grid item sm={6}>
                  <CustomFormHelperText
                    error={Boolean(formik.errors.start_time)}
                  >
                    {formik.errors.start_time}
                  </CustomFormHelperText>
                </Grid>
                <Grid item sm={1}></Grid>
                <Grid item sm={6}>
                  <CustomFormHelperText error={Boolean(formik.errors.end_time)}>
                    {formik.errors.end_time}
                  </CustomFormHelperText>
                </Grid>
              </Box>
            )}
            <Grid item xs={3.5}></Grid>
            <Grid item xs={8.5}>
              <FormControlLabel
                control={
                  <Checkbox
                    className={classes.checkBox}
                    checked={formik.values.display_voucher_early}
                    onChange={() =>
                      view === 'true'
                        ? null
                        : formik.setFieldValue(
                            'display_voucher_early',
                            !formik.values.display_voucher_early
                          )
                    }
                  />
                }
                label={
                  <Typography fontSize={14}>
                    Cho phép lưu mã trước Thời gian sử dụng
                  </Typography>
                }
              />

              {formik.values.display_voucher_early ? (
                <>
                  <DateTimePickerComponent
                    dateTime={
                      formik.values.start_save_time ||
                      moment().format('YYYY-MM-DDTHH:mm')
                    }
                    field="start_save_time"
                    formik={formik}
                    disabled={view === 'true'}
                  />
                </>
              ) : null}
            </Grid>
            <Grid item xs={12}>
              <Typography fontSize={18} fontWeight={500}>
                Thiết lập mã giảm giá
              </Typography>
            </Grid>

            {renderRow(
              'Loại Voucher',
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={formik.values.reward_type}
                onChange={e =>
                  formik.setFieldValue('reward_type', e.target.value)
                }
              >
                <FormControlLabel
                  value="discount"
                  control={<CustomRadio size="small" />}
                  label={<Typography fontSize={14}>Khuyến Mãi</Typography>}
                />
                {/* <FormControlLabel
                  value="cashback"
                  control={<Radio size="small" />}
                  label={<Typography fontSize={14}>Hoàn Xu</Typography>}
                /> */}
              </RadioGroup>
            )}
            {renderRow(
              'Loại giảm giá | Mức giảm',
              <Box className={classes.wrapTypeDiscount}>
                <IconButtonOptions
                  name={listTypeVoucher?.map(
                    el =>
                      el?.find(item => item?.id === formik.values.discount_type)
                        ?.label
                  )}
                  icon={
                    <i
                      style={{ fontSize: '16px', color: '#000' }}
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
                    width: '200px'
                  }}
                  options={listTypeVoucher}
                  optionCheckDefault={'fix_amount'}
                  readOnly={view === 'true'}
                />

                <CustomTextField
                  placeholder={
                    formik.values.discount_type === 'fix_amount'
                      ? 'Nhập số tiền'
                      : 'Nhập giá trị lớn hơn 1%'
                  }
                  type="string"
                  name="amount"
                  size="medium"
                  error={formik.touched.amount && Boolean(formik.errors.amount)}
                  sx={{
                    '& .MuiOutlinedInput-input': {
                      height: '4px'
                    },
                    marginLeft: '-1px',
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '4px !important',
                      borderTopLeftRadius: 'unset !important',
                      borderBottomLeftRadius: 'unset !important'
                    },
                    width: '100%'
                  }}
                  InputProps={{
                    startAdornment: formik.values.discount_type ===
                      'fix_amount' && (
                      <InputAdornment
                        position="start"
                        sx={{
                          pr: 1,
                          borderRight: theme.palette.border.light,
                          height: '100%'
                        }}
                      >
                        ₫
                      </InputAdornment>
                    ),
                    endAdornment: formik.values.discount_type !==
                      'fix_amount' && (
                      <InputAdornment
                        position="start"
                        sx={{
                          mr: 1,
                          pl: 1,
                          borderLeft: theme.palette.border.light,
                          height: '100%'
                        }}
                      >
                        %GIẢM
                      </InputAdornment>
                    ),
                    inputComponent:
                      formik.values.discount_type === 'fix_amount' &&
                      (NumericFormatCustom as any),
                    readOnly: view === 'true'
                  }}
                  value={formik.values.amount}
                  onChange={formik.handleChange}
                  onKeyPress={handleKeyPress}
                  onPaste={handlePaste}
                  onBlur={formik.handleBlur}
                />
              </Box>,
              <FormHelperText
                error={formik.touched.amount && Boolean(formik.errors.amount)}
                sx={{
                  '&.Mui-error': {
                    color: 'red',
                    marginLeft: '12px'
                  }
                }}
              >
                {formik.touched.amount && formik.errors.amount}
              </FormHelperText>
            )}
            {renderRow(
              'Giá trị đơn hàng tối thiểu',
              <CustomTextField
                fullWidth
                name="minimum_basket_price"
                size="small"
                placeholder="Nhập vào"
                value={formik.values.minimum_basket_price}
                disabled={view === 'true'}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                onPaste={handlePaste}
                onKeyPress={handleKeyPress}
                error={
                  formik.touched.minimum_basket_price &&
                  !!formik.errors.minimum_basket_price
                }
                InputProps={{
                  inputProps: {
                    maxLength: 13
                  },
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{
                        ml: 1,
                        pr: 1,
                        borderRight: theme.palette.border.light,
                        height: '100%'
                      }}
                    >
                      ₫
                    </InputAdornment>
                  ),
                  inputComponent: NumericFormatCustom as any
                }}
              />,
              <CustomFormHelperText
                error={
                  formik.touched.minimum_basket_price &&
                  Boolean(formik.errors.minimum_basket_price)
                }
              >
                {formik.touched.minimum_basket_price &&
                  formik.errors.minimum_basket_price}
              </CustomFormHelperText>
            )}
            {renderRow(
              'Tổng lượt sử dụng tối đa',
              <CustomTextField
                fullWidth
                name="usage_quantity"
                size="small"
                placeholder="Nhập vào"
                value={formik.values.usage_quantity}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                onPaste={handlePaste}
                onKeyPress={handleKeyPress}
                error={
                  formik.touched.usage_quantity &&
                  !!formik.errors.usage_quantity
                }
                disabled={view === 'true'}
              />,
              <CustomFormHelperText
                error={
                  formik.touched.usage_quantity &&
                  Boolean(formik.errors.usage_quantity)
                }
              >
                {formik.touched.usage_quantity && formik.errors.usage_quantity}
              </CustomFormHelperText>
            )}
            {renderRow(
              'Lượt sử dụng tối đa/Người mua',
              <CustomTextField
                fullWidth
                name="max_distribution_per_buyer"
                size="small"
                placeholder="Nhập vào"
                value={formik.values.max_distribution_per_buyer}
                disabled={view === 'true'}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                onPaste={handlePaste}
                onKeyPress={handleKeyPress}
                error={
                  formik.touched.max_distribution_per_buyer &&
                  !!formik.errors.max_distribution_per_buyer
                }
              />,
              <CustomFormHelperText
                error={
                  formik.touched.max_distribution_per_buyer &&
                  Boolean(formik.errors.max_distribution_per_buyer)
                }
              >
                {formik.touched.max_distribution_per_buyer &&
                  formik.errors.max_distribution_per_buyer}
              </CustomFormHelperText>
            )}
            <Grid item xs={12}>
              <Typography fontSize={18} fontWeight={500}>
                Hiển thị mã giảm giá và các sản phẩm áp dụng
              </Typography>
            </Grid>
            {renderRow(
              'Thiết lập hiển thị',
              <RadioGroup
                aria-labelledby="group-label"
                name="row-radio"
                value={formik.values.display_setting}
                onChange={e =>
                  view === 'true'
                    ? null
                    : formik.setFieldValue('display_setting', e.target.value)
                }
              >
                <FormControlLabel
                  value="display_on_all_pages"
                  control={<CustomRadio size="small" />}
                  label={
                    <Typography fontSize={14}>Hiển thị nhiều nơi</Typography>
                  }
                />
                <FormControlLabel
                  value="to_be_shared_through_voucher_code"
                  control={<CustomRadio size="small" />}
                  label={
                    <Typography fontSize={14}>
                      Chia sẻ thông qua mã Voucher
                    </Typography>
                  }
                />
              </RadioGroup>
            )}
            {!selectedProducts?.length || match.params.id === 'shop_voucher'
              ? renderRow(
                  'Sản phẩm được áp dụng',
                  match.params.id === 'shop_voucher' ||
                    formik.values.voucher_type === 'shop_voucher' ? (
                    <Chip
                      label={
                        <Typography fontSize={16} fontWeight={600}>
                          Tất cả sản phẩm
                        </Typography>
                      }
                    />
                  ) : !selectedProducts?.length ? (
                    <ButtonCustom
                      label="Thêm sản phẩm"
                      icon={<i className="fa-light fa-plus"></i>}
                      style={{ width: '50%' }}
                      action={() => {
                        setOpenSelectProduct(true);
                      }}
                    />
                  ) : null
                )
              : null}
          </Grid>
          <Grid item xs={5}>
            <CardMedia
              component="img"
              image="https://i.ibb.co/ZzZf0rs/example-Voucher1.png"
              alt="Create Voucher"
            />

            <Typography fontSize={12} color="#666" sx={{ marginLeft: '20px' }}>
              Người mua có thể sử dụng voucher này cho tất cả sản phẩm của Shop
            </Typography>
          </Grid>
          {match.params.id !== 'shop_voucher' &&
          selectedProducts?.length > 0 ? (
            <Grid container spacing={2} item xs={12}>
              <Grid item xs={roundedValue1}>
                <Typography fontSize={14} sx={{ textAlign: 'right' }}>
                  Sản phẩm được áp dụng
                </Typography>
              </Grid>
              <Grid item xs={roundedValue2}>
                <TableProduct
                  readOnly={view === 'true'}
                  selectedProducts={selectedProducts}
                  setSelectedProducts={setSelectedProducts}
                  setOpenSelectProduct={setOpenSelectProduct}
                />
              </Grid>
            </Grid>
          ) : null}
        </Grid>

        <Box className={classes.wrapButton}>
          <ButtonInherit
            label={view === 'true' ? 'Trở về' : 'Huỷ'}
            action={() =>
              history.push(
                `/marketplace/shop/vouchers?page_id=${productOwner?.page_owner_id}&page=1&type=all`
              )
            }
          />
          {view !== 'true' && (
            <ButtonInherit
              label={
                match.params.id === 'product_voucher' ||
                match.params.id === 'shop_voucher'
                  ? 'Xác nhận'
                  : 'Cập nhật'
              }
              loading={isLoading}
              color={buttonColor.backgroundColor}
              action={() => {
                if (
                  Object.keys(formik.errors).length > 0 ||
                  !formik.values.title
                ) {
                  setNoti({
                    code: 400,
                    message: 'Vui lòng nhập đầy đủ và chính xác thông tin'
                  });
                  setOpenSnackbar(true);
                }
                formik.handleSubmit();
              }}
            />
          )}
        </Box>
      </Box>

      {openSelectProduct && (
        <DialogAddProductFlashSale
          open={openSelectProduct}
          handleClose={() => setOpenSelectProduct(false)}
          listProductsSelected={selectedProducts}
          setListProductsSelected={setSelectedProducts}
        />
      )}
    </Box>
  );
};

export default CUVoucher;
