import { Box, Grid, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';

import { useMatchMedia } from 'src/common/useMatchMedia';

import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  createUpdateProductShopApi,
  getListVoucherShopApi,
  sendApprovalProduct
} from 'src/apis/socialMarketplace.api';

import avatarDefault from 'src/assets/images/avatar_default.jpg';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { getProductOwner } from 'src/store/action/socialProductAction';
import { uploadMediaSaga } from 'src/store/saga/socialPostSaga';
import BasicInformation from './CreateProduct/BasicInformation';
import DetailInformation from './CreateProduct/DetailInformation';
import OtherInformation from './CreateProduct/OtherInformation';
import SaleInformation from './CreateProduct/SaleInformation';
import TransportInformation from './CreateProduct/TransportInformation';
import { buttonColor } from 'src/constants/styles';
import CustomPrompt from '../../../components/CustomPrompt';
import DialogConfirm from 'src/components/Dialog/DialogConfirm';
import ErrorIcon from '@mui/icons-material/Error';
import ContentDialogCreateSucces from './PopupCreateSuccess/contentPopup';

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%'
    // backgroundColor: theme.palette.background.primary
  },
  textError: {
    marginTop: '5px !important'
  },
  wrapButton: {
    height: '100%',
    display: 'flex',
    justifyContent: 'right',
    alignItems: 'center',
    margin: '12px -8px 0px 0px'
  },
  productIsLocked: {
    background: '#ffe7e5',
    padding: '20px',
    border: '1px solid #ff1010 ',
    display: 'flex',
    gap: '12px',
    alignItems: 'start',
    marginBottom: '20px',
    borderRadius: '8px'
  },
  textSecondary: {
    color: theme.palette.text.secondary
  }
}));

