import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@material-ui/core';
import React from 'react';

interface PropType {
  selectedMember: any;
  openDialog: boolean;
  handleCloseDialogSetAdmin: Function;
  handleSetAdmin: Function;
}

function DialogDeleteMember(props: PropType) {
  const {
    selectedMember,
    openDialog,
    handleCloseDialogSetAdmin,
    handleSetAdmin
  } = props;
  return (
    <Dialog
      open={openDialog}
      onClick={() => {
        handleCloseDialogSetAdmin();
      }}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">Chỉ định quản trị viên</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          Bạn có chắc chắn muốn chỉ định thành viên{' '}
          <b>{selectedMember?.name}</b> lên làm quản trị viên không ?
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            handleCloseDialogSetAdmin();
          }}
          color="primary"
        >
          Không
        </Button>
        <Button
          onClick={() => {
            handleSetAdmin(selectedMember?.uuid);
          }}
          color="primary"
          autoFocus
        >
          Có
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DialogDeleteMember;
