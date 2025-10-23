import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  CircularProgress,
  Grid,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import { isString } from 'lodash';
import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import InfiniteScroll from 'react-infinite-scroll-component';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'react-perfect-scrollbar/dist/css/styles.css';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import { ResponseApi } from 'src/@types/api';
import {
  createAlbum,
  getAlbumGroup,
  getAlbumPage,
  getAlbumUser,
  getMediaAlbum
} from 'src/apis/SocialAlbum.api';
import { deleteMediaApi } from 'src/apis/commonSocialApi';
import imageSvg from 'src/assets/images/image.svg';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import ImageItem from 'src/components/Dialog/DialogAlbum/ImageItem';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import TextInput from 'src/components/Input/SocialInput/InputText';
import Visibility from 'src/components/Visibility';
import { listVisibility } from 'src/constants/common';
import { buttonColor } from 'src/constants/styles';
import {
  createAlbumSocial,
  getListAlbum
} from 'src/store/action/socialAlbumAction';
import { getGroupDetailReq } from 'src/store/action/socialGroupAction';
import { uploadMediaSaga } from 'src/store/saga/socialPostSaga';
import * as Yup from 'yup';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    backgroundColor: theme.palette.mode === 'dark' ? '#050505' : '#F1F2F5',
    width: '100%',
    height: 'calc(100vh - 60px)',
    display: 'flex',
    justifyContent: 'space-between'
  },
  wrapCreate: {
    zIndex: 1000,
    height: 'calc(100vh - 48px)',
    width: 360,
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    boxShadow: '1px 0px 5px 0.4px rgb(0 0 0 / 10%)',
    position: 'relative',
    paddingTop: '6px'
  },
  wrapHeaderCreate: {
    height: 60,
    borderBottom: '1px solid rgba(0,0,0,0.2)',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0px 10px'
  },
  wrapHeaderImage: {
    height: 60,
    width: '100%',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    borderBottom: '1px solid rgba(0,0,0,0.2)',
    display: 'flex',
    alignItems: 'center',
    paddingLeft: 20
  },
  wrapImage: {
    width: 'calc(100% - 360px)',
    height: 'calc(100vh - 120px)',
    paddingTop: '6px'
  },
  wrapIcon: {
    width: 32,
    height: 32,
    backgroundColor: theme.palette.mode === 'dark' ? '#4b4b4b' : '#e4e6eb',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  wrapForm: {
    padding: 10
  },
  wrapCreateFooter: {
    height: 60,
    width: 360,
    padding: '0px 10px',
    position: 'fixed',
    bottom: 0,
    borderTop: '1px solid rgba(0,0,0,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  textLabel: {
    fontSize: '15px !important',
    fontWeight: '500 !important'
  },
  wrapVisibility: {
    backgroundColor: theme.palette.mode === 'dark' ? '#4b4b4b' : '#e4e6eb',
    height: 34,
    borderRadius: 6,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 120,
    marginBottom: 20,
    '&:hover': {
      cursor: 'pointer'
    }
  },
  textTitle: {
    fontSize: '22px !important',
    fontWeight: '700 !important'
  },
  wrapTitle: {
    margin: '0px 0px 10px 0px'
  },
  wrapMediaNull: {
    height: 'calc(100vh - 60px)',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column'
  },
  paper: {
    overflow: 'hidden !important'
  },
  wrapLoading: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    zIndex: 2000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    backgroundColor: 'rgba(255,255,255,0.6)'
  },
  loadingData: {
    width: '100%',
    height: '100% !important',
    borderRadius: '10px'
  },
  textError: {
    fontSize: '12px !important',
    fontStyle: 'italic !important',
    color: '#ff0000e0',
    paddingTop: '6px'
  },
  boxVisibility: {
    width: '160px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: '4px 4px',
    borderRadius: '4px'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    wordBreak: 'break-all'
  }
}));

