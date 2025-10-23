import {
  Box,
  Chip,
  CircularProgress,
  FormHelperText,
  Grid,
  InputAdornment,
  Stack,
  TextField,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useHistory, useRouteMatch } from 'react-router-dom';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { boxShadow, buttonColor } from 'src/constants/styles';
import moment from 'moment';

import { useSelector } from 'react-redux';
import EditIcon from '@mui/icons-material/Edit';
import { useFormik } from 'formik';
import * as yup from 'yup';
import TableProductShopProgram from './TableProductShopProgram';
import { getDetailShopProgramApi } from 'src/apis/socialMarketplace.api';
import { isTemplateExpression } from 'typescript';
import DateTimePickerComponent from 'src/components/TimeDate/DateTimePickerComponent';

const useStyles = makeStyles((theme: Theme) => ({
  basicInformation: {
    padding: '24px',
    marginBottom: '20px',
    borderRadius: '10px',
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526',
    ...boxShadow
  },
  timeFrame: {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    fontSize: '14px !important',
    paddingRight: '16px !important'
  },
  productCriteriaAll: {
    padding: '16px',
    border: '1px solid #ccc',
    borderRadius: '4px'
  },
  textCriteriaAll: {
    margin: '20px 0 16px !important',
    fontSize: '14px !important',
    fontWeight: '500 !important'
  },
  buttonAction: {
    padding: '0 0 10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end'
  },
  textEditFlashSale: {
    color: '#2673dd',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    '&:hover': {
      color: '#0046ab'
    }
  },
  flexCenter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}));

