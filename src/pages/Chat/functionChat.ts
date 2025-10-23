import _ from 'lodash';
import {
  saveSettingRoom,
  createDirectMessage,
  getRoomRoles,
  outGroupChat,
  handleCleanHistory,
  getSubscriptionRoom,
  outChannelChat,
  blockPage,
  unBlockPage,
  createRoomChatPage
} from 'src/apis/socialChat.apis';
import { PATHS } from 'src/constants/paths';
import { unSubRoom } from 'src/socket/RocketChatSubscriptions';

import {
  removeUserBoxChat,
  deleteConversation,
  deletePopupChat,
  selectedUserBoxChat,
  leaveConversation
} from 'src/store/action/socialChatAction';
import { urlRocketChat } from 'src/util/config';
import Dexie from 'dexie';
import store from 'src/store/store';
import { addObjectBlock, removeObjectBlock } from 'src/apis/socialUser';
import { buttonColor } from 'src/constants/styles';

// transition router to messages
export const handleSelectedChatUser = async (
  userSelected: any,
  match: any,
  history: any,
  dispatch: any,
  setIsToastMessage: any,
  setOpen?: any
) => {
  try {
    const response = await createDirectMessage(userSelected.username);

    if (response.status === 200) {
      const roomId = JSON.parse(response.data.message)?.result?.rid;
      setOpen && setOpen(false);
      const res = await getSubscriptionRoom(roomId);
      await dispatch(selectedUserBoxChat(res.data.subscription));
      history.push(`/messages/${roomId}`);
    }
  } catch (error) {
    console.log('[handleChatNow]', error);
    setIsToastMessage(true);
  }
};

export const fetchListAdmin = async (
  conversation,
  setCurrentRole,
  setListAdmin,
  rocketId
) => {
  const response = await getRoomRoles(conversation?.rid);

  if (response.status === 200) {
    const listAdmin = JSON.parse(response.data.message).result;
    if (listAdmin && listAdmin.map(el => el.u._id).includes(rocketId)) {
      setCurrentRole('admin');
    }
    setListAdmin(listAdmin ?? []);
  }
};

export const getSubscription = async (conversation, dispatch) => {
  const roomId = conversation?.rid;
  if (roomId) {
    const response = await getSubscriptionRoom(roomId);
    if (response.status === 200) {
      await dispatch(selectedUserBoxChat(response.data.subscription));
    }
  }
};

export const handleActionCleanHistory = async (conversation, dispatch) => {
  const temp_rid = conversation?.rid;

  let res = await handleCleanHistory({
    roomId: conversation.rid,
    latest: '9999-12-31T23:59:59.000Z',
    oldest: '0001-01-01T00:00:00.000Z',
    inclusive: false,
    limit: 2000,
    excludePinned: false,
    filesOnly: false,
    ignoreDiscussion: false,
    ignoreThreads: false,
    users: []
  });
  if (res.status === 200) {
    dispatch(deletePopupChat(temp_rid));
    dispatch(deleteConversation(temp_rid, conversation.t));
  }
};

export const removeBoxChat = (subId, conversation, dispatch) => {
  unSubRoom(subId);
  dispatch(removeUserBoxChat(conversation));
};

