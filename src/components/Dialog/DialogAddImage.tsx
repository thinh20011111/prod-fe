import CloseIcon from '@mui/icons-material/Close';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  styled,
  useTheme
} from '@mui/material';
import React from 'react';
import { useDropzone } from 'react-dropzone';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import ButtonInherit from '../Button/ButtonInherit';
import AvatarBanner from './DialogEditProfile/AvatarBanner';
import DialogLayoutProfile from './DialogEditProfile/DialogLayoutProfile';
import { useSelector } from 'react-redux';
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
            right: 12,
            top: 12,
            height: 36,
            width: 36,
            color: theme => theme.palette.grey[500],
            backgroundColor: '#e5e5e5'
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

const DialogAddImage = props => {
  const { title, open, handleClose, type } = props;
  const [files, setFiles] = React.useState<any>([]);
  const [openAvatarEdit, setOpenAvatarEdit] = React.useState(false);
  const [openAvatarFrame, setOpenAvatarFrame] = React.useState(false);
  const theme = useTheme();
  const { getRootProps, getInputProps } = useDropzone({
    accept: 'image/jpeg,image/png',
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
  const optionAddAvatar = [
    {
      id: 1,
      key: 'image',
      icon: 'fa-solid fa-plus',
      label: 'Tải ảnh lên',
      style: {
        backgroundColor: theme.palette.mode === 'light' ? '#e7f3f5' : '#263951',
        color: buttonColor.backgroundColor
      },
      action: {}
    },
    {
      id: 2,
      key: 'frame',
      icon: 'fa-solid fa-frame',
      label: 'Thêm khung',
      style: {
        backgroundColor: 'button.primary.background',
        color: 'text.primary'
      }
    }
  ];
  React.useEffect(() => {
    if (files.length > 0 && !openAvatarFrame) {
      setOpenAvatarEdit(true);
    }
  }, [JSON.stringify(files)]);
  const renderContentAction = () => {
    return optionAddAvatar.map((item: any, index) => (
      <div
        key={index}
        style={{
          width: '100%',
          margin: '5px 0px',
          overflow: 'hidden'
        }}
      >
        {item.key === 'image' ? (
          <ButtonInherit
            label={
              <div
                {...getRootProps({ className: 'dropzone' })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                <i className={item.icon}></i>
                <Typography style={{ fontWeight: '600' }}>
                  {item.label}
                </Typography>
                <input {...getInputProps()} />
              </div>
            }
            style={item.style}
            fullWidth={true}
          />
        ) : (
          <ButtonInherit
            label={
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                <i className={item.icon}></i>
                <Typography style={{ fontWeight: '600' }}>
                  {item.label}
                </Typography>
              </div>
            }
            style={item.style}
            fullWidth={true}
            action={() => setOpenAvatarFrame(true)}
          />
        )}
      </div>
    ));
  };
  return (
    <>
      <BootstrapDialog
        onClose={() => {
          handleClose();
        }}
        aria-labelledby="customized-dialog-title"
        open={open}
        BackdropProps={modalBackdrop}
        maxWidth={'sm'}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={() => {
            handleClose();
          }}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            {title}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers sx={{ width: '600px' }}>
          {renderContentAction()}
        </DialogContent>
      </BootstrapDialog>
      {openAvatarEdit && (
        <DialogLayoutProfile
          open={openAvatarEdit}
          handleClose={() => {
            setOpenAvatarEdit(false);
            setFiles([]);
            handleClose();
          }}
          title="Cập nhật ảnh đại diện"
          files={files}
          type="avatar"
          children={
            <AvatarBanner
              typeInfo="image-avatar"
              type="avatar"
              files={files}
              setFiles={setFiles}
              styleBox={{ padding: '0px 10px' }}
            />
          }
        />
      )}
      {openAvatarFrame && (
        <DialogLayoutProfile
          open={openAvatarFrame}
          handleClose={() => {
            setOpenAvatarFrame(false);
            setFiles([]);
            handleClose();
          }}
          title="Thêm khung vào ảnh đại diện"
          keyTab="frames"
          files={files}
          type="avatar"
          children={
            <AvatarBanner
              typeInfo="frame"
              type="avatar"
              files={files}
              setFiles={setFiles}
            />
          }
        />
      )}
    </>
  );
};
export default DialogAddImage;
