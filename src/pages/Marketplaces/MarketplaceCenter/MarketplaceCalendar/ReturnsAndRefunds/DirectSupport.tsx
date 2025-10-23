import CameraAltIcon from '@mui/icons-material/CameraAlt';
import ClearIcon from '@mui/icons-material/Clear';
import {
  Box,
  CardMedia,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  Skeleton,
  Stack,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import {
  createCommentRefundApi,
  getCommentListApi
} from 'src/apis/socialMarketplace.api';
import DialogPreviewProduct from 'src/components/Dialog/DialogPreviewProduct';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { determineFileType } from 'src/helpers/common';
import { uploadMediaSaga } from 'src/store/saga/socialPostSaga';
import Comment from './Comment';
import { WebkitScrollbarRGB } from 'src/constants/styles';
import WatchPlayer from 'src/components/VideoPlayer/WatchPlayer';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { isEmpty } from 'lodash';

const useStyles = makeStyles((theme: Theme) => ({
  wrapBox: {
    width: '100%',
    padding: '8px 10px 16px',
    borderRadius: '8px',
    border: theme.palette.border.light
  },
  title: {
    '&.MuiTypography-root': {
      marginTop: '5px',
      marginBottom: '4px',
      fontSize: '20px',
      fontWeight: 500
    }
  },
  divider: {
    '&.MuiDivider-root': {
      marginTop: '10px',
      marginBottom: '16px'
    }
  },
  img: {
    '&.MuiCardMedia-root': {
      height: '100%',
      objectFit: 'cover',
      cursor: 'pointer',
      maxHeight: 500,
      margin: 'auto'
    }
  },
  wrapTypeComment: {
    display: 'flex',
    gap: 10,
    alignItems: 'start'
  },
  wrapCommented: {
    marginTop: 20,
    maxHeight: '500px',
    overflowY: 'auto',
    ...WebkitScrollbarRGB({})
  },
  comment: {
    display: 'flex',
    gap: 10,
    alignItems: 'start'
  },
  typeComment: {
    '&.MuiFormControl-root': {
      backgroundColor: theme.palette.mode === 'light' ? '#e7e7e7' : '#3a3b3c',
      borderRadius: '30px',
      '& fieldset': {
        border: 'none'
      }
    }
  },
  imgMore: {
    position: 'relative',
    height: '100%',
    '&:after': {
      position: 'absolute',
      inset: 0,
      content: (props: any) => `'+${props?.count}'`,
      background: 'rgba(3,3,3,0.4)',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: ' #fff',
      fontSize: '46px',
      fontWeight: 600,
      cursor: 'pointer'
    }
  },
  name: {},
  titleComment: {},
  wrapMediaComment: {
    position: 'relative',
    padding: '10px',
    backgroundColor: theme.palette.mode === 'light' ? '#e7e7e7' : '#3a3b3c',
    borderRadius: '8px',
    maxHeight: '300px',
    overflowY: 'scroll'
  },
  iconDelete: {
    right: '6px',
    top: '6px',
    zIndex: 1
  }
}));

interface DirectSupportProps {
  detailRefundRequest: any;
}

const DirectSupport: React.FC<DirectSupportProps> = ({
  detailRefundRequest
}) => {
  const mediaPosts = detailRefundRequest?.media_attachments;
  const dispatch = useDispatch();
  const classes = useStyles({
    count: mediaPosts?.length - 3
  });

  const meInfo = useSelector((state: any) => state?.meReducer?.info) || {};

  const [fileUrls, setFileUrls] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [commentText, setCommentText] = useState('');
  const [commentList, setCommentList] = useState<any>([]);
  const [idMediaList, setIdMediaList] = useState<any>([]);
  const [isLoadingComment, setIsLoadingComment] = useState(false);
  const [isLoadingMedia, setIsLoadingMedia] = useState(false);
  const [hasMoreCommentList, setHasMoreCommentList] = useState<any>(true);
  const [openPreviewMediaComment, setOpenPreviewMediaComment] = useState(false);
  const [mediaSelected, setMediaSelected] = useState<any>(null);
  const [typePrevMedia, setTypePrevMedia] = useState<'post' | 'comment'>(
    'post'
  );
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const componentType = determineFileType(files?.[0]?.type);
  const isCustomers = meInfo?.id === detailRefundRequest?.account?.id;

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) {
      setOpenSnackbar(true);
      setNoti({
        code: 500,
        message: 'Chỉ có thể tải lên tối đa 3 file!'
      });
      return;
    }
    setFiles(prevFiles => [...prevFiles, ...acceptedFiles]);

    const newFileUrls = acceptedFiles.map(file => URL.createObjectURL(file));
    setFileUrls(prevUrls => [...prevUrls, ...newFileUrls]);
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    accept: ['image/*', 'video/*'],
    maxFiles: 3,
    multiple: true,
    maxSize: 15728640, // 15 Mb
    onDrop
  });

  const getIdMediaList = async file => {
    try {
      setIsLoadingMedia(true);
      const idsMedia = await uploadMediaSaga(file, 'moment', 'market');

      setIdMediaList(idsMedia);
    } catch (error) {
    } finally {
      setIsLoadingMedia(false);
    }
  };

  const getCommentList = async params => {
    try {
      const res = await getCommentListApi(detailRefundRequest?.id, params);

      if (res.status === 200) {
        setCommentList(prev => {
          const newData = res.data;

          if (newData && Array.isArray(newData)) {
            return [...prev, ...newData];
          } else {
            return prev;
          }
        });

        setHasMoreCommentList(res.data?.length >= 10);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    }
  };

  const handleOpenDialogPreview = (item, typePrev) => {
    setTypePrevMedia(typePrev);
    setMediaSelected(() => item);
    setOpenPreviewMediaComment(true);
  };

  const handleDeleteFile = (index: number) => {
    setFiles(prevFiles => prevFiles.filter((_, i) => i !== index));
    setFileUrls(prevUrls => prevUrls.filter((_, i) => i !== index));
  };

  const handleChangeComment = useCallback(e => {
    setCommentText(e.target.value);
  }, []);

  const handleFuncLoad = () => {
    let params = {
      limit: 10,
      max_id: commentList[commentList?.length - 1]?.id
    };
    getCommentList(params);
  };

  const createNewComment = async () => {
    try {
      if ((!files.length && isEmpty(commentText)) || isLoadingMedia) {
        return;
      }
      setIsLoadingComment(true);

      let data;

      if (meInfo?.id === detailRefundRequest?.account?.id) {
        // người mua
        data = {
          media_ids: idMediaList,
          status: commentText,
          visibility: 'public',
          refund_request_id: detailRefundRequest?.id
        };
      } else {
        // người bán
        data = {
          media_ids: idMediaList,
          status: commentText,
          visibility: 'public',
          refund_request_id: detailRefundRequest?.id,
          page_id: detailRefundRequest?.order?.page?.id,
          page_owner_id: detailRefundRequest?.order?.page?.id
        };
      }

      const res = await createCommentRefundApi(data);
      if (res.status === 200) {
        setFileUrls([]);
        setFiles([]);
        setCommentText('');

        setCommentList(prev => [res?.data, ...prev]);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    } finally {
      setIsLoadingComment(false);
    }
  };

  useEffect(() => {
    if (!!files) {
      getIdMediaList(files);
    }
  }, [files]);

  useEffect(() => {
    if (detailRefundRequest?.id) {
      getCommentList({ limit: 10, max_id: null });
    }
  }, [detailRefundRequest?.id]);

  const showImage = data => (
    <CardMedia
      component={'img'}
      onClick={() => handleOpenDialogPreview(data, 'post')}
      src={data?.url}
      sx={{
        objectFit: 'cover',
        height: '100%',
        width: '100%',
        maxHeight: '500px'
      }}
    />
  );

  const showVideo = data => (
    <WatchPlayer
      typeWatch={'watch-selected'}
      video={data}
      style={{
        width: '100%',
        height: '100%',
        borderRadius: '8px'
      }}
      styleVideo={{ maxHeight: '305px' }}
      action={() => handleOpenDialogPreview(data, 'post')}
    />
  );

  return (
    <Box className={classes.wrapBox}>
      <Typography className={classes.title}>Hỗ trợ trực tiếp</Typography>
      {mediaPosts?.length > 0 && (
        <Grid
          container
          alignItems="center"
          justifyContent="center"
          spacing={'5px'}
        >
          <Grid
            item
            xs={12}
            sm={mediaPosts?.length === 1 ? 4 : mediaPosts?.length === 2 ? 6 : 4}
          >
            {determineFileType(mediaPosts?.[0]?.type) === 'img'
              ? showImage(mediaPosts?.[0])
              : showVideo(mediaPosts?.[0])}
          </Grid>
          {mediaPosts?.length >= 2 && (
            <Grid
              container
              item
              xs={12}
              sm={mediaPosts.length > 2 ? 8 : 6}
              spacing={'5px'}
              direction="row"
            >
              <Grid
                item
                xs={mediaPosts?.length >= 3 ? 6 : 12}
                sx={{ height: '100%' }}
              >
                {determineFileType(mediaPosts?.[1]?.type) === 'img'
                  ? showImage(mediaPosts?.[1])
                  : showVideo(mediaPosts?.[1])}
              </Grid>
              {mediaPosts?.length >= 3 && (
                <Grid item xs={6}>
                  <Box
                    className={`${mediaPosts?.length > 3 && classes.imgMore}`}
                    onClick={() =>
                      handleOpenDialogPreview(mediaPosts?.[2], 'post')
                    }
                    sx={{ height: '100%' }}
                  >
                    <CardMedia
                      component={determineFileType(mediaPosts?.[2]?.type)}
                      src={mediaPosts?.[2]?.url}
                      className={`${classes.img}`}
                      sx={{
                        width: '100%'
                      }}
                      controls
                    />
                  </Box>
                </Grid>
              )}
            </Grid>
          )}
        </Grid>
      )}
      <Divider className={classes.divider} />
      <Box>
        <Box className={classes.wrapTypeComment}>
          <AvatarSocial
            type="feed"
            avatarObj={
              isCustomers
                ? meInfo?.avatar_media || meInfo?.avatar_static
                : detailRefundRequest?.order?.page?.avatar_url
            }
            style={{
              width: '40px',
              height: '40px'
            }}
            isPopup
            object={
              isCustomers
                ? meInfo
                : { ...detailRefundRequest?.order?.page, page_categories: [] }
            }
          />
          <Stack gap={1} flex={1}>
            <TextField
              disabled={isLoadingComment}
              fullWidth
              placeholder="Viết thảo luận..."
              size="small"
              value={commentText}
              onChange={handleChangeComment}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  createNewComment();
                }
              }}
              className={classes.typeComment}
              InputProps={{
                endAdornment: (
                  <InputAdornment {...getRootProps()} position="start">
                    <input
                      {...getInputProps()}
                      id="media_ids"
                      name="media_ids"
                    />
                    <IconButton>
                      <CameraAltIcon />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            {fileUrls.length > 0 && (
              <Box className={classes.wrapMediaComment}>
                {fileUrls.map((url, index) => (
                  <Box key={index}>
                    <IconButton
                      sx={{ marginTop: index > 0 ? 1 : 0 }}
                      onClick={() => handleDeleteFile(index)}
                      className={classes.iconDelete}
                      disabled={isLoadingComment}
                    >
                      <ClearIcon />
                    </IconButton>
                    <CardMedia
                      sx={{
                        height: '100%',
                        maxHeight: '280px',
                        width: componentType === 'video' ? '100%' : 'auto',
                        maxWidth: '100%',
                        opacity: isLoadingComment || isLoadingMedia ? 0.3 : 1
                      }}
                      component={componentType}
                      src={url}
                      controls={componentType === 'video'}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </Stack>
        </Box>

        <Box id="comment-refund-infinite" className={classes.wrapCommented}>
          <InfiniteScroll
            dataLength={commentList?.length}
            scrollThreshold={0.8}
            next={handleFuncLoad}
            hasMore={hasMoreCommentList}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 15,
              overflow: 'hidden'
            }}
            loader={
              <Skeleton
                width={'100%'}
                animation="wave"
                height={40}
                sx={{ borderRadius: '8px' }}
                variant="rectangular"
              />
            }
            scrollableTarget="comment-refund-infinite"
          >
            {commentList?.map((comment: any) => (
              <Comment
                handleOpenDialogPreview={handleOpenDialogPreview}
                comment={comment}
              />
            ))}
          </InfiniteScroll>
        </Box>
      </Box>

      {openPreviewMediaComment && (
        <DialogPreviewProduct
          open={openPreviewMediaComment}
          handleClose={() => setOpenPreviewMediaComment(false)}
          productInfo={{
            title: 'Ảnh và video'
          }}
          mediaSelected={mediaSelected}
          listImage={(typePrevMedia === 'post'
            ? mediaPosts
            : mediaSelected
          )?.map(item => ({
            ...item,
            id: item?.id,
            attachment: {
              url: item.url,
              preview_url: item.preview_url,
              type: item.type,
              remote_url: item.remote_url
            }
          }))}
        />
      )}
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </Box>
  );
};

export default DirectSupport;
