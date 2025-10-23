import AddIcon from '@mui/icons-material/Add';
import CircleCheckedFilled from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import CircleUnchecked from '@mui/icons-material/RadioButtonUnchecked';
import { LoadingButton } from '@mui/lab';
import {
  Button,
  Card,
  CardContent,
  CardMedia,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import FormControl from '@mui/material/FormControl';
import { styled } from '@mui/material/styles';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import _ from 'lodash';
import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { useSelector } from 'react-redux';
import {
  CUNoticeableCollection,
  deleteNoticeableCollection,
  getListMediaCollection,
  getMediaUser
} from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import { handleTimeShow } from 'src/helpers/string';
import { uploadMediaSaga } from 'src/store/saga/socialPostSaga';
import Loading from '../Loading/Loading';
import { compareImage } from 'src/helpers/common';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiPaper-root': {
    maxWidth: 700,
    width: 700
  }
}));

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        height: '100%',
        overflowY: 'hidden',
        '&:hover': {
          overflowY: 'auto'
        },
        '&:hover&::-webkit-scrollbar': {
          width: '10px'
        },
        '&::-webkit-scrollbar-track': {
          background: '#f1f1f1'
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#bdbdbd',
          borderRadius: 10
        }
      },
      buttonUpload: {
        backgroundColor: '#e7f3ff!important',
        top: '0px!important',
        borderRadius: '8px!important'
      },
      buttonLoadmore: {
        backgroundColor: '#e4e6eb !important',
        borderRadius: '8px !important'
      },
      textLoadmore: {
        fontSize: '17px !important',
        fontWeight: '600 !important',
        color: '#050505 !important'
      },
      contentContainer: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: 5,
        justifyContent: 'center',
        width: '100%',
        flexDirection: 'column'
      },
      component: {
        padding: '10px'
      },
      listImagesContainer: {
        marginTop: '10px!important'
      },
      item: {
        '&:hover': {
          cursor: 'pointer',
          opacity: 0.7
        },
        borderRadius: '10px',
        backgroundColor:
          theme.palette.mode === 'dark'
            ? '#242526 !important'
            : '#f0f2f5 !important'
      }
    }),
  { index: 1 }
);
export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
  back?: () => void;
}
const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, back, ...other } = props;
  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {back ? (
        <IconButton
          aria-label="close"
          onClick={back}
          sx={{
            position: 'absolute',
            left: 12,
            top: 12,
            height: 36,
            width: 36,
            color: theme => theme.palette.grey[500],
            backgroundColor: '#e5e5e5'
          }}
        >
          <i
            className="fa-regular fa-arrow-left-long"
            style={{ fontSize: 18 }}
          ></i>
        </IconButton>
      ) : null}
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

