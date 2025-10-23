export const convertStrings = (text: any) => {
  if (!text) return 'Chưa có thông tin';
  const match = /\r|\n/.exec(text);
  if (match) {
    return text.replace(/\r\n/g, '<br/>');
  }
  return text;
};