export const handleOutGroupChat = async (
  subId: any,
  conversation: any,
  dispatch: any,
  history: any,
  match: any,
  setIsToastMessage: any,
  setTitleToastMessage: any,
  rocketId: any,
  setCodeMessage: any
) => {
  try {
    const roomId = conversation.rid || conversation._id;
    if (conversation.t === 'p') {
      const response = await outGroupChat(roomId);

      if (response.status === 200) {
        if (rocketId) {
          const db: any = await new Dexie(`chat_emso_db_${rocketId}`);
          db.version(1).stores({
            conversations: '++rid'
          });
          await db.conversations.delete(roomId);
        }
        removeBoxChat(subId, conversation, dispatch);
        dispatch(leaveConversation(roomId));
      }
    } else if (conversation.t === 'c') {
      const response = await outChannelChat(conversation.rid);

      if (response.status === 200) {
        if (rocketId) {
          const db: any = await new Dexie(`chat_emso_db_${rocketId}`);
          db.version(1).stores({
            conversations: '++rid'
          });
          await db.conversations.delete(roomId);
        }
        removeBoxChat(subId, conversation, dispatch);
        // dispatch(leaveConversation(roomId));
      }
    }
    if (match.path === PATHS.CHAT) {
      history.push('/messages');
    }
  } catch (error) {
    // console.log(error);
    setTitleToastMessage(
      'Vui lòng chọn một quản trị viên mới trước khi rời khỏi nhóm.'
    );
    setIsToastMessage(true);
    setCodeMessage(400);
  }
};

export const handleSettingNotification = async (
  conversation: any,
  setIsToastMessage: any,
  rocketId: any,
  isSkipConversation?: boolean
) => {
  try {
    const roomId = conversation.rid;
    const updatedAt = Date.now();

    const settings = () => {
      if (isSkipConversation || conversation?.disableNotifications) {
        return { disableNotifications: '0' };
      } else if (conversation?.disableNotifications === false) {
        return { disableNotifications: '1' };
      }
      return { disableNotifications: '1' };
    };

    const response = await saveSettingRoom(roomId, settings());
    if (response.status === 200) {
      const disableNotifications =
        response.data.notifications.disableNotifications === '1' ? true : false;
      if (rocketId) {
        const db: any = await new Dexie(`chat_emso_db_${rocketId}`);
        db.version(1).stores({
          conversations: '++rid',
          conversations_pinned: '++rid'
        });
        db.conversations.update(roomId, {
          disableNotifications: disableNotifications,
          '_updatedAt.$date': updatedAt
        });
      }
    }
  } catch (error) {
    setIsToastMessage(true);
  }
};

export const handleBlockRoom = async (
  conversation,
  userSelected,
  setIsToastMessage,
  dispatch,
  rocketId
) => {
  const meInfo = store.getState().meReducer?.info.id;
  const updatedAt = Date.now();
  const roomId = conversation.rid;
  const userId =
    conversation?.type === 'group'
      ? userSelected._id
      : conversation.userId || meInfo;
  try {
    let response;
    if (
      conversation?.blocker ||
      (conversation?.t === 'cp' &&
        (conversation?.userBlock === true || conversation?.pageBlock === true))
    ) {
      if (
        conversation?.userBlock === true ||
        conversation?.pageBlock === true
      ) {
        await unBlockPage(
          roomId,
          conversation?.u && conversation?.u?._id !== userId ? true : false
        );
      } else {
        await removeObjectBlock('block_messages', userId);
      }
    } else {
      if (conversation.t === 'cp') {
        response = await blockPage(
          roomId,
          conversation?.u && conversation?.u?._id !== userId ? true : false
        );
      } else {
        const tempParams = {
          target_account_id: userId
        };
        response = await addObjectBlock('block_messages', tempParams);
      }
    }

    // if (response.status === 200) {
      // console.log(response.data);
      // getSubscription(conversation, dispatch);
    // }
  } catch (error) {
    console.log(error)
    setIsToastMessage && setIsToastMessage(true);
  }
};

// handle transition url page
export const handleLinkToUserPage = (conversation, history, match) => {
  if (conversation?.u?._id) {
    if (
      (conversation &&
        (conversation.type === 'user' || conversation.t === 'd')) ||
      (conversation &&
        (conversation.type === 'chat_page' || conversation.t === 'cp') &&
        match.params.key === 'chat')
    ) {
      const rid = conversation.rid.toString();
      const userId = conversation.u._id.toString();

      // Biến mới để lưu kết quả
      let processedRid = rid;
      if (userId && processedRid.includes(userId)) {
        // Kiểm tra nếu rid chứa ký tự '_'
        if (rid.includes('_')) {
          processedRid = userId;
        } else {
          // Loại bỏ phần trùng lặp rid
          if (processedRid.startsWith(userId)) {
            processedRid = processedRid.slice(userId.length);
          } else if (processedRid.endsWith(userId)) {
            processedRid = processedRid.slice(0, -userId.length);
          }
        }
        history.push(`/user/${processedRid}`);
      } else {
        history.push(`/user/${conversation?.u?._id}`);
      }
    }
  }
  if (
    conversation &&
    (conversation.type === 'chat_page' || conversation.t === 'cp') &&
    match.params.key !== 'chat'
  ) {
    history.push(`/page/${conversation?.prid}`);
  }
};

