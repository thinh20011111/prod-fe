import CloseIcon from '@mui/icons-material/Close';import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Skeleton,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import * as React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import {
  buttonColor,
  buttonStyle,
  modalBackdrop,
  scrollStyleNotrack
} from 'src/constants/styles';
import { getListMyPageReq } from 'src/store/action/socialPageAction';
import AvatarSocial from '../ProfileCardImage/AvatarSocial';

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
  const {
    title,
    text,
    open,
    handleClose,
    action,
    labelButton,
    colorButton,
    loading,
    contentDialog,
    alignText,
    hiddenButton,
    styleDialogContent,
    maxWidth,
    typeConfirm,
    notCancel,
    pagesAdmin
  } = props;
  const dispatch = useDispatch();
  const hasMore = useSelector((state: any) => state.pageReducer.hasMore);

  const loadActivity = maxId => {
    dispatch(
      getListMyPageReq({
        max_id: maxId,
        limit: 10
      })
    );
  };

  const funcLoad = () => {
    let pageLast = [...pagesAdmin].pop();
    let maxId = pageLast?.id;
    loadActivity(maxId);
  };

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        maxWidth={maxWidth ?? undefined}
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 20 }}
            textAlign={alignText ?? 'start'}
          >
            {title}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent style={{ ...styleDialogContent }}>
          <Typography style={{ fontSize: 15 }}>{text}</Typography>
          <InfiniteScroll
            dataLength={pagesAdmin.length ?? 0}
            next={funcLoad}
            hasMore={hasMore}
            loader={
              <>
                <List>
                  {Array.from(Array(3)).map((el: any, index) => (
                    <ListItem key={index}>
                      <div style={{ position: 'relative' }}>
                        <Skeleton
                          variant="circular"
                          height="40px"
                          width="40px"
                        />
                      </div>
                      &nbsp;&ensp;
                      <Skeleton width="300px" />
                    </ListItem>
                  ))}
                </List>
              </>
            }
            scrollThreshold={0.8}
            height="500px"
            style={scrollStyleNotrack as React.CSSProperties}
          >
            {pagesAdmin && (
              <List>
                {pagesAdmin.map((el: any) => (
                  <ListItem
                    key={el.id}
                    disablePadding
                    disableGutters
                    onClick={el.action && el.action}
                  >
                    <ListItemButton>
                      <div style={{ position: 'relative' }}>
                        <AvatarSocial
                          type="feed"
                          style={{ width: 40, height: 40 }}
                          src={el.avatar_icon}
                        />
                      </div>
                      &nbsp;&ensp;
                      <ListItemText primary={el.label} />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            )}
          </InfiniteScroll>
        </DialogContent>
        {!hiddenButton && (
          <DialogActions>
            <Button
              onClick={handleClose}
              style={{
                ...buttonStyle,
                textTransform: 'none'
              }}
            >
              {notCancel ? null : 'Hủy'}
            </Button>

            <ButtonInherit
              action={() => {
                if (typeConfirm !== 'market') {
                  handleClose();
                }
                action();
              }}
              color={colorButton || buttonColor.backgroundColor}
              style={{ fontSize: '14px' }}
              label={labelButton ? labelButton : 'Xóa'}
              loading={loading}
            />
          </DialogActions>
        )}
      </BootstrapDialog>
    </div>
  );
}
