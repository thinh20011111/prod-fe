/* eslint-disable react-hooks/exhaustive-deps */ import {
  Box,
  Divider,
  Theme,
  Typography
} from '@mui/material';
import React from 'react';
import 'react-perfect-scrollbar/dist/css/styles.css';

import { useDispatch, useSelector } from 'react-redux';

import { getDataMe, getListGroupsChat } from 'src/apis/socialChat.apis';
import { subStatusUser } from 'src/socket/RocketChatSubscriptions';
import ListUser from './UserActive/ListUser';

import 'react-perfect-scrollbar/dist/css/styles.css';
import {
  getListInvitation,
  getListInvitationHost
} from 'src/apis/socialEvent.api';
import { getListGroupResponseApi } from 'src/apis/socialGroup';
import { getListInvitedPageApi } from 'src/apis/socialPages.api';
import {
  getListInvitedAdminPage,
  listRequestFriendApi
} from 'src/apis/socialUser';
import { urlRocketChat } from 'src/util/config';
import FriendPageWidget from './FriendPageWidget';
import GroupEventWidget from './GroupEventWidget';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import {
  saveCheckMeOnline,
  saveListEvent,
  saveListEventHost,
  saveListFriendRequest,
  saveListGroup,
  saveListGroupChat,
  saveListPage,
  saveListPageManage
} from 'src/store/action/saveCacheAction';
import SponsoredBy from './SponsoredBy';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        width: '100%',
        height: '100%',
        overflowY: 'hidden',
        overflowX: 'hidden',
        '&:hover': {
          overflowY: 'auto'
        },
        '&::-webkit-scrollbar': {
          width: '8px'
        },
        '&::-webkit-scrollbar-track': {
          background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
        },
        '&::-webkit-scrollbar-thumb': {
          background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
          borderRadius: '100px'
        }
      },
      rootDiv: {
        height: '100%',
        width: '100%',
        marginTop: 20,
        paddingBottom: 100
      },
      titleGroup: {
        fontSize: '16px !important',
        fontWeight: '600 !important',
        color: '#6a6c70',
        marginBottom: '10px'
      },
      titleFriend: {
        fontSize: '15px !important',
        fontWeight: '500 !important',
        color: '#65676b',
        margin: '5px 0px'
      }
    }),
  { index: 1 }
);

