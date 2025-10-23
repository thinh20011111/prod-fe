import React from 'react';
import {
  Box,
  CardMedia,
  Checkbox,
  Grid,
  IconButton,
  Switch,
  Tooltip,
  Typography
} from '@mui/material';
import { CSSProperties, makeStyles } from '@mui/styles';
import { useTheme } from '@mui/material/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { convertMoneyToVietnameseDongString } from 'src/helpers/string';
import { buttonColor, lineClamp } from 'src/constants/styles';
import DeleteIcon from '@mui/icons-material/Delete';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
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
  },
  textFieldNumber: {
    '& input::-webkit-outer-spin-button, input::-webkit-inner-spin-button': {
      WebkitAppearance: 'none',
      margin: 0
    },
    '& input[type=number]': {
      MozAppearance: 'textfield'
    }
  }
}));
interface HeadCell {
  id: number;
  title: string;
  sm: number;
  xs: number;
  align?: 'center' | 'left' | 'right';
  display?: 'block' | 'none' | 'flex';
}
const headCell: readonly HeadCell[] = [
  {
    id: 1,
    title: 'Sản phẩm',
    sm: 50,
    xs: 50
  },
  {
    id: 2,
    title: 'Giá',
    sm: 20,
    xs: 15,
    align: 'center'
  },

  {
    id: 4,
    title: 'Kích hoạt/ Bỏ kích hoạt',
    sm: 15,
    xs: 20
  },
  {
    id: 5,
    title: 'Hoạt động',
    sm: 10,
    xs: 10
  }
];
export default function TableProductCombosPromotion(props) {
  const {
    listProductsSelected,
    setListProductsSelected,
    setCurrentListProductsSelected,
    currentListProductsSelected,
    canEdit
  } = props;

  const classes = useStyles();
  const theme = useTheme();

  const [listProductsChecked, setListProductsChecked] = React.useState<any>([]);
  const [productSelected, setProductSelected] = React.useState<any>();
  const [openDialogConfirmDelete, setOpenDialogConfirmDelete] =
    React.useState<any>(false);
  const [openDialogConfirmDeleteSelected, setOpenDialogConfirmDeleteSelected] =
    React.useState<any>(false);

  const handleCheckAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newListProductsChecked = listProductsSelected.map(
        product => product.id
      );
      setListProductsChecked(newListProductsChecked);
      return;
    }
    setListProductsChecked([]);
  };

  const handleSwitchProduct = product => {
    const newCurrentListProductsSelected = currentListProductsSelected.map(
      currProduct => {
        if (currProduct.id === product.id) {
          return {
            ...currProduct,
            isSwitch: !currProduct.isSwitch
          };
        }
        return currProduct;
      }
    );
    setCurrentListProductsSelected(newCurrentListProductsSelected);
  };

  const handleCheckBoxProduct = product => {
    let newListProductsChecked: any;
    if (
      !!listProductsChecked.find(
        item => item?.toString() === product?.id?.toString()
      )
    ) {
      newListProductsChecked = listProductsChecked.filter(
        item => item?.toString() !== product?.id?.toString()
      );
    } else {
      newListProductsChecked = [
        ...listProductsChecked,
        product?.id?.toString()
      ];
    }
    setListProductsChecked(newListProductsChecked);
  };

  const deleteAllSelected = () => {
    const newListProductsSelected = listProductsSelected.filter(
      product =>
        !listProductsChecked.find(
          item => item?.toString() === product?.id?.toString()
        )
    );
    setListProductsSelected(newListProductsSelected);
    setCurrentListProductsSelected(prev =>
      prev.filter(
        product =>
          !listProductsChecked.find(
            item => item.toString() === product?.id.toString()
          )
      )
    );

    setListProductsChecked([]);
  };

  const deleteProductSelected = id => {
    const newListProductsSelected = listProductsSelected.filter(
      product => product.id?.toString() !== id?.toString()
    );
    setListProductsSelected(newListProductsSelected);
    setCurrentListProductsSelected(prev =>
      prev.filter(product => product?.id.toString() !== id.toString())
    );
    if (
      !!listProductsChecked.find(
        product => product?.toString() === id?.toString()
      )
    ) {
      const newListProductsChecked = listProductsChecked.filter(
        product => product?.toString() !== id?.toString()
      );
      setListProductsChecked(newListProductsChecked);
    }
  };

  const disableAllSelected = () => {
    const newCurrentListProductsSelected = currentListProductsSelected.map(
      currProduct => ({
        ...currProduct,
        isSwitch: !listProductsChecked.find(
          product => product?.toString() === currProduct.id.toString()
        )
      })
    );

    setCurrentListProductsSelected(newCurrentListProductsSelected);
  };

  const activateAllSelected = () => {
    const newCurrentListProductsSelected = currentListProductsSelected.map(
      currProduct => ({
        ...currProduct,
        isSwitch: !!listProductsChecked.find(
          product => product?.toString() === currProduct.id.toString()
        )
      })
    );

    setCurrentListProductsSelected(newCurrentListProductsSelected);
  };

  return (
    <Box>
      <Grid container>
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
                <Grid item sm={30}>
                  <Typography className={classes.textHeadCell}>
                    Thiết lập nhóm sản phẩm
                  </Typography>
                  <Typography className={classes.subTextHeadCell}>
                    Đã chọn {listProductsChecked?.length} sản phẩm
                  </Typography>
                </Grid>
                <Grid item sm={19}></Grid>
                <Grid item sm={18}>
                  <ButtonInherit
                    label={'Vô hiệu hàng loạt'}
                    style={{
                      fontSize: '12px',
                      color: theme.palette.mode === 'dark' ? '#fff' : '#666',
                      width: '100%'
                    }}
                    disabled={listProductsChecked?.length === 0}
                    action={disableAllSelected}
                  />
                </Grid>
                <Grid item sm={18}>
                  <ButtonInherit
                    label={'Kích hoạt hàng loạt'}
                    style={{
                      fontSize: '12px',
                      color: theme.palette.mode === 'dark' ? '#fff' : '#666',
                      width: '100%'
                    }}
                    disabled={listProductsChecked?.length === 0}
                    action={activateAllSelected}
                  />
                </Grid>
                <Grid item sm={15}>
                  <ButtonInherit
                    label={' Xóa hàng loạt'}
                    style={{
                      fontSize: '12px',
                      color: theme.palette.mode === 'dark' ? '#fff' : '#666',
                      width: '100%'
                    }}
                    disabled={listProductsChecked?.length === 0}
                    action={() => setOpenDialogConfirmDeleteSelected(true)}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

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
            spacing={1}
          >
            <Grid item sm={5}>
              <Checkbox
                disabled={!canEdit}
                checked={
                  listProductsSelected?.length > 0 &&
                  listProductsChecked?.length === listProductsSelected?.length
                }
                indeterminate={
                  listProductsChecked?.length > 0 &&
                  listProductsChecked?.length < listProductsSelected?.length
                }
                onChange={e => handleCheckAll(e)}
              />
            </Grid>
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
        <Grid
          item
          sm={12}
          style={{
            border: '1px solid #e5e5e5',
            borderRadius: '10px'
          }}
        >
          {currentListProductsSelected?.length > 0 &&
            currentListProductsSelected?.map(product => {
              const priceRange: any = product?.product_variants?.map(
                item => item.price
              );
              let priceMin;
              let priceMax;
              if (priceRange?.length) {
                priceMin = Math.min(...priceRange);
                priceMax = Math.max(...priceRange);
              }

              return (
                <Grid
                  key={product?.id}
                  container
                  columns={100}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '10px 0'
                  }}
                >
                  <Grid item sm={5}>
                    <Checkbox
                      disabled={!canEdit}
                      checked={
                        !!listProductsChecked.find(
                          item => item?.toString() === product?.id?.toString()
                        )
                      }
                      onChange={() => handleCheckBoxProduct(product)}
                    />
                  </Grid>
                  <Grid item sm={50}>
                    <Box width={'100%'} display={'flex'} alignItems={'center'}>
                      <CardMedia
                        sx={{
                          width: '50px',
                          objectFit: 'contain'
                        }}
                        component="img"
                        src={
                          product?.product_image_attachments?.[0]?.attachment
                            ?.preview_url
                        }
                        alt={product?.title || 'img_product'}
                      />
                      <Tooltip title={product?.title}>
                        <Typography
                          className={classes.textHeadCell}
                          style={{
                            ...(lineClamp(1) as CSSProperties),
                            marginLeft: '10px'
                          }}
                        >
                          {product?.title}
                        </Typography>
                      </Tooltip>
                    </Box>
                  </Grid>
                  <Grid item sm={20}>
                    <Typography
                      className={classes.textHeadCell}
                      textAlign={'center'}
                    >
                      {priceMin === priceMax
                        ? `${convertMoneyToVietnameseDongString(priceMin)}`
                        : `${convertMoneyToVietnameseDongString(
                            priceMin
                          )} - ${convertMoneyToVietnameseDongString(priceMax)}`}
                    </Typography>
                  </Grid>
                  <Grid item sm={15} textAlign={'center'}>
                    <Switch
                      disabled={!canEdit}
                      checked={product?.isSwitch}
                      onChange={() => handleSwitchProduct(product)}
                      style={{ color: buttonColor.backgroundColor }}
                    />
                  </Grid>

                  <Grid item sm={10}>
                    <IconButton
                      disabled={!canEdit}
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
              );
            })}
        </Grid>
      </Grid>

      {openDialogConfirmDelete && (
        <DialogConfirmDelete
          open={openDialogConfirmDelete}
          handleClose={() => setOpenDialogConfirmDelete(false)}
          action={() => {
            deleteProductSelected(productSelected);
            setOpenDialogConfirmDelete(false);
          }}
          title="Xóa sản phẩm"
          text={`Bạn có chắc chắn muốn xóa sản phẩm này?`}
          labelButton="Xóa"
        />
      )}
      {openDialogConfirmDeleteSelected && (
        <DialogConfirmDelete
          open={openDialogConfirmDeleteSelected}
          handleClose={() => setOpenDialogConfirmDeleteSelected(false)}
          action={() => {
            deleteAllSelected();
            setOpenDialogConfirmDeleteSelected(false);
          }}
          title="Xóa nhóm sản phẩm"
          text={`Bạn chắc chắn muốn xóa những sản phẩm này?`}
          labelButton="Xóa"
        />
      )}
    </Box>
  );
}
