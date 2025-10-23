import * as React from 'react';import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  DialogActions
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { useHistory, useRouteMatch } from 'react-router-dom';
import GrowCreateUpdate from 'src/pages/Grows/GrowCreateUpdate/GrowCreateUpdate';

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
            right: 13,
            top: 13,
            color: '#606770',
            backgroundColor: '#e4e6eb',
            padding: '5px'
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

export default function DialogUpdateGrow(props) {
  const { title, open, handleClose, infoUpdate, buttonUpdate, growInfo } =
    props;
  const [update, setUpdate] = React.useState<any>(false);
  const [loadingButton, setLoadingButton] = React.useState<any>(false);
  React.useEffect(() => {
    if (update) handleClose();
  }, [update]);
  return (
    <div>
      <BootstrapDialog
        onClose={() => {
          handleClose();
        }}
        open={open}
        fullWidth
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            {title}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <React.Fragment>
            <GrowCreateUpdate
              infoUpdate={infoUpdate}
              updateGrow={update}
              setLoadingButton={setLoadingButton}
              setUpdateGrow={setUpdate}
              idUpdate={growInfo?.id}
            />
          </React.Fragment>
        </DialogContent>
        {buttonUpdate && (
          <DialogActions>
            <ButtonInherit
              action={handleClose}
              style={{ textTransform: 'none' }}
              label="Hủy"
            ></ButtonInherit>
            <ButtonInherit
              action={() => {
                setUpdate(true);
              }}
              color={buttonColor.backgroundColor}
              label={'Cập nhật'}
              loading={loadingButton}
            />
          </DialogActions>
        )}
      </BootstrapDialog>
    </div>
  );
}
