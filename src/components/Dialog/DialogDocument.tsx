import * as React from 'react';
import CloseIcon from '@mui/icons-material/Close';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { styled } from '@mui/material/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
const useStyles = makeStyles((theme: Theme) => ({
  icon: {
    fontSize: '20px !important',
    color: '#333 !important'
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: '20px 16px 0px !important',
    overflow: 'unset !important'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
    // justifyContent: 'center'
  },
  '& .MuiPaper-root ': {
    maxWidth: '1200px !important',
    padding: '10px',
    borderRadius: '15px !important',
    overflow: 'unset !important'
  },
  '& .MuiDialogTitle-root': {
    paddingBottom: '0px !important'
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

export default function DialogDocument(props: any) {
  const { open, setOpen, info, typeFile } = props;
  const handleClose = () => {
    setOpen(false);
  };

  const downLoadFile = async url => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const fileName = url.replace(/^.*[\\/]/, '').replace(/\.[^/.]+$/, '');

      const aTag = document.createElement('a');
      const objectURL = URL.createObjectURL(blob);
      aTag.href = objectURL;
      aTag.setAttribute('download', fileName);

      document.body.appendChild(aTag);
      aTag.click();
      document.body.removeChild(aTag);
      URL.revokeObjectURL(objectURL);
    } catch (error) {
      console.log(error);
    }
  };

  function BootstrapDialogTitle(props) {
    const { children, onClose, ...other } = props;
    const classes = useStyles();

    return (
      <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
        {children}
        {onClose ? (
          <IconButton
            aria-label="close"
            onClick={onClose}
            className={classes.icon}
            sx={{ position: 'absolute', right: '8px', top: '8px' }}
          >
            <CloseIcon />
          </IconButton>
        ) : null}
      </DialogTitle>
    );
  }
  const renderFile = React.useCallback(() => {
    if (open && typeFile) {
      return info[typeFile].url.includes('pdf') ? (
        <object
          data={info[typeFile].url}
          width="100%"
          height="500px"
          type="application/pdf"
          title="document"
        ></object>
      ) : info[typeFile].url.includes('ppt') ? (
        <iframe
          src={`https://view.officeapps.live.com/op/embed.aspx?src=${info[typeFile].url}`}
          width="100%"
          height="450px"
          title="document"
          style={{ pointerEvents: 'inherit' }}
        ></iframe>
      ) : (
        <img
          src={info[typeFile].url}
          alt=""
          style={{
            width: '100%',
            height: '500px',
            objectFit: 'contain'
          }}
        />
      );
    }
  }, [open, typeFile]);
  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-video"
      open={open}
      fullWidth
    >
      <BootstrapDialogTitle id="customized-dialog-video" onClose={handleClose}>
        <Typography fontSize={16} fontWeight={500} textAlign="left">
          Xem tài liệu
        </Typography>
      </BootstrapDialogTitle>
      <DialogContent>{renderFile()}</DialogContent>
      <DialogActions>
        <ButtonInherit
          action={() =>
            downLoadFile(
              info[typeFile]?.type === 'image'
                ? info[typeFile]?.preview_url
                : info[typeFile]?.url
            )
          }
          label={
            <>
              <i
                style={{ fontSize: '16px' }}
                className="fa-solid fa-download"
              ></i>{' '}
              Tải xuống
            </>
          }
        />
      </DialogActions>
    </BootstrapDialog>
  );
}
