import * as React from 'react';
import Dialog from '@mui/material/Dialog';
import {
  Button,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@mui/material';

function DialogSettingsBlockAlert(props) {
  const {
    openDialogBottomSettingAlert,
    removeObjectBlock,
    updateDataBlock,
    setOpenDialogBottomSettingAlert,
    setLoadingBlock,
    itemSelected
  } = props;
  const handleRemoveBlock = async (userId: string) => {
    let response = await removeObjectBlock('block_messages', userId);
    if (response.status === 200) {
      updateDataBlock('block_messages');
    }
  };
  const handleClose = () => {
    handleRemoveBlock(itemSelected);
    setOpenDialogBottomSettingAlert(false);
    setLoadingBlock(false);
  };
  return (
    <Dialog
      open={openDialogBottomSettingAlert}
      onClose={handleClose}
      sx={{
        height: '500px',
        width: '700px',
        margin: 'auto'
      }}
    >
      <DialogTitle id="alert-dialog-title" sx={{ textAlign: 'center' }}>
        {'Bạn có muốn bỏ chặn tin nhắn của người dùng này?'}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          Hành động bỏ chặn tin nhắn người dùng sẽ đồng thời bỏ chặn người dùng.
          Bạn có xác nhận bỏ chặn không?
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Xác nhận</Button>
        <Button onClick={handleClose} autoFocus>
          Huỷ
        </Button>
      </DialogActions>
    </Dialog>
  );
}
export default DialogSettingsBlockAlert;
