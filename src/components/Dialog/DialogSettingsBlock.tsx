import AddIcon from '@mui/icons-material/Add';
import ClearIcon from '@mui/icons-material/Clear';
import { Box, Theme } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeObjectBlock } from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import { blockerUser, unBlockerUser } from 'src/store/action/socialChatAction';
import AvatarSocial from '../ProfileCardImage/AvatarSocial';
export interface SimpleDialogProps {
  open: boolean;
  selectedValue: string;
  onClose: (value: string) => void;
}
const useStyles = makeStyles((theme: Theme) => ({
  TypographyRoot: {
    '&.MuiTypography-root': {
      fontSize: 20,
      fontWeight: 700
    }
  },
  listItem: {
    '&.MuiListItem-root': {
      paddingTop: 0,
      paddingBottom: 0
    }
  },
  listTypography: {
    '&.MuiListItemText-root': {
      paddingTop: 0,
      paddingBottom: 0,
      marginTop: '0 !important',
      marginBottom: '0 !important'
    }
  }
}));

interface Props {
  onClose: any;
  open: boolean;
  item: any;
  handleClickOpenDialogBlock: any;
  listBlock: any;
  updateDataBlock: any;
}

function DialogSettingsBlock(props: Props) {
  const {
    onClose,
    open,
    item,
    handleClickOpenDialogBlock,
    listBlock,
    updateDataBlock
  } = props;
  const [openDialogBottom, setOpenDialogBottom] = React.useState(false);
  const [loadingBlock, setLoadingBlock] = React.useState(false);
  const [itemSelected, setItemSelected] = React.useState('');
  const theme: any = useTheme();
  const classes = useStyles();

  const listConversations = useSelector(
    (state: any) => state.socialChatReducer.listConversations
  );
  const dispatch = useDispatch();
  const handleClose = () => {
    onClose();
  };
  React.useEffect(() => {
    setOpenDialogBottom(false);
  }, []);
  const handleListItemClick = (value: string) => {
    onClose(value);
  };
  const handleRemoveBlock = async (type: any, data: any) => {
    let userId;
    if (type === 'block_invitation_events') {
      userId = data?.id;
    } else if (type === 'block_pages') {
      userId = data?.page?.id;
    } else {
      userId = data?.target_account?.id;
    }

    setLoadingBlock(true);
    let response = await removeObjectBlock(type, userId);
    if (response.status === 200) {
      updateDataBlock(type);
      setLoadingBlock(false);

      if (type === 'block_messages' || type === 'blocks') {
        listConversations.forEach(el => {
          if (el.userId === userId) {
            if (el.blocker) {
              dispatch(unBlockerUser(el._id));
            } else {
              dispatch(blockerUser(el._id));
            }
          }
        });
      }
    }
  };

  return (
    <Dialog BackdropProps={modalBackdrop} onClose={handleClose} open={open}>
      <List
        sx={{
          position: 'relative',
          display: 'flex',
          flex: 10,
          padding: 0,
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <DialogTitle style={{ flex: 9, textAlign: 'center', width: '100%' }}>
          <Typography className={classes.TypographyRoot}>
            {item.title}
          </Typography>
        </DialogTitle>
        <Box sx={{ position: 'absolute', right: '15px' }}>
          <Avatar sx={{ width: 36, height: 36 }}>
            <ClearIcon
              sx={{ cursor: 'pointer' }}
              onClick={() => {
                handleListItemClick('addAccount');
                setOpenDialogBottom(false);
              }}
            />
          </Avatar>
        </Box>
      </List>
      <Divider />
      <Typography sx={{ fontSize: 14, padding: '12px 20px 20px' }}>
        {item.content}
      </Typography>
      <List sx={{ pt: 0, pb: '16px' }}>
        <ListItem
          autoFocus
          button
          onClick={() => {
            handleClickOpenDialogBlock();
            handleClose();
          }}
        >
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: buttonColor.backgroundColor }}>
              <AddIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <Typography
                style={{
                  fontSize: 17,
                  fontWeight: 600,
                  color: buttonColor.backgroundColor
                }}
              >
                Thêm vào danh sách chặn
              </Typography>
            }
          />
        </ListItem>
        {openDialogBottom === false &&
        listBlock?.meta?.total &&
        listBlock?.meta?.total > 0 ? (
          <ListItem
            className={classes.listItem}
            button
            onClick={() => {
              setOpenDialogBottom(true);
              setLoadingBlock(false);
            }}
          >
            <ListItemAvatar>
              <Avatar>
                <i
                  style={{
                    color: theme.palette.mode === 'dark' ? '#b8b8b8' : '#65676b'
                  }}
                  className="fa-solid fa-user-lock"
                ></i>
              </Avatar>
            </ListItemAvatar>
            <ListItem sx={{ display: 'block', paddingLeft: 0 }}>
              <ListItemText
                primary={
                  <Typography style={{ fontSize: 17, fontWeight: 600 }}>
                    Xem danh sách chặn của bạn
                  </Typography>
                }
              />
              <Typography style={{ fontSize: 14 }}>
                Bạn đã chặn {listBlock?.meta?.total}{' '}
                {item.id === 'block_pages' ? `trang` : `người`}
              </Typography>
            </ListItem>
          </ListItem>
        ) : null}
        {openDialogBottom &&
          listBlock.data?.length > 0 &&
          listBlock.data?.map((el: any, index) => (
            <ListItem
              key={el.id}
              style={{ paddingTop: '0px!important', paddingBottom: 0 }}
            >
              <ListItemAvatar>
                <AvatarSocial
                  type="feed"
                  avatarObj={
                    item.id === 'block_pages'
                      ? el?.page?.avatar_media
                      : el?.target_account?.avatar_media
                  }
                  style={{ width: 40, height: 40 }}
                />
              </ListItemAvatar>
              <ListItem
                style={{
                  paddingTop: '0 !important',
                  paddingBottom: '0!important'
                }}
                className={classes.listTypography}
              >
                <Typography style={{ fontWeight: 500 }}>
                  {item.id === 'block_pages'
                    ? el?.page?.title
                    : el?.target_account?.display_name}
                </Typography>
              </ListItem>
              <ButtonInherit
                style={{ width: 105 }}
                label="Bỏ chặn"
                action={() => {
                  handleRemoveBlock(item.id, el);
                  setLoadingBlock(true);
                  setItemSelected(el.id);
                }}
                loading={loadingBlock && itemSelected === el.id ? true : false}
                disabled={loadingBlock}
              />
            </ListItem>
          ))}
      </List>
    </Dialog>
  );
}
export default DialogSettingsBlock;
