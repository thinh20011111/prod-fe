import CloseIcon from '@mui/icons-material/Close';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Box } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import { styled } from '@mui/material/styles';
import Tab from '@mui/material/Tab';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { ChildCampaignPromotion } from 'src/@types/marketplace';
import TabCUProduct from './TabCUProduct';
import { TabProduct } from './TabProduct';
import { buttonColor } from 'src/constants/styles';
import { WebkitScrollbarRGB } from 'src/constants/styles';
import DialogConfirm from 'src/components/Dialog/DialogConfirm';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

const useStyles = makeStyles(() => ({
  tab: {
    width: '50%',
    maxWidth: 'initial !important',

    fontSize: '16px !important',
    '&.MuiTab-root,': {
      textTransform: 'capitalize'
    },
    ' &.MuiTab-root.Mui-selected': {
      color: buttonColor.backgroundColor
    }
  },
  tabList: {
    '& .MuiTabs-indicator': {
      backgroundColor: buttonColor.backgroundColor
    }
  }
}));

interface DialogCUProductCampEmsoProps {
  setNoti?: any;
  setOpenSnackbar?: any;
  openDialogCUProductCamp: boolean;
  setOpenDialogCUProductCamp: (open: boolean) => void;
  listProductsSelected?: any;
  setListProductsSelected?: any;
  selectedChildCampPro?: ChildCampaignPromotion | null;
  listSaleProductVariants?: any;
  getListSaleProductVariants?: any;
  productVariantSelected?: any;
  setProductVariantSelected?: any;
  registerProductCampFlashSaleEmso?: any;
  selectedChildCampaign?: any;
}

export default function DialogCUProductCampEmso(
  props: DialogCUProductCampEmsoProps
) {
  const {
    openDialogCUProductCamp,
    setOpenDialogCUProductCamp,
    listProductsSelected,
    setListProductsSelected,
    selectedChildCampPro,
    setNoti,
    setOpenSnackbar,
    listSaleProductVariants,
    getListSaleProductVariants,
    productVariantSelected,
    setProductVariantSelected,
    registerProductCampFlashSaleEmso,
    selectedChildCampaign
  } = props;

  const classes = useStyles();
  const [hasValueNotSave, setHasValueNotSave] = React.useState(false);
  const [notificationLeave, setNotificationLeave] =
    React.useState<boolean>(false);

  const handleCloseDialogCUProductCamp = (event, reason) => {
    if (hasValueNotSave) {
      setNotificationLeave(hasValueNotSave);
      return;
    }
    setListProductsSelected([]);
    setOpenDialogCUProductCamp(false);
    setProductVariantSelected(null);
  };

  const [valueTab, setValueTab] = React.useState('choose_product');

  const handleChangeTabs = (event: React.SyntheticEvent, newValue: string) => {
    setValueTab(newValue);
  };

  React.useEffect(() => {
    if (productVariantSelected?.id) {
      setValueTab('edit_product');
    }
  }, [productVariantSelected?.id]);

  return (
    <div>
      <BootstrapDialog
        fullWidth={true}
        maxWidth="lg"
        onClose={handleCloseDialogCUProductCamp}
        aria-labelledby="customized-dialog-title"
        open={openDialogCUProductCamp}
      >
        <DialogTitle
          sx={{ m: 0, p: 2, textAlign: 'center' }}
          id="customized-dialog-title"
        >
          {productVariantSelected
            ? productVariantSelected.status == 'pending'
              ? 'Chỉnh sửa sản phẩm'
              : 'Chi tiết sản phẩm'
            : 'Thêm sản phẩm'}
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleCloseDialogCUProductCamp}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent
          dividers
          sx={{
            minHeight: '550px',
            padding: '16px 30px !important',
            ...WebkitScrollbarRGB(null)
          }}
        >
          <Box sx={{ width: '100%', typography: 'body1' }}>
            <TabContext value={valueTab}>
              <Box sx={{ borderColor: 'divider', mb: '16px' }}>
                {!productVariantSelected && (
                  <TabList
                    centered
                    onChange={handleChangeTabs}
                    aria-label="lab API tabs example"
                    className={classes.tabList}
                  >
                    <Tab
                      className={classes.tab}
                      label="Chọn sản phẩm"
                      value="choose_product"
                    />
                    <Tab
                      disabled={listProductsSelected.length <= 0}
                      className={classes.tab}
                      label="Chỉnh sửa sản phẩm"
                      value="edit_product"
                    />
                  </TabList>
                )}
              </Box>

              {!productVariantSelected && (
                <TabPanel sx={{ p: 0 }} value="choose_product">
                  <TabProduct
                    setValueTab={setValueTab}
                    listProductsSelected={listProductsSelected}
                    setListProductsSelected={setListProductsSelected}
                    handleCloseDialogCUProductCamp={
                      handleCloseDialogCUProductCamp
                    }
                    listSaleProductVariants={listSaleProductVariants}
                    selectedChildCampaign={selectedChildCampaign}
                    setNoti={setNoti}
                    setOpenSnackbar={setOpenSnackbar}
                    setHasValueNotSave={setHasValueNotSave}
                    productCategoryIds={
                      selectedChildCampPro?.promotion?.product_categories?.flatMap(
                        item => item.id
                      ) ?? []
                    }
                  />
                </TabPanel>
              )}
              <TabPanel sx={{ p: 0 }} value="edit_product">
                <TabCUProduct
                  setNoti={setNoti}
                  setOpenSnackbar={setOpenSnackbar}
                  selectedChildCampPro={selectedChildCampPro}
                  handleCloseDialogCUProductCamp={
                    handleCloseDialogCUProductCamp
                  }
                  listProductsSelected={listProductsSelected}
                  setListProductsSelected={setListProductsSelected}
                  listSaleProductVariants={listSaleProductVariants}
                  getListSaleProductVariants={getListSaleProductVariants}
                  productVariantSelected={productVariantSelected}
                  setProductVariantSelected={setProductVariantSelected}
                  registerProductCampFlashSaleEmso={
                    registerProductCampFlashSaleEmso
                  }
                  setValueTab={setValueTab}
                  setHasValueNotSave={setHasValueNotSave}
                />
              </TabPanel>
            </TabContext>
          </Box>
        </DialogContent>
        <DialogConfirm
          open={notificationLeave}
          handleClose={() => {
            setNotificationLeave(false);
          }}
          title="Rời khỏi trang?"
          text="Các thao tác chỉnh sửa của bạn chưa được lưu, bạn có xác nhận rời khỏi không?"
          labelButton={['Ở lại', 'Rời khỏi']}
          actionOption={[
            () => {
              setNotificationLeave(false);
            },
            () => {
              setNotificationLeave(false);
              setListProductsSelected([]);
              setOpenDialogCUProductCamp(false);
              setProductVariantSelected(null);
            }
          ]}
          optionDialog={2}
          hiddenButton
        />
      </BootstrapDialog>
    </div>
  );
}