export default function ScrollDialog(props) {
  const {
    open,
    setOpen,
    handleClose,
    listCollection,
    setListCollection,
    infoCollection,
    setInfoCollection
  } = props;

  const theme: any = useTheme();
  const classes = useStyles();
  const [listChoose, setListChoose] = React.useState<any>([]);
  const [errors, setErrors] = React.useState('');
  const [errorText, setErrorText] = React.useState('');
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [files, setFiles] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState<any>(false);
  const meInfo = useSelector((state: any) => state?.meReducer?.info);
  const [listMedia, setListMedia] = React.useState([]);
  const [collectionTmp, setCollectionTmp] = React.useState<any>({
    idCollection: '',
    title: 'Collection',
    idBanner: ''
  });

  //all media
  const [allMedia, setAllMedia] = React.useState<any>([]);
  const [hasMoreAllMedia, setHasMoreAllMedia] = React.useState(false);
  const [pageAllMedia, setPageAllMedia] = React.useState(1);

  //avatars
  const [accountAvatars, setAccountAvatars] = React.useState<any>([]);
  const [hasMoreAccountAvatar, setHasMoreAccountAvatar] = React.useState(false);
  const [pageAccountAvatar, setPageAccountAvatar] = React.useState(1);

  //banners
  const [accountBanners, setAccountBanners] = React.useState<any>([]);
  const [hasMoreAccountBanner, setHasMoreAccountBanner] = React.useState(false);
  const [pageAccountBanner, setPageAccountBanner] = React.useState(1);

  const [openConfirm, setOpenConfirm] = React.useState(false);

  const fetchMedia = async (
    type: string,
    page: number,
    limit: number,
    setMedia: React.Dispatch<React.SetStateAction<any[]>>,
    setHasMore: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    const userId = meInfo?.id;
    const params = {
      page,
      post_type: type,
      limit: limit ?? 5
    };
    let response = await getMediaUser(userId, params, null);
    if (response.status === 200) {
      if (type === '') {
        response = response.data?.filter(item => item.type !== 'video');
      }
      setMedia(prevList =>
        page === 1 ? response.data : [...prevList, ...response.data]
      );
      setHasMore(response.data?.length === limit);
    }
  };

  const getAllMedia = (page: number, limit: number) =>
    fetchMedia('', page, limit, setAllMedia, setHasMoreAllMedia);

  const getAccountBanners = (page: number, limit: number) =>
    fetchMedia(
      'account_banner',
      page,
      limit,
      setAccountBanners,
      setHasMoreAccountBanner
    );

  const getAccountAvatars = (page: number, limit: number) =>
    fetchMedia(
      'account_avatar',
      page,
      limit,
      setAccountAvatars,
      setHasMoreAccountAvatar
    );

  const fetchMore = (
    page: number,
    setPage: React.Dispatch<React.SetStateAction<number>>,
    getMedia: (page: number, limit: number) => void
  ) => {
    setPage(prevPage => prevPage + 1);
    getMedia(page + 1, 10);
  };

  const fetchMoreAllMedia = () =>
    fetchMore(pageAllMedia, setPageAllMedia, getAllMedia);

  const fetchMoreAccountBanners = () =>
    fetchMore(pageAccountBanner, setPageAccountBanner, getAccountBanners);

  const fetchMoreAccountAvatars = () =>
    fetchMore(pageAccountAvatar, setPageAccountAvatar, getAccountAvatars);

  React.useEffect(() => {
    if (meInfo.id) {
      getAllMedia(1, 5);
      getAccountBanners(1, 5);
      getAccountAvatars(1, 5);
    }
  }, [meInfo.id]);

  const fetchMediaCollection = async (userId, collectionId, max_id = null) => {
    let params = {
      max_id: max_id
    };
    let response = await getListMediaCollection(userId, collectionId, params);

    if (response.status === 200) {
      setIsLoading(false);
      if (response.data?.length) {
        setListMedia(response.data);
        setListChoose(response.data);
        setOpen(3);
      }
    }
  };

  const handleCUCollection = async () => {
    let listChooseUpload = files?.filter((item: any) => item.checked);
    let indexOfFileCover = listChooseUpload?.indexOf(
      listChooseUpload.filter(
        item => item?.lastModified.toString() === infoCollection.idBanner
      )[0]
    );
    listChooseUpload.map(el => {
      delete el.id;
      delete el.checked;
    });
    let listIdMedia;
    try {
      listIdMedia = await uploadMediaSaga(listChooseUpload, 'moment');
      let newChooseItem: any = [...listChoose.map(el => el.id)].filter(
        item => item
      );

      let medias_ids;
      if (listIdMedia.length) {
        medias_ids = [...newChooseItem, ...listIdMedia];
      } else {
        medias_ids = [...newChooseItem];
      }
      let banner_id = medias_ids.find(item => item === infoCollection.idBanner)
        ? infoCollection.idBanner
        : listIdMedia[indexOfFileCover];

      if (meInfo.id) {
        let response = await CUNoticeableCollection(
          banner_id
            ? {
                media_ids: medias_ids,
                title: infoCollection.title.trim() || 'Collection',
                banner_id: banner_id
              }
            : {
                media_ids: medias_ids,
                title: infoCollection.title.trim() || 'Collection'
              },
          infoCollection.idCollection
        );
        if (response.status === 200) {
          if (infoCollection.idCollection) {
            setListCollection(prev =>
              prev.map(item =>
                item?.id === infoCollection.idCollection
                  ? {
                      ...item,
                      title: response.data?.title,
                      media_count: response.data?.media_count,
                      banner: banner_id
                        ? listChoose?.filter(
                            item => item?.id === infoCollection?.idBanner
                          )[0] ?? response?.data?.banner
                        : listChoose[0],
                      updated_at: response.data?.updated_at
                    }
                  : item
              )
            );
          } else setListCollection(prev => [response.data, ...prev]);
          setOpen(1);
          setInfoCollection({
            idCollection: '',
            title: 'Collection',
            idBanner: ''
          });
          setFiles([]);
          setListChoose([]);
          setIsLoading(false);
        }
      }
    } catch (error) {
      setErrors(`Lỗi: Ảnh tải lên không hợp lệ`);
      setOpenSnackbar(true);
      setIsLoading(false);
    }
  };

  const deleteCollection = async (id: any) => {
    let response = await deleteNoticeableCollection(id);

    if (response.status === 200) {
      setListCollection(listCollection?.filter(item => item?.id !== id));
      setInfoCollection({
        idCollection: '',
        title: 'Collection',
        idBanner: ''
      });
      setListChoose([]);
      setOpen(1);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    accept: 'image/jpeg,image/png',
    multiple: open === 4 ? false : true,
    onDrop: (acceptedFiles: any, fileRejections: any) => {
      fileRejections.forEach(file => {
        file.errors.forEach(err => {
          if (err.code === 'file-too-large') {
            setErrors(`Lỗi: Dung lượng ảnh quá lớn`);
            setOpenSnackbar(true);
          }

          if (err.code === 'file-invalid-type') {
            setErrors(`Lỗi: Ảnh tải lên không hợp lệ`);
            setOpenSnackbar(true);
          }
        });
      });
      let filesState = [...files];
      let fileAccepts = acceptedFiles.map(file =>
        Object.assign(file, {
          preview: URL.createObjectURL(file)
        })
      );

      for (let newFile of fileAccepts) {
        let isDuplicate = false;
        for (let existingFile of filesState) {
          if (compareImage(newFile, existingFile)) {
            setErrors(
              `Lỗi: File ảnh đã tồn tại hoặc file tải lên không được trùng nhau`
            );
            setOpenSnackbar(true);
            isDuplicate = true;
            break;
          }
        }
        if (isDuplicate) {
          return;
        }
      }

      let newFiles = fileAccepts.concat(filesState);
      let newListChoose: any = listChoose.concat(
        fileAccepts.map(file =>
          Object.assign(file, {
            id: `${file.lastModified}`,
            checked: true
          })
        )
      );

      setFiles(newFiles);
      setListChoose(newListChoose);
      if (open === 4) {
        setInfoCollection(prev => ({
          ...prev,
          idBanner: fileAccepts[0]?.id
        }));
      }
    }
  });

  const handleChange = (event, value) => {
    const isVideo = value?.type === 'video';
    if (!isVideo) {
      let newChooseItem = [...listChoose];
      if (event.target && !listChoose?.find(item => item.id === value?.id)) {
        setListChoose(newChooseItem.concat([value]));
      } else {
        setListChoose(newChooseItem.filter(el => el?.id !== value?.id));
      }
    }
  };

  const handleNamed = value => {
    let title = value;

    if (value.length > 18) {
      title = value.slice(0, 18);
      setErrorText('Tên tiêu đề tối đa 18 ký tự.');
    } else {
      setErrorText('');
    }
    //nếu chỉ nhập khoảng trắng thì title sẽ lưu thành mặc định
    if (!title.length) {
      title = 'Collection';
    }

    setInfoCollection(prev => ({
      ...prev,
      title: title
    }));
  };

  const handleSetCover = (event, value) => {
    if (event.target) {
      setInfoCollection(prev => ({
        ...prev,
        idBanner: value?.id
      }));
    }
  };

  const onBack = () => {
    if (open === 2) {
      if (files.length > 0) {
        setOpenConfirm(files.length > 0);
      } else {
        setOpen(1);
      }
    }
  };

  const renderListMediaCollection = (item: any, index) => {
    return (
      <Grid key={item?.id} item xs={2.4} lg={2.4} md={2.4}>
        <div
          style={{
            height: '220px',
            backgroundColor: '#f0f2f5',
            borderRadius: '10px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
          className={classes.item}
        >
          <CardMedia
            component="img"
            height="220px"
            width="100%"
            src={
              (item.type === 'image'
                ? item?.url ?? item?.show_url
                : item?.show_url ?? item?.preview_url) ?? item?.preview
            }
            alt=""
            className={classes.item}
            onClick={(event: React.ChangeEvent<any>) => {
              handleChange(event, item);
            }}
          />
        </div>
        <Checkbox
          name={item?.id}
          icon={<CircleUnchecked />}
          checkedIcon={<CircleCheckedFilled style={{ color: 'white' }} />}
          sx={{
            position: 'relative',
            bottom: 38,
            right: -87,
            zIndex: 1,
            color: 'white'
          }}
          checked={
            listChoose?.find((el: any) => el?.id === item?.id) ? true : false
          }
          onChange={(event: React.ChangeEvent<any>) =>
            handleChange(event, item)
          }
        />
      </Grid>
    );
  };

  let coverImage = listChoose
    ?.filter(item => item?.id === infoCollection?.idBanner)
    ?.map(
      el =>
        (el?.type === 'image'
          ? el?.url ?? el?.preview_url
          : el?.show_url ?? el?.preview_url) ?? el?.preview
    );

  const getImageSrc = (listChoose, idBanner) => {
    if (!listChoose || listChoose.length === 0) return '';

    const selectedItem =
      listChoose.find(item => item?.id === idBanner) ?? listChoose[0];

    if (selectedItem) {
      // t/h file mới tải lên
      if (selectedItem instanceof File) {
        return URL.createObjectURL(selectedItem);
      }

      return selectedItem.type === 'image'
        ? selectedItem.url ?? selectedItem.preview_url
        : selectedItem.show_url ?? selectedItem.preview_url;
    }

    return listChoose[0].url ?? listChoose[0].preview_url ?? '';
  };

  return (
    <div>
      <BootstrapDialog
        open={open}
        // onClose={handleClose}
        scroll={'paper'}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
          back={open === 1 || open === 3 || open === 4 ? undefined : onBack}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 20 }}
            textAlign={'center'}
          >
            {open === 1
              ? 'Chỉnh sửa phần Đáng chú ý'
              : open === 4
              ? 'Chọn ảnh bìa cho bộ sưu tập'
              : 'Chỉnh sửa bộ sưu tập Đáng chú ý'}
          </Typography>
        </BootstrapDialogTitle>
        {open === 2 ? (
          <>
            <DialogContent dividers>
              <div className={classes.contentContainer}>
                <div style={{ height: '350px', width: '100%' }}>
                  <div style={{ marginBottom: '30px' }}>
                    <Button
                      {...getRootProps()}
                      fullWidth
                      className={classes.buttonUpload}
                      sx={{ textTransform: 'inherit', position: 'sticky' }}
                    >
                      <Typography
                        style={{
                          fontSize: 17,
                          fontWeight: 600,
                          color: buttonColor.backgroundColor
                        }}
                      >
                        Tải ảnh lên <input {...getInputProps()} />
                      </Typography>
                    </Button>
                  </div>

                  {files?.length ? (
                    <div className={classes.component}>
                      <Typography
                        sx={{ fontSize: '17px', fontWeight: 600 }}
                        gutterBottom
                      >
                        Ảnh đã tải lên
                      </Typography>
                      <Grid
                        container
                        lg={12}
                        md={12}
                        spacing={1}
                        className={classes.listImagesContainer}
                      >
                        {files?.length &&
                          files?.map((item, index) => (
                            <Grid
                              item
                              key={index}
                              lg={2.4}
                              xs={2.4}
                              md={2.4}
                              sx={{ marginBottom: '-20px' }}
                            >
                              <CardMedia
                                component="img"
                                height="180px"
                                width="100%"
                                src={item?.preview}
                                alt=""
                                className={classes.item}
                                onClick={(event: React.ChangeEvent<any>) => {
                                  handleChange(event, item);
                                }}
                              />
                              <Checkbox
                                name={item?.lastModified}
                                icon={<CircleUnchecked />}
                                checkedIcon={
                                  <CircleCheckedFilled
                                    style={{ color: 'white' }}
                                  />
                                }
                                sx={{
                                  position: 'relative',
                                  bottom: 38,
                                  right: -80,
                                  zIndex: 1,
                                  color: 'white'
                                }}
                                checked={
                                  listChoose?.find(
                                    (el: any) => el?.id === item?.id
                                  )
                                    ? true
                                    : false
                                }
                                onChange={(event: React.ChangeEvent<any>) =>
                                  handleChange(event, item)
                                }
                              />
                            </Grid>
                          ))}
                      </Grid>
                    </div>
                  ) : null}

                  {allMedia?.length ? (
                    <div className={classes.component}>
                      <Typography
                        sx={{ fontSize: '17px', fontWeight: 600 }}
                        gutterBottom
                      >
                        Ảnh đã tải lên
                      </Typography>
                      <Grid
                        container
                        lg={12}
                        md={12}
                        spacing={1}
                        className={classes.listImagesContainer}
                      >
                        {allMedia?.map(item => (
                          <Grid
                            item
                            key={item?.id}
                            lg={2.4}
                            xs={2.4}
                            md={2.4}
                            sx={{ marginBottom: '-20px' }}
                          >
                            <CardMedia
                              component="img"
                              height="180px"
                              width="100%"
                              src={
                                (item.type === 'image'
                                  ? item?.url
                                  : item?.preview_url) ?? item?.preview
                              }
                              alt=""
                              className={classes.item}
                              onClick={(event: React.ChangeEvent<any>) => {
                                handleChange(event, item);
                              }}
                            />
                            <Checkbox
                              name={item?.id}
                              icon={<CircleUnchecked />}
                              checkedIcon={
                                <CircleCheckedFilled
                                  style={{ color: 'white' }}
                                />
                              }
                              sx={{
                                position: 'relative',
                                bottom: 38,
                                right: -80,
                                zIndex: 1,
                                color: 'white'
                              }}
                              checked={
                                listChoose?.find(
                                  (el: any) => el?.id === item?.id
                                )
                                  ? true
                                  : false
                              }
                              onChange={(event: React.ChangeEvent<any>) =>
                                handleChange(event, item)
                              }
                            />
                          </Grid>
                        ))}
                        {hasMoreAllMedia ? (
                          <LoadingButton
                            onClick={fetchMoreAllMedia}
                            fullWidth
                            className={classes.buttonLoadmore}
                            sx={{ textTransform: 'inherit' }}
                          >
                            <Typography className={classes.textLoadmore}>
                              Xem thêm
                            </Typography>
                          </LoadingButton>
                        ) : null}
                      </Grid>
                    </div>
                  ) : null}
                  <div className={classes.component}>
                    <Typography sx={{ fontSize: '17px', fontWeight: 600 }}>
                      Ảnh đại diện
                    </Typography>
                    <Grid
                      container
                      lg={12}
                      md={12}
                      spacing={1}
                      className={classes.listImagesContainer}
                    >
                      {accountAvatars?.map((item: any) => (
                        <Grid
                          item
                          key={item?.id}
                          lg={2.4}
                          xs={2.4}
                          sx={{ marginBottom: '-20px' }}
                        >
                          <CardMedia
                            component="img"
                            height="180px"
                            width="100%"
                            src={
                              (item.type === 'image'
                                ? item?.url
                                : item?.preview_url) ?? item?.preview
                            }
                            alt=""
                            className={classes.item}
                            onClick={(event: React.ChangeEvent<any>) => {
                              handleChange(event, item);
                            }}
                          />
                          <Checkbox
                            icon={<CircleUnchecked />}
                            checkedIcon={
                              <CircleCheckedFilled style={{ color: 'white' }} />
                            }
                            sx={{
                              position: 'relative',
                              bottom: 38,
                              right: -80,
                              zIndex: 1,
                              color: 'white'
                            }}
                            checked={
                              listChoose?.find((el: any) => el?.id === item?.id)
                                ? true
                                : false
                            }
                            onChange={(event: React.ChangeEvent<any>) =>
                              handleChange(event, item)
                            }
                          />
                        </Grid>
                      ))}
                    </Grid>
                    {hasMoreAccountAvatar ? (
                      <LoadingButton
                        onClick={fetchMoreAccountAvatars}
                        fullWidth
                        className={classes.buttonLoadmore}
                        sx={{ textTransform: 'inherit' }}
                      >
                        <Typography className={classes.textLoadmore}>
                          Xem thêm
                        </Typography>
                      </LoadingButton>
                    ) : null}
                  </div>
                  <div className={classes.component}>
                    <Typography sx={{ fontSize: '17px', fontWeight: 600 }}>
                      Ảnh bìa
                    </Typography>
                    <Grid
                      container
                      lg={12}
                      md={12}
                      spacing={1}
                      className={classes.listImagesContainer}
                    >
                      {accountBanners?.map((item: any) => (
                        <Grid
                          item
                          key={item?.id}
                          lg={2.4}
                          xs={2.4}
                          sx={{ marginBottom: '-20px' }}
                        >
                          <CardMedia
                            component="img"
                            height="180px"
                            width="100%"
                            src={
                              (item.type === 'image'
                                ? item?.url
                                : item?.preview_url) ?? item?.preview
                            }
                            alt=""
                            className={classes.item}
                            onClick={(event: React.ChangeEvent<any>) => {
                              handleChange(event, item);
                            }}
                          />
                          <Checkbox
                            icon={<CircleUnchecked />}
                            checkedIcon={
                              <CircleCheckedFilled style={{ color: 'white' }} />
                            }
                            sx={{
                              position: 'relative',
                              bottom: 38,
                              right: -80,
                              zIndex: 1,
                              color: 'white'
                            }}
                            checked={
                              listChoose?.find((el: any) => el?.id === item?.id)
                                ? true
                                : false
                            }
                            onChange={(event: React.ChangeEvent<any>) =>
                              handleChange(event, item)
                            }
                          />
                        </Grid>
                      ))}
                    </Grid>
                    {hasMoreAccountBanner ? (
                      <LoadingButton
                        onClick={fetchMoreAccountBanners}
                        fullWidth
                        className={classes.buttonLoadmore}
                        sx={{ textTransform: 'inherit' }}
                      >
                        <Typography className={classes.textLoadmore}>
                          Xem thêm
                        </Typography>
                      </LoadingButton>
                    ) : null}
                  </div>
                </div>
              </div>
            </DialogContent>
            <DialogActions>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'end',
                  marginTop: 5
                }}
              >
                <ButtonInherit
                  label="Hủy"
                  // color={buttonColor.backgroundColor}
                  style={{
                    '&:hover': {
                      backgroundColor: 'button.custom.hover'
                    }
                  }}
                  solid={true}
                  action={() => {
                    setListChoose([]);
                    setInfoCollection({
                      idCollection: '',
                      title: 'Collection',
                      idBanner: ''
                    });
                    setOpen(1);
                  }}
                />
                <ButtonInherit
                  disabled={listChoose?.length ? false : true}
                  solid={true}
                  label="Tiếp"
                  color={buttonColor.backgroundColor}
                  style={{ marginRight: 0, marginLeft: '5px' }}
                  action={() => {
                    setOpen(3);
                    setListMedia(listChoose);
                    if (!infoCollection?.idBanner) {
                      setInfoCollection(prev => ({
                        ...prev,
                        idBanner: listChoose[0]?.id
                      }));
                    }
                  }}
                />
              </div>
            </DialogActions>
          </>
        ) : open === 3 ? (
          <>
            <DialogContent dividers>
              <div className={classes.contentContainer}>
                <div style={{ height: '350px', width: '100%' }}>
                  <div
                    style={{
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      marginBottom: '8px'
                    }}
                  >
                    <Typography
                      gutterBottom
                      sx={{ fontWeight: 600, fontSize: '17px' }}
                    >
                      Ảnh bìa
                    </Typography>

                    <div
                      style={{
                        width: '20%',
                        marginLeft: 'auto',
                        marginRight: 'auto'
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="220px"
                        width="100%"
                        src={
                          coverImage?.length
                            ? coverImage[0]
                            : (listChoose[0]?.type === 'image'
                                ? listChoose[0]?.url ??
                                  listChoose[0]?.preview_url
                                : listChoose[0]?.show_url ??
                                  listChoose[0]?.preview_url) ??
                              listChoose[0]?.preview
                        }
                        alt=""
                        className={classes.item}
                        onClick={() => setOpen(4)}
                      />
                    </div>

                    <FormControl style={{ width: '30%' }} variant="standard">
                      <TextField
                        id="outlined-basic"
                        label="Tiêu đề"
                        variant="outlined"
                        onChange={e => {
                          handleNamed(e.target.value);
                        }}
                        defaultValue={infoCollection.title}
                        sx={{ margin: '10px 0px' }}
                        error={errorText.length ? true : false}
                        helperText={errorText}
                      />
                    </FormControl>
                  </div>
                  <div style={{ width: '100%' }}>
                    <Grid container lg={12} md={12} spacing={1}>
                      <Grid item xs={2.4} lg={2.4} md={2.4}>
                        <div
                          style={{
                            height: '220px',
                            backgroundColor: '#333',
                            borderRadius: '10px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center'
                          }}
                          className={classes.item}
                          onClick={() => {
                            setOpen(2);
                          }}
                        >
                          <AddIcon />
                          <Typography
                            sx={{ fontWeight: 600, fontSize: '17px' }}
                          >
                            Thêm nữa
                          </Typography>
                        </div>
                      </Grid>
                      {listMedia?.length
                        ? listMedia?.map((item: any, index) =>
                            renderListMediaCollection(item, index)
                          )
                        : null}
                    </Grid>
                  </div>
                  {infoCollection.idCollection ? (
                    <div
                      style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'center',
                        height: '50px',
                        marginTop: '-28px'
                      }}
                    >
                      <ButtonInherit
                        action={() =>
                          deleteCollection(infoCollection.idCollection)
                        }
                        icon={<DeleteIcon />}
                        label="Xóa bộ sưu tập Đáng chú ý"
                        style={{ width: '50%' }}
                      />
                    </div>
                  ) : null}
                </div>
              </div>
            </DialogContent>
            <DialogActions>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'end',
                  marginTop: 5
                }}
              >
                <ButtonInherit
                  label="Hủy"
                  // color={buttonColor.backgroundColor}
                  style={{
                    '&:hover': {
                      backgroundColor: 'button.custom.hover'
                    }
                  }}
                  solid={true}
                  action={() => {
                    setInfoCollection({
                      idCollection: '',
                      title: 'Collection',
                      idBanner: ''
                    });
                    setListChoose([]);
                    infoCollection.idCollection ? setOpen(1) : setOpen(2);
                  }}
                />
                {isLoading ? (
                  <LoadingButton
                    loading
                    variant="contained"
                    color="secondary"
                    sx={{ marginLeft: '5px' }}
                  >
                    Lưu
                  </LoadingButton>
                ) : (
                  <ButtonInherit
                    disabled={
                      listChoose?.length && !errorText.length ? false : true
                    }
                    label="Lưu"
                    solid={true}
                    color={buttonColor.backgroundColor}
                    style={{ marginLeft: '5px', marginRight: 0 }}
                    action={() => {
                      setIsLoading(true);
                      handleCUCollection();
                    }}
                  />
                )}
              </div>
            </DialogActions>
          </>
        ) : open === 1 ? (
          <>
            <DialogContent dividers sx={{ borderBottom: 'none!important' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: 5,
                  width: '100%',
                  flexDirection: 'column',
                  padding: '20px',
                  height: '350px'
                }}
              >
                {listCollection?.length ? (
                  <Grid container lg={12} md={12}>
                    {listCollection?.map((item, index) => (
                      <Grid item lg={6} md={6} key={index}>
                        <Card
                          sx={{
                            width: '100%!important',
                            display: 'flex',
                            border: 'none',
                            padding: '8px',
                            borderRadius: '10px',
                            '&:hover': {
                              backgroundColor: theme.palette.background.hover,
                              cursor: 'pointer'
                            },
                            boxShadow: 'none'
                          }}
                          onClick={() => {
                            setIsLoading(true);
                            fetchMediaCollection(meInfo?.id, item?.id);
                            setInfoCollection({
                              idCollection: item?.id,
                              title: item?.title,
                              idBanner: item?.banner?.id
                            });
                            setCollectionTmp({
                              idCollection: item?.id,
                              title: item?.title,
                              idBanner: item?.banner?.id
                            });
                          }}
                        >
                          <CardMedia
                            component="img"
                            sx={{
                              width: '120px',
                              height: '215px',
                              borderRadius: '10px'
                            }}
                            src={
                              item?.banner?.type === 'image'
                                ? item?.banner?.url
                                : item?.banner?.show_url ??
                                  item?.banner?.preview_url
                            }
                            alt="cover"
                          />

                          <div
                            style={{ display: 'flex', flexDirection: 'column' }}
                          >
                            <CardContent>
                              <Typography
                                sx={{ fontWeight: 500, fontSize: '17px' }}
                              >
                                {item?.title}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: '15px',
                                  color: '#65676b',
                                  fontWeight: 400
                                }}
                              >
                                {item.media_count} mục
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: '13px',
                                  color: '#8a8d91',
                                  fontWeight: 400
                                }}
                              >
                                Cập nhật vào {handleTimeShow(item.updated_at)}
                              </Typography>
                            </CardContent>
                          </div>
                        </Card>
                      </Grid>
                    ))}
                    {isLoading ? (
                      <>
                        <div
                          id="overlay"
                          style={{
                            width: '100%',
                            height: '100%',
                            backgroundColor: '#fff',
                            opacity: 0.8,
                            position: 'absolute',
                            top: 0,
                            left: 0
                          }}
                        >
                          <Loading />
                        </div>
                      </>
                    ) : null}
                  </Grid>
                ) : (
                  <>
                    <div style={{ height: '300px', width: '70%' }}>
                      <div
                        style={{
                          backgroundImage:
                            'url(https://s3.hn-1.cloud.cmctelecom.vn/sn-web/images/helper/image_2023_11_22T10_17_55_021Z.png)',
                          backgroundSize: '100% 100%',
                          width: '100%',
                          height: '100%',
                          backgroundRepeat: 'no-repeat',
                          textAlign: 'center'
                        }}
                      ></div>
                    </div>
                    <Typography
                      sx={{
                        color: '#8a8d91',
                        fontWeight: 400,
                        fontSize: '15px'
                      }}
                    >
                      Giới thiệu ảnh và tin bạn thích để tất cả bạn bè đều thấy.
                    </Typography>
                  </>
                )}
              </div>
            </DialogContent>
            <DialogActions>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%'
                }}
              >
                <Button
                  onClick={() => {
                    setOpen(2);
                  }}
                  fullWidth
                  sx={{
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? '#4b4b4b'
                        : 'button.secondary.background',
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor:
                        theme.palette.mode === 'dark'
                          ? '#424648'
                          : 'button.secondary.hover'
                    }
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 17,
                      fontWeight: 600,
                      color:
                        theme.palette.mode === 'dark' ? '#fff' : 'text.custom'
                    }}
                  >
                    Thêm mới
                  </Typography>
                </Button>
              </div>
            </DialogActions>
          </>
        ) : (
          <>
            <DialogContent dividers>
              <div className={classes.contentContainer}>
                <div style={{ height: '350px', width: '100%' }}>
                  <div
                    style={{
                      width: '180px',
                      marginLeft: 'auto',
                      marginRight: 'auto'
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="320px"
                      width="100%"
                      alt=""
                      className={classes.item}
                      src={getImageSrc(listChoose, infoCollection?.idBanner)}
                    />
                  </div>

                  <div className={classes.component}>
                    <Grid
                      container
                      lg={12}
                      md={12}
                      spacing={1}
                      className={classes.listImagesContainer}
                    >
                      <Grid item xs={2.4} lg={2.4} md={2.4}>
                        <div
                          style={{
                            height: '200px',
                            backgroundColor: '#f0f2f5',
                            borderRadius: '10px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center'
                          }}
                          className={classes.item}
                          {...getRootProps()}
                        >
                          <AddIcon />
                          <Typography
                            sx={{ fontWeight: 600, fontSize: '17px' }}
                          >
                            Tải lên <input {...getInputProps()} />
                          </Typography>
                        </div>
                      </Grid>
                      {listChoose?.length &&
                        listChoose?.map(item => (
                          <Grid item key={item?.id} lg={2.4} xs={2.4} md={2.4}>
                            <CardMedia
                              component="img"
                              height="200px"
                              width="100%"
                              src={
                                (item?.type === 'image'
                                  ? item?.url ?? item?.show_url
                                  : item?.show_url ?? item?.preview_url) ??
                                item?.preview
                              }
                              alt=""
                              className={classes.item}
                              onClick={event => handleSetCover(event, item)}
                            />
                            <Checkbox
                              name={item?.id}
                              icon={<CircleUnchecked />}
                              checkedIcon={
                                <CircleCheckedFilled
                                  style={{ color: 'white' }}
                                />
                              }
                              sx={{
                                position: 'relative',
                                bottom: 38,
                                right: -80,
                                zIndex: 1,
                                color: 'white'
                              }}
                              checked={
                                item?.id === infoCollection?.idBanner
                                  ? true
                                  : false
                              }
                              onChange={(event: React.ChangeEvent<any>) =>
                                handleSetCover(event, item)
                              }
                            />
                          </Grid>
                        ))}
                    </Grid>
                  </div>
                </div>
              </div>
            </DialogContent>
            <DialogActions>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'end',
                  marginTop: 5
                }}
              >
                <ButtonInherit
                  label="Hủy"
                  // color={buttonColor.backgroundColor}
                  style={{ marginRight: '7px', marginLeft: 0 }}
                  action={() => {
                    setOpen(3);
                    setInfoCollection(collectionTmp);
                  }}
                />
                <ButtonInherit
                  disabled={listChoose?.length ? false : true}
                  label="Xong"
                  color={buttonColor.backgroundColor}
                  style={{ marginRight: 0, marginLeft: '5px' }}
                  action={() => {
                    setOpen(3);
                  }}
                />
              </div>
            </DialogActions>
          </>
        )}
      </BootstrapDialog>
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={400}
        message={errors}
      />
      <DialogConfirm
        open={openConfirm}
        handleClose={() => {
          setOpenConfirm(false);
        }}
        title="Bỏ thay đổi"
        text="Bạn có chắc chắn muốn bỏ các thay đổi không?"
        labelButton="Xác nhận"
        action={() => {
          setFiles([]);
          setOpen(1);
        }}
      />
    </div>
  );
}
