import CloseIcon from '@mui/icons-material/Close';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import StarIcon from '@mui/icons-material/Star';
import {
  Alert,
  Avatar,
  Box,
  CardContent,
  CardMedia,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  InputAdornment,
  InputBase,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Rating,
  Stack,
  Typography
} from '@mui/material';
import DialogActions from '@mui/material/DialogActions/DialogActions';
import FormControl from '@mui/material/FormControl';
import { alpha, styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { useSelector } from 'react-redux';
import { ratingCourse } from 'src/apis/socialCourse.api';
import { ratingProduct } from 'src/apis/socialMarketplace.api';
import imageDefault from 'src/assets/images/group_cover.png';
import {
  convertISO8086toLTime,
  formatDateTimeToStringDateTime
} from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import WatchPlayer from 'src/components/VideoPlayer/WatchPlayer';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import { uploadMediaSaga } from 'src/store/saga/socialPostSaga';
import ImageRender from './DialogCUPost/CUMenuUi/ImageRender';

import Loading from '../Loading/Loading';

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3)
  },
  '& .MuiInputAdornment-root': {
    marginLeft: 0
  },
  '& .MuiInputBase-input': {
    height: '120px !important',
    borderRadius: 10,
    position: 'relative',
    border: '1px solid #ced4da',
    fontSize: 16,
    padding: '10px 12px',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow'
    ]),
    marginBottom: '5px',
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',

      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"'
    ].join(','),
    '&:focus': {
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main
    }
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}
const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

const useStyles = makeStyles((theme: any) => ({
  flexCenter: {
    display: 'flex',
    alignItems: 'center',
    width: '100%'
  },
  wrapCardMedia: {
    maxWidth: '80px',
    borderRadius: '4px'
  },
  wrapCardContent: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  wrapUpload: {
    width: '100%',
    borderRadius: 10,
    height: '300px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.background.custom,
    '&:hover': {
      cursor: 'pointer',
      backgroundColor: theme.palette.background.hover
    }
  },
  wrapImage: {
    width: '100%',
    borderRadius: 10,
    height: '100%',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonVote: {
    zIndex: 20,
    width: 32,
    height: 32,
    borderRadius: '50%',
    backgroundColor: theme.palette.button.inherit.background,
    border: '1px solid rgba(0,0,0,0.12)',
    '&:hover': {
      cursor: 'pointer'
    },
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 8,
    right: 8
  },
  text: {
    fontSize: '17px !important',

    fontWeight: '500 !important'
  },
  subText: {
    fontSize: '12px !important',
    color: '#80838a'
  },
  wrapIconText: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: theme.palette.button.primary.background,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapRoot: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column'
  },
  wrapText: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column'
  },
  dialogContent: {
    height: '450px',
    '&::-webkit-scrollbar': {
      width: '10px'
    },
    '&::-webkit-scrollbar-track': {
      background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
      borderRadius: '100px'
    }
  },
  wrapContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 5,
    justifyContent: 'space-between'
  },
  wrapRating: {
    width: '100%',
    display: 'inline-flex',
    alignItems: 'center',
    margin: '10px 0px',
    gap: '20px'
  },
  wrapInput: {
    display: 'flex',
    alignItems: 'center'
  },
  wrapDrop: {
    position: 'absolute',
    top: 5,
    left: 10,
    display: 'flex',
    alignItems: 'center'
  },
  divFlexCenter: {
    display: 'flex',
    alignItems: 'center'
  },
  wrapDrag: {
    width: '100%',
    height: '100%',
    position: 'relative'
  },
  imgeRating: {
    width: '60px',
    height: '60px',
    marginTop: '10px',
    marginRight: '10px',
    objectFit: 'cover'
  },

  itemFlex: {
    display: 'flex',
    alignItems: 'center'
  },
  iconCloseImage: {
    left: '38px',
    top: '2px',
    borderRadius: 'unset !important',
    '&:hover': {
      backgroundColor: 'transparent !important'
    }
  },
  textComment: {
    fontSize: '14px !important',
    color: theme.palette.mode === 'dark' ? '#fff' : '#000',
    marginTop: '10px'
  },
  imageRating: {
    width: '60px',
    height: '60px',
    objectFit: 'cover',
    marginRight: '10px'
  }
}));

