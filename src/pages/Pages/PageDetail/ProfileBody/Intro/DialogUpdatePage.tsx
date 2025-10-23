import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  DialogActions,
  Divider
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import PageCreateUpdate from 'src/pages/Pages/PageCreateUpdate/PageCreateUpdate';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { useHistory, useRouteMatch } from 'react-router-dom';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialog-paper': {
    maxWidth: 700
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

export default function DialogUpdateInfoPage(props) {
  const history = useHistory();
  const match: any = useRouteMatch();
  const { title, open, handleClose, pageInfo, infoUpdate, buttonUpdate } =
    props;
  const [update, setUpdate] = React.useState<any>(false);
  const [updateUsernameSuccess, setUpdateUsernameSuccess] =
    React.useState<any>(false);
  const [disabled, setDisabled] = React.useState<any>(false);
  const [loadingButton, setLoadingButton] = React.useState<any>(false);
  return (
    <BootstrapDialog
      onClose={() => {
        handleClose();
        if (updateUsernameSuccess) {
          let { key } = match.params;
          history.push(
            key
              ? `/page/${pageInfo?.username}/${key}`
              : `/page/${pageInfo?.username}`
          );
        }
      }}
      open={open}
      fullWidth
      BackdropProps={modalBackdrop}
    >
      <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
        <Typography
          style={{ fontWeight: 'bold', fontSize: 21 }}
          textAlign={'center'}
        >
          {title}
        </Typography>
      </BootstrapDialogTitle>
      <Divider />
      <DialogContent sx={{ padding: '16px 0px !important' }}>
        {updateUsernameSuccess ? (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              margin: '10px 0px'
            }}
          >
            <i
              className="fa-solid fa-circle-check"
              style={{
                fontSize: 36,
                color: buttonColor.backgroundColor
              }}
            ></i>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Tất cả đã xong!
            </Typography>
            <Typography variant="caption" sx={{ fontSize: 16 }}>
              Đã tạo tên người dùng @{pageInfo?.username} cho {pageInfo?.title}
            </Typography>
            <Typography
              variant="caption"
              align="center"
              sx={{
                fontSize: 13,
                margin: '8px 5px 5px 5px',
                lineHeight: 1.2
              }}
            >
              Giờ đây, mọi người sẽ dễ dàng thấy Trang của bạn hơn. Họ có thể
              truy cập vào Trang của bạn và nhắn tin cho Trang của bạn
            </Typography>
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'end'
              }}
            >
              <ButtonInherit
                action={() => {
                  handleClose();
                  if (updateUsernameSuccess) {
                    // let { key } = match.params;
                    // history.push(
                    //   key
                    //     ? `/page/${pageInfo?.username}/${key}`
                    //     : `/page/${pageInfo?.username}`
                    // );
                    history.push(`/page/${pageInfo?.username}`);
                  }
                }}
                color={buttonColor.backgroundColor}
                label={'Xong'}
                loading={loadingButton}
                style={{
                  width: '150px',
                  height: '30px',
                  fontSize: 14,
                  marginTop: '10px',
                  marginRight: '10px'
                }}
              />
            </div>
          </div>
        ) : (
          <React.Fragment>
            <PageCreateUpdate
              pageInfo={pageInfo}
              infoUpdate={infoUpdate.map(el => el.key)}
              buttonUpdate={true}
              update={update}
              setDisabled={setDisabled}
              setLoadingButton={setLoadingButton}
              setUpdateSuccess={setUpdateUsernameSuccess}
            />
          </React.Fragment>
        )}
      </DialogContent>
      {buttonUpdate &&
        (updateUsernameSuccess ? null : (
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
              disabled={!disabled}
              loading={loadingButton}
            />
          </DialogActions>
        ))}
    </BootstrapDialog>
  );
}
