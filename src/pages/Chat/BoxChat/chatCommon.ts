export const classifyTypeMessage = message => {
  // Kiểm tra GIF ở message.msg trước tiên (cho stickers từ Nhãn dán)
  if (message?.msg && typeof message.msg === 'string') {
    const msgLower = message.msg.toLowerCase();
    if (
      msgLower.includes('.gif') ||
      msgLower.includes('sticker') ||
      msgLower.includes('pusheen') ||
      msgLower.includes('s3.hn-1.cloud.cmctelecom.vn') ||
      msgLower.startsWith('https://media') ||
      msgLower.startsWith('https://sdk.mojitok.im/') ||
      message.msg.match(/\.(gif)(\?|$)/i)
    ) {
      return 'gif';
    }
  }

  if (message?.urls?.length > 0) {
    // Kiểm tra GIF trong URLs
    if (
      message.urls?.[0]?.headers?.contentType === 'image/gif' ||
      message.urls?.[0]?.url?.startsWith('https://media') ||
      message.urls?.[0]?.url?.startsWith('https://sdk.mojitok.im/') ||
      message.urls?.[0]?.url?.endsWith('.gif') ||
      (message.urls?.[0]?.url && typeof message.urls[0].url === 'string' && message.urls[0].url.toLowerCase?.().includes('.gif')) ||
      (message.urls?.[0]?.url && typeof message.urls[0].url === 'string' && message.urls[0].url.toLowerCase?.().includes('sticker')) ||
      (message.msg && typeof message.msg === 'string' && typeof message.msg.toLowerCase === 'function' && message.msg.toLowerCase().includes('.gif')) ||
      (message.msg && typeof message.msg === 'string' && message.msg.match(/\.(gif)(\?|$)/i))
    ) {
      return 'gif';
    } else if (message.urls?.[0]?.ignoreParse === true) {
      return 'reply';
    } else if (
      message?.typeForwards === 'image' ||
      message.urls?.[0]?.headers?.contentType?.includes('image')
    ) {
      return 'image';
    } else if (message?.typeForwards === 'video') {
      return 'video';
    } else if (message?.typeForwards === 'audio') {
      return 'audio';
    } else if (
      (message.urls?.[0]?.headers?.contentType &&
        !message.urls?.[0]?.headers?.contentType.includes('image') &&
        !message.urls?.[0]?.headers?.contentType.includes('audio') &&
        !message.urls?.[0]?.headers?.contentType.includes('video')) ||
      (message.urls?.[0]?.url && message.urls?.[0]?.parseUrl) ||
      (message?.metaEmso && Object.keys(message.metaEmso).length > 0)
    ) {
      return 'link';
    } else {
      return;
    }
  } else {
    if (message && message.alias && message.blocks) {
      return 'vote';
    }
    return message?.file?.type?.split('/')?.[0] ?? 'message';
  }
};

export const shouldExcludeLink = (url) => {
  if (!url) return false;
  
  const excludedDomains = [
    'cmctelecom.vn',
    'prod-chat.emso.vn'
  ];
  
  return excludedDomains.some(domain => url.includes(domain));
};

export const addStr = (str, index, stringToAdd) => {
  return (
    str.substring(0, index) + stringToAdd + str.substring(index, str.length)
  );
};

export const subStr = (str, index, subLength) => {
  return str.substring(0, index) + str.substring(index + subLength, str.length);
};
