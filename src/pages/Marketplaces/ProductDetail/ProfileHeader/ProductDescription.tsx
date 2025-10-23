import { Grid, SxProps } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import {
  buttonColor,
  lineClamp,
  WebkitScrollbarRGB
} from 'src/constants/styles';
const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  rootContainer: {
    width: '100%',
    padding: '16px 0px',
    display: 'flex',
    alignItems: 'start',
    flexDirection: 'column'
  },
  lineClamp: {
    ...(lineClamp(2) as SxProps)
  },
}));

const ProductDescription = (props: any) => {
  const classes = useStyles();
  const { productInfo, renderDetailProduct, renderDescriptionProduct } = props;

  const convertStrings = (text: any) => {
    const match = /\r|\n/.exec(text);
    if (match) {
      return text.replace(/\r\n/g, '<br/>');
    }
    return text;
  };
  return (
    <div className={classes.root}>
      <div className={classes.rootContainer}>
        <Grid container spacing={{ xs: 2, md: 4 }} columns={12}>
          <Grid item xl={12} sm={12} xs={12}>
            <Grid container spacing={2}>
              <Grid item sm={12} xs={12}>
                {renderDescriptionProduct('Chi tiết sản phẩm', productInfo)}
              </Grid>
              <Grid item sm={12} xs={12}>
                {renderDetailProduct(
                  'Mô tả sản phẩm',
                  convertStrings(productInfo?.description)
                )}
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </div>
    </div>
  );
};

export default ProductDescription;
