/* eslint-disable no-console */ import * as React from 'react';import {
  Dialog,
  DialogContent,
  Divider,
  ListItem,
  ListItemText,
  Typography,
  ListItemAvatar,
  Popover,
  Box,
  IconButton,
  TextField,
  DialogTitle
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

import { makeStyles } from '@mui/styles';
import { useDispatch, useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import { PATHS } from 'src/constants/paths';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import ButtonInherit from 'src/components/Button/ButtonInherit';

import { getRoomRoles } from 'src/apis/socialChat.apis';
// import { selectedUserBoxChat } from 'src/store/action/socialChatAction';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { urlRocketChat } from 'src/util/config';
import { useHistory } from 'react-router-dom';

const styleIcon = { fontWeight: '300', fontSize: '20px', color: '#212121' };

const styleListAction = {
  width: '250px',
  display: 'flex',
  alignItems: 'center',
  padding: '8px',
  margin: 0
};

const useStyles = makeStyles((theme: any) => ({
  style_root: {
    width: '100%',
    height: '100%',
    marginTop: '10px',
    overflowY: 'auto',
    '&::-webkit-scrollbar': {
      width: '10px'
    },
    '&::-webkit-scrollbar-track': {
      background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
      borderRadius: '100px'
    }
  }
}));

const BoxUserNickName = props => {
  const [inputNickName, setInputNickName] = React.useState<string>('');
  const [toggleButton, setToggleButton] = React.useState<boolean>(false);

  const { el, index } = props;
  return (
    <ListItem
      key={index}
      style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        height: '50px',
        padding: '0px 8px'
      }}
    >
      <ListItemAvatar>
        <AvatarSocial
          type="feed"
          avatarObj={
            el.avatar_media ??
            el.avatar_social ??
            `${urlRocketChat}/avatar/${el}`
          }
          style={{ width: 36, height: 36, marginRight: '15px' }}
          // userId={member?.account?.id}
        />
      </ListItemAvatar>
      <TextField
        id={el.title ?? el}
        label={el.title ?? el}
        variant="outlined"
        value={inputNickName}
        onChange={(e: any) => {
          setInputNickName(e.target.value);
          setToggleButton(true);
        }}
        margin="normal"
        size="small"
        name={el.title ?? el}
        // inputRef={el.title}
      />

      {toggleButton ? (
        <IconButton
          style={{
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            marginRight: '-15px',
            zIndex: 1,
            top: '8px',
            right: '16px',
            position: 'absolute'
          }}
          onClick={(e: any) => {
            // setInputNickName(e.target.value);
          }}
        >
          <i
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: '#505256'
            }}
            className="fa-solid fa-check"
          ></i>
        </IconButton>
      ) : (
        <IconButton
          style={{
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            marginRight: '-15px',
            zIndex: 1,
            top: '8px',
            right: '16px',
            position: 'absolute'
          }}
          onClick={(e: any) => {
            // setInputNickName(e.target.value);
          }}
        >
          <i
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: '#505256'
            }}
            className="fa-solid fa-pen"
          ></i>
        </IconButton>
      )}
    </ListItem>
  );
};

export default function DialogChangedNickNameMemberGr(props) {
  const { open, setOpen, conversation, listMemberGrChat } = props;
  const dispatch = useDispatch();
  const theme = useTheme();
  const history = useHistory();
  const match: any = useRouteMatch();

  const classes: any = useStyles();
  const [listMember, setListMember] =
    React.useState<Object[]>(listMemberGrChat);
  const [listAdmin, setListAdmin] = React.useState<Object[]>([]);

  const [currentRole, setCurrentRole] = React.useState<'member' | 'admin'>(
    'member'
  );

  const rocketId = useSelector((state: any) => state.meReducer.info).id || '';

  React.useEffect(() => {
    fetchListAdmin();
  }, [conversation]);
  const fetchListAdmin = async () => {
    const response = await getRoomRoles(conversation.rid);

    if (response.status === 200) {
      const listAdmin = JSON.parse(response.data.message).result;
      if (listAdmin.map(el => el.u._id).includes(rocketId)) {
        setCurrentRole('admin');
      }
      setListAdmin(listAdmin);
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const listMemberRender = listMember;

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            padding: '16px',
            height: '532px',
            width: '497px',
            zIndex: 0
          }
        }}
      >
        <DialogTitle
          style={{
            display: 'flex',
            width: '100%',
            height: '40px',
            padding: '8px'
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: 'calc(100% - 36px)',
              height: '100%'
            }}
          >
            <Typography style={{ fontSize: '24px', fontWeight: '700' }}>
              Biệt danh
            </Typography>
          </div>
          <div
            style={{
              height: '100%',
              width: '36px',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <IconButtonOptions
              icon={
                <i
                  style={{ fontSize: 14, fontWeight: 600, color: '#505256' }}
                  className="fa-light fa-xmark-large"
                ></i>
              }
              action={() => handleClose()}
              style={{
                borderRadius: '50%',
                width: '36px',
                marginRight: '0',
                zIndex: 1,
                top: '12px',
                right: '16px',
                position: 'absolute'
              }}
            />
          </div>
        </DialogTitle>
        <DialogContent
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: 0,
            overflow: 'hidden'
          }}
        >
          <Divider />
          <Box className={classes.style_root}>
            {conversation?.type === 'group'
              ? listMemberRender.map((el: any, index) => {
                  return <BoxUserNickName el={el} index={index} />;
                })
              : conversation?.RoomsList?.[0]?.usernames.map((el, index) => (
                  <BoxUserNickName el={el} index={index} />
                ))}
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
