export const addNotiChatConversationId = (conversationId, isSeen) => ({
  type: 'ADD_NOTI_CONVERSATION_ID_CHAT',
  conversationId,
  isSeen
});

export const removeNotiChatConversationId = conversationId => ({
  type: 'REMOVE_NOTI_CONVERSATION_ID_CHAT',
  conversationId
});