function Widgets() {
  const dispatch = useDispatch();
  const classes = useStyles();
  const [listFriendRequest, setListFriendRequest] = React.useState<any>([]);
  const [listGroupResponse, setListGroupResponse] = React.useState<any>([]);
  const [listPageResponse, setListPageResponse] = React.useState<any>([]);
  const [listPageManage, setListPageManage] = React.useState<any>([]);
  const [listEventResponse, setListEventResponse] = React.useState<any>([]);
  const [listEventInviteHost, setListEventInviteHost] = React.useState<any>([]);
  const [listGroupChatRender, setListGroupChatRender] = React.useState<any>([]);
  const meSelected = useSelector((state: any) => state.meReducer.info);
  const friends =
    useSelector((state: any) => state.socialFriendsReducer.listFriends) ?? [];
  const friendRequest = useSelector((state: any) => {
    return state.saveCacheReducer.friendRequest;
  });
  const listGroup = useSelector((state: any) => {
    return state.saveCacheReducer.listGroup;
  });
  const listPage = useSelector((state: any) => {
    return state.saveCacheReducer.listPage;
  });
  const listPagesManage = useSelector((state: any) => {
    return state.saveCacheReducer.listPageManage;
  });
  const listEvent = useSelector((state: any) => {
    return state.saveCacheReducer.listEvent;
  });
  const listEventHost = useSelector((state: any) => {
    return state.saveCacheReducer.listEventHost;
  });
  const listGroupChat = useSelector((state: any) => {
    return state.saveCacheReducer.listGroupChat;
  });
  const checkMeOnline = useSelector((state: any) => {
    return state.saveCacheReducer.checkMeOnline;
  });
  const [isMeOnline, setIsMeOnline] = React.useState<string>('online');
  //Friends request / danh sách lời mời kết bạn
  const fetchDataFriendRequest = async () => {
    let response: any = await listRequestFriendApi({ limit: 1 });

    if (response.status === 200) {
      if (response.data?.data?.length) {
        setListFriendRequest(response.data.data);
      }
      dispatch(saveListFriendRequest(response?.data?.data));
    }
  };

  const listConversations = useSelector(
    (state: any) => state.socialChatReducer.listConversations
  )
    .filter(el => el.t === 'p' || el.t === 'c')
    .slice(0, 3);

  React.useEffect(() => {
    if (!!listGroupChat) {
      setListGroupChatRender(listGroupChat);
    } else {
      getSomeGroupChatRender();
    }
  }, []);

  React.useEffect(() => {
    if (meSelected?.id) {
      if (!!friendRequest) {
        setListFriendRequest(friendRequest);
      } else {
        fetchDataFriendRequest();
      }

      if (!!listGroup) {
        setListGroupResponse(listGroup);
      } else {
        fetchDataGroupInvitation({});
      }

      if (!!listPage) {
        setListPageResponse(listPage);
      } else {
        fetchPageInvitesLike();
      }

      if (!!listEvent) {
        setListEventResponse(listEvent);
      } else {
        fetchEventInvitation({});
      }

      if (!!listPagesManage) {
        setListPageManage(listPagesManage);
      } else {
        fetchPageInvitesRole();
      }

      if (!!listEventHost) {
        setListEventInviteHost(listEventHost);
      } else {
        fetchEventInvitationHost();
      }
    }
  }, [meSelected?.id]);

  React.useEffect(() => {
    if (friends.length) {
      subStatusUser(friends.map(el => el.id));
    }
  }, [JSON.stringify(friends)]);

  //Group invitation
  const fetchDataGroupInvitation = async params => {
    let response;
    response = await getListGroupResponseApi(params);
    if (response.status === 200) {
      if (response.data?.data?.length) {
        setListGroupResponse(response.data.data);
      }
      dispatch(saveListGroup(response?.data?.data));
    }
  };

  //Page invitaion
  const fetchPageInvitesLike = async () => {
    let param = {
      limit: 1
    };
    let response: any = await getListInvitedPageApi(param);
    if (response.status === 200) {
      if (response.data?.data?.length) {
        setListPageResponse(response.data.data);
      }
      dispatch(saveListPage(response?.data?.data));
    }
  };
  const fetchPageInvitesRole = async () => {
    let response: any = await getListInvitedAdminPage();
    if (response.status === 200) {
      if (response.data?.data?.length) {
        setListPageManage(response.data.data);
      }
      dispatch(saveListPageManage(response?.data?.data));
    }
  };

  //Event invitaion
  const fetchEventInvitation = async params => {
    let response: any = await getListInvitation(params);
    if (response.status === 200) {
      if (response.data?.data?.length) {
        setListEventResponse(response.data.data);
      }
      dispatch(saveListEvent(response?.data?.data));
    }
  };
  const fetchEventInvitationHost = async () => {
    let response: any = await getListInvitationHost();
    if (response.status === 200) {
      if (response.data?.data?.length) {
        setListEventInviteHost(response.data.data);
      }
      dispatch(saveListEventHost(response?.data?.data));
    }
  };

  // get conversation chat group show under list friend
  const getSomeGroupChatRender = async () => {
    try {
      const response = await getListGroupsChat(3);

      if (response.status === 200) {
        setListGroupChatRender(response.data ?? []);
        dispatch(saveListGroupChat(response.data));
      }
    } catch (error) {}
  };
  //  check active status me (online/visible)
  const checkIsMeOnline = async () => {
    try {
      const response = await getDataMe();
      if (response.status === 200) {
        setIsMeOnline(response.data.status);
        dispatch(saveCheckMeOnline(response.data.status));
      }
    } catch (error) {
      // console.log({ error });
    }
  };
  React.useEffect(() => {
    if (!!checkMeOnline) {
      setIsMeOnline(checkMeOnline);
    } else {
      checkIsMeOnline();
    }
  }, []);

  const renderFriendWidget = (type, data, setData, role) => {
    return (
      <>
        <FriendPageWidget
          type={type}
          role={role}
          listFriend={data}
          setListFriend={setData}
          listPage={data}
          setListPage={setData}
        />
        <Divider sx={{ mt: 1, mb: 1 }} />
      </>
    );
  };

  const renderGroupWidget = (type, data, setData) => {
    return (
      <>
        <GroupEventWidget
          type={type}
          listGroup={data}
          setListGroup={setData}
          listEvent={data}
          setListEvent={setData}
        />
        <Divider sx={{ mt: 1, mb: 1 }} />
      </>
    );
  };

  const renderListWidgets = () => {
    if (listPageManage.length) {
      return (
        <>
          {renderFriendWidget(
            'pageInvite',
            listPageManage,
            setListPageManage,
            true
          )}
        </>
      );
    } else if (listFriendRequest.length) {
      return renderFriendWidget(
        'friendRequest',
        listFriendRequest,
        setListFriendRequest,
        false
      );
    } else if (listPageResponse.length) {
      return renderFriendWidget(
        'pageInvite',
        listPageResponse,
        setListPageResponse,
        false
      );
    } else if (listGroupResponse.length) {
      return renderGroupWidget(
        'groupInvite',
        listGroupResponse,
        setListGroupResponse
      );
    } else if (listEventInviteHost.length) {
      return renderGroupWidget(
        'eventInvite',
        listEventInviteHost,
        setListEventInviteHost
      );
    } else if (listEventResponse.length) {
      return renderGroupWidget(
        'eventInvite',
        listEventResponse,
        setListEventResponse
      );
    } else {
      return null;
    }
  };

  return (
    <div className={classes.rootDiv}>
      <Box className={classes.root} id="scrollableDivChat">
        <SponsoredBy />
        <Divider
          sx={{
            margin: '10px 0px'
          }}
        />
        {renderListWidgets()}
        <Typography
          variant="body1"
          sx={{ fontSize: 16, fontWeight: 600, color: 'text.primary' }}
        >
          <b>Người liên hệ </b>
        </Typography>
        {friends.length ? (
          <>
            {friends
              ?.filter(el => el.id !== meSelected.id)
              .map((item: any, index) => (
                <ListUser
                  key={index}
                  conversation={item}
                  isMeOnline={isMeOnline}
                  type="user"
                />
              ))}
            {/* {friends
              ?.filter(el => el.status !== 'online' && el.id !== meSelected.id)
              .map((item: any, index) => (
                <ListUser
                  key={index}
                  conversation={item}
                  isMeOnline={isMeOnline}
                  type="user"
                />
              ))} */}
          </>
        ) : (
          <>
            <Typography className={classes.titleFriend}>
              Bạn chưa có bạn bè nào
            </Typography>
          </>
        )}
        {listGroupChatRender?.length > 0 ? (
          <>
            <Divider />
            <Typography
              variant="body1"
              className={classes.titleGroup}
              marginBottom={2}
            >
              <b>Cuộc trò chuyện nhóm</b>
            </Typography>
            {listConversations.map((el, index) => {
              return (
                <ListUser
                  key={index}
                  conversation={el}
                  type="group"
                  isMeOnline={isMeOnline}
                />
              );
            })}
          </>
        ) : null}
      </Box>
    </div>
  );
}

export default Widgets;
