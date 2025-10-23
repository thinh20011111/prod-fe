import * as React from 'react';import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Grid,
  Theme
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';

import CloseIcon from '@mui/icons-material/Close';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import TextInput from 'src/components/Input/SocialInput/InputText';
import image from 'src/assets/images/group/image.svg';
import { buttonColor, modalBackdrop } from 'src/constants/styles';

import { useDropzone } from 'react-dropzone';
import { scrollStyle } from 'src/constants/styles';

const useStyles = makeStyles((theme: Theme) => ({
  rootGrid: {
    padding: '2px !important',
    margin: '0px !important',
    width: '100% !important'
  },
  wrapAction: {
    width: '100%',
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    position: 'relative'
  },
  buttonArea: {
    position: 'absolute',
    top: 10,
    padding: '0px 10px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10
  },
  iconClose: {
    borderRadius: '50%',
    width: 28,
    height: 28,
    backgroundColor: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  textInput: {
    height: 80,
    padding: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapNoMedia: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: ' center',
    flexDirection: 'column',
    width: '100%',
    margin: '20px 0px'
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    borderBottom: '0',
    ...scrollStyle,
    backgroundColor: '#DADDE1',
    padding: 2,
    maxHeight: 700
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialogTitle-root': {
    borderBottom: '1px solid rgba(0, 0, 0, 0.12)'
  }
}));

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

export default function CustomizedDialogs(props) {
  const { open, handleClose, files, setFiles } = props;
  const classes = useStyles();

  const { getRootProps, getInputProps } = useDropzone({
    accept: 'image/jpeg,image/png,video/*',
    onDrop: (acceptedFiles: any) => {
      let filesState = [...files];
      let fileAccepts = acceptedFiles.map(file =>
        Object.assign(file, {
          preview: URL.createObjectURL(file)
        })
      );

      let newFiles = filesState.concat(fileAccepts);
      setFiles(newFiles);
    }
  });

  const removeFiles = file => {
    const newFiles: any = [...files];
    let index = newFiles.indexOf(file);
    setFiles([...files.slice(0, index), ...files.slice(index + 1)]);
  };

  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
      fullWidth
      maxWidth={files.length <= 1 ? 'sm' : files.length <= 4 ? 'md' : 'lg'}
      BackdropProps={modalBackdrop}
    >
      <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
        <Typography
          style={{ fontWeight: 'bold', fontSize: 20 }}
          textAlign={'center'}
        >
          Chỉnh sửa ảnh/video
        </Typography>
      </BootstrapDialogTitle>

      <DialogContent>
        <Grid className={classes.rootGrid} container spacing={2}>
          {files.length ? (
            files?.map((el: any, index: number) => (
              <Grid
                key={index}
                style={{ padding: 3 }}
                item
                xs={12}
                md={6}
                lg={4}
              >
                <div className={classes.wrapAction}>
                  <div className={classes.buttonArea}>
                    <div>
                      <ButtonInherit
                        // action={() => handleClickEditImage(el, index)}
                        label={
                          <div
                            style={{ display: 'flex', alignItems: 'center' }}
                          >
                            <i className="fas fa-pen fa-sm"></i> &nbsp;
                            <span>Chỉnh sửa</span>
                          </div>
                        }
                        color="#fff"
                      />
                    </div>
                    <div
                      className={classes.iconClose}
                      onClick={() => removeFiles(el)}
                    >
                      <i className="far fa-times"></i>
                    </div>
                  </div>

                  {el?.type?.includes('video') ? (
                    <video
                      width="100%"
                      height="280"
                      src={el.preview}
                      controls
                    />
                  ) : (
                    <div
                      style={{
                        height: 280,
                        backgroundImage: `url(${el.preview})`,
                        backgroundSize: 'cover',
                        borderRadius: '10px 10px 0px 0px',
                        backgroundRepeat: 'no-repeat'
                      }}
                    ></div>
                  )}
                  <div className={classes.textInput}>
                    <TextInput style={{ height: 83 }} placeholder="Chú thích" />
                  </div>
                </div>
              </Grid>
            ))
          ) : (
            <div className={classes.wrapNoMedia}>
              <img
                src={image}
                style={{ width: 112, height: 112 }}
                alt="video"
              />
              <Typography
                style={{ color: '#65676b', fontSize: 17, fontWeight: 500 }}
              >
                Thêm ảnh/video để bắt đầu
              </Typography>
            </div>
          )}
        </Grid>
      </DialogContent>

      <DialogActions>
        <ButtonInherit
          label={
            <div
              {...getRootProps({ className: 'dropzone' })}
              style={{ display: 'flex', alignItems: 'center' }}
            >
              <i className="fas fa-file-plus fa-sm"></i> &nbsp;
              <span>Thêm ảnh/video</span>
              <input {...getInputProps()} />
            </div>
          }
        />
        <ButtonInherit
          action={handleClose}
          color={buttonColor.backgroundColor}
          label="Xong"
        />
      </DialogActions>
    </BootstrapDialog>
  );
}
