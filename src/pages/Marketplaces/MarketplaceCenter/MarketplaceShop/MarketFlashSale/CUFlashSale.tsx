import CircleIcon from '@mui/icons-material/Circle';
import {
  Avatar,
  Box,
  CardMedia,
  Chip,
  Divider,
  PaginationItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  deleteSaleProductVariantApi,
  getDetailFlashSaleApi,
  getDetailProductApi,
  getSaleProductVariantsShopFlashSaleApi,
  registerProductCampFlashSaleEmsoApi,
  updateFlashSaleEmsoApi,
  updateSaleProductVariantApi
} from 'src/apis/socialMarketplace.api';
import Banner_Default_FlashShop from 'src/assets/images/marketPlace/Banner_Default_FlashShop.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import {
  boxShadow,
  buttonColor,
  WebkitScrollbarRGB
} from 'src/constants/styles';

import EditIcon from '@mui/icons-material/Edit';
import { uniqBy } from 'lodash';
import noProduct from 'src/assets/images/marketPlace/box.png';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import { getColorGradient } from 'src/helpers/common';
import { handlePrice } from 'src/helpers/string';
import LoadingTable from 'src/pages/Marketplaces/MarketComponents/LoadingTable';
import DialogCUProductCampEmso from '../MarketCampaign/CampaignDetail/Dialog/DialogCUProductCampEmso';
import SelectFlashSale from './SelectFlashSale';
import moment from 'moment';
const useStyle = makeStyles((theme: Theme) => ({
  headerContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.background.primary,
    ...boxShadow,
    position: 'relative'
  },
  boxContent: {
    width: '98%',
    margin: 'auto',
    display: 'flex',
    [theme.breakpoints.down('lg')]: {
      flexDirection: 'column'
    },
    gap: '16px',
    marginTop: '16px'
  },
  boxInfoRight: {
    borderRadius: 8,
    padding: '16px'
  },
  basicInformation: {
    padding: '24px',
    marginBottom: '20px',
    borderRadius: '10px',
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526',
    ...boxShadow
  },
  timeFrame: {
    width: '150px',
    marginRight: '16px !important',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    fontSize: '14px !important'
  },
  productCriteriaAll: {
    padding: '16px',
    border: '1px solid #ccc',
    borderRadius: '4px'
  },
  textCriteriaAll: {
    margin: '0px 0 16px !important',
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
  tableContainer: {
    marginTop: 16,
    maxHeight: 650,
    overflow: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' })
  },
  paddingCell: {
    padding: '10px !important'
  },
  noProduct: {
    marginTop: '124px',
    textAlign: 'center'
  },
  styleCriteria: {
    color: theme.palette.text.secondary,
    fontSize: '14px !important',
    marginBottom: 6
  }
}));

const styleIcon = {
  width: '10px',
  height: '10px',
  color: buttonColor.backgroundColor,
  marginRight: '4px'
};

const leftCriterion = [
  'Số lượng khuyến mãi: 1-1000',
  'Đánh giá sản phẩm: Không giới hạn',
  'Hàng đặt trước: Không chấp nhận hàng đặt trước',
  'Thời gian chuẩn bị hàng: Không giới hạn ngày'
];

const rightCriterion = [
  'Mức khuyến mãi: 5% ~ 90%',
  'Lượt thích sản phẩm: Không giới hạn',
  'Số lượng đơn hàng trong vòng 30 ngày qua: Không giới hạn',
  'Thời gian tham gia chương trình tiếp theo: Không giới hạn ngày'
];