//chatWithUser
export const handleChatNow = async (conversation, rocketId, dispatch) => {
  try {
    const response = await createDirectMessage(conversation.username);
    if (response.status === 200) {
      const roomId = JSON.parse(response.data.message).result.rid;
      const res = await getSubscriptionRoom(roomId);
      dispatch(selectedUserBoxChat(res.data.subscription));
    }
  } catch (error) {
    console.log(error);
  }
};

//chatWithPage
export const handleCreateChatPage = async (object, dispatch) => {
  try {
    let response = await createRoomChatPage({ prid: object?.id });
    if (response.status === 200) {
      const roomId = response.data.discussion?._id;
      const res = await getSubscriptionRoom(roomId);
      dispatch(selectedUserBoxChat(res.data.subscription));
    }
  } catch (error) {
    console.log(error);
  }
};

export const getConversationDBLocal = async roomId => {
  const meInfo = store.getState().meReducer ?? '';
  const rocketId = meInfo?.info.id || '';
  const db: any = await new Dexie(`chat_emso_db_${rocketId}`);
  db.version(1).stores({
    conversations: '++rid',
    conversations_pinned: '++rid'
  });
  const result = await db.conversations.get(roomId);
  return result;
};
export const renderAllAvatar = (
  conversation: any,
  match: any,
  type?: any,
  message?: any
) => {
  if (conversation.t === 'cp' && match.params.key === 'chat') {
    return `${urlRocketChat}/api/v1/users.getAvatar?userId=${conversation.u._id}`;
  } else if (conversation.t === 'cp' && match.params.key !== 'chat') {
    return `${urlRocketChat}/api/v1/teams.getAvatar?teamId=${conversation.prid}`;
  } else if (
    type === 'avatarMessageGroup' &&
    (conversation.t === 'p' ||
      conversation.t === 'c' ||
      conversation.type === 'group')
  ) {
    return `${urlRocketChat}/api/v1/users.getAvatar?userId=${message.u._id}`;
  } else if (
    conversation.t === 'd' &&
    conversation.rid.includes(conversation.u?._id)
  ) {
    let userId = conversation.userId;
    if (conversation.u?._id) {
      userId = conversation.rid.replace(conversation.u?._id, '');
    }

    return `${urlRocketChat}/api/v1/users.getAvatar?userId=${userId}`;
  } else {
    return (
      conversation?.avatar_media?.show_url || conversation?.avatar_media?.url
    );
  }
};
export const renderNameChat = (conversation: any, match: any) => {
  if (conversation.t === 'cp' && match.params.key === 'chat') {
    return conversation?.u?.name;
  } else if (conversation.t === 'cp' && match.params.key !== 'chat') {
    return conversation?.fname;
  } else if (conversation.t === 'p' || conversation.t === 'c') {
    if (conversation?.fname) {
      return conversation.fname;
    } else if (conversation?.RoomsList && conversation?.RoomsList.length > 0) {
      return conversation?.RoomsList[0]?.fname;
    } else if (
      conversation?.RoomsList &&
      conversation?.RoomsList.length > 0 &&
      conversation?.RoomsList[0]?.fname &&
      !conversation.RoomsList[0]?.fname.includes('_')
    ) {
      return conversation?.RoomsList[0]?.fname;
    }
  } else {
    return conversation?.fname;
  }
};
