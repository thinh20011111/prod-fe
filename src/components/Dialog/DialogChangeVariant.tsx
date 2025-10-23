import React from 'react';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Typography from '@mui/material/Typography';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor } from 'src/constants/styles';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { CRUDCart, getListCartApi } from 'src/apis/socialMarketplace.api';
import {
  updateListCart,
  updateVariantChecked
} from 'src/store/action/socialProductAction';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        [theme.breakpoints.up('xl')]: {
          width: '88%',
          maxWidth: '1180px'
        },
        [theme.breakpoints.down('xl')]: {
          width: '95%',
          maxWidth: 960
        },
        display: 'block'
      },
      header_profile_detail: {
        [theme.breakpoints.up('xl')]: {
          width: '100%'
        },
        [theme.breakpoints.down('xl')]: {
          width: '95%',
          maxWidth: 960
        },
        padding: 10
      },
      grid: {
        height: '100%'
      },
      wrapLabel: {
        display: 'flex',
        flexWrap: 'wrap',
        margin: '10px 0px',
        alignItems: 'center'
      },
      option: {
        margin: '0px 8px 8px 0px',
        padding: '4px 12px',
        borderRadius: '5px',
        '&:hover': {
          cursor: 'pointer'
        }
      },
      label: {
        width: '100px'
      },
      discount: {
        maxWidth: '220px'
      }
    }),
  { index: 1 }
);

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));
const DialogChangeVariant = props => {
  const { open, handleClose, productInfo, oldVariant, page, pageSelected } =
    props;

  const classes = useStyles();
  const theme = useTheme();
  const labelSelectedInitial =
    productInfo?.product_options?.map(el => ({
      label: el.name,
      position: el.position,
      value:
        el.position == 1
          ? oldVariant?.product_variant?.option1
          : oldVariant?.product_variant?.option2
    })) || [];
  const [labelSelected, setLabelSelected] =
    React.useState<any>(labelSelectedInitial);
  const getSelectedOptionValue = (labelSelected, position) => {
    return labelSelected?.find(op => op.position === position)?.value;
  };
  const dispatch = useDispatch();

  const getDisabledOptions = (variants, selectedOptionValue, optionKey) => {
    return variants?.reduce((result, variant) => {
      if (
        variant[optionKey] === selectedOptionValue &&
        variant.inventory_quantity === 0
      ) {
        result.push(variant[optionKey === 'option1' ? 'option2' : 'option1']);
      }
      return result;
    }, []);
  };

  const childProduct: any = productInfo?.product_variants?.find(item =>
    item?.option2
      ? (item?.option1 === labelSelected[0]?.value &&
          item?.option2 === labelSelected[1]?.value) ||
        (item?.option1 === labelSelected[1]?.value &&
          item?.option2 === labelSelected[0]?.value)
      : item?.option1
      ? item?.option1 === labelSelected[0]?.value
      : item
  );

  const fetchCart = async params => {
    try {
      const res = await getListCartApi(params);
      if (res.status === 200) {
        const { data } = res;
        dispatch(updateListCart(data));
      }
    } catch (error) {}
  };

  const updateVariants = async (idProduct, params) => {
    try {
      const res = await CRUDCart('patch', idProduct, params);
      if (res.status === 200) {
        await fetchCart({ page_id: pageSelected.page_id });
        dispatch(updateVariantChecked(params));
        handleClose();
      }
    } catch (error) {}
  };

  const addToCart = () => {
    const selectedVariantId = childProduct?.id;

    const params = {
      new_product_variant_id: selectedVariantId,
      old_product_variant_id: oldVariant?.product_variant?.id,
      quantity: oldVariant?.quantity
    };
    if (oldVariant?.product_variant?.id !== selectedVariantId) {
      updateVariants(productInfo.id, params);
    }
  };

  const renderLabelOption = (item: any, i) => {
    const variants = productInfo?.product_variants;
    const optionsLength = productInfo?.product_options?.length;
    const selectedOptionValue1 = getSelectedOptionValue(labelSelected, '1');

    const disableOption2 = getDisabledOptions(
      variants,
      selectedOptionValue1,
      'option1'
    );

    const selectedOptionValue2 = getSelectedOptionValue(labelSelected, '2');
    const disableOption1 = getDisabledOptions(
      variants,
      selectedOptionValue2,
      'option2'
    );
    return (
      <Box key={item?.id} sx={{ display: 'flex' }}>
        <Box>
          <Typography className={classes.label} sx={{ marginTop: '10px' }}>
            {item?.name}:
          </Typography>
        </Box>
        <Box className={classes.wrapLabel}>
          {item?.values?.length
            ? item?.values?.map((el: any, index) => {
                const allDisabled1 =
                  i === 0 && optionsLength > 1
                    ? variants
                        .filter(variant => variant.option2 === el)
                        .reduce(
                          (result, val) => (result += val.inventory_quantity),
                          0
                        )
                    : null;
                const allDisabled2 =
                  i === 1 && optionsLength > 1
                    ? variants
                        .filter(variant => variant?.option1 === el)
                        .reduce(
                          (result, val) => (result += val.inventory_quantity),
                          0
                        )
                    : null;
                const disableLabel =
                  optionsLength === 1
                    ? variants?.find(val => val?.option1 === el)
                        ?.inventory_quantity === 0
                    : false;

                return (
                  <Box
                    key={index}
                    className={classes.option}
                    sx={{
                      border: Boolean(
                        labelSelected?.find(op => op.value === el)
                      )
                        ? '1px solid rgb(255, 134, 20)'
                        : theme.palette.border.light,
                      '&:hover': {
                        cursor:
                          disableLabel ||
                          disableOption1.includes(el) ||
                          disableOption2.includes(el) ||
                          allDisabled1 === 0 ||
                          allDisabled2 === 0
                            ? 'no-drop'
                            : 'pointer',
                        border:
                          disableLabel ||
                          disableOption1.includes(el) ||
                          disableOption2.includes(el) ||
                          allDisabled1 === 0 ||
                          allDisabled2 === 0
                            ? ''
                            : '1px solid rgb(255, 134, 20)',
                        '& .MuiTypography-root': {
                          color:
                            disableLabel ||
                            disableOption1.includes(el) ||
                            disableOption2.includes(el) ||
                            allDisabled1 === 0 ||
                            allDisabled2 === 0
                              ? ''
                              : 'rgb(255, 134, 20)'
                        }
                      }
                    }}
                    onClick={() => {
                      if (
                        disableLabel ||
                        disableOption2.includes(el) ||
                        disableOption1.includes(el) ||
                        allDisabled1 === 0 ||
                        allDisabled2 === 0
                      ) {
                        return;
                      }
                      if (
                        labelSelected?.length &&
                        Boolean(
                          labelSelected?.find(
                            op => op.position === item.position
                          )
                        )
                      ) {
                        setLabelSelected(prev =>
                          prev.map(option =>
                            option.position === item?.position
                              ? option.value === el
                                ? {
                                    label: item.name,
                                    value: '',
                                    position: item.position
                                  }
                                : {
                                    label: item.name,
                                    value: el,
                                    position: item.position
                                  }
                              : option
                          )
                        );
                      } else {
                        setLabelSelected(prev => [
                          ...prev,
                          {
                            label: item.name,
                            value: el,
                            position: item.position
                          }
                        ]);
                      }
                    }}
                  >
                    <Typography
                      sx={{
                        color:
                          disableLabel ||
                          disableOption1.includes(el) ||
                          disableOption2.includes(el) ||
                          allDisabled1 === 0 ||
                          allDisabled2 === 0
                            ? theme.palette.mode === 'dark'
                              ? 'rgba(255,255,255,.26)'
                              : 'rgba(0,0,0,.26)'
                            : Boolean(
                                labelSelected?.find(op => op.value === el)
                              )
                            ? 'rgb(255, 134, 20)'
                            : 'text.primary'
                      }}
                    >
                      {el}
                    </Typography>
                  </Box>
                );
              })
            : null}
        </Box>
      </Box>
    );
  };
  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      maxWidth="sm"
      open={open}
    >
      <DialogTitle
        sx={{ m: 0, p: 2, textAlign: 'center' }}
        id="customized-dialog-title"
      >
        Phân loại hàng
      </DialogTitle>
      <DialogContent dividers>
        <Box
          className="boxScrollStyle"
          sx={{
            marginTop: '10px',
            // height: '270px',
            width: '450px',
            overflow: 'auto',
            padding: '0px 40px'
          }}
        >
          <Box sx={{ width: '100%' }}>
            {productInfo?.product_options?.length
              ? productInfo.product_options?.map((item, index) =>
                  renderLabelOption(item, index)
                )
              : null}
          </Box>
          <Box sx={{ width: '100%', marginTop: '20px' }}>
            <ButtonInherit
              label={
                <Typography style={{ fontWeight: 500 }}>Cập nhật</Typography>
              }
              style={{
                height: '48px',
                width: '100%',
                backgroundColor: `${buttonColor.newBackgroundColor} !important`,
                color: '#fff'
              }}
              action={addToCart}
            />
          </Box>
        </Box>
      </DialogContent>
    </BootstrapDialog>
  );
};

export default DialogChangeVariant;