const CUProductVariant = props => {
  const { setOpenSnackbar, setNoti, productInfo } = props;
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const theme: any = useTheme();
  const isDesktopResolution = useMatchMedia('(min-width:100px)', true);
  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);
  const [CUProduct, setCUProduct] = React.useState<any>(null);
  const [errorMedia, setErrorMedia] = React.useState<any>(null);
  const [dataForm, setDataForm] = React.useState<any>(null);
  const [dataFormError, setDataFormError] = React.useState<any>({});
  const [productSubcategory, setProductSubcategory] = React.useState<any>([]);
  const [categories, setCategories] = React.useState<any>([]);
  const [errorBasicInfo, setErrorBasicInfo] = React.useState({});
  const [errorSaleInfo, setErrorSaleInfo] = React.useState({});
  const [errorTransportInfo, setErrorTransportInfo] = React.useState({});
  const [errorDetailInfo, setErrorDetailInfo] = React.useState({});
  const [errorOtherInfo, setErrorOtherInfo] = React.useState({});
  const [stateBtn, setStateBtn] = React.useState('draft');
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const isDisableButton =
    !!errorMedia ||
    Object.keys(errorBasicInfo).length > 0 ||
    Object.keys(errorSaleInfo).length > 0 ||
    Object.keys(errorTransportInfo).length > 0 ||
    Object.keys(errorDetailInfo).length > 0 ||
    Object.keys(errorOtherInfo).length > 0;

  const [validateCUPProduct, setValidateCUPProduct] = React.useState({});

  const [notificationLeave, setNotificationLeave] =
    React.useState<boolean>(false);

  const [createProductSuccess, openCreateProductSuccess] =
    React.useState<boolean>(false);
  const [listVoucher, setListVoucher] = React.useState<any>([]);

  function checkAllFields(obj) {
    const numFields = Object.keys(obj).length;

    // Điều kiện để create hoặc update sản phẩm là khi 5 key trong validateCUPProduct đều là true
    // Kiểm tra nếu có đủ 5 trường và tất cả đều là true
    if (numFields === 5 && Object.values(obj).every(value => value === true)) {
      return true;
    }

    return false;
  }
  // chạy lại lần 2
  // console.log(dataForm);
  React.useEffect(() => {
    if (!!CUProduct && !isDisableButton && checkAllFields(validateCUPProduct)) {
      if (
        productInfo?.id &&
        productInfo?.status === 'draft' &&
        CUProduct === 'create'
      )
        handleCreateProductApproval(productInfo?.id);
      else handleCreateProductDraft();
    }
  }, [CUProduct, JSON.stringify(dataForm), validateCUPProduct]);

  const createProductData = async () => {
    const listIdImages = dataForm.product_images?.filter(el => !el?.id)?.length
      ? await uploadMediaSaga(
          dataForm.product_images?.filter(el => !el?.id),
          'moment',
          'market'
        )
      : [];

    const idVideo =
      dataForm?.product_video?.id || !dataForm?.product_video
        ? null
        : await uploadMediaSaga([dataForm.product_video], 'moment', 'market');

    const listIdImgCurrent = dataForm?.product_images
      ?.map(el => el?.id)
      .filter(el => el);

    const listIdImg = listIdImgCurrent.concat(listIdImages);

    return {
      product: {
        title: dataForm?.title,
        product_category_id: String(dataForm?.product_category_id.id),
        description: dataForm?.description || null,
        brand_id: dataForm.brand?.id || null,
        page_id: productInfo?.id
          ? dataForm?.page_id?.page_owner_id
          : dataForm?.page_id?.page_owner_id,
        weight_package: Number(dataForm.weight_package),
        length_package: Number(dataForm.length_package),
        width_package: Number(dataForm.width_package),
        height_package: Number(dataForm.height_package),
        pre_order: dataForm?.pre_order,
        condition: dataForm?.condition,
        days_to_ship: dataForm?.days_to_ship
      },
      product_attribute_informations_attributes:
        dataForm.product_attribute_informations_attributes.map(atb => ({
          ...atb,
          product_attribute_id: Number(atb.product_attribute_id),
          value: atb?.value?.length
            ? atb.value.map(item => item?.value || item)
            : atb?.value?.value
            ? [atb?.value?.value]
            : []
        })),
      product_video: dataForm?.product_video?.id
        ? dataForm?.product_video?.id
        : idVideo?.[0] ?? null,
      product_images: listIdImg,
      product_options_attributes: dataForm?.product_options_attributes?.map(
        el => ({
          ...el,
          values: el?.values?.filter(item => item !== '')
        })
      ),
      product_variants_attributes: dataForm?.product_variants_attributes?.map(
        el => ({
          ...el,
          image_id: el?.media_attachment?.id ?? el?.image?.id,
          price: el?.price,
          title: `${dataForm?.title} ${el?.option1 ? el?.option1 : ''} ${
            el?.option2 ? el?.option2 : ''
          }`
        })
      )
    };
  };
  const getListVoucher = async () => {
    try {
      const params = {
        admin_vouchers: true,
        applicable_object: 'seller',
        limit: 3
      };

      const res: any = await getListVoucherShopApi(
        productOwner?.page_owner_id,
        params
      );

      if (res.status === 200) {
        setListVoucher(res.data.data);
      }
    } catch (error) {}
  };
  const handleCreateProductApproval = async (idProduct: string | number) => {
    try {
      const response = await sendApprovalProduct(
        {
          product_ids: [idProduct]
        },
        productOwner?.page_owner_id,
        idProduct
      );

      if (response.status === 200) {
        const successMessage = !productInfo?.id
          ? 'Tạo sản phẩm thành công!'
          : 'Cập nhật sản phẩm thành công!';

        setNoti({
          code: 200,
          message: successMessage
        });
        setNotificationLeave(false);

        setOpenSnackbar(true);
        getListVoucher();
        openCreateProductSuccess(true);

        dispatch(
          getProductOwner({
            ...productOwner,
            ...productInfo,
            page_owner_id: !productInfo?.id
              ? dataForm?.page_id?.page_owner_id
              : dataForm?.page_id?.id,
            title: dataForm?.page_id?.title,
            avatar_icon:
              dataForm?.page_id?.avatar_media?.show_url ??
              dataForm?.page_id?.avatar_icon ??
              avatarDefault,
            description: 'Shop - Trang của bạn',
            username: dataForm?.page_id?.username,
            ward: dataForm?.page_id?.ward
          })
        );
      }
    } catch (error: any) {
      const errorMessage = error.response?.data.error
        ? error.response?.data.error
        : !productInfo?.id
        ? 'Tạo sản phẩm thất bại'
        : 'Cập nhật sản phẩm thất bại';

      setNoti({
        code: 400,
        message: errorMessage
      });

      setOpenSnackbar(true);
    } finally {
      setCUProduct(null);
      setValidateCUPProduct({});
    }
  };
  const handleCreateProductDraft = async () => {
    try {
      const data = await createProductData();
      if (!data.product?.page_id && !productInfo?.id) {
        setNoti({
          code: 400,
          message: 'Vui lòng chọn shop'
        });
        setOpenSnackbar(true);
        setCUProduct(null);
        return;
      }

      const responseDraftProduct: any = await createUpdateProductShopApi(
        data,
        productInfo?.id ? productInfo?.id : 'create',
        productOwner?.page_owner_id
      );
      if (responseDraftProduct.status === 200 && stateBtn === 'approval') {
        handleCreateProductApproval(responseDraftProduct.data.id);
      }
      if (
        responseDraftProduct.status === 200 &&
        (stateBtn === 'draft' || stateBtn === 'update')
      ) {
        const successMessage = productInfo?.id
          ? 'Cập nhật sản phẩm nháp thành công!'
          : 'Lưu sản phẩm nháp thành công!';

        setNoti({
          code: 200,
          message: successMessage
        });

        setOpenSnackbar(true);
        setNotificationLeave(false);
        getListVoucher();
        openCreateProductSuccess(true);
        if (productInfo?.id) {
          setNotificationLeave(false);
          handleNavigateManagementProduct();
        }

        dispatch(
          getProductOwner({
            ...productOwner,
            page_owner_id: !productInfo?.id
              ? dataForm?.page_id?.page_owner_id
              : dataForm?.page_id?.id,
            title: dataForm?.page_id?.title,
            avatar_icon:
              dataForm?.page_id?.avatar_media?.show_url ??
              dataForm?.page_id?.avatar_icon ??
              avatarDefault,
            description: 'Shop - Trang của bạn',
            username: dataForm?.page_id?.username,
            ward: dataForm?.page_id?.ward
          })
        );
      }
    } catch (error: any) {
      const errorMessage = error.response?.data.error
        ? error.response?.data.error
        : stateBtn === 'draft'
        ? 'Tạo sản phẩm nháp thất bại'
        : 'Cập nhật sản phẩm thất bại';

      setNoti({
        code: 400,
        message: errorMessage
      });

      setOpenSnackbar(true);
    } finally {
      setCUProduct(null);
      setValidateCUPProduct({});
    }
  };

  const renderError = (formik, field: any) => {
    if (
      (field === 'product_images' && formik.errors.product_images) ||
      // (field === 'product_video' && formik.errors.product_video) ||
      (formik.touched?.[field] && formik.errors[field])
    ) {
      return (
        <Typography fontSize={13} color="red" className={classes.textError}>
          {formik.errors[field]}
        </Typography>
      );
    } else if (field === 'product_video') {
      return (
        <Typography fontSize={13} color="red" className={classes.textError}>
          {errorMedia}
        </Typography>
      );
    }
  };
  const handleNavigateManagementProduct = () => {
    history.push(
      `/marketplace/shop/product_hosting?page_id=${productOwner?.page_owner_id}&page=1&type=all`
    );
  };

  const handleOnChangeWarning = (event: React.FormEvent) => {
    const formData: any = new FormData(event.currentTarget as HTMLFormElement);
    const values = Array.from(formData.values());
    const changedFields = values.filter(
      (value: any) => value.length || (value as File).size
    );
    setNotificationLeave(changedFields.length > 0);
  };

  const getContent = () => {
    return (
      <Box className={classes.root} margin={'auto'}>
        <BasicInformation
          CUProduct={CUProduct}
          productInfo={productInfo}
          renderError={renderError}
          setErrorMedia={setErrorMedia}
          setDataForm={setDataForm}
          categories={categories}
          setCategories={setCategories}
          setErrorBasicInfo={setErrorBasicInfo}
          setValidateCUPProduct={setValidateCUPProduct}
          setNotificationLeave={setNotificationLeave}
          disabled={productInfo?.status === 'pending'}
        />

        {categories &&
        categories?.length > 0 &&
        !categories[categories?.length - 1].has_children ? (
          <DetailInformation
            CUProduct={CUProduct}
            productInfo={productInfo}
            renderError={renderError}
            productSubcategory={productSubcategory}
            setDataForm={setDataForm}
            categories={categories}
            setErrorDetailInfo={setErrorDetailInfo}
            setValidateCUPProduct={setValidateCUPProduct}
            disabled={productInfo?.status === 'pending'}
          />
        ) : null}

        <SaleInformation
          setCUProduct={setCUProduct}
          CUProduct={CUProduct}
          productInfo={productInfo}
          renderError={renderError}
          errorMedia={errorMedia}
          setDataForm={setDataForm}
          dataForm={dataForm}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          setDataFormError={setDataFormError}
          dataFormError={dataFormError}
          categories={categories}
          setErrorSaleInfo={setErrorSaleInfo}
          setValidateCUPProduct={setValidateCUPProduct}
          disabled={productInfo?.status === 'pending'}
        />

        <TransportInformation
          CUProduct={CUProduct}
          productInfo={productInfo}
          renderError={renderError}
          productSubcategory={productSubcategory}
          setDataForm={setDataForm}
          categories={categories}
          setErrorTransportInfo={setErrorTransportInfo}
          setValidateCUPProduct={setValidateCUPProduct}
          disabled={productInfo?.status === 'pending'}
        />

        <OtherInformation
          CUProduct={CUProduct}
          productInfo={productInfo}
          renderError={renderError}
          productSubcategory={productSubcategory}
          setDataForm={setDataForm}
          categories={categories}
          setErrorOtherInfo={setErrorOtherInfo}
          setValidateCUPProduct={setValidateCUPProduct}
          disabled={productInfo?.status === 'pending'}
        />

        <Box className={classes.wrapButton}>
          {!productInfo?.id && (
            <ButtonInherit
              disabled={isDisableButton || !!CUProduct}
              loading={!!CUProduct && stateBtn === 'draft'}
              label="Lưu nháp"
              style={{ padding: '8px 30px', marginBottom: '20px' }}
              action={() => {
                setStateBtn('draft');
                if (!productInfo?.id) {
                  setCUProduct('create');
                } else {
                  setCUProduct(productInfo?.id);
                }
              }}
            />
          )}
          {!productInfo?.id && (
            <ButtonInherit
              disabled={isDisableButton || !!CUProduct}
              loading={!!CUProduct && stateBtn === 'approval'}
              label="Gửi phê duyệt"
              color={buttonColor.backgroundColor}
              textColor="#fff"
              style={{ padding: '8px 30px', marginBottom: '20px' }}
              action={() => {
                setStateBtn('approval');
                if (!productInfo?.id) {
                  setCUProduct('create');
                } else {
                  setCUProduct(productInfo?.id);
                }
              }}

              //   // if (
              //   //   Object.keys(formikSale.errors)?.length > 0 ||
              //   //   !!errorMedia ||
              //   //   Object.keys(dataFormError)?.length > 0
              //   // ) {
              //   //   setCUProduct(null);
              //   // }
              //   // handleCreateProductApproval();
            />
          )}
          {productInfo?.id && productInfo?.status !== 'pending' && (
            <ButtonInherit
              disabled={isDisableButton || !!CUProduct}
              loading={!!CUProduct && stateBtn === 'update'}
              label={
                productInfo?.status === 'draft'
                  ? 'Cập nhật bản nháp'
                  : 'Cập nhật sản phẩm'
              }
              color={
                productInfo?.status === 'draft'
                  ? ''
                  : buttonColor.backgroundColor
              }
              textColor={productInfo?.status === 'draft' ? '' : '#fff'}
              style={{ padding: '8px 30px', marginBottom: '20px' }}
              action={() => {
                setStateBtn('update');
                setCUProduct(productInfo?.id);
              }}
            />
          )}
          {productInfo?.id && productInfo?.status === 'draft' && (
            <ButtonInherit
              disabled={isDisableButton || !!CUProduct}
              loading={!!CUProduct && stateBtn === 'update'}
              label={'Gửi phê duyệt'}
              color={buttonColor.backgroundColor}
              textColor={'#fff'}
              style={{ padding: '8px 30px', marginBottom: '20px' }}
              action={() => {
                setStateBtn('update');
                setCUProduct('create');
              }}
            />
          )}
        </Box>
      </Box>
    );
  };
  return (
    isDesktopResolution && (
      <Grid margin={'auto'}>
        {productInfo?.status !== 'pending' && (
          <CustomPrompt
            when={notificationLeave}
            navigate={path => {
              history.push(
                `${path}?page_id=${productOwner?.page_owner_id}&page=1&type=all`
              );
            }}
            shouldBlockNavigation={() => {
              if (notificationLeave) {
                return true;
              }
              return false;
            }}
            title={'Cảnh báo rời khỏi trang'}
            content={
              'Rời trang sẽ mất hết dữ liệu đang có. Lưu nháp hoặc Gửi phê duyệt sẽ giúp bạn lưu trữ thông tin.'
            }
            optionDialog={2}
            labelButton={['Ở lại', 'Rời khỏi']}
            // actionOption={[handleDraft]}
            // loading={!!CUProduct}
          />
        )}
        {/* BreadCum */}
        <Typography fontWeight={600} paddingY={2} fontSize={28}>
          {productInfo?.id ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm'}
        </Typography>
        {/* Warning */}
        {(productInfo?.report_violation?.id || productInfo?.note_admin) && (
          <Box className={classes.productIsLocked}>
            <ErrorIcon color="error" />
            <Box>
              <Typography fontSize={18} fontWeight={500} gutterBottom>
                Sản phẩm của bạn đang trong quá trình xử lý vi phạm
              </Typography>
              {productInfo?.report_violation?.report_category?.text && (
                <Typography className={classes.textSecondary}>
                  Hình thức vi phạm:{' '}
                  {productInfo?.report_violation?.report_category?.text}
                </Typography>
              )}
              <Typography className={classes.textSecondary}>
                Lý do vi phạm:{' '}
                {productInfo?.note_admin ||
                  productInfo?.report_violation?.note_admin}
              </Typography>
            </Box>
          </Box>
        )}
        <form onChange={handleOnChangeWarning}>{getContent()}</form>
        {createProductSuccess && (
          <DialogConfirm
            size={'md'}
            open={createProductSuccess}
            hiddenTitle={true}
            alignText={'center'}
            contentDialog={
              <ContentDialogCreateSucces
                identity_verification={productOwner?.identity_verification}
                listVoucher={listVoucher}
                page_owner_id={productOwner?.page_owner_id}
              />
            }
            hiddenButton={true}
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
            optionDialog={2}
            labelButton={['Quản lý sản phẩm', 'Tạo sản phẩm mới']}
            actionOption={[
              handleNavigateManagementProduct,
              () => {
                openCreateProductSuccess(false);
                if (!productInfo?.id) history.go(0);
                else
                  history.push(
                    `/marketplace/shop/create_product?page_id=${productOwner?.page_owner_id}`
                  );
              }
            ]}
          ></DialogConfirm>
        )}
      </Grid>
    )
  );
};

export default React.memo(CUProductVariant);
