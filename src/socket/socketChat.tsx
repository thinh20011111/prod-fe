/* eslint-disable react-hooks/exhaustive-deps */ /* eslint-disable array-callback-return */ import React, {
  useCallback
} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getStatusUser } from 'src/apis/socialUser';
import { getListConversationReq } from 'src/store/action/socialChatAction';
import { connectRocket, onmessage } from 'src/socket/RocketChatSubscriptions';
import { settingChat } from 'src/store/action/socialChatAction';
import { createContext, useContext, useEffect, useState, useRef } from 'react';
import { useWebSocketCleanup } from '../hooks/useWebSocketCleanup';

const SocketContext = createContext<any>(null);

export const useSocket = () => {
  return useContext(SocketContext);
};

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const wsUrl = process.env.REACT_APP_WEBSOCKET_URL || 'ws://localhost:8080';
  const { connect, disconnect, isConnected, socket } = useWebSocketCleanup(wsUrl);

  useEffect(() => {
    // Chỉ kết nối nếu user đã login
    const token = localStorage.getItem('token');
    if (!token) {
      return;
    }

    // Sử dụng hook để kết nối
    connect();

    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  // Cleanup khi beforeunload
  useEffect(() => {
    const handleBeforeUnload = () => {
      disconnect();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [disconnect]);
  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};

function App() {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.meReducer.info) || {};
  const accountSetting = useSelector(
    (state: any) => state.userReducer.accountSetting
  );
  const [flag, setFlag] = React.useState(false);
  const rocketChatToken = localStorage.getItem('token');
  const dataUser = localStorage.getItem('dataUser');
  const rocketId = JSON.parse(dataUser ?? '[]')?.find(
    el => el.token === rocketChatToken
  )?.id;

  React.useEffect(() => {
    if (Object.keys(accountSetting || {}).length > 0 && !flag) {
      setFlag(true);
      dispatch(
        settingChat({
          auto_open_chatbox: accountSetting.auto_open_chatbox ?? true,
          allow_chat_sound: accountSetting.allow_chat_sound ?? true,
          allow_call_sound: accountSetting.allow_call_sound ?? true
        })
      );
    }
    // fetchStatusUser();
  }, [accountSetting]);
  const handleMessage = onmessage;
  React.useEffect(() => {
    if (userInfo.id && rocketId && dataUser) {
      rocketChat(userInfo.id);
      let limit: number = 10;
      let lastUpdated: number = Date.now();
      dispatch(getListConversationReq(limit, lastUpdated));
    }

    // Cleanup khi component unmount
    return () => {
      // Có thể thêm logic cleanup WebSocket ở đây nếu cần
    };
  }, [userInfo?.id, dataUser]);

  const rocketChat = rocketId => {
    try {
      const ws = connectRocket(rocketId);

      ws.onmessage = handleMessage;
      // receiveRocketChat(userInfo?.username);
    } catch (error) {
      console.log(error);
    }
  };

  // const fetchStatusUser = async () => {
  //   let response = await getStatusUser();
  //   if (response.status === 200) {
  //     dispatch(
  //       settingChat({
  //         auto_open_chatbox: response.data.auto_open_chatbox ?? true,
  //         allow_chat_sound: response.data.allow_chat_sound ?? true,
  //         allow_call_sound: response.data.allow_call_sound ?? true
  //       })
  //     );
  //   }
  // };

  return <></>;
}

export default App;