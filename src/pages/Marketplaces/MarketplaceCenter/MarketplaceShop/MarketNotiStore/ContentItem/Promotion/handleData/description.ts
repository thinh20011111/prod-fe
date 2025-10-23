const descriptionNotification = (element: any, data_template: any): string => {
  switch (element.type) {
    case 'notification_template':
      return `${data_template?.description}`;
    case 'new_campaign':
      return 'Chương trình khuyến mãi đang trong thời gian diễn ra, cùng đăng ký với EMSO ngay để quảng bá sản phẩm và tăng cao doanh thu hơn cho cửa hàng của bạn nào.';
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

export default descriptionNotification;