const CUShopProgram = props => {
  const { setOpenSnackbar, setNoti } = props;
  const match: any = useRouteMatch();
  const classes = useStyles();
  const history = useHistory();

  const [status, setStatus] = React.useState<any>(null);
  const [canEdit, setCanEdit] = React.useState<any>(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [listProductsSelected, setListProductsSelected] = React.useState<any>(
    []
  );

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const validationSchema = yup.object({
    title: yup.string().required('Không được để trống'),
    start_date: yup
      .date()
      .required('Ngày bắt đầu là bắt buộc')
      .test(
        'start-date',
        'Vui lòng nhập thời gian bắt đầu muộn hơn thời gian hiện tại',
        function (value) {
          if (!value || !moment(value).isValid()) {
            return false;
          }
          return moment(value).isAfter(moment()); // So sánh thời gian bắt đầu với thời gian hiện tại
        }
      ),
    due_date: yup
      .date()
      .required('Ngày kết thúc là bắt buộc')
      .test(
        'due_date',
        'Ngày kết thúc phải sau ngày bắt đầu',
        function (value, { parent }) {
          const startDate = parent.start_date;

          if (!moment(startDate).isValid() || !moment(value).isValid()) {
            return false;
          }

          return moment(value).isAfter(moment(startDate)); // So sánh thời gian kết thúc và bắt đầu
        }
      )
      .test(
        'duration',
        'Chương trình phải kéo dài ít nhất 1 giờ',
        function (value, { parent }) {
          const startDate = parent.start_date;

          if (!moment(startDate).isValid() || !moment(value).isValid()) {
            return false;
          }

          const hoursDiff = moment(value).diff(moment(startDate), 'hours');

          return hoursDiff >= 1;
        }
      )
      .test(
        'max_duration',
        'Chương trình không được kéo dài quá 180 ngày',
        function (value, { parent }) {
          const startDate = parent.start_date;

          if (!moment(startDate).isValid() || !moment(value).isValid()) {
            return false;
          }

          const daysDiff = moment(value).diff(moment(startDate), 'days');

          return daysDiff <= 180;
        }
      )
  });

  const formik = useFormik({
    initialValues: {
      title: '',
      page_id: productOwner?.page_owenr_id ?? null,
      start_date: moment().add(1, 'hour').format('YYYY-MM-DDTHH:mm'),
      due_date: moment().add(2, 'hour').format('YYYY-MM-DDTHH:mm')
    },
    validationSchema,
    onSubmit: values => {}
  });

  const fetchDetailShopProgram = async id => {
    try {
      setIsLoading(true);
      const res = await getDetailShopProgramApi(id);
      if (res.status === 200) {
        setStatus(res.data?.status);
        formik.setFieldValue('title', res.data.title);
        formik.setFieldValue(
          'start_date',
          moment(res.data.start_date).format('YYYY-MM-DDTHH:mm')
        );
        formik.setFieldValue(
          'due_date',
          moment(res.data.due_date).format('YYYY-MM-DDTHH:mm')
        );
        setListProductsSelected(() =>
          res.data?.campaign_products?.map((item: any) => ({
            ...item?.product,
            purchase_limit: item.purchase_limit,
            product_variants: [
              ...item?.product?.product_variants?.map(variant => {
                const variantSelected =
                  res.data?.campaign_product_variants.find(
                    product_variant =>
                      product_variant?.product_variant_id?.toString() ===
                      variant.id
                  );
                if (!!variantSelected) {
                  const newDiscount = Number(variantSelected?.campaign_price);
                  const currentPrice = Number(variant?.price);
                  const newPromotion =
                    ((currentPrice - newDiscount) * 100) / currentPrice;
                  return {
                    ...variant,
                    discount: newDiscount,
                    promotion: newPromotion,
                    promotionalProductQuantity:
                      variantSelected?.campaign_quantity,
                    isSwitch: !variantSelected?.active
                  };
                }
                return variant;
              })
            ]
          }))
        );
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Không tìm thấy chương trình khuyến mãi phù hợp'
      });
      setOpenSnackbar(true);
      history.push(
        `/marketplace/shop/shop_program?page_id=${productOwner.page_owner_id}&page=1&limit=5&status=all`
      );
    } finally {
      setIsLoading(false);
    }
  };
  React.useEffect(() => {
    if (match.params.id !== 'create') {
      fetchDetailShopProgram(match.params.id);
      setCanEdit(false);
    } else {
      setCanEdit(true);
    }
  }, [match.params.id]);

  return (
    <>
      {isLoading ? (
        <Box
          display={'flex'}
          alignItems={'center'}
          justifyContent={'center'}
          marginTop={'30px'}
        >
          <CircularProgress color="inherit" />
        </Box>
      ) : (
        <>
          <Typography fontSize={22} fontWeight={500} sx={{ padding: '20px 0' }}>
            <Box
              display={'flex'}
              alignItems={'center'}
              justifyContent={'space-between'}
            >
              <Box display={'flex'} alignItems={'center'}>
                {match.params.id === 'create'
                  ? ' Tạo Chương Trình của Shop mới'
                  : ' Chi Tiết Chương Trình của Shop'}
                {status ? (
                  <Chip
                    label={
                      status === 'upcoming'
                        ? 'Sắp diễn ra'
                        : status === 'now'
                        ? 'Đang diễn ra'
                        : status === 'past'
                        ? 'Đã kết thúc'
                        : null
                    }
                    size="small"
                    color={
                      status === 'upcoming'
                        ? 'primary'
                        : status === 'now'
                        ? 'warning'
                        : 'error'
                    }
                    sx={{ marginLeft: 2, paddingY: 1 }}
                  />
                ) : null}
              </Box>
              <Box>
                {status === 'upcoming' && !canEdit && (
                  <Typography
                    fontSize="14px"
                    fontWeight={500}
                    className={classes.textEditFlashSale}
                    onClick={() => setCanEdit(true)}
                  >
                    <EditIcon fontSize="small" />
                    Chỉnh sửa Chương trình khuyễn mãi
                  </Typography>
                )}
              </Box>
            </Box>
          </Typography>

          <Box className={classes.basicInformation}>
            <Typography fontSize="18px" fontWeight={500}>
              Thông tin cơ bản
            </Typography>
            <Grid container pt={2} spacing={2}>
              <Grid
                item
                container
                sm={12}
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <Grid item sm={3}>
                  <Typography className={classes.timeFrame}>
                    Tên chương trình khuyến mãi
                  </Typography>
                </Grid>
                <Grid item sm={9}>
                  <TextField
                    id="title"
                    name="title"
                    size="small"
                    sx={{ maxWidth: '500px', width: '100%' }}
                    error={formik.touched.title && !!formik.errors.title}
                    value={formik.values.title}
                    onChange={e => {
                      const value = e.target.value
                        .trimStart()
                        .replace(/^\s+/, '');
                      formik.setFieldValue('title', value);
                    }}
                    onBlur={formik.handleBlur}
                    inputProps={{ maxLength: 150 }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <Typography
                            mr={1}
                          >{`${formik.values.title.length}/150`}</Typography>
                        </InputAdornment>
                      )
                    }}
                    disabled={!canEdit}
                  />
                </Grid>
                <Grid item sm={3}></Grid>
                <Grid item sm={9}>
                  <FormHelperText
                    id="title-error-1"
                    error={formik.touched.title && !!formik.errors.title}
                  >
                    {formik.touched.title && formik.errors.title}
                  </FormHelperText>
                  <FormHelperText id="title-error-2">
                    Tên chương trình khuyến mãi sẽ không hiển thị với người mua.
                  </FormHelperText>
                </Grid>
              </Grid>

              <Grid
                item
                container
                sm={12}
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <Grid item sm={3}>
                  <Typography className={classes.timeFrame}>
                    Thời gian khuyến mãi
                  </Typography>
                </Grid>
                <Grid item container sm={9}>
                  <Stack direction="row" maxWidth={500} width="100%">
                    <Grid item sm={5}>
                      <DateTimePickerComponent
                        dateTime={formik.values.start_date}
                        error={!!formik.errors.start_date}
                        field="start_date"
                        formik={formik}
                        disabled={!canEdit}
                      />
                    </Grid>
                    <Grid item sm={2} className={classes.flexCenter}>
                      <i className="fa-solid fa-dash"></i>
                    </Grid>
                    <Grid item sm={5}>
                      <DateTimePickerComponent
                        dateTime={formik.values.due_date}
                        error={!!formik.errors.due_date}
                        field="due_date"
                        formik={formik}
                        disabled={!canEdit}
                      />
                    </Grid>
                  </Stack>
                </Grid>
                <Grid item sm={3}></Grid>
                {!formik.errors.start_date && !formik.errors.due_date && (
                  <Grid item sm={9}>
                    <FormHelperText>
                      Thời gian của chương trình không được quá 180 ngày
                    </FormHelperText>
                  </Grid>
                )}
                {!!canEdit && (
                  <>
                    <Grid item container sm={9}>
                      <Stack direction="row" maxWidth={500} width="100%">
                        <Grid item sm={5}>
                          <FormHelperText error={!!formik.errors.start_date}>
                            {formik.errors.start_date}
                          </FormHelperText>
                        </Grid>
                        <Grid item sm={2}></Grid>
                        <Grid item sm={5}>
                          <FormHelperText error={!!formik.errors.due_date}>
                            {formik.errors.due_date}
                          </FormHelperText>
                        </Grid>
                      </Stack>
                    </Grid>
                  </>
                )}
              </Grid>
            </Grid>
          </Box>

          <TableProductShopProgram
            listProductsSelected={listProductsSelected}
            setListProductsSelected={setListProductsSelected}
            formik={formik}
            productOwner={productOwner}
            setOpenSnackbar={setOpenSnackbar}
            setNoti={setNoti}
            match={match}
            setCanEdit={setCanEdit}
            canEdit={canEdit}
            setIsLoading={setIsLoading}
          />
        </>
      )}
    </>
  );
};

export default CUShopProgram;
