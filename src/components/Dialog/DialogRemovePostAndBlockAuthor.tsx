import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Divider,
  ListItem,
  ListItemText,
  Theme,
  Checkbox
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { modalBackdrop } from 'src/constants/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { blockAndRemovePostGroup } from 'src/apis/socialGroup';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 0px 0px 15px',
    backgroundColor: '#fff',
    marginBottom: 10,
    // borderRadius: 10,
    width: '100%',
    border: '1px solid rgba(0,0,0,0.10)',
    boxShadow: '0 1px 2px rgb(0 0 0 / 20%) !important',
    marginTop: 10,
    minWidth: 550
  },
  listItem: {
    '&.MuiListItemButton-root': {
      cursor: 'text',
      '&:hover': {
        backgroundColor: '#fff'
      },
      '&:focus': {
        backgroundColor: '#fff'
      },
      '&.Mui-focusVisible': {
        '&:focus': {
          backgroundColor: '#fff'
        }
      }
    }
  },
  list: {
    '&.MuiListItem-root': {
      display: 'flex !important',
      padding: '0px 12px 4px 0px'
    }
  },
  firstListItem: {
    marginLeft: 15,
    '&.MuiListItemText-root': {
      fontWeight: 'bold'
    }
  }
}));
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialog-paper': {
    maxWidth: 550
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

export default function DialogConfirmChangePassword(props) {
  const classes = useStyles();
  const { open, handleClose, targetAccount, targetPost } = props;

  const [checked, setChecked] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };
  const handleBlockAndRemovePost = async () => {
    let response = await blockAndRemovePostGroup(targetPost?.group?.id, {
      status_id: targetPost?.id,
      delete_recent_activity: checked,
      delete_account: true
    });
    if (response.status === 200) {
      handleClose();
    }
  };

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
          onClose={() => {
            // handleChangePassword(dataPassword, true);
            handleClose();
          }}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            Gỡ bài viết và chặn tác giả
          </Typography>
        </BootstrapDialogTitle>
        <Divider />
        <DialogContent sx={{ padding: '0px 0px 4px 0px !important' }}>
          <div
            style={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'center',
              flexDirection: 'column',
              marginTop: 10
            }}
          >
            <AvatarSocial
              type="feed"
              avatarObj={targetAccount.avatar_media}
              style={{ width: 60, height: 60, marginRight: '15px' }}
            ></AvatarSocial>
            <Typography style={{ fontSize: 20, fontWeight: 700 }}>
              {targetAccount?.display_name}
            </Typography>
            <Typography>
              Bạn đang xóa bài viết của {targetAccount?.display_name} và chặn họ
              khỏi nhóm.
            </Typography>
          </div>
          <div
            style={{
              width: '100%',
              display: 'flex',

              flexDirection: 'column',

              margin: '20px 0px 10px 0px',
              paddingLeft: '15px',
              paddingRight: '10px'
            }}
          >
            <Typography style={{ fontSize: 16, fontWeight: 600 }}>
              Lựa chọn khác
            </Typography>
            <Typography>Bạn có muốn thực hiện thêm hành động không?</Typography>

            <div>
              <ListItem className={classes.list}>
                <i
                  className="fa-regular fa-trash-can"
                  style={{
                    fontSize: 20,

                    backgroundColor: '#d8dadf',
                    padding: 10,
                    borderRadius: '50%'
                  }}
                ></i>

                <ListItemText
                  className={classes.firstListItem}
                  primary={
                    <>
                      <Typography
                        style={{
                          fontSize: 15,

                          fontWeight: 600
                        }}
                      >
                        Xóa hoạt động gần đây
                      </Typography>
                      <Typography
                        style={{
                          fontSize: 13,
                          color: '#808080',
                          fontWeight: 400
                        }}
                      >
                        Xóa bài viết, bình luận, tin, cuộc thăm dò ý kiến và lời
                        mời làm thành viên đang chờ phê duyệt của{' '}
                        {targetAccount?.display_name} trong 7 ngày qua trong
                        nhóm.
                      </Typography>
                    </>
                  }
                />
                <Checkbox
                  checked={checked}
                  onChange={handleChange}
                  inputProps={{ 'aria-label': 'controlled' }}
                />
              </ListItem>
            </div>

            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'end',
                marginTop: '10px'
              }}
            >
              <ButtonInherit
                style={{ backgroundColor: '#1a6ed8', color: '#fff' }}
                label="Đồng ý"
                action={() => {
                  handleBlockAndRemovePost();
                }}
              />
              <ButtonInherit label="Hủy" action={() => handleClose()} />
            </div>
          </div>
        </DialogContent>
      </BootstrapDialog>
      {/* <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      /> */}
    </div>
  );
}