const CUFlashSale = props => {
  const { setOpenSnackbar, setNoti } = props;
  const classes = useStyle();
  const history = useHistory();
  const match: any = useRouteMatch();
  const theme: any = useTheme();

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: '#fff'
  });

  const [openDialogCUProductCamp, setOpenDialogCUProductCamp] =
    React.useState(false);
  const [date, setDate] = React.useState<any>(new Date());
  const [campaign, setCampaign] = useState<any>();
  const [canEdit, setCanEdit] = useState<any>(false);
  const [listProductsSelected, setListProductsSelected] = React.useState<any>(
    []
  );
  const [status, setStatus] = React.useState<any>(null);
  const [isLoadingTable, setIsLoadingTable] = React.useState(false);
  const [openDialogDeleteProVar, setOpenDialogDeleteProVar] =
    React.useState(false);
  const [productVariantSelected, setProductVariantSelected] =
    React.useState<any>(null);
  const [listSaleProductVariants, setListSaleProductVariants] =
    React.useState<any>({});
  const [detailFlashSale, setDetailFlashSale] = React.useState<any>(null);
  const [pagination, setPagination] = React.useState<any>({
    page_id: productOwner?.page_owner_id,
    offset: 0,
    limit: 5,
    child_campaign_id: campaign
  });
  const [listChildCampaigns, setListChildCampaigns] = React.useState<any>([]);
  const idFlashSale = listSaleProductVariants?.data?.[0]?.flash_sale_id;

  const selectedChildCampaign = React.useMemo(() => {
    if (!campaign) {
      return undefined;
    }
    const childCampaignSelected = listChildCampaigns?.find(
      item => item?.id === campaign
    );
    if (!childCampaignSelected) {
      return undefined;
    }
    return childCampaignSelected;
  }, [campaign, listChildCampaigns]);

  const isDisableAddProduct = React.useMemo(() => {
    if (!selectedChildCampaign) {
      return true;
    }

    const currentTime = moment();
    const targetTime = moment(selectedChildCampaign?.start_date);
    if (currentTime.isAfter(targetTime)) {
      return true;
    }
    return false;
  }, [selectedChildCampaign]);

  const listActionButtonMore = [
    {
      id: 'update',
      label: 'Cập nhật',
      icon: 'fa-light fa-pen',
      action: () => {
        setOpenDialogCUProductCamp(true);
      }
    },
    {
      id: 'delete',
      label: 'Xóa',
      icon: 'fa-light fa-trash',
      action: () => {
        setOpenDialogDeleteProVar(true);
      }
    }
  ];

  const handleDiscountPercentage = proVariant => {
    const percentDecrease =
      ((proVariant?.price - proVariant.sale_price) / proVariant?.price) * 100;

    return `${Math.round(percentDecrease).toFixed()}`;
  };

  const getListSaleProductVariants = async () => {
    try {
      setIsLoadingTable(true);
      const res = await getSaleProductVariantsShopFlashSaleApi(pagination);
      if (res.status === 200) {
        setListSaleProductVariants(res.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingTable(false);
    }
  };

  const deleteSaleProductVariant = async () => {
    try {
      const res = await deleteSaleProductVariantApi({
        sale_product_variant_id: Number(productVariantSelected?.id),
        page_id: productOwner.page_owner_id
      });

      if (res.status === 200) {
        setOpenDialogDeleteProVar(false);
        setProductVariantSelected(null);
        getListSaleProductVariants();
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Xoá sản phầm thành công'
        });
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Xoá sản phầm không thành công'
      });
      console.log(error);
    }
  };

  const getDetailFlashSale = async idFlashSale => {
    try {
      const res = await getDetailFlashSaleApi(idFlashSale);
      if (res.status === 200) {
        setDetailFlashSale(res.data);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    }
  };

  const handleChangeRowsPerPage = event => {
    setPagination({
      ...pagination,
      limit: parseInt(event.target.value, 10),
      offset: 0
    });
  };

  const handleChangePage = (event, value) => {
    setPagination({
      ...pagination,
      offset: (parseInt(value) - 1) * pagination.limit
    });
  };

  const getDetailProductVariant = async idProVar => {
    try {
      const res = await getDetailProductApi(idProVar);
      if (res.status === 200) {
        const infoProduct: any = res?.data;

        const filterVariant: any = res?.data?.product_variants
          .filter(
            variant =>
              variant.id === productVariantSelected?.product_variant?.id
          )
          ?.map(item => ({
            ...item,
            discount: productVariantSelected?.sale_price,
            promotionalProductQuantity: productVariantSelected?.sale_quantity,
            promotion: handleDiscountPercentage(productVariantSelected),
            isSwitch: !productVariantSelected.active
          }));

        const newProductSelected: any = {
          ...infoProduct,
          product_variants: filterVariant,
          purchase_limit: detailFlashSale.flash_sale_products[0].purchase_limit
        };

        setListProductsSelected([newProductSelected]); // Cập nhật một variant cho bảng TabCUProduct
      }
    } catch (error) {
      console.log(error);
    }
  };

  const registerProductCampFlashSaleEmso = async (
    formikProduct,
    setIsLoadingSubmit
  ) => {
    try {
      setIsLoadingSubmit(true);
      const dataProductsFirst = {
        // dữ liệu thêm sản phẩm vào campaign lần đầu tiền
        flash_sale: {
          child_campaign_id: campaign,
          page_id: productOwner.page_owner_id,
          active: true
        },
        flash_sale_products_attributes: formikProduct.values?.products?.map(
          product => ({
            product_id: Number(product.id),
            purchase_limit: product.purchase_limit
              ? Number(product.purchase_limit)
              : null
          })
        ),
        sale_product_variants_attributes: formikProduct.values?.products
          ?.flatMap(product => product.product_variants)
          ?.map(variant => ({
            product_variant_id: Number(variant.id),
            sale_price: Number(variant.discount),
            sale_quantity: Number(variant.promotionalProductQuantity),
            active: !variant.isSwitch
          }))
      };

      let dataProductsNextTime;
      // dữ liệu thêm sản phẩm vào campaign từ các lần thứ hai trở đi
      if (listSaleProductVariants?.data?.length > 0) {
        const saleProVarAtt = listSaleProductVariants?.data?.map(item => ({
          product_variant_id: item?.product_variant_id,
          sale_price: item?.sale_price,
          sale_quantity: item?.sale_quantity
        }));

        const flashSaleProAtt = detailFlashSale?.flash_sale_products?.map(
          item => ({
            product_id: Number(item?.product?.id),
            purchase_limit: item?.purchase_limit
          })
        );

        const uniqueFlashSaleProAtt = uniqBy(flashSaleProAtt, 'product_id');

        dataProductsNextTime = {
          ...dataProductsFirst,
          flash_sale_products_attributes: [
            ...dataProductsFirst.flash_sale_products_attributes,
            ...uniqueFlashSaleProAtt
          ],
          sale_product_variants_attributes: [
            ...dataProductsFirst.sale_product_variants_attributes,
            ...saleProVarAtt
          ]
        };
      }

      let res;
      if (
        listSaleProductVariants?.data?.length > 0 &&
        !productVariantSelected?.id
      ) {
        res = await updateFlashSaleEmsoApi(idFlashSale, dataProductsNextTime);
      } else if (productVariantSelected?.id) {
        const productVariant =
          formikProduct.values.products[0].product_variants[0];

        const dataUpdateVariant = {
          page_id: productOwner.page_owner_id,
          sale_product_variant_id: productVariantSelected?.id,
          sale_price: productVariant.discount,
          sale_quantity: productVariant.promotionalProductQuantity,
          purchase_limit: formikProduct.values.products[0].purchase_limit,
          active: !productVariant.isSwitch
        };

        res = await updateSaleProductVariantApi(dataUpdateVariant);
      } else {
        res = await registerProductCampFlashSaleEmsoApi(dataProductsFirst);
      }
      if (res.status === 200) {
        getListSaleProductVariants();

        setNoti({
          code: 200,
          message: !idFlashSale
            ? 'Thêm sản phẩm thành công'
            : 'Cập nhật  sản phẩm thành công'
        });

        setListProductsSelected([]);
        setOpenDialogCUProductCamp(false);
        setProductVariantSelected(null);
      }
    } catch (error: any) {
      console.log(error);
      setNoti({
        code: 400,
        message: !idFlashSale
          ? error.response?.data?.error || 'Thêm sản phẩm thất bại'
          : error.response?.data?.error || 'Cập nhật  sản phẩm thất bại'
      });
    } finally {
      setIsLoadingSubmit(false);
      setOpenSnackbar(true);
    }
  };

  React.useEffect(() => {
    if (
      productVariantSelected?.product_variant?.product_id &&
      openDialogCUProductCamp
    ) {
      getDetailProductVariant(
        productVariantSelected?.product_variant?.product_id
      );
    }
  }, [
    openDialogCUProductCamp,
    productVariantSelected?.product_variant?.product_id
  ]);

  React.useEffect(() => {
    let colorObj = getColorGradient('#e13f29', theme);
    setBgColor(colorObj);
  }, [, JSON.stringify(theme)]);

  React.useEffect(() => {
    if (campaign) {
      setPagination({
        ...pagination,
        child_campaign_id: campaign
      });
    }
  }, [campaign]);

  React.useEffect(() => {
    if (pagination.child_campaign_id && pagination.page_id) {
      getListSaleProductVariants();
    }
  }, [JSON.stringify(pagination)]);

  React.useEffect(() => {
    if (idFlashSale) {
      getDetailFlashSale(idFlashSale);
    }
  }, [idFlashSale]);

  return (
    <>
      <Box sx={{ width: '100%', mb: 6 }}>
        <Box className={classes.headerContainer}>
          <Box
            width="100%"
            height={300}
            sx={{
              background: bgColor?.background
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center'
              }}
            >
              <CardMedia
                loading="lazy"
                src={Banner_Default_FlashShop}
                component="img"
                sx={{
                  maxWidth: '900px',
                  height: 300,
                  borderRadius: '0 0 10px 10px'
                }}
                alt="banner_campaign"
              />
            </Box>
          </Box>

          <Typography
            fontSize={22}
            fontWeight={500}
            sx={{ padding: '20px 0', alignSelf: 'start', ml: 12 }}
          >
            <Box
              display={'flex'}
              alignItems={'center'}
              justifyContent={'space-between'}
            >
              <Box display={'flex'} alignItems={'center'}>
                {match.params.id === 'create'
                  ? ' Tạo chương trình Flash Sale của Shop'
                  : ' Chi Tiết Chương Trình Flash Sale của Shop'}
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
                    Chỉnh sửa FLash Sale của Shop
                  </Typography>
                )}
              </Box>
            </Box>
          </Typography>
          <Divider />
        </Box>

        <Box className={classes.boxContent}>
          <SelectFlashSale
            childCampaignId={campaign}
            setChildCampaignId={setCampaign}
            date={date}
            setDate={setDate}
            listChildCampaigns={listChildCampaigns}
            setListChildCampaigns={setListChildCampaigns}
          />
          <Box sx={{ width: 'calc(100% - 385px)' }}>
            <Box bgcolor={theme.palette.background.primary} borderRadius={2}>
              <Typography fontWeight={500} p={2}>
                Thông tin cơ bản
              </Typography>
              <Divider />
              <Box className={classes.boxInfoRight}>
                <Box className={classes.productCriteriaAll}>
                  <Typography className={classes.textCriteriaAll}>
                    Tất cả Tiêu chí sản phẩm
                  </Typography>
                  <Stack direction="row" justifyContent="space-between">
                    <Box>
                      {leftCriterion.map((criteria, idx) => (
                        <Typography key={idx} className={classes.styleCriteria}>
                          <CircleIcon sx={styleIcon} /> {criteria}
                        </Typography>
                      ))}
                    </Box>
                    <Box>
                      {rightCriterion.map((criteria, idx) => (
                        <Typography key={idx} className={classes.styleCriteria}>
                          <CircleIcon sx={styleIcon} /> {criteria}
                        </Typography>
                      ))}
                    </Box>
                  </Stack>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'end', my: 2 }}>
                  <Tooltip
                    title={!campaign ? 'Vui lòng lựa chọn khung giờ' : ''}
                    arrow
                    placement="top"
                  >
                    <span>
                      <ButtonInherit
                        color={buttonColor.backgroundColor}
                        icon={<i className="fa-light fa-plus"></i>}
                        label="Thêm sản phẩm"
                        style={{
                          display: 'flex',
                          margin: '0 20px 0 auto',
                          width: '200px'
                        }}
                        action={() => {
                          if (campaign) {
                            setOpenDialogCUProductCamp(true);
                          }
                        }}
                        disabled={isDisableAddProduct}
                      />
                    </span>
                  </Tooltip>
                </Box>
                <TableContainer className={classes.tableContainer}>
                  <Table aria-label="collapsible table" stickyHeader>
                    <TableHead>
                      <TableRow>
                        {/* <TableCell className={classes.paddingCell}>
                        <Checkbox />
                      </TableCell> */}
                        <TableCell className={classes.paddingCell}>
                          Sản phầm
                        </TableCell>
                        <TableCell className={classes.paddingCell}>
                          Giá gốc
                        </TableCell>
                        <TableCell className={classes.paddingCell}>
                          Giá sau giảm
                        </TableCell>
                        <TableCell className={classes.paddingCell}>
                          Tương đương %
                        </TableCell>
                        <TableCell className={classes.paddingCell}>
                          Tồn kho
                        </TableCell>
                        <TableCell className={classes.paddingCell}>
                          Số lượng áp dụng
                        </TableCell>
                        {/* <TableCell className={classes.paddingCell}>
                        Giới hạn mua
                      </TableCell> */}
                        <TableCell className={classes.paddingCell}>
                          Trạng thái
                        </TableCell>
                        <TableCell className={classes.paddingCell}>
                          Hành động
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    {isLoadingTable ? (
                      Array.from(Array(5).keys()).map((el, idx) => (
                        <TableRow key={idx}>
                          <TableCell colSpan={12}>
                            <LoadingTable />
                          </TableCell>
                        </TableRow>
                      ))
                    ) : listSaleProductVariants?.data?.length > 0 ? (
                      <TableBody>
                        {listSaleProductVariants.data?.map(proVariant => {
                          return (
                            <TableRow>
                              {/* <TableCell>
                              <Checkbox />
                            </TableCell> */}
                              <TableCell>
                                <Stack direction="row" spacing={1}>
                                  <Avatar
                                    alt="productVariant"
                                    variant="square"
                                    sx={{ width: '40px', height: '40px' }}
                                    src={
                                      proVariant.product_variant.image
                                        .preview_url
                                    }
                                  />
                                  <Typography
                                    sx={{ wordBreak: 'break-word' }}
                                    fontSize={14}
                                  >
                                    {proVariant.product_variant.title}
                                  </Typography>
                                </Stack>
                              </TableCell>
                              <TableCell>
                                {handlePrice(proVariant?.price)}
                              </TableCell>
                              <TableCell>
                                {handlePrice(proVariant?.sale_price)}
                              </TableCell>
                              <TableCell>
                                {handleDiscountPercentage(proVariant)}%
                              </TableCell>
                              <TableCell>
                                {
                                  proVariant?.product_variant
                                    ?.inventory_quantity
                                }
                              </TableCell>
                              <TableCell>{proVariant?.sale_quantity}</TableCell>
                              {/* <TableCell>{proVariant?.purchase_limit}</TableCell> */}
                              <TableCell>
                                <Chip
                                  sx={{ width: '100%' }}
                                  size="small"
                                  label={
                                    proVariant?.active === true
                                      ? 'Đang bật'
                                      : 'Đã tắt'
                                  }
                                  color={
                                    proVariant?.active === true
                                      ? 'primary'
                                      : 'warning'
                                  }
                                />
                              </TableCell>
                              <TableCell>
                                <IconButtonOptions
                                  disabled={
                                    proVariant?.status === 'approved' ||
                                    selectedChildCampaign?.status !== 'upcoming'
                                  }
                                  action={() =>
                                    setProductVariantSelected(proVariant)
                                  }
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
                                  options={[listActionButtonMore]}
                                />
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    ) : (
                      <TableRow>
                        <TableCell colSpan={12}>
                          <Box className={classes.noProduct}>
                            <img src={noProduct} alt="noProduct" />
                            <Typography
                              sx={{ fontSize: '14px', color: '#ccc' }}
                            >
                              {campaign
                                ? 'Bạn chưa đăng ký sản phẩm nào'
                                : ' Bạn hãy chọn khung giờ và chương trình'}
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </Table>
                  <SocialPagination
                    count={Math.ceil(
                      listSaleProductVariants?.meta?.total / pagination.limit
                    )}
                    page={pagination.offset / pagination.limit + 1}
                    rowsPerPage={pagination.limit}
                    onChangeRowsPerPage={handleChangeRowsPerPage}
                    onChange={handleChangePage}
                    renderItem={item => <PaginationItem {...item} />}
                  />
                </TableContainer>
              </Box>
            </Box>
          </Box>
        </Box>

        {openDialogCUProductCamp && (
          <DialogCUProductCampEmso
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
            listProductsSelected={listProductsSelected}
            setListProductsSelected={setListProductsSelected}
            openDialogCUProductCamp={openDialogCUProductCamp}
            setOpenDialogCUProductCamp={setOpenDialogCUProductCamp}
            listSaleProductVariants={listSaleProductVariants}
            getListSaleProductVariants={getListSaleProductVariants}
            productVariantSelected={productVariantSelected}
            setProductVariantSelected={setProductVariantSelected}
            registerProductCampFlashSaleEmso={registerProductCampFlashSaleEmso}
            selectedChildCampaign={selectedChildCampaign}
          />
        )}

        {openDialogDeleteProVar && (
          <DialogConfirmDelete
            open={openDialogDeleteProVar}
            handleClose={() => {
              setProductVariantSelected(null);
              setOpenDialogDeleteProVar(false);
            }}
            action={() => {
              deleteSaleProductVariant();
            }}
            title="Xóa sản phẩm"
            text={`Bạn có muốn xoá sản phẩm "${productVariantSelected?.product_variant?.title}" này không ?`}
            labelButton="Xóa"
          />
        )}
      </Box>
    </>
  );
};

export default CUFlashSale;
