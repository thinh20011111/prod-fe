import { LoadingButton, TabContext, TabList, TabPanel } from '@mui/lab';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  Tab,
  Tabs,
  TextField,
  TextareaAutosize,
  Typography
} from '@mui/material';
import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import LocalMoviesIcon from '@mui/icons-material/LocalMovies';
import { makeStyles, useTheme } from '@mui/styles';
import DeleteIcon from '@mui/icons-material/Delete';
import { createPlayList, updatePlaylist } from 'src/apis/socialPages.api';
import { buttonColor } from 'src/constants/styles';
import CloseIcon from '@mui/icons-material/Close';
const useStyles = makeStyles({
  dropzone: {
    position: 'relative',
    height: '270px',
    border: '2px dashed #ccc',
    textAlign: 'center',
    cursor: 'pointer'
  },
  btnAddVideo: {
    '&:hover': {
      backgroundColor: `${buttonColor.backgroundColor} !important`
    },
    '& .MuiLoadingButton-loadingIndicator': {
      color: '#FFF !important'
    }
  },
  btnCancel: {
    '&:hover': {
      backgroundColor: `${buttonColor.inheritBackground} !important`
    }
  },
  icon: {
    '&:hover': {
      backgroundColor: '#eaeaea !important'
    }
  },
  textara: {
    '&:focus': {
      outline: 'none',
      border: validate =>
        validate?.description ? '2px #d10606 solid' : '2px #C4C4C4 solid'
    },
    border: '1px solid #C4C4C4',
    width: '100%',
    borderRadius: '8px',
    padding: '5px',
    fontFamily: 'Segoe UI,Tahoma,Geneva,Verdana,sans-serif',
    borderColor: validate => (validate?.description ? '#d10606' : '#C4C4C4')
  }
});
export default function DialogPlaylist(props) {
  const {
    openDialogPlaylist,
    setOpenDialogPlaylist,
    pageInfo,
    setDataPlaylist,
    type,
    dataDetail,
    setDataDetail
  } = props;

  const [files, setFiles] = React.useState<any>([]);
  const [numberCharacter, setNumberCharacter] = React.useState<number>(0);
  const [loadingSubmit, setLoadingSubmit] = React.useState<any>(false);
  const [inputs, setInputs] = React.useState<any>({
    title: '',
    description: '',
    banner_url: '',
    avatar_url: ''
  });
  const [validate, setValidate] = React.useState<any>({
    title: '',
    description: '',
    banner_url: '',
    avatar_url: ''
  });
  const [isValidForm, setIsValidForm] = React.useState<any>(false)
  const classes = useStyles(validate);
  const theme = useTheme();
  React.useEffect(() => {
    if (type === 'update' && dataDetail) {
      setInputs({
        title: dataDetail?.title,
        description: dataDetail?.description,
        banner_url: ''
      });
    }
  }, [dataDetail, type]);
  React.useEffect(() => {
    if (type === 'update') {
      setFiles(['']);
    }
  }, [type]);

  React.useEffect(() => {
    function hasNonEmptyValue(obj) {
      for (let key in obj) {
        if (obj.hasOwnProperty(key) && obj[key] !== '') {
          return true; // Return true if any key has a value that is not an empty string
        }
      }
      return false; // Return false if all values are empty strings
    }
    if (hasNonEmptyValue(validate)) {
      setIsValidForm(true)
    }else{
      setIsValidForm(false)
    }
  },[validate])

  const handleClose = () => {
    setOpenDialogPlaylist(false);
  };

  const handleDrop = e => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter((file: any) =>
      file.type.startsWith('image/')
    );

    setFiles(prevFiles => [...prevFiles, ...files]);
    setInputs(prev => ({
      ...prev,
      banner_url: files[0]
    }));
  };

  const handleDragOver = e => {
    e.preventDefault();
  };

  const handleDragEnter = e => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = e => {
    e.preventDefault();
    e.stopPropagation();
  };
  const handleFileChange = e => {
    const files = Array.from(e.target.files).filter((file: any) =>
      file.type.startsWith('image/')
    );

    files && files.length > 0
      ? setValidate(prev => ({ ...prev, banner_url: '' }))
      : setValidate(prev => ({ ...prev, banner_url: 'Bạn phải thêm ảnh bìa' }));

    setFiles(prevFiles => [...prevFiles, ...files]);
    setInputs(prev => ({
      ...prev,
      banner_url: files[0]
    }));
  };
  const MAX_CHARACTER_LIMIT = 50;
  const handleOnchange = e => {
    const { name, value } = e.target;
    if (name === 'title') {
      setNumberCharacter(value.length);
      if(value.trim() === ''){
        setValidate((prev: any) => {
          return {
            ...prev,
            title: 'Bạn phải nhập tiêu đề'
          };
        });
      }else{
        setValidate(prev => ({
              ...prev,
              title: ''
        }));
      }
    }
    if (name === 'description'){
      if(value.trim() === ''){
        setValidate((prev: any) => {
          return {
            ...prev,
            description: 'Bạn phải nhập Mô tả'
          };
        });
      }else{
        setValidate(prev => ({
              ...prev,
              description: ''
        }));
      }
    }
    if (value.length > MAX_CHARACTER_LIMIT && name === 'title') {
      return; // Không cập nhật trạng thái nếu vượt quá giới hạn ký tự
    }

    setInputs(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    try {
      if (
        inputs.title !== '' &&
        inputs.description !== '' &&
        inputs.banner_url !== ''
      ) {
        let data = new FormData();
        data.append('title', inputs.title);
        data.append('description', inputs.description);
        data.append('banner', inputs.banner_url);

        setLoadingSubmit(true);
        let response = await createPlayList(pageInfo.id, data);

        if (response.status === 200) {
          setLoadingSubmit(false);
          setInputs({
            title: '',
            description: '',
            banner_url: '',
            avatar_url: ''
          });
          setFiles([]);
          setDataPlaylist(prev => [...prev, response.data]);
          handleClose();
        } else {
          setLoadingSubmit(false);
          handleClose();
        }
      } else {
        setValidate((prev: any) => {
          return {
            ...prev,
            title: inputs.title !== '' ? '' : 'Bạn phải nhập tiêu đề',
            description: inputs.description !== '' ? '' : 'Bạn phải nhập Mô tả',
            banner_url: inputs.banner_url !== '' ? '' : 'Bạn phải thêm ảnh bìa'
          };
        });
      }
    } catch (error) {
      setLoadingSubmit(false);
    }
  };

  const handleUpdatePlaylist = async () => {
    try{
      if (
        inputs.title !== '' &&
        inputs.description !== '' 
      ){
        let data = new FormData();
        data.append('title', inputs.title);
        data.append('description', inputs.description);
        data.append('banner', inputs.banner_url);
        if (dataDetail.id) {
          setLoadingSubmit(true);
          let response = await updatePlaylist(pageInfo.id, dataDetail.id, data);
    
          if (response.status === 200) {
            setLoadingSubmit(false);
    
            handleClose();
            setDataDetail(response.data);
            setDataPlaylist(prev =>
              prev.map(e => {
            if (e.id === response.data.id) {
                  return response.data;
                } else {
                  return e;
                }
              })
            );
          } else {
            handleClose();
            setLoadingSubmit(false);
          }
        }
      }else {
        setValidate((prev: any) => {
          return {
            ...prev,
            title: inputs.title !== '' ? '' : 'Bạn phải nhập tiêu đề',
            description: inputs.description !== '' ? '' : 'Bạn phải nhập Mô tả',
            banner_url: inputs.banner_url !== '' ? '' : 'Bạn phải thêm ảnh bìa'
          };
        });
      }
     
    }catch (error) {
      setLoadingSubmit(false);
    }
  };
  const handleTextClick = () => {
    const fileInput: any = document.getElementById('fileInput');
    fileInput.click();
  };
  return (
    <div>
      <Dialog
        open={openDialogPlaylist}
        onClose={handleClose}
        maxWidth="800px"
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <DialogTitle
              id="alert-dialog-title"
              sx={{
                fontSize: 22,
                fontWeight: 'bold'
              }}
            >
            {type === 'update' ? 'Cập nhật chương trình phát' : 'Chương trình phát mới'}
            </DialogTitle>
            <IconButton aria-label="" onClick={handleClose}>
              <CloseIcon sx={{ fontSize: '24px' }} />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ width: '100%', typography: 'body1' }}>
            <Box sx={{ width: '50vw' }}>
              <Typography variant="subtitle1" gutterBottom>
                Tiêu đề *
              </Typography>
              <TextField
                fullWidth
                id="fullWidth"
                name="title"
                value={inputs.title}
                error={validate.title !== '' ? true : false}
                helperText={validate.title}
                placeholder="Viết tiêu đề"
                inputProps={{ maxLength: MAX_CHARACTER_LIMIT }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ marginRight: 1 }}>
                      {numberCharacter}/50
                    </InputAdornment>
                  )
                }}
                onChange={handleOnchange}
              />
              <Box>
                <Typography
                  variant="subtitle1"
                  gutterBottom
                  sx={{ marginTop: '10px' }}
                >
                  Mô tả *
                </Typography>
                <TextareaAutosize
                  placeholder="Mô tả nội dung chương trình phát"
                  name="description"
                  onChange={handleOnchange}
                  minRows={4}
                  value={inputs.description}
                  className={classes.textara}
                  style={{
                    color: theme.palette.mode === 'dark' ? '#fff' : '#000',
                    background: theme.palette.mode === 'dark' ? '#383838' : null
                  }}
                />
                {validate.description && (
                  <div style={{ color: '#f44336', fontSize: '0.8rem' }}>
                    {validate.description}
                  </div>
                )}
              </Box>

              <Box>
                <div>
                  <Typography
                    variant="subtitle1"
                    gutterBottom
                    sx={{ marginTop: '10px' }}
                  >
                    Ảnh bìa *
                  </Typography>
                  <div
                    className={classes.dropzone}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    style={{
                      border: validate?.banner_url
                        ? '2px #d10606 dashed'
                        : '2px #ccc dashed'
                    }}
                  >
                    {files?.length > 0 ? (
                      <>
                        <IconButton
                          className={classes.icon}
                          onClick={() => {
                            setFiles([]);
                            setValidate((prev: any) => {
                              return {
                                ...prev,
                                banner_url: inputs.banner_url !== '' ? '' : 'Bạn phải thêm ảnh bìa'
                              };
                            });
                            setInputs(prev => ({
                              ...prev,
                              banner_url: ''
                            }));
                          }}
                          sx={{
                            zIndex: 1000,
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            width: 32,
                            height: 32,
                            backgroundColor: '#eaeaea',
                            border: '1px solid rgba(0,0,0,0.12)'
                          }}
                        >
                          <i
                            className="far fa-times"
                            style={{ color: '#050505' }}
                          ></i>
                        </IconButton>
                        {files?.map((file, index) => (
                          <Box key={index}>
                            <Paper sx={{ height: '270px' }}>
                              <img
                                src={
                                  file
                                    ? URL.createObjectURL(file)
                                    : dataDetail?.banner_url
                                }
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  pointerEvents: 'none'
                                }}
                                alt=""
                              />
                            </Paper>
                          </Box>
                        ))}
                      </>
                    ) : (
                      <>
                        <input
                          type="file"
                          id="fileInput"
                          accept="image/jpeg, image/png"
                          onChange={handleFileChange}
                          style={{
                            width: '100%',
                            height: '100%',
                            opacity: 0,
                            zIndex: 100
                          }}
                        />
                        <Typography
                          style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            fontSize: 13,
                            zIndex: 1
                          }}
                          onClick={handleTextClick}
                        >
                          Kéo và thả để tải lên hoặc <br />
                          <Typography
                            variant="subtitle1"
                            gutterBottom
                            sx={{ color: '#075DAA', fontSize: 13 }}
                          >
                            Chọn file trên thiết bị của bạn
                          </Typography>
                        </Typography>

                        {validate.banner_url && (
                          <Typography
                            variant="subtitle1"
                            gutterBottom
                            sx={{
                              color: '#f44336',
                              fontSize: '0.8rem',
                              textAlign: 'start',
                              marginTop: '5px'
                            }}
                          >
                            {validate.banner_url}
                          </Typography>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'end',
              width: '100%',
              marginTop: '20px'
            }}
          >
            <Button
              onClick={handleClose}
              sx={{
                background: buttonColor.inheritBackground,
                color: buttonColor.inheritText,
                marginRight: 1
              }}
              className={classes.btnCancel}
            >
              Hủy
            </Button>

            {type === 'update' ? (
              <Button
                onClick={handleUpdatePlaylist}
                sx={{
                  background: buttonColor.backgroundColor,
                  color: '#fff',
                  marginRight: 2
                }}
                className={classes.btnAddVideo}
                disabled={isValidForm}
              >
                Cập nhật
              </Button>
            ) : (
              <LoadingButton
                loading={loadingSubmit}
                variant="outlined"
                onClick={handleSubmit}
                sx={{
                  background: buttonColor.backgroundColor,
                  color: '#fff',
                  marginRight: 2
                }}
                className={classes.btnAddVideo}
              >
                Đăng
              </LoadingButton>
            )}
          </Box>
        </DialogActions>
      </Dialog>
    </div>
  );
}
