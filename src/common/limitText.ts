export const limitText = (txt: string, num: number): string => {
  if (txt?.length > num) {
      return txt?.slice(0, num) + '...';
  } else {
      return txt;
  }
}