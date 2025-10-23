import {
  Box,
  CardMedia,
  CircularProgress,
  TableCell,
  TableRow,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { uploadMediasSaga } from 'src/store/saga/socialPostSaga';

const useStyles = makeStyles((theme: any) => ({
  tableCell: {
    '&.MuiTableCell-root': {
      border: '1px solid rgb(224, 224, 224)',
      wordBreak: 'break-word',
      verticalAlign: 'top'
    }
  },
  wrapImage: {
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center'
  },
  imageProduct: {
    width: '52px',
    height: '52px',
    border: '1px solid rgb(224, 224, 224)',
    borderStyle: '1px solid #eee',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '5px',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  noImage: {
    width: '52px',
    height: '52px',
    border: '1px solid rgb(224, 224, 224)',
    borderStyle: 'dashed !important',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '5px',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  cardMediaChildren: {
    '&:hover ~ .wrapIconShow': {
      display: 'flex'
    }
  },
  wrapIconShow: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    backgroundColor: '#eaeaea',
    opacity: 0.7,
    borderRadius: '50%',
    width: '15px',
    height: '15px',
    top: '2px',
    right: '2px'
  },
  wrapImageChildren: {
    position: 'relative',
    width: '100%',
    height: '100%'
  }
}));

const RowVariant = props => {
  const {
    formik,
    item,
    color,
    size,
    i,
    renderCell,
    setObjectSelected,
    objectSelected
  } = props;

  const classes = useStyles();

  const [files, setFiles] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState<any>(false);
  const options = formik.values?.product_options_attributes;
  const variants = formik.values?.product_variants_attributes;

  const { getRootProps, getInputProps } = useDropzone({
    accept: 'image/jpeg,image/png',
    multiple: false,
    onDrop: (acceptedFiles: any) => {
      let filesState = [...files];
      let fileAccepts = acceptedFiles.map(file =>
        Object.assign(file, {
          preview: URL.createObjectURL(file)
        })
      );
      let newFiles = fileAccepts.concat(filesState);
      setIsLoading(true);
      uploadMediaProduct(newFiles);
    }
  });

  const uploadMediaProduct = async (file: any) => {
    let idMedia = await uploadMediasSaga(file, '', 'moment', 'market');
    if (idMedia?.length && objectSelected?.length) {
      setFiles(idMedia);
      setIsLoading(false);
      for (let i = 0; i < objectSelected?.length; i++) {
        formik.setFieldValue(
          `product_variants_attributes[${objectSelected[i]}].media_attachment`,
          idMedia[0]
        );
      }
    }
  };

  const onClick = item => {
    setObjectSelected(item);
  };

  const indexValue: any = variants?.indexOf(
    variants?.find(el => el?.option1 === item && el?.option2 === size)
  );
  const indexValue1: any = variants?.indexOf(
    variants?.find(el => el?.option1 === item)
  );
  let indexImage: any = variants
    ?.filter(el => el?.option1 === item)
    ?.map(val => variants?.indexOf(val));

  return (
    <TableRow key={i}>
      {!!color ? (
        <TableCell
          rowSpan={
            options?.[1]?.values?.filter(value => value)?.length
              ? options?.[1]?.values?.filter(value => value)?.length
              : 1
          }
          align="center"
          className={classes.tableCell}
          sx={{
            '&.MuiTableCell-root': {
              width: '100px',
              maxWidth: '100px'
            }
          }}
        >
          <Box className={classes.wrapImage}>
            {color}
            <Box
              className={files?.length ? classes.imageProduct : classes.noImage}
              {...getRootProps()}
            >
              {isLoading ? (
                <Box>
                  <CircularProgress size={20} color="inherit" />
                </Box>
              ) : variants?.[indexImage[i]]?.media_attachment ||
                variants?.[indexImage[i]]?.image ? (
                <Box className={classes.wrapImageChildren}>
                  <CardMedia
                    component="img"
                    width="100%"
                    height="100%"
                    image={
                      variants?.[indexImage[i]]?.media_attachment
                        ?.preview_url ??
                      variants?.[indexImage[i]]?.media_attachment?.url ??
                      variants?.[indexImage[i]]?.image?.preview_url
                    }
                    className={classes.cardMediaChildren}
                  />

                  <Box className={classes.wrapIconShow}>
                    <i
                      className="fa-regular fa-xmark"
                      style={{
                        color: 'rgba(0, 0, 0, 0.54)',
                        cursor: 'pointer'
                      }}
                      onClick={() => {
                        setFiles([]);
                        if (variants[indexImage[i]]?.media_attachment) {
                          for (let j = 0; j < indexImage.length; j++) {
                            formik.setFieldValue(
                              `product_variants_attributes[${indexImage[j]}].media_attachment`,
                              null
                            );
                          }
                        }
                        if (variants[indexImage[i]]?.image) {
                          for (let j = 0; j < indexImage.length; j++) {
                            formik.setFieldValue(
                              `product_variants_attributes[${indexImage[i]}].image`,
                              null
                            );
                          }
                        }
                      }}
                    ></i>
                  </Box>
                </Box>
              ) : (
                <Box>
                  <i
                    className="fa-regular fa-image"
                    style={{ color: 'rgb(113,101,224)', fontSize: '20px' }}
                  ></i>
                  <input
                    {...getInputProps()}
                    onClick={() => onClick(indexImage)}
                  />
                </Box>
              )}
            </Box>

            {!variants?.[indexImage[i]]?.media_attachment &&
            !variants?.[indexImage[i]]?.image ? (
              <Typography mt="4px" color="error" fontSize={12}>
                Ảnh không được để trống
              </Typography>
            ) : null}
          </Box>
        </TableCell>
      ) : null}

      {options?.[1]?.position ? (
        <TableCell
          align="center"
          className={classes.tableCell}
          sx={{
            '&.MuiTableCell-root': {
              width: '100px',
              maxWidth: '100px',
              height: '120px'
            }
          }}
        >
          {size}
        </TableCell>
      ) : null}
      <TableCell
        className={classes.tableCell}
        sx={{
          '&.MuiTableCell-root': {
            width: '160px',
            maxWidth: '160px',
            height: '120px'
          }
        }}
      >
        {renderCell('price', indexValue > -1 ? indexValue : indexValue1)}
      </TableCell>
      <TableCell
        className={classes.tableCell}
        sx={{
          '&.MuiTableCell-root': {
            width: '160px',
            maxWidth: '160px',
            height: '120px'
          }
        }}
      >
        {renderCell(
          'inventory_quantity',
          indexValue > -1 ? indexValue : indexValue1
        )}
      </TableCell>
      <TableCell
        className={classes.tableCell}
        sx={{
          '&.MuiTableCell-root': {
            width: '160px',
            maxWidth: '160px',
            height: '120px'
          }
        }}
      >
        {renderCell('sku', indexValue > -1 ? indexValue : indexValue1)}
      </TableCell>
    </TableRow>
  );
};
export default React.memo(RowVariant);
