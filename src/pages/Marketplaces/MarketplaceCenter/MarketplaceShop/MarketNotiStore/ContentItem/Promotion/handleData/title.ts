const titleNotification = (element: any, data_template: any): string => {
  switch (element.type) {
    case 'notification_template':
      return `${data_template?.title}`;
    case 'new_campaign':
      return 'Chương trình khuyến mãi mới đang diễn ra, cùng tham gia với EMSO ngay nào';
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

export default titleNotification;
