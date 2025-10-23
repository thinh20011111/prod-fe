import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Avatar,
  Typography
} from '@mui/material';
import React from 'react';

interface PropType {
  selectedMember: any;
  openDialog: boolean;
  handleCloseDialogDeleteMember: Function;
  handleDeleteMember: Function;
}

function DialogDeleteMember(props: PropType) {
  const {
    selectedMember,
    openDialog,
    handleCloseDialogDeleteMember,
    handleDeleteMember
  } = props;

  return (
    <Dialog
      open={openDialog}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogContent>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            marginBottom: 10
          }}
        >
          <Avatar sx={{ width: 56, height: 56 }} src={selectedMember?.avatar} />
          <Typography style={{ fontSize: '20px', fontWeight: 700 }}>
            {selectedMember?.display_name}
          </Typography>
        </div>
        <div>
          <Typography style={{ fontSize: '17px', color: '#65676B' }}>
            Thêm thành viên <b>{selectedMember?.display_name}</b> vào danh sách
            bị chặn ?
          </Typography>
        </div>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            handleCloseDialogDeleteMember();
          }}
          color="primary"
          sx={{ textTransform: 'none' }}
        >
          <b>Hủy</b>
        </Button>
        <Button
          onClick={() => {
            handleDeleteMember(selectedMember);
          }}
          variant="contained"
          color="primary"
          autoFocus
          sx={{ textTransform: 'none' }}
        >
          <b>Xác nhận</b>
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DialogDeleteMember;
