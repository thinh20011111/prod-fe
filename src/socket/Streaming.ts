import {
  createNewComment,
  createUpdateCommentLive,
  followPageLiveStream,
  updateEyeLivestream,
  updateReactionPostLive,
  updateTypingCommentAction,
  updateUserJoinLivestream
} from 'src/store/action/socialLiveStreamAction';
import { updateReactionsPost } from 'src/store/action/socialPostAction';
import store from 'src/store/store';
import { urlStreamingSocket } from 'src/util/config';
const token = localStorage.getItem('token');

let wsStream;
let connected: Boolean = false;

const connectStreaming = () => {
  try {
    if (!connected) {
      // Đóng kết nối cũ nếu có và cleanup listeners
      if (wsStream) {
        wsStream.onopen = null;
        wsStream.onclose = null;
        wsStream.onerror = null;
        wsStream.onmessage = null;
        
        if (wsStream.readyState === WebSocket.OPEN || wsStream.readyState === WebSocket.CONNECTING) {
          wsStream.close(1000, 'Reconnecting');
        }
      }
      
      // Kiểm tra URL và token
      if (!urlStreamingSocket || !token) {
        console.error('URL Streaming hoặc token không được định nghĩa');
        return;
      }
      
      wsStream = new WebSocket(`${urlStreamingSocket}?access_token=${token}`);

      

      wsStream.onclose = () => {
        console.log('Streaming WebSocket đã đóng kết nối');
        connected = false;
      };

      wsStream.onerror = (error) => {
        console.error('Lỗi Streaming WebSocket:', error);
        connected = false;
        
        // Log chi tiết hơn về lỗi
        if (error instanceof Event) {
          console.error('Streaming WebSocket error event:', {
            type: error.type,
            target: error.target?.readyState,
            url: urlStreamingSocket
          });
        }
      };
      
      // Thêm timeout cho kết nối
      const connectionTimeout = setTimeout(() => {
        if (wsStream && wsStream.readyState === WebSocket.CONNECTING) {
          console.warn('Streaming WebSocket connection timeout');
          wsStream.close();
        }
      }, 10000); // 10 giây timeout
      
      wsStream.onopen = () => {
        console.log('Streaming WebSocket kết nối thành công');
        connected = true;
        clearTimeout(connectionTimeout);
      };
    }
  } catch (error) {
    console.error('Lỗi khi tạo Streaming WebSocket:', error);
  }
};

const receiveStreaming = () => {
  // listen changed
  wsStream.onmessage = function (e) {
    let response = JSON.parse(e.data);
    let payload = JSON.parse(response.payload);

    if (response.event === 'update') {
      store.dispatch(createNewComment(payload));
      store.dispatch(createUpdateCommentLive(payload));
    } else if (response.event === 'typing') {
      // Dispatch
      store.dispatch(
        updateTypingCommentAction({
          id: payload.statusId,
          isTyping: true
        })
      );

      setTimeout(() => {
        store.dispatch(
          updateTypingCommentAction({
            id: payload.statusId,
            isTyping: false
          })
        );
      }, 5000);
    } else if (response.event === 'join') {
      store.dispatch(updateUserJoinLivestream(payload));
    } else if (response.event === 'subCount') {
      store.dispatch(updateEyeLivestream(payload.count));
    } else if (response.event === 'like') {
      store.dispatch(followPageLiveStream(payload));
    } else if (response.event === 'favourite') {
      store.dispatch(updateReactionPostLive(payload));
      store.dispatch(updateReactionsPost(payload));
    }
  };
};

const subStreaming = (statusId: string, userId: string, pageId: any) => {
  if (connected) {
    if (pageId) {
      wsStream.send(
        JSON.stringify({
          type: 'subscribe',
          stream: 'page',
          pageId: pageId,
          userId: userId
        })
      );
    } else {
      wsStream.send(
        JSON.stringify({
          type: 'subscribe',
          stream: 'status',
          statusId: statusId,
          userId: userId
        })
      );
    }
  }
};

const sendTypingStreaming = (statusId: string) => {
  if (connected) {
    wsStream.send(
      JSON.stringify({
        type: 'typing',
        stream: 'status',
        statusId: statusId
      })
    );
  }
};

const actionTyping = (statusId: string) => {
  if (connected) {
    wsStream.send(
      JSON.stringify({
        type: 'update',
        stream: 'status',
        statusId: statusId
      })
    );
  }
};
const newPeopleJoin = (statusId: string, peopleInfor: any) => {
  if (connected) {
    wsStream.send(
      JSON.stringify({
        type: 'join',
        stream: 'status',
        statusId: statusId,
        peopleInfor: peopleInfor
      })
    );
  }
};
const peopleOut = (statusId: string, peopleId: string) => {
  if (connected) {
    wsStream.send(
      JSON.stringify({
        type: 'out',
        stream: 'status',
        statusId: statusId,
        peopleId: peopleId
      })
    );
  }
};

const unSubStreaming = (statusId: string, userId: string, pageId: any) => {
  if (connected) {
    if (pageId) {
      wsStream.send(
        JSON.stringify({
          type: 'unsubscribe',
          stream: 'page',
          pageId: pageId,
          userId: userId
        })
      );
    } else {
      wsStream.send(
        JSON.stringify({
          type: 'unsubscribe',
          stream: 'status',
          statusId: statusId,
          userId: userId
        })
      );
    }
  }
};
// ==============================================================================

export {
  connectStreaming,
  receiveStreaming,
  subStreaming,
  unSubStreaming,
  newPeopleJoin,
  actionTyping,
  sendTypingStreaming,
  wsStream
};