export default function ScrollDialog(props) {
  const {
    title,
    open,
    handleClose,
    value,
    setValue,
    listPostRating,
    setListPostRating,
    createRating,
    updateRating,
    setUpdateRating,
    idUpdate,
    files,
    setFiles,
    idPostNoti,
    setIdPostNoti,
    typeRating,
    isLoadingRating,
    data,
    setOpenSnackbar,
    setNoti,
    orders,
    setOrders,
    labels,
    hover
  } = props;

  const classes = useStyles();

  const [openConfirm, setOpenConfirm] = React.useState(false);
  const [openDragDrop, setOpenDragDrop] = React.useState(false);
  const [indexEdit, setIndexEdit] = React.useState<any>(null);
  const [indexStart, setIndexStart] = React.useState<any>(null);
  const [imageSeleted, setImageSeleted] = React.useState<any>([]);
  const [ratingSelected, setRatingSelected] = React.useState<any>();

  const [openEdit, setOpenEdit] = React.useState<any>(false);
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isLoadingUpdate, setIsLoadingUpdate] = React.useState(false);
  let infoRating = listPostRating?.find((el: any) => el?.id === idUpdate);

  const handleCloseConfirm = () => {
    setOpenConfirm(false);
  };

  const { getRootProps, getInputProps } = useDropzone({
    accept:
      'image/jpeg,image/png,video/mp4,video/avi,video/quicktime,video/Ogg,video/wmv,video/mov',
    maxFiles: 5,
    onDrop: (acceptedFiles: any) => {
      let filesState =
        typeRating === 'rating_market'
          ? [...formik.values.listRating[indexEdit].media_ids]
          : [...files];
      let fileAccepts = acceptedFiles.map((file, index) =>
        Object.assign(file, {
          preview: URL.createObjectURL(file),
          id: files?.length ? files?.length + 1 : index + 1
        })
      );
      let newFiles = fileAccepts.concat(filesState);
      setFiles(newFiles);
    },
    multiple: false
  });

  const formik = useFormik({
    initialValues: {
      media_ids: [],
      status: '',
      rating: value || 5,
      product_id: null,
      listRating: [] as any
    },
    onSubmit: values => {
      try {
        if (createRating) {
          handleRating(values, 'create');
        } else if (updateRating && idUpdate) {
          handleRating(values, idUpdate);
        } else if (openEdit && typeRating === 'rating_market') {
          handleRating(values, ratingSelected?.id);
        }
      } catch (error) {
        setIsLoading(false);
      }
    }
  });

  React.useEffect(() => {
    if (files && typeRating !== 'rating_market') {
      formik.setFieldValue('media_ids', files);
    } else if (files) {
      formik.setFieldValue(`listRating[${indexEdit}].media_ids`, files);
    }
  }, [files]);

  React.useEffect(() => {
    formik.setFieldValue('rating', `${value}`);
    if (indexStart !== null) {
      formik.setFieldValue(
        `listRating[${indexStart}].rating_point`,
        `${value}`
      );
    }
  }, [value, indexStart]);

  React.useEffect(() => {
    if (Array.isArray(data)) {
      data?.forEach((item, index) => {
        formik.setFieldValue(`listRating[${index}]`, {
          media_ids: [],
          status: '',
          rating_point: '5',
          product_variant_id: item?.product_variant?.id
        });
        formik.setFieldValue('product_id', item?.order_id);
      });
    }
  }, [data]);

  React.useEffect(() => {
    if (ratingSelected && typeRating === 'rating_market') {
      formik.setFieldValue(
        `listRating[${indexEdit}].media_ids`,
        ratingSelected?.comment?.media_attachments
      );
      formik.setFieldValue(
        `listRating[${indexEdit}].rating_point`,
        `${ratingSelected?.rating_point}`
      );
      formik.setFieldValue(
        `listRating[${indexEdit}].status`,
        ratingSelected?.comment?.content
      );
    }
  }, [JSON.stringify(ratingSelected)]);

  React.useEffect(() => {
    let valueData;
    if (typeRating !== 'rating_market' && infoRating) {
      valueData = {
        status: infoRating?.comment?.content,
        rating: infoRating?.rating
      };
      formik.setValues(valueData);
    }
  }, [JSON.stringify(infoRating), typeRating]);

  const handleRating = async (dataForm: any, type: any) => {
    try {
      let res: any;
      let listIdMedia;
      let media_ids;
      let editRating;

      let newListRating =
        typeRating === 'rating_market' ? [...dataForm?.listRating] : [];

      if (dataForm?.listRating?.length && typeRating === 'rating_market') {
        for (let i = 0; i < dataForm?.listRating.length; i++) {
          media_ids = dataForm?.listRating[i];

          dataForm?.listRating[i]?.media_ids?.map(item => {
            if (item.id < 10) {
              delete item.id;
            }
          });
          listIdMedia = await uploadMediaSaga(
            dataForm?.listRating[i].media_ids,
            'moment',
            'market'
          );
          newListRating[i] = {
            ...dataForm?.listRating[i],
            media_ids: listIdMedia
          };
        }
      }

      if (typeRating !== 'rating_market') {
        dataForm.media_ids &&
          dataForm.media_ids.map(el => {
            delete el.id;
          });
        listIdMedia = await uploadMediaSaga(
          dataForm?.media_ids,
          'moment',
          'market'
        );
      }

      if (typeRating === 'rating_market') {
        editRating = newListRating?.filter(
          el =>
            Number(el?.product_variant_id) ===
            ratingSelected?.product_variant_id
        );
        editRating?.map(item => {
          delete item?.product_variant_id;
        });
        res = await ratingProduct(
          dataForm?.product_id,
          openEdit ? editRating[0] : { rating: newListRating },
          type
        );
      } else {
        res = await ratingCourse(
          data?.id,
          {
            media_ids: listIdMedia ? listIdMedia : null,
            status: dataForm?.status,
            rating: dataForm?.rating
          },
          type
        );
      }

      if (res.status === 200) {
        if (type === 'create') {
          if (typeRating === 'rating_market') {
            const orderClone = [...orders];
            const index = orders.findIndex(
              el => el.id === res.data[0]?.order_id
            );
            if (index !== -1) {
              const orderRated = orders.find(
                el => el.id === res.data[0]?.order_id
              );
              orderClone[index] = { ...orderRated, allow_rating: false };
              setOrders(orderClone);
            }
          }

          setListPostRating(prev => [...prev, res.data]);
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message: 'Đánh giá thành công!'
          });
        } else {
          if (typeRating === 'rating_market') {
            setListPostRating(prev =>
              prev?.map(el =>
                el?.map(item =>
                  item?.id === ratingSelected?.id ? res.data : item
                )
              )
            );
            setIsLoadingUpdate(false);
            setOpenConfirm(false);
          } else {
            setListPostRating(prev =>
              prev?.map((el: any) => (el.id === idUpdate ? res.data : el))
            );
          }
          setUpdateRating(false);
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message: 'Cập nhật đánh giá thành công!'
          });
        }
        setIsLoading(false);
        handleClose();
      }
    } catch (error: any) {
      setIsLoading(false);
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error?.response?.data?.error || 'Đánh giá thất bại'
      });
      handleClose();
    } finally {
      handleClose();
    }
  };

  const removeFile = el => {
    if (el?.path) {
      setFiles(prev => prev.filter(item => item?.preview !== el?.preview));
    } else {
      setFiles(prev => prev.filter(item => item?.id !== el?.id));
    }
  };

  const renderClose = (item: any, index) => {
    return (
      <IconButton
        key={index}
        onClick={prev => {
          setFiles(
            openEdit
              ? formik?.values?.listRating[indexEdit]?.media_ids?.filter(
                  el => el?.id !== item.id
                )
              : files?.filter(el => el?.id !== item.id)
          );
        }}
        sx={{ position: 'absolute' }}
        className={classes.iconCloseImage}
      >
        <CloseIcon
          style={{ color: '#fff', backgroundColor: '#ccc', fontSize: '14px' }}
        />
      </IconButton>
    );
  };

  const renderImage = item => {
    return (
      <div>
        {item?.type === 'image' && (
          <img
            src={item?.preview_url}
            alt="imageRating"
            style={{
              width: '450px',
              height: '450px',
              objectFit: 'cover'
            }}
          />
        )}
        {item?.type === 'video' && (
          <WatchPlayer
            type="video"
            video={item}
            typePage="post"
            style={{ height: '450px' }}
          />
        )}
      </div>
    );
  };

  const renderHeader = (item: any, editRating: any, index) => {
    let listEditRating = editRating?.find(product => product !== undefined);
    return (
      <Box className={classes.flexCenter}>
        <CardMedia
          className={classes.wrapCardMedia}
          component="img"
          height="80px"
          image={
            item?.product_variant
              ? item?.product_variant?.image?.preview_url ?? imageDefault
              : item?.banner
              ? item?.banner?.preview_url ?? imageDefault
              : imageDefault
          }
        />
        <CardContent className={classes.wrapCardContent}>
          <Typography fontWeight={600} className={classes.lineClamp}>
            {item?.title ?? item.product_variant?.title}
          </Typography>
          <Typography>Số lượng: {item?.quantity}</Typography>
          {item?.product_variant?.title && (
            <Typography
              className={classes.lineClamp}
              sx={{
                fontSize: '15px',
                color: '#ccc'
              }}
            >
              {item?.product_variant?.option1
                ? `Phân loại hàng: ${item?.product_variant?.option1}`
                : ''}
            </Typography>
          )}
        </CardContent>
        {updateRating &&
        typeRating === 'rating_market' &&
        !openEdit &&
        listEditRating?.allow_update_rating ? (
          <ButtonCustom
            label="Sửa"
            style={{ width: '10%' }}
            action={() => {
              setRatingSelected(listEditRating);
              setIndexEdit(index);
              setOpenEdit(true);
            }}
          />
        ) : null}
        <Divider />
      </Box>
    );
  };

  const renderListRatingProduct = (editRating: any) => {
    return isLoadingRating && updateRating ? (
      <Loading style={{ marginTop: '10px' }} />
    ) : (
      updateRating &&
        !openEdit &&
        editRating
          ?.filter(product => product !== undefined)
          ?.map((rating: any, index) => (
            <>
              <List
                sx={{
                  width: '100%',
                  bgcolor: 'background.paper'
                }}
                key={index}
              >
                <ListItem alignItems="flex-start">
                  <ListItemAvatar>
                    <Avatar
                      alt="avatar"
                      src={rating?.account?.avatar_media?.preview_url}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <>
                        <Typography
                          style={{
                            fontSize: '15px'
                          }}
                        >
                          {rating?.account?.display_name
                            ? rating?.account?.display_name
                            : rating?.account?.username}
                        </Typography>
                        <Rating
                          name="read-only"
                          value={rating?.rating_point}
                          readOnly
                          sx={{
                            fontSize: '16px'
                          }}
                        />
                      </>
                    }
                    secondary={
                      <>
                        <Typography style={{ fontSize: '12px' }}>
                          {formatDateTimeToStringDateTime(
                            rating?.comment?.created_at,
                            false
                          )}{' '}
                          {convertISO8086toLTime(
                            rating?.comment?.created_at.created_at
                          )}
                        </Typography>
                        <Typography className={classes.textComment}>
                          {rating?.comment?.content}
                        </Typography>
                        <div
                          style={{
                            marginTop: '10px'
                          }}
                        >
                          {rating?.comment?.media_attachments?.map(
                            (el: any, index) => (
                              <img
                                key={`${el?.preview_url}+ ${index}`}
                                src={el?.preview_url}
                                alt="imageRating"
                                className={classes.imageRating}
                                onClick={() => {
                                  if (
                                    imageSeleted?.find(t => t.id === rating.id)
                                  ) {
                                    setImageSeleted(prev =>
                                      prev?.filter(el => el?.id !== rating?.id)
                                    );
                                  } else {
                                    setImageSeleted(prev => [
                                      ...prev,
                                      {
                                        id: rating.id,
                                        media_attachments:
                                          rating?.comment?.media_attachments
                                      }
                                    ]);
                                  }
                                }}
                                style={{
                                  cursor: imageSeleted?.find(
                                    image => image.id === rating.id
                                  )
                                    ? 'zoom-out'
                                    : 'zoom-in'
                                }}
                              />
                            )
                          )}
                        </div>
                        {imageSeleted?.find(
                          image => image?.id === rating?.id
                        ) && (
                          <CarouselV2
                            component={renderImage}
                            data={
                              imageSeleted?.find(
                                image => image.id === rating.id
                              )?.media_attachments
                            }
                            itemComponentStyle={{
                              margin: '0px',
                              height: '450px',
                              borderRadius: 'unset'
                            }}
                            styleRoot={{
                              maxWidth: '450px',
                              minHeight: '450px',
                              width: '450px',
                              height: '450px',
                              overflow: 'hidden',
                              margin: '0px',
                              padding: '0px',
                              borderRadius: 'unset',
                              boxShadow: 'none'
                            }}
                            styleComponent={{
                              marginLeft: '0px'
                            }}
                            elOfPage={1}
                            typeCarousel="market_rating"
                          />
                        )}
                      </>
                    }
                  />
                </ListItem>
              </List>
            </>
          ))
    );
  };

  const renderRatingStart = index => {
    let ratingIndexValue;
    let valueStart;

    if (index) {
      ratingIndexValue = formik?.values?.listRating[index]?.rating_point;
    }

    if (!updateRating) {
      if (typeRating === 'rating_market') {
        valueStart = formik?.values?.listRating[index]?.rating_point;
      } else {
        valueStart = value;
      }
    } else {
      if (typeRating === 'rating_market') {
        valueStart = formik?.values?.listRating[index]?.rating_point;
      } else {
        valueStart = formik?.values?.rating;
      }
    }

    return (
      <Box
        className={classes.wrapRating}
        sx={{
          justifyContent: typeRating === 'rating_market' ? 'start' : 'center'
        }}
      >
        {typeRating === 'rating_market' && (
          <Typography
            sx={{
              marginRight: '10px'
            }}
          >
            Chất lượng sản phẩm
          </Typography>
        )}

        <Stack direction="row" spacing={1} alignItems="center">
          <Rating
            name="hover-feedback"
            value={valueStart}
            onChange={(event, newValue) => {
              if (!newValue) return;
              setValue(newValue);
              setIndexStart(index);
            }}
            emptyIcon={
              <StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />
            }
            sx={{
              fontSize: '40px'
            }}
          />
          {ratingIndexValue ? (
            <Typography>
              {labels[hover !== -1 ? hover : ratingIndexValue]}
            </Typography>
          ) : null}
        </Stack>
      </Box>
    );
  };

  const renderButtonClose = item => {
    return (
      <div onClick={() => removeFile(item)} className={classes.buttonVote}>
        <i className="far fa-times"></i>
      </div>
    );
  };

  const renderInput = (index: any) => {
    return (
      <>
        <div className={classes.wrapInput} key={index + 'DialogRating'}>
          <FormControl style={{ width: '100%' }} variant="standard">
            <BootstrapInput
              autoFocus
              fullWidth
              multiline
              placeholder="Viết nhận xét của bạn (không bắt buộc)"
              size="small"
              rows={3}
              endAdornment={
                typeRating !== 'rating_market' ? (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle open drag drop media"
                      onClick={() => setOpenDragDrop(prev => !prev)}
                      edge="end"
                      sx={{ position: 'absolute', right: '15px' }}
                    >
                      <PhotoCamera />
                    </IconButton>
                  </InputAdornment>
                ) : null
              }
              value={
                index !== ''
                  ? formik.values?.listRating[index]?.status
                  : formik.values?.status
              }
              onChange={e => {
                if (typeRating === 'rating_market') {
                  formik.setFieldValue(
                    `listRating[${index}].status`,
                    e.target.value
                  );
                } else {
                  formik.setFieldValue('status', e.target.value);
                }
              }}
            />
            {files?.length && typeRating !== 'rating_market' ? (
              <div className={classes.wrapImage}>
                <ImageRender
                  type="multiple_item"
                  images={files?.map((el: any) => el)}
                  imagesType={files?.map((el: any) => el?.type)}
                  medias={files}
                  renderButtonClose={renderButtonClose}
                />

                <div className={classes.wrapDrop}>
                  <ButtonInherit
                    label={
                      <div
                        {...getRootProps({ className: 'dropzone' })}
                        className={classes.divFlexCenter}
                      >
                        <i className="fas fa-file-plus fa-sm"></i> &nbsp;
                        <span>Thêm ảnh/video </span>
                        <input {...getInputProps()} />
                      </div>
                    }
                  />
                </div>
              </div>
            ) : openDragDrop ? (
              <Box className={classes.wrapDrag}>
                <div
                  {...getRootProps({ className: 'dropzone' })}
                  className={classes.wrapUpload}
                >
                  <input {...getInputProps()} />
                  <div className={classes.wrapRoot}>
                    <Box className={classes.wrapIconText}>
                      <i className="fas fa-file-plus fa-lg"></i>
                    </Box>
                    <Box className={classes.wrapText}>
                      <Typography className={classes.text}>
                        Thêm ảnh/video
                      </Typography>
                      <Typography className={classes.subText}>
                        hoặc kéo và thả
                      </Typography>
                    </Box>
                  </div>
                </div>
              </Box>
            ) : null}
          </FormControl>
        </div>
        {index !== '' ? (
          <>
            {typeRating === 'rating_market' || openEdit ? (
              <Box {...getRootProps()}>
                <input {...getInputProps()} />
                <ButtonCustom
                  icon={<i className="fa-regular fa-photo-film"></i>}
                  style={{
                    width: '200px',
                    backgroundColor: 'transparent',
                    border: '1px solid',
                    margin: '10px 0'
                  }}
                  action={() => {
                    setIndexEdit(index);
                  }}
                  label={'Thêm ảnh/video'}
                />
              </Box>
            ) : null}
            {formik?.values?.listRating[index]?.media_ids?.length &&
            typeRating === 'rating_market' ? (
              <div className={classes.itemFlex}>
                {formik?.values?.listRating[index]?.media_ids?.map(
                  (el: any, index) => (
                    <div
                      key={index}
                      style={{
                        position: 'relative'
                      }}
                    >
                      {el.type === 'video/mp4' ? (
                        <video
                          src={el?.preview ?? el?.url}
                          className={classes.imgeRating}
                        />
                      ) : null}
                      {el.type !== 'video/mp4' ? (
                        <img
                          src={el?.preview_url ?? el?.preview}
                          alt="imageRating"
                          className={classes.imgeRating}
                        />
                      ) : null}
                      {renderClose(el, index)}
                    </div>
                  )
                )}
              </div>
            ) : null}
          </>
        ) : null}
      </>
    );
  };

  const renderBody = (item: any, index) => {
    let editRating;
    if (listPostRating?.length && typeRating === 'rating_market') {
      editRating = listPostRating?.map(el =>
        el?.find(
          il =>
            Number(il.product_id) === Number(item.product_variant.product_id) &&
            il?.account?.id === meInfo?.id
        )
      );
    }
    return (
      <React.Fragment key={index + 'rating'}>
        {renderHeader(item, editRating, index)}
        <div className={classes.wrapContent}>
          {typeRating === 'rating_market' &&
            renderListRatingProduct(editRating)}
          {(typeRating === 'rating_market' && !updateRating) ||
          openEdit ||
          typeRating === 'rating_courses'
            ? renderRatingStart(index)
            : null}
        </div>
      </React.Fragment>
    );
  };

  return (
    <div>
      <BootstrapDialog
        open={open}
        maxWidth="md"
        fullWidth
        scroll={'paper'}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 20 }}
            textAlign={'center'}
          >
            {title}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers className={classes.dialogContent}>
          {ratingSelected && Array.isArray(data) && data?.length ? (
            data
              .filter(
                (rating: any) =>
                  rating?.product_variant?.product_id ===
                  Number(ratingSelected?.product_id)
              )
              .map((itemRating: any, index) => (
                <>
                  {renderBody(itemRating, index)}
                  {openEdit
                    ? renderInput(indexEdit)
                    : !updateRating
                    ? renderInput(index)
                    : null}
                </>
              ))
          ) : Array.isArray(data) && data?.length ? (
            data.map((item: any, index) => (
              <>
                {renderBody(item, index)}
                {typeRating === 'rating_market' && updateRating && !openEdit
                  ? null
                  : renderInput(index)}
                {index < data?.length - 1 && (
                  <Divider sx={{ margin: '20px 0px' }} />
                )}
              </>
            ))
          ) : (
            <>
              {renderBody(data, null)}
              {renderInput('')}
              {formik?.values?.status?.length > 500 && (
                <Alert severity="error">
                  Đánh giá không vượt quá 500 ký tự
                </Alert>
              )}
            </>
          )}
          {openConfirm && (
            <DialogConfirm
              loading={isLoadingUpdate}
              open={openConfirm}
              handleClose={handleCloseConfirm}
              action={() => {
                formik.submitForm();
                setIsLoadingUpdate(true);
              }}
              title="Gửi đánh giá?"
              text="Một khi đã gửi đánh giá, bạn sẽ không thể sửa lại nữa."
              labelButton="Xác nhận"
            />
          )}
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            label={
              typeRating === 'rating_market' && updateRating && !openEdit
                ? 'OK'
                : 'Hủy'
            }
            style={{ marginRight: 0, marginLeft: 2 }}
            action={() => {
              handleClose();
              setOpenEdit(false);
            }}
          />
          {typeRating === 'rating_market' &&
          updateRating &&
          !openEdit ? null : (
            <ButtonInherit
              loading={
                typeRating === 'rating_market' && updateRating
                  ? false
                  : isLoading
              }
              disabled={value === 0 || formik?.values?.status?.length > 500}
              label={updateRating ? 'Chỉnh sửa' : 'Gửi'}
              color={buttonColor.backgroundColor}
              style={{ marginRight: 0, marginLeft: 2 }}
              action={() => {
                setIsLoading(true);
                if (typeRating === 'rating_market' && updateRating) {
                  setOpenConfirm(true);
                } else {
                  formik.submitForm();
                }

                if (idPostNoti) {
                  setIdPostNoti(null);
                }
              }}
            />
          )}
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