export default function AlbumCreateUpdate() {
  const classes = useStyles();
  const theme: any = useTheme();
  const groupInfo: any = useSelector(
    (state: any) => state.groupReducer.groupSelected
  );
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const albumData = useSelector(
    (state: any) => state.socialAlbumReducer.listAlbum
  );
  const [imageSelected, setImageSelected] = React.useState<any>([]);
  const [files, setFiles] = React.useState<any>([]);
  const [isUpload, setIsUpload] = React.useState<any>(false);
  const [hasMore, setHasMore] = React.useState(true);
  const [hideCloseIcon, setHideCloseIcon] = React.useState<any>(false);
  const validationSchema = Yup.object({
    nameAlbum: Yup.string()
      .required('Tên Album không được để trống')
      .transform(value => (typeof value === 'string' ? value.trim() : value))
      .max(15, 'Tên Album tối đa là 15 kí tự!'),
    descriptionAlbum: Yup.string()
      .max(1000, 'Không được nhập quá 1000 kí tự!')
      .nullable()
  });
  const history = useHistory();

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }

  let query = useQuery();
  const groupSelected = query.get('group_selected');
  const userReducer = query.get('user_selected');
  const pageSelected = query.get('page_selected');
  const album_selected = Number(query.get('album_selected'));
  const dispatch = useDispatch();
  const albumSelected = albumData?.find(item => item.id === album_selected);

  const { getRootProps, getInputProps } = useDropzone({
    accept: 'image/jpeg,image/png,video/mp4,video/x-m4v',
    onDrop: (acceptedFiles: any) => {
      let filesState = [...files];
      let fileAccepts = acceptedFiles.map(file =>
        Object.assign(file, {
          preview: URL.createObjectURL(file)
        })
      );

      let newFiles = fileAccepts.concat(filesState);
      setFiles(newFiles);
    }
  });

  const formik = useFormik({
    validationSchema: validationSchema,
    initialValues: {
      nameAlbum: albumSelected ? albumSelected?.title : '',
      descriptionAlbum: null,
      visibility: listVisibility[0]
    },
    onSubmit: values => {
      try {
        setIsUpload(true);
        const data = {
          media_ids: files,
          title: values.nameAlbum,
          description: values.descriptionAlbum,
          visibility: values.visibility?.key
        };
        handleCUAlbum(data);
      } catch (error) {
        console.log(error);
      }
    }
  });

  const handleVisibility = key => {
    let visibilitySelected: any = listVisibility?.find(
      (el: any) => el.key === key
    );
    formik.setFieldValue('visibility', visibilitySelected);
  };

  async function getAlbumsUser(maxId = null) {
    let response;
    if (groupSelected) {
      response = await getAlbumGroup(groupSelected, {
        max_id: maxId
      });
    } else if (userReducer) {
      response = await getAlbumUser(userReducer, {
        max_id: maxId
      });
    } else if (pageSelected) {
      response = await getAlbumPage(pageSelected, {
        max_id: maxId
      });
    }
    if (response.status === 200) {
      dispatch(getListAlbum([...albumData, ...response.data]));
    }
  }

  const handleClose = () => {
    if (groupSelected && Object.keys(groupInfo).length === 0) {
      dispatch(getGroupDetailReq(groupSelected, ''));
    }
    history.goBack();
  };
  const handleCUAlbum = async data => {
    let files = data.media_ids;

    let listIdMedia = await uploadMediaSaga(files, null);
    let listIdFiles = files?.map((el: any) => el.id);
    let listIdUpload = listIdMedia?.filter(
      (el: any) => !listIdFiles.includes(el)
    );
    try {
      if (meInfo.id) {
        let response = await createAlbum(
          {
            ...data,
            media_ids: listIdUpload.length === 0 ? null : listIdUpload,
            group_id: groupSelected ? groupSelected : null,
            page_id: pageSelected ? pageSelected : null
          },
          albumSelected?.id
        );
        if (response.status === 200) {
          if (imageSelected.length > 0) {
            Promise.all(imageSelected.map(image => deleteMediaApi(image)));
          }
          if (albumSelected?.id) {
            dispatch(
              getListAlbum(
                albumData?.map((el: any) =>
                  el?.id === albumSelected?.id ? response.data : el
                )
              )
            );
          } else {
            dispatch(createAlbumSocial(response.data));
          }
          handleClose();
          setIsUpload(false);
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  async function fetchMediaAlbum(maxId = null) {
    let response: ResponseApi = await getMediaAlbum(albumSelected.id, {
      limit: 25,
      max_id: maxId
    });
    if (response.status === 200) {
      if (response.data.length > 0) {
        setFiles(prev =>
          [...prev, ...response.data]?.map((el: any) => ({
            ...el,
            preview: el.url ?? el.preview
          }))
        );
      } else {
        setHasMore(false);
      }
    }
  }

  const funcLoad = () => {
    let mediaLast = [...files].pop();
    let maxId = mediaLast?.id;

    if (files.length) {
      fetchMediaAlbum(maxId);
    }
  };

  React.useEffect(() => {
    if (albumSelected) {
      handleVisibility(albumSelected.visibility);
      formik.setFieldValue('nameAlbum', albumSelected.title);
      formik.setFieldValue('descriptionAlbum', albumSelected.description);
    }
  }, [albumSelected?.id]);

  React.useEffect(() => {
    if (!files.length && albumSelected?.id) {
      fetchMediaAlbum();
    }
  }, [albumSelected?.id, !albumData.length]);

  React.useEffect(() => {
    if (!albumData.length) {
      getAlbumsUser();
    }
  }, [userReducer, groupSelected, pageSelected, albumData.length]);

  React.useEffect(() => {
    if (history.action === 'POP') {
      setHideCloseIcon(true);
    }
  }, []);

  React.useEffect(() => {
    if (groupSelected) {
      dispatch(getGroupDetailReq(groupSelected, ''));
    }
  }, [groupSelected]);

  const renderMedia = () => {
    return (
      <>
        <Grid sx={{ padding: 2, width: '100%' }} container spacing={2}>
          {files?.map((item: any, index: any) => (
            <Grid item key={index} md={4} xl={3} sm={6} xs={12}>
              <ImageItem
                item={item}
                index={index}
                files={files}
                setFiles={setFiles}
                albumSelected={albumSelected}
                setImageSelected={setImageSelected}
              />
            </Grid>
          ))}
        </Grid>
      </>
    );
  };

  const renderVisibility = (icon, text, subText) => {
    return (
      <Tooltip title={subText}>
        <Box
          className={classes.boxVisibility}
          sx={{
            backgroundColor:
              theme.palette.mode === 'dark'
                ? '#4b4b4b'
                : 'button.custom.background'
          }}
        >
          <i className={icon} style={{ opacity: '0.7' }}></i>
          <Typography
            sx={{ opacity: '0.7', fontSize: '14px' }}
            className={classes.lineClamp}
          >
            {text}
          </Typography>
        </Box>
      </Tooltip>
    );
  };

  const renderBoxVisibility = () => {
    if (Object.keys(groupInfo).length) {
      if (groupInfo.is_private) {
        return renderVisibility(
          'fas fa-user-friends',
          groupInfo.title,
          `Thành viên của ${groupInfo.title}`
        );
      } else {
        return renderVisibility(
          'fas fa-globe-asia',
          'Nhóm công khai',
          'Nhóm công khai'
        );
      }
    }
  };

  return (
    <Box>
      {isUpload ? (
        <div className={classes.wrapLoading}>
          <CircularProgress color="inherit" />
          <Typography style={{ fontSize: 20 }}>Đang đăng</Typography>
        </div>
      ) : null}
      <div className={classes.root}>
        <div className={classes.wrapCreate}>
          <div className={classes.wrapHeaderCreate}>
            {hideCloseIcon ? null : (
              <div onClick={handleClose} className={classes.wrapIcon}>
                <CloseIcon />
              </div>
            )}
          </div>
          <PerfectScrollbar
            options={{ suppressScrollX: true }}
            style={{
              width: '100%',
              height: 'calc(100% - 120px)'
            }}
          >
            <div className={classes.wrapForm}>
              <div className={classes.wrapTitle}>
                <Typography className={classes.textTitle}>
                  {albumSelected ? 'Cập nhật album' : 'Tạo album'}
                </Typography>
              </div>
              <div style={{ padding: '10px 0px' }}>
                {Object.keys(groupInfo).length ? (
                  renderBoxVisibility()
                ) : (
                  <Visibility
                    visibility={formik.values.visibility.key}
                    handleAction={item => {
                      handleVisibility(item);
                    }}
                    listVisibility={
                      pageSelected ? listVisibility.slice(0, 1) : listVisibility
                    }
                    styleVisibility={{
                      width: '120px',
                      backgroundColor: theme.palette.button.primary.background,
                      color: theme.palette.text.customColor,
                      fontWeight: '600'
                    }}
                    styleTextVisibility={{
                      fontSize: '14px'
                    }}
                  />
                )}
              </div>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextInput
                    value={formik.values.nameAlbum}
                    fullWidth={true}
                    placeholder="Tên album"
                    action={text =>
                      formik.setFieldValue(
                        'nameAlbum',
                        isString(text) ? text : ''
                      )
                    }
                  />
                  <Typography className={classes.textError}>
                    {formik.errors.nameAlbum}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <TextInput
                    value={formik.values.descriptionAlbum}
                    fullWidth={true}
                    placeholder="Mô tả album"
                    multiline
                    rows={5}
                    action={text =>
                      formik.setFieldValue(
                        'descriptionAlbum',
                        isString(text) ? text : ''
                      )
                    }
                  />
                  <Typography className={classes.textError}>
                    {formik.errors.descriptionAlbum}
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <ButtonInherit
                    style={{ width: 340, marginRight: 0 }}
                    label={
                      <div
                        {...getRootProps({ className: 'dropzone' })}
                        style={{ display: 'flex', alignItems: 'center' }}
                      >
                        <i className="fa-solid fa-files-medical"></i> &nbsp;
                        <Typography style={{ fontSize: 16, fontWeight: 500 }}>
                          Tải ảnh hoặc video lên
                        </Typography>
                        <input {...getInputProps()} />
                      </div>
                    }
                    disabled={files.length > 1000 ? true : false}
                  />
                  {files.length > 1000 ? (
                    <Typography className={classes.textError}>
                      Album tối đa chỉ cho phép thêm 1000 file.Vui lòng tạo
                      album hoặc chuyển sang album khác.
                    </Typography>
                  ) : null}
                </Grid>
              </Grid>
            </div>
          </PerfectScrollbar>

          <div className={classes.wrapCreateFooter}>
            <ButtonInherit
              style={{ width: 340, marginRight: 0 }}
              color={buttonColor.backgroundColor}
              label={albumSelected ? 'Lưu thay đổi' : 'Đăng'}
              action={() => {
                formik.handleSubmit();
                if (groupSelected && Object.keys(groupInfo).length === 0) {
                  dispatch(getGroupDetailReq(groupSelected, ''));
                }
              }}
              disabled={
                Object.keys(formik.errors).length > 0 || files?.length === 0
              }
            />
          </div>
        </div>
        <div className={classes.wrapImage}>
          <div className={classes.wrapHeaderImage}>
            <Typography className={classes.textTitle}>
              Ảnh/video trong album
            </Typography>
          </div>
          <PerfectScrollbar
            id="scrollableDivAlbum"
            options={{ suppressScrollX: true }}
            style={{
              width: '100%',
              height: 'calc(100% + 13px)'
            }}
          >
            {files.length ? (
              albumSelected ? (
                <InfiniteScroll
                  dataLength={files.length}
                  next={funcLoad}
                  hasMore={hasMore}
                  loader={''}
                  style={{ overflow: 'hidden', marginRight: 10 }}
                  scrollableTarget="scrollableDivAlbum"
                  scrollThreshold={1}
                >
                  {renderMedia()}
                </InfiniteScroll>
              ) : (
                renderMedia()
              )
            ) : (
              <div className={classes.wrapMediaNull}>
                <img width={112} height={112} src={imageSvg} alt="images" />
                <Typography
                  style={{ fontSize: 20, color: '#65676b', fontWeight: 700 }}
                >
                  Bạn sẵn sàng thêm gì đó chưa?
                </Typography>
                <Typography style={{ fontSize: 17, color: '#65676b' }}>
                  Thêm ảnh vào để tạo album bạn nhé.
                </Typography>
              </div>
            )}
          </PerfectScrollbar>
        </div>
      </div>
    </Box>
  );
}
