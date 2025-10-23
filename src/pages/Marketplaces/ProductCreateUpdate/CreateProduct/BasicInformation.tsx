import {
  Box,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  productCategories,
  productCategoryParentSearchApi,
  suggestCategoriesApi
} from 'src/apis/socialMarketplace.api';
import DialogCategories from 'src/components/Dialog/DialogCategories';
import DialogCropAndRotaionImage from 'src/components/Dialog/DialogCropAndRotaionImage';

import SocialInputField from 'src/components/Input/SocialInput/SocialInputField';
import UploadMultipleFiles from 'src/components/SocialFieldUpdate/UploadMultipleFiles';
import {
  productPreview,
  resetProduct
} from 'src/store/action/socialProductAction';
import * as Yup from 'yup';

const useStyles = makeStyles((theme: any) => ({
  wrapDragDrop: {
    // marginTop: '10px',
    borderRadius: '8px',
    backgroundColor: theme.palette.background.primary
  },
  wrapHeader: {
    display: 'flex',
    gap: '10px',
    padding: '20px'
  },
  wrapTable: {
    padding: '20px',
    marginTop: '10px'
  },
  wrapCategories: {
    width: '100%',
    border:
      theme.palette.mode === 'dark'
        ? '1px solid #ced4da'
        : '1px solid rgb(118, 118, 118)',
    height: '45px',
    display: 'flex',
    alignItems: 'center',
    padding: '10px 12px',
    '&:hover': {
      border: theme.palette.border.light,
      cursor: 'pointer'
    },
    borderRadius: '10px'
  },
  textCategories: {
    color: theme.palette.mode === 'dark' ? '#ced4da' : 'rgba(0,0,0,0.37)',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  textCategoriesValue: {
    color: theme.palette.text.primary,
    '&:hover': {
      cursor: 'pointer'
    }
  },
  required: {
    color: 'red'
  },
  wrapSuggestCategories: {
    width: '100%',
    backgroundColor: 'rgba(38,115,221,.03)',
    borderRadius: '4px',
    padding: '12px'
  }
}));

const BasicInformation = props => {
  const {
    CUProduct,
    productInfo,
    renderError,
    setErrorMedia,
    setDataForm,
    categories,
    setCategories,
    setErrorBasicInfo,
    setValidateCUPProduct,
    setNotificationLeave,
    disabled
  } = props;

  const classes = useStyles();
  const theme: any = useTheme();

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const infoPreview = useSelector(
    (state: any) => state.productReducer.infoPreview
  );

  const [openCategories, setOpenCategories] = useState(false);
  const [productCategory, setProductCategory] = useState<any>([]);
  const [suggestCategories, setSuggestCategories] = useState<any[]>([]);
  const [openEditImage, setOpenEditImage] = useState<boolean>(false);
  const [indexImageSelected, setIndexImageSelected] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const dispatch = useDispatch();

  const validationSchema = Yup.object().shape({
    title: Yup.string()
      .test(
        'doesNotStartWithSpecialCharacter',
        'Ký tự đầu không được là ký tự đặc biệt',
        (value: any) => {
          const firstCharacter = value?.charAt(0);
          return !/[!@#$%^&*(),.?":{}|<> ]/.test(firstCharacter);
        }
      )
      .min(10, 'Tiêu đề phải có tối thiểu 10 ký tự')
      .max(120, 'Tiêu đề không được quá 120 ký tự')
      .required('Vui lòng nhập tên sản phẩm'),
    description: Yup.string()
      .min(100, 'Mô tả phải có tối thiểu 100 ký tự')
      .max(3000, 'Mô tả không được quá 3000 ký tự')
      .required('Vui lòng nhập mô tả sản phẩm'),
    product_category_id: Yup.object()
      .shape({})
      .required('Vui lòng chọn danh mục')
      .nullable(),
    product_images: Yup.array()
      .required('Tối thiểu phải tải lên 1 ảnh')
      .min(1, `Tối thiểu phải tải lên 1 ảnh`)
      .max(10, `Chỉ có thể tải lên 10 ảnh trong một lần`)
      .nullable()
    // product_video: Yup.mixed()
    //   .test('fileSize', 'Video không được quá 60 giây', (value: any) => {
    //     return value && value.file.file.meta.original.duration <= 180;
    //   })
    //   .nullable()
  });

  const formikBasic: any = useFormik<any>({
    initialValues: {
      product_images: [] as any,
      product_video: null as any,
      title: '' as any,
      description: '' as any,
      product_category_id: null as any,
      page_id: null as any
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      setDataForm(prev => ({
        ...prev,
        ...values
      }));
      setValidateCUPProduct(prev => ({ ...prev, basicInfo: true }));
    }
  });

  React.useEffect(() => {
    setErrorBasicInfo(
      Object.keys(formikBasic.errors).length > 0
        ? { ...formikBasic.errors }
        : {}
    );
  }, [formikBasic.errors]);

  const debouncedHandleSearchCategories = React.useCallback(
    _.debounce(searchInput => {
      if (searchInput.trim().length > 0) {
        getSuggestCategoryIds(searchInput);
      } else {
        setIsLoading(false);
      }
    }, 400),
    []
  );

  const getSuggestCategoryIds = async input => {
    const res = await suggestCategoriesApi({ q: input });
    if (res.status === 200) {
      setSuggestCategories(res.data);
    }
  };

  const fetchDataFromProductCategories = async newCategory => {
    const array = newCategory.map(async item => {
      let res = await productCategories(item.id, {
        subcategories: true
      });
      return res.data;
    });
    const dataArray = await Promise.all(array);
    setProductCategory([...dataArray]);
    return;
  };

  useEffect(() => {
    if (categories?.length > 0) {
      const categoryOfProduct = [{ id: null, subcategories: null }].concat(
        categories
      );

      fetchDataFromProductCategories(categoryOfProduct);
    }
  }, [categories]);

  const handleSelectSuggest = (event: React.ChangeEvent<HTMLInputElement>) => {
    const category = JSON.parse(event.target.value);
    console.log('🚀 - category:', category);

    let newCategory = category.parents.concat({
      id: category.id,
      text: category.text,
      parent_category_id: category.parent_category_id
    });

    newCategory = newCategory.map((item, index) => {
      if (newCategory.length === index + 1) {
        return { ...item, has_children: false, level: index + 1 };
      }
      return {
        ...item,
        has_children: true,
        level: index + 1
      };
    });

    fetchDataFromProductCategories(newCategory);
    setCategories(newCategory);
    setSuggestCategories([]);
  };

  React.useEffect(() => {
    if (formikBasic.values.title.length > 10) {
      debouncedHandleSearchCategories(formikBasic.values.title);
    }
  }, [formikBasic.values.title, debouncedHandleSearchCategories]);

  React.useEffect(() => {
    if (
      formikBasic &&
      categories.length > 0 &&
      !categories[categories.length - 1].has_children
    ) {
      formikBasic.setFieldValue(
        'product_category_id',
        categories[categories.length - 1]
      );
    }
  }, [categories]);

  React.useEffect(() => {
    if (!!productInfo?.id) {
      let tempData = {
        product_images: productInfo?.product_image_attachments?.map(
          el => el.attachment
        ),
        product_video: productInfo?.product_video,
        title: productInfo?.title,
        description: productInfo?.description,
        product_category_id: productInfo?.product_category,
        visibility: productInfo?.visibility,
        page_id: { ...productInfo?.page, ...productOwner }
      };
      formikBasic.setValues(tempData);

      productInfo?.product_category &&
        setCategories(
          productInfo?.product_category.parent_tree.concat({
            id: productInfo?.product_category.id,
            text: productInfo?.product_category.text,
            parent_category_id:
              productInfo?.product_category.parent_category_id,
            has_children: productInfo?.product_category.has_children,
            level: productInfo?.product_category?.level
          })
        );

      return () => {
        dispatch(resetProduct());
      };
    } else {
      setCategories([]);
      formikBasic.handleReset();
    }
  }, [productInfo?.id]);

  React.useEffect(() => {
    if (productOwner?.page_owner_id) {
      formikBasic.setFieldValue('page_id', productOwner);
    }
  }, [productOwner?.page_owner_id]);

  const valuesWithValues = Object.entries(formikBasic.values).filter(
    ([, value]) => !!value
  );

  const result: any = valuesWithValues
    .map(([value]) => value)
    .filter(el => !['page_id', 'product_video'].includes(el));

  const filtered = result.filter(
    value => !Object.keys(formikBasic.errors).includes(value)
  );

  React.useEffect(() => {
    if (filtered?.length) {
      dispatch(productPreview({ ...infoPreview, basic: filtered }));
    }
  }, [filtered?.length]);

  React.useLayoutEffect(() => {
    if (!!CUProduct) {
      formikBasic.submitForm();
    }
  }, [!!CUProduct]);

  const renderRow = (title, content, field) => {
    return (
      <>
        <Grid item xs={12} textAlign={'left'}>
          {title}
        </Grid>
        <Grid item xs={12}>
          {content}
          {field === 'product_images' ||
          field === 'product_video' ||
          field === 'product_category_id'
            ? renderError(formikBasic, field)
            : null}
        </Grid>
      </>
    );
  };

  return (
    <Box className={classes.wrapDragDrop}>
      <Box className={classes.wrapHeader}>
        <Grid textAlign={'left'}>
          <Typography
            sx={{
              color: theme.palette.text.primary
            }}
            fontSize={20}
            fontWeight={600}
          >
            Thông tin cơ bản
          </Typography>
        </Grid>
      </Box>
      <Divider />
      <Grid container rowSpacing={2} className={classes.wrapTable}>
        <Grid item container spacing={2}>
          {renderRow(
            <Typography>
              Tên sản phẩm<span className={classes.required}>*</span>
            </Typography>,
            <SocialInputField
              disabled={!!CUProduct || disabled}
              id="title"
              field="title"
              formik={formikBasic}
              type="text"
              required
              // value={formikBasic.values?.title}
              placeholder="Nhập tên sản phẩm"
              fullWidth
              action={value => {
                formikBasic.setFieldValue('title', value);
              }}
              error={
                formikBasic.touched.title && Boolean(formikBasic.errors.title)
              }
              helperText={formikBasic.touched.title && formikBasic.errors.title}
              // onBlur={() => formik.setFieldTouched('title', true)}
              // styleInput={{ padding: '11px 14px' }}
            />,
            'title'
          )}
          {renderRow(
            <Typography>
              Ngành hàng<span className={classes.required}>*</span>
            </Typography>,
            <Box
              className={classes.wrapCategories}
              onClick={() => {
                if (CUProduct || disabled) {
                  return;
                }
                setOpenCategories(true);
                formikBasic.setFieldTouched('product_category_id', true);
              }}
            >
              <Typography
                className={
                  categories?.length > 0 || productInfo?.product_category
                    ? classes.textCategoriesValue
                    : classes.textCategories
                }
              >
                {productInfo?.product_category?.length > 0
                  ? productInfo.product_category.map(el => el.text).join(' > ')
                  : categories?.length > 0
                  ? categories.map(el => el.text).join(' > ')
                  : 'Chọn ngành hàng'}
              </Typography>
            </Box>,
            'product_category_id'
          )}
          {productInfo?.product_category?.length > 0 || categories?.length > 0
            ? null
            : suggestCategories?.length > 0
            ? renderRow(
                '',
                <Box className={classes.wrapSuggestCategories}>
                  <FormControl>
                    <FormLabel id="demo-radio-buttons-group-label">
                      Ngành hàng được đề xuất
                    </FormLabel>
                    <RadioGroup
                      aria-labelledby="demo-radio-buttons-group-label"
                      name="radio-buttons-group"
                      onChange={handleSelectSuggest}
                    >
                      {suggestCategories.map((item, index) => (
                        <FormControlLabel
                          key={index}
                          value={JSON.stringify(item)}
                          control={<Radio />}
                          label={
                            item?.parents
                              ?.map(parent => parent?.text)
                              .join(' > ') +
                            ' > ' +
                            item?.text
                          }
                        />
                      ))}
                    </RadioGroup>
                  </FormControl>
                </Box>,
                'abc'
              )
            : null}
          {renderRow(
            <Typography>
              Hình ảnh sản phẩm <span className={classes.required}>*</span>
            </Typography>,
            <Grid
              borderRadius={2}
              padding={'12px'}
              sx={{
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#2a2a2a' : '#f1f2f4'
              }}
            >
              <UploadMultipleFiles
                heightBoxWrap="100px"
                widthBoxWrap="100px"
                paddingBoxWrap="10px"
                showIconEdit="none"
                optionIcon={2}
                handleIcon={{
                  edit: index => {
                    setOpenEditImage(true);
                    setIndexImageSelected(index);
                  }
                }}
                disabled={!!CUProduct || !!disabled}
                disabledAction={disabled}
                setErrorMedia={setErrorMedia}
                formik={formikBasic}
                type="file_image"
                setNotificationLeave={setNotificationLeave}
                action={file => {
                  formikBasic.setFieldValue('product_images', file);
                }}
                fileUpload={productInfo?.product_image_attachments?.map(
                  el => el.attachment
                )}
                field="product_images"
                maxImage={10}
              />
            </Grid>,
            'product_images'
          )}
          {renderRow(
            <Typography>Video sản phẩm</Typography>,
            <Grid
              borderRadius={2}
              padding={'12px'}
              sx={{
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#2a2a2a' : '#f1f2f4'
              }}
            >
              <UploadMultipleFiles
                heightBoxWrap="100px"
                widthBoxWrap="100px"
                disabled={!!CUProduct || disabled}
                setErrorMedia={setErrorMedia}
                formik={formikBasic}
                type="file_video"
                setNotificationLeave={setNotificationLeave}
                action={file => {
                  if (file?.length) {
                    formikBasic.setFieldValue('product_video', file[0]);
                  }
                }}
                fileUpload={
                  productInfo?.product_video
                    ? [productInfo?.product_video]
                    : null
                }
                validationSchema={validationSchema}
                field="product_video"
              />
            </Grid>,
            'product_video'
          )}
          {renderRow(
            <Typography>
              Mô tả sản phẩm <span className={classes.required}>*</span>
            </Typography>,
            <SocialInputField
              disabled={!!CUProduct || !!disabled}
              field="description"
              formik={formikBasic}
              placeholder="Thêm mô tả"
              multiline
              rows={9}
              fullWidth
              // value={formikBasic.values?.description}
              action={value => {
                formikBasic.setFieldValue('description', value);
              }}
              error={
                formikBasic.touched.description &&
                Boolean(formikBasic.errors.description)
              }
              helperText={
                formikBasic.touched.description &&
                formikBasic.errors.description
              }
            />,
            'description'
          )}
        </Grid>
      </Grid>

      {openCategories && (
        <DialogCategories
          open={openCategories}
          handleClose={() => setOpenCategories(false)}
          categories={categories}
          setCategories={setCategories}
          productCategory={productCategory}
          setProductCategory={setProductCategory}
          setNotificationLeave={setNotificationLeave}
        />
      )}
      {openEditImage && (
        <DialogCropAndRotaionImage
          open={openEditImage}
          handleClose={() => setOpenEditImage(false)}
          files={formikBasic.values.product_images}
          formik={formikBasic}
          field="product_images"
          indexEditImage={indexImageSelected}
        />
      )}
    </Box>
  );
};

export default React.memo(BasicInformation);
