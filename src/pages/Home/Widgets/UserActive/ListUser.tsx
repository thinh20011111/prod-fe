import {
  Badge,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Tooltip,
  Typography
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import * as React from 'react';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import Dexie from 'dexie';
import { useDispatch, useSelector } from 'react-redux';

import VerifiedIcon from '@mui/icons-material/Verified';
import { createDirectMessage, getSubscriptionRoom } from 'src/apis/socialChat.apis';
import { collapseString } from 'src/common/string';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';
import { urlRocketChat } from 'src/util/config';
import { buttonColor } from 'src/constants/styles';
import { renderNameChat } from 'src/pages/Chat/functionChat';
import { useRouteMatch } from 'react-router-dom';

function ListUser({ conversation, type, isMeOnline }) {
  const meStatus =
    useSelector((state: any) => state.socialChatReducer.me) || {};

  const theme = useTheme();

  const dispatch = useDispatch();
  const meInfo = useSelector((state: any) => state.meReducer.info) || {};
  const rocketId = meInfo.id || '';
  const match: any = useRouteMatch();
  const handleClickUser = async () => {
    try {
      if (type === 'user') {
        const response = await createDirectMessage(conversation?.username);
        if (response.status === 200) {
          const roomId = JSON.parse(response.data.message).result.rid;

          if (conversation) {
            const res = await getSubscriptionRoom(roomId);
            dispatch(selectedUserBoxChat(res.data.subscription));
          }
        }
      } else if (type === 'group') {
        dispatch(selectedUserBoxChat(conversation));
      }
    } catch (error) {}
  };
  return (
    <div>
      <ListItem key={conversation?.id} disablePadding>
        <ListItemButton
          style={{ borderRadius: '8px', padding: '8px' }}
          onClick={() => {
            handleClickUser();
          }}
        >
          {type === 'user' ? (
            <ListItemAvatar sx={{ minWidth: 40 }}>
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                variant="dot"
                sx={{
                  '& .MuiBadge-badge': 
                  // ((meStatus &&
                  //   meStatus.status === 'online') ||
                  //   isMeOnline === 'online') &&
                    conversation.status === 'online' && {
                      backgroundColor: '#44b700',
                      color: '#44b700',
                      boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
                      '&::after': {
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        animation: 'ripple 1.2s infinite ease-in-out',
                        border: '1px solid currentColor',
                        content: '""'
                      }
                    },
                  '@keyframes ripple': {
                    '0%': {
                      transform: 'scale(.8)',
                      opacity: 1
                    },
                    '100%': {
                      transform: 'scale(2.4)',
                      opacity: 0
                    }
                  }
                }}
              >
                <AvatarSocial
                  type="feed"
                  style={{ width: 36, height: 36 }}
                  avatarObj={
                    conversation?.avatar_media ?? meInfo?.avatar_static
                  }
                />
              </Badge>
            </ListItemAvatar>
          ) : !conversation.avatarETag &&
            conversation?.RoomsList &&
            conversation?.RoomsList[0].uids.length > 1 ? (
            <div style={{ position: 'relative' }}>
              <AvatarSocial
                avatarObj={conversation?.avatar_media?.avatar_top}
                style={{
                  width: '30px',
                  height: '30px',
                  zIndex: 1
                }}
                isAvatarGroupChat={'yes'}
              />
              <AvatarSocial
                type="feed"
                avatarObj={conversation?.avatar_media?.avatar_bottom}
                style={{
                  width: '30px',
                  height: '30px',
                  position: 'absolute',
                  right: '-5px',
                  bottom: '0px',
                  top: '-15px',
                  zIndex: 0
                }}
              />
            </div>
          ) : (
            <AvatarSocial
              type="feed"
              style={{ width: 36, height: 36 }}
              avatarObj={
                conversation?.RoomsList &&
                conversation?.RoomsList[0].uids.length === 1
                  ? conversation?.avatar_media?.show_url
                  : `${urlRocketChat}/avatar/room/${conversation?.id}?etag=${conversation?.avatarETag}`
              }
            />
          )}

          <ListItemText
            id={conversation?.id}
            primary={
              <Typography
                style={{ fontWeight: 600, fontSize: 15, marginLeft: 10 }}
                variant="subtitle1"
              >
                {conversation.t === 'p' || conversation.t === 'c'
                  ? collapseString(renderNameChat(conversation, match), 24)
                  : collapseString(conversation?.display_name, 24)}
                {conversation?.certified ? (
                  <span>
                    <Tooltip
                      placement="top-start"
                      title="Emso đã xác nhận tài khoản này đã được xác minh danh tính và có tác động tích cực đến cộng đồng"
                      arrow
                      PopperProps={{
                        sx: {
                          '& .MuiTooltip-tooltip': {
                            fontSize: '14px',
                            padding: '10px'
                          }
                        }
                      }}
                    >
                      <VerifiedIcon
                        // titleAccess="Tài khoản đã xác minh"
                        fontSize="small"
                        viewBox="0 -2 24 24"
                        sx={{
                          color: buttonColor.backgroundColor,
                          fontSize: '14px',
                          '&:hover': {
                            color: buttonColor.backgroundColor
                          }
                        }}
                      />
                    </Tooltip>
                  </span>
                ) : null}
              </Typography>
            }
          />
        </ListItemButton>
      </ListItem>
    </div>
  );
}
export default React.memo(ListUser);
