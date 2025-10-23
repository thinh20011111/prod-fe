import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import {
  Avatar,
  Box,
  Chip,
  Container,
  Divider,
  Grid,
  PaginationItem,
  Radio,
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
import Collapse from '@mui/material/Collapse';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { CSSProperties, makeStyles, styled, useTheme } from '@mui/styles';
import { uniqBy } from 'lodash';
import React from 'react';
import { useSelector } from 'react-redux';
import {
  CampaignDetail,
  ChildCampaign,
  ChildCampaignPromotion,
  Promotion
} from 'src/@types/marketplace';
import {
  deleteSaleProductVariantApi,
  getDetailFlashSaleApi,
  getDetailProductApi,
  getListSaleProductVariantsApi,
  registerProductCampFlashSaleEmsoApi,
  updateFlashSaleEmsoApi,
  updateSaleProductVariantApi
} from 'src/apis/socialMarketplace.api';
import {
  convertISOToFormattedDate,
  formatTimeDifference
} from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import TextCollapse from 'src/components/TextCollapse/Index';
import {
  buttonColor,
  lineClamp,
  WebkitScrollbarRGB
} from 'src/constants/styles';
import { formatCurrencyVietNamDong } from 'src/helpers/convertNumberToMoney';
import LoadingTable from 'src/pages/Marketplaces/MarketComponents/LoadingTable';
import DialogCUProductCampEmso from './Dialog/DialogCUProductCampEmso';
import { handlePrice } from 'src/helpers/string';
import noProduct from 'src/assets/images/marketPlace/box.png';

const useStyles = makeStyles((theme: Theme) => ({
  wrapContentCampaign: {
    margin: '0 0 16px',
    maxWidth: '1330px !important'
  },
  proposedCampaign: {
    backgroundColor: theme.palette.background.primary,
    borderRadius: 8,
    padding: '16px'
  },
  boxInfoHeader: {
    width: '100%',
    height: '220px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid #ccc',
    borderRadius: '8px',
    gap: '16px',
    overflow: 'auto',
    ...WebkitScrollbarRGB(null)
    // justifyContent: 'space-around'
  },
  containerInfo: {
    display: 'flex',
    justifyContent: 'center',
    padding: '30px 0px 16px',
    gap: '30px'
  },
  itemCollapse: {
    paddingLeft: '24px',
    overflow: 'hidden',
    borderRadius: '8px !important',
    marginTop: '10px !important'
  },
  tableContainer: {
    marginTop: 16,
    maxHeight: 650,
    overflow: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    ...WebkitScrollbarRGB({ borderRadiusTrack: '100px' })
  },
  noProduct: {
    marginTop: '124px',
    textAlign: 'center'
  },
  paddingCell: {
    padding: '10px !important'
  },
  textSecondary: {
    color: theme.palette.text.secondary
  },
  lineClamp: {
    ...(lineClamp(3) as CSSProperties),
    wordBreak: 'break-word'
  }
}));
const CustomRadio = styled(Radio)({
  '&.Mui-checked': {
    color: '#7165e0 !important'
  }
});
interface RegisterCampaignProps {
  detailCampaign: CampaignDetail;
}

const RegisterCampaign = (props: RegisterCampaignProps) => {
  const { detailCampaign } = props;

  const classes = useStyles();
  const theme: any = useTheme();
  const [now, setNow] = React.useState(new Date());
  const startRegisDate = new Date(detailCampaign?.start_registration_date);
  const endRegisDate = new Date(detailCampaign?.end_registration_date);
  const isRegistrationDate = now >= startRegisDate && now <= endRegisDate;

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const [isLoadingTable, setIsLoadingTable] = React.useState(false);
  const [isLoadingButton, setIsLoadingButton] = React.useState(false);

  const [openDialogDeleteProVar, setOpenDialogDeleteProVar] =
    React.useState(false);
  const [productVariantSelected, setProductVariantSelected] =
    React.useState<any>(null);

  const [listSaleProductVariants, setListSaleProductVariants] =
    React.useState<any>({});

  const [listProductsSelected, setListProductsSelected] = React.useState<any>(
    []
  );

  const [selectedChildCampaign, setSelectedChildCampaign] =
    React.useState<ChildCampaign | null>(null);

  const [selectedChildCampPro, setSelectedChildCampPro] =
    React.useState<ChildCampaignPromotion | null>(null);

  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const [openDialogCUProductCamp, setOpenDialogCUProductCamp] =
    React.useState(false);

  const [detailFlashSale, setDetailFlashSale] = React.useState<any>(null);

  const idFlashSale = listSaleProductVariants?.data?.[0]?.flash_sale_id;

  const [pagination, setPagination] = React.useState<any>({
    page_id: productOwner?.page_owner_id,
    offset: 0,
    limit: 5,
    campaign_id: selectedChildCampaign?.campaign_id,
    child_campaign_promotion_id: selectedChildCampPro?.id
  });

  const renderListActionButton = proVariant => {
    let actionsButton = [
      {
        id: 'delete',
        label: 'Xóa',
        icon: 'fa-light fa-trash',
        action: () => {
          setOpenDialogDeleteProVar(true);
        }
      }
    ];
    if (proVariant.status == 'pending') {
      return [
        ...[
          {
            id: 'update',
            label: 'Cập nhật',
            icon: 'fa-light fa-pen',
            action: () => {
              setOpenDialogCUProductCamp(true);
            }
          }
        ],
        ...actionsButton
      ];
    } else {
      return [
        ...[
          {
            id: 'detail',
            label: 'Xem chi tiết',
            icon: 'fa-light fa-pen',
            action: () => {
              setOpenDialogCUProductCamp(true);
            }
          }
        ],
        ...actionsButton
      ];
    }
  };

  const handleEndTimeText = (time: string, typeTime: string) => {
    const currentTime = now.getTime();
    const admissionTime = new Date(time).getTime();

    if (currentTime > admissionTime) {
      return typeTime === 'registration'
        ? 'Thời gian đăng ký đã kết thúc'
        : 'Thời gian diễn ra đã kết thúc';
    }

    return `Kết thúc sau ${formatTimeDifference(time)}`;
  };

  const handleChangeChildCampPro = (
    event: React.ChangeEvent<HTMLInputElement>,
    childCampPro
  ) => {
    setSelectedChildCampPro(childCampPro);
  };

  const toggleChildCampaign = (
    childCampaignId: string,
    childCamp: ChildCampaign
  ) => {
    setSelectedChildCampPro(null);
    setSelectedChildCampaign(childCamp);

    if (childCampaignId === selectedChildCampaign?.id) {
      setSelectedChildCampaign(null);
    }
  };

  const handleDiscountPercentage = proVariant => {
    const percentDecrease =
      ((proVariant?.price - proVariant.sale_price) / proVariant?.price) * 100;

    return `${Math.round(percentDecrease).toFixed()}`;
  };

  const handleTextDiscountConditions = (promotion: Promotion | undefined) => {
    switch (promotion?.promotion_type) {
      case 'percentage_off':
        return `Sản phẩm giảm giá từ ${promotion.from_price}% - ${promotion.to_price}%`;
      case 'fixed_amount_off':
        return `Sản phẩm giảm giá từ ${formatCurrencyVietNamDong(
          promotion?.from_price
        )} - ${formatCurrencyVietNamDong(promotion?.to_price)}`;
      case 'equal_price':
        return `Sản phẩm giảm giá bằng ${formatCurrencyVietNamDong(
          promotion?.from_price
        )}`;
      case 'below_price':
        return `Sản phẩm giảm giá dưới ${formatCurrencyVietNamDong(
          promotion?.from_price
        )}`;
      default:
        return promotion?.description || '';
    }
  };

  const getListSaleProductVariants = async () => {
    try {
      setIsLoadingTable(true);
      const res = await getListSaleProductVariantsApi(pagination);
      if (res.status === 200) {
        setListSaleProductVariants(res.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingTable(false);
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
        message: error?.response?.data?.error || 'Xoá sản phầm thất bại'
      });
      console.log(error);
    } finally {
      setIsLoadingButton(false);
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
            promotion: handleDiscountPercentage(productVariantSelected)
          }));

        const newProductSelected: any = {
          ...infoProduct,
          product_variants: filterVariant,
          purchase_limit: detailFlashSale.flash_sale_products[0].purchase_limit
        };

        setListProductsSelected([newProductSelected]); // set.. để cập nhật một variant cho bảng TabCUProduct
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
          child_campaign_promotion_id: selectedChildCampPro?.id,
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
            sale_quantity: Number(variant.promotionalProductQuantity)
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
          sale_quantity: productVariant.promotionalProductQuantity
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
            ? 'Gửi phê duyệt sản phẩm thành công'
            : 'Cập nhật phê duyệt sản phẩm thành công'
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
          ? error.response?.data?.error || 'Gửi phê duyệt sản phẩm thất bại'
          : error.response?.data?.error ||
            'Cập nhật phê duyệt sản phẩm thất bại'
      });
    } finally {
      setIsLoadingSubmit(false);
      setOpenSnackbar(true);
    }
  };

  const intervalIdRef = React.useRef<number | null>(null);
  React.useEffect(() => {
    if (now <= endRegisDate) {
      intervalIdRef.current = setInterval(() => {
        setNow(new Date());
      }, 1000);
    }

    return () => {
      if (intervalIdRef.current !== null) {
        clearInterval(intervalIdRef.current);
      }
    };
  }, [now]);

  React.useEffect(() => {
    if (detailCampaign?.campaign_type) {
      setSelectedChildCampaign(detailCampaign?.child_campaigns?.[0]);
      setSelectedChildCampPro(
        detailCampaign?.child_campaigns?.[0]?.child_campaign_promotions?.[0]
      );
    }
  }, [detailCampaign]);

  React.useEffect(() => {
    if (idFlashSale) {
      getDetailFlashSale(idFlashSale);
    }
  }, [idFlashSale]);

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
    if (selectedChildCampPro?.id && selectedChildCampaign?.id) {
      setPagination({
        ...pagination,
        campaign_id: selectedChildCampaign?.campaign_id,
        child_campaign_promotion_id: selectedChildCampPro?.id
      });
    }
  }, [selectedChildCampPro?.id, selectedChildCampaign?.id]);

  React.useEffect(() => {
    if (pagination.campaign_id && pagination.child_campaign_promotion_id) {
      getListSaleProductVariants();
    }
  }, [JSON.stringify(pagination)]);

  return (
    <>
      <Container className={classes.wrapContentCampaign}>
        <Grid mt={0} container spacing={2}>
          <Grid item xs={12} lg={3}>
            <Box className={classes.proposedCampaign}>
              {detailCampaign?.child_campaigns?.map(
                (childCamp: ChildCampaign) => {
                  const childCampId = childCamp.id;
                  return (
                    <List
                      key={childCampId}
                      sx={{
                        width: '100%',
                        maxWidth: 360
                      }}
                      component="nav"
                      aria-labelledby="nested-list-subheader"
                    >
                      <ListItemButton
                        // disabled={}
                        onClick={() =>
                          toggleChildCampaign(childCampId, childCamp)
                        }
                        sx={{
                          borderRadius: '8px',
                          border: `1px solid ${
                            selectedChildCampaign?.id === childCampId
                              ? '#7165e0'
                              : '#ccc'
                          }`
                        }}
                      >
                        <ListItemIcon>
                          <AccessTimeIcon />
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography
                              sx={{
                                fontSize: {
                                  sm: '12px',
                                  xl: '14px'
                                }
                              }}
                            >
                              {convertISOToFormattedDate(childCamp.start_date)}
                            </Typography>
                          }
                          secondary={
                            <Typography
                              sx={{
                                fontSize: {
                                  sm: '12px',
                                  xl: '14px'
                                }
                              }}
                            >
                              {convertISOToFormattedDate(childCamp.due_date)}
                            </Typography>
                          }
                        />
                        {selectedChildCampaign?.id === childCampId ? (
                          <ExpandLess />
                        ) : (
                          <ExpandMore />
                        )}
                      </ListItemButton>
                      <Collapse
                        in={selectedChildCampaign?.id === childCampId}
                        timeout="auto"
                        unmountOnExit
                      >
                        <List component="div" disablePadding>
                          {childCamp?.child_campaign_promotions?.map(
                            childCampPro => (
                              <ListItemButton
                                className={classes.itemCollapse}
                                onClick={(e: any) =>
                                  handleChangeChildCampPro(e, childCampPro)
                                }
                              >
                                <ListItemIcon>
                                  <CustomRadio
                                    checked={
                                      childCampPro.id ===
                                      selectedChildCampPro?.id
                                    }
                                    onChange={(e: any) =>
                                      handleChangeChildCampPro(e, childCampPro)
                                    }
                                    value={childCampPro}
                                    name="child_campaign_promotions"
                                  />
                                </ListItemIcon>
                                <ListItemText
                                  primary={
                                    <Typography fontSize={14} fontWeight={500}>
                                      {childCampPro.promotion.title}
                                    </Typography>
                                  }
                                  secondary={
                                    <Typography
                                      fontSize={14}
                                      fontWeight={500}
                                      className={classes.textSecondary}
                                    >
                                      {handleEndTimeText(
                                        childCamp?.due_date,
                                        'due_date'
                                      )}
                                    </Typography>
                                  }
                                />
                              </ListItemButton>
                            )
                          )}
                        </List>
                      </Collapse>
                    </List>
                  );
                }
              )}
            </Box>
          </Grid>

          <Grid item xs={12} lg={9}>
            <Box className={classes.proposedCampaign}>
              <Typography fontWeight={500} gutterBottom>
                Thông tin chương trình
              </Typography>
              <Divider />

              <Box className={classes.containerInfo}>
                <Box className={classes.boxInfoHeader}>
                  <Box>
                    <Typography fontWeight={500}>Thời gian đăng ký</Typography>
                    {!isRegistrationDate && (
                      <Typography
                        my={1}
                        fontSize={14}
                        color={buttonColor.backgroundColor}
                      >
                        Bạn không thể đăng ký hoặc chỉnh sửa sản phẩm. Do thời
                        gian hiện tại không nằm trong khoảng thời gian đăng ký
                        chương trình.
                      </Typography>
                    )}
                    <Typography
                      fontSize={14}
                      className={classes.textSecondary}
                    >{`${convertISOToFormattedDate(
                      detailCampaign?.start_registration_date
                    )} - ${convertISOToFormattedDate(
                      detailCampaign?.end_registration_date
                    )}`}</Typography>
                    <Typography
                      fontSize={14}
                      fontWeight={500}
                      className={classes.textSecondary}
                    >
                      {handleEndTimeText(
                        detailCampaign?.end_registration_date,
                        'registration'
                      )}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography fontWeight={500}>Thời gian diễn ra</Typography>
                    <Typography
                      fontSize={14}
                      className={classes.textSecondary}
                    >{`${convertISOToFormattedDate(
                      detailCampaign?.start_date
                    )} - ${convertISOToFormattedDate(
                      detailCampaign?.due_date
                    )}`}</Typography>
                    <Typography
                      fontSize={14}
                      fontWeight={500}
                      className={classes.textSecondary}
                    >
                      {handleEndTimeText(detailCampaign?.due_date, 'due_date')}
                    </Typography>
                  </Box>
                </Box>
                <Box className={classes.boxInfoHeader}>
                  <Box>
                    <Typography fontWeight={500}>Mô tả chương trình</Typography>
                    <Typography fontSize={14} className={classes.textSecondary}>
                      <TextCollapse
                        style={{
                          lineHeight: 'inherit',
                          fontSize: '14px',
                          color: theme.palette.text.secondary
                        }}
                        data={selectedChildCampPro?.promotion?.description}
                      />
                    </Typography>
                    <Typography
                      fontSize={14}
                      fontWeight={500}
                      className={classes.textSecondary}
                    >
                      {handleEndTimeText(detailCampaign?.due_date, 'due_date')}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography fontWeight={500}>Điều kiện tham gia</Typography>
                    <Typography fontSize={14} className={classes.textSecondary}>
                      Điều kiện giảm giá:{' '}
                      {handleTextDiscountConditions(
                        selectedChildCampPro?.promotion
                      )}
                    </Typography>
                    <Typography fontSize={14} className={classes.textSecondary}>
                      Ngành hàng áp dụng:{' '}
                      {selectedChildCampPro?.promotion.product_categories.map(
                        (item, index) => (
                          <React.Fragment key={item.id}>
                            {item.text}
                            {index !==
                            selectedChildCampPro?.promotion.product_categories
                              .length -
                              1
                              ? ', '
                              : ''}
                          </React.Fragment>
                        )
                      )}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <ButtonInherit
                color={buttonColor.backgroundColor}
                disabled={!selectedChildCampPro?.id || !isRegistrationDate}
                label="Thêm sản phẩm"
                action={() => {
                  setProductVariantSelected(null);
                  setOpenDialogCUProductCamp(true);
                }}
                style={{
                  display: 'flex',
                  margin: '0 20px 0 auto',
                  width: '200px'
                }}
                styleHover={{
                  backgroundColor: buttonColor.backgroundColor,
                  opacity: 0.8
                }}
                icon={<i className="far fa-plus"></i>}
              />

              <TableContainer className={classes.tableContainer}>
                <Table aria-label="collapsible table" stickyHeader>
                  <TableHead>
                    <TableRow>
                      {/* <TableCell className={classes.paddingCell}>
                        <Checkbox />
                      </TableCell> */}
                      <TableCell className={classes.paddingCell}>
                        Sản phẩm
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
                    Array.from(Array(3).keys()).map((el, idx) => (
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
                            <TableCell sx={{ maxWidth: '500px' }}>
                              <Stack
                                direction="row"
                                spacing={1}
                                alignItems={'center'}
                              >
                                <Avatar
                                  alt="productVariant"
                                  variant="square"
                                  sx={{ width: '40px', height: '40px' }}
                                  src={
                                    proVariant.product_variant.image.preview_url
                                  }
                                />
                                <Box flex={1}>
                                  <Tooltip
                                    title={proVariant.product_variant.title}
                                  >
                                    <Typography
                                      fontSize={14}
                                      className={classes.lineClamp}
                                    >
                                      {proVariant.product_variant.title}
                                    </Typography>
                                  </Tooltip>
                                </Box>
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
                              {proVariant?.product_variant?.inventory_quantity}
                            </TableCell>
                            <TableCell>{proVariant?.sale_quantity}</TableCell>
                            {/* <TableCell>{proVariant?.purchase_limit}</TableCell> */}
                            <TableCell>
                              <Tooltip
                                title={
                                  proVariant?.status === 'pending'
                                    ? 'Sản phẩm của bạn đang chờ duyệt. Vui lòng đợi!'
                                    : proVariant?.status === 'approved'
                                    ? 'Sản phầm của bạn đã được duyệt. Hãy chờ đến thời gian bắt đầu chương trình'
                                    : 'Sản phẩm của bạn không phù hợp với chương trình. Chúng tôi sẽ gửi thông báo sớm nhất cho bạn'
                                }
                              >
                                <Chip
                                  sx={{ width: '100%' }}
                                  size="small"
                                  label={
                                    proVariant?.status === 'pending'
                                      ? 'Đang chờ'
                                      : proVariant?.status === 'approved'
                                      ? 'Đã phê duyệt'
                                      : 'Từ chối'
                                  }
                                  color={
                                    proVariant?.status === 'pending'
                                      ? 'warning'
                                      : proVariant?.status === 'approved'
                                      ? 'info'
                                      : 'error'
                                  }
                                />
                              </Tooltip>
                            </TableCell>
                            <TableCell>
                              <IconButtonOptions
                                disabled={
                                  proVariant?.status === 'approved' ||
                                  !isRegistrationDate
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
                                options={[renderListActionButton(proVariant)]}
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
                          <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                            {selectedChildCampPro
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
                    (listSaleProductVariants?.meta?.total || 0) /
                      pagination.limit
                  )}
                  page={pagination.offset / pagination.limit + 1}
                  rowsPerPage={pagination.limit}
                  onChangeRowsPerPage={handleChangeRowsPerPage}
                  onChange={handleChangePage}
                  renderItem={item => <PaginationItem {...item} />}
                />
              </TableContainer>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {openDialogCUProductCamp && (
        <DialogCUProductCampEmso
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          selectedChildCampPro={selectedChildCampPro}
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

      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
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
          loading={isLoadingButton}
          setLoading={setIsLoadingButton}
        />
      )}
    </>
  );
};

export default RegisterCampaign;
