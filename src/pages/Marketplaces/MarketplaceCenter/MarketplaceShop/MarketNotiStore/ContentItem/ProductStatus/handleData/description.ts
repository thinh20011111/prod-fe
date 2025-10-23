import { ProductStatus, DataTemplate } from '../interface';

const descriptionNotification = (
  element: any,
  data_template: DataTemplate
): string => {
  if (element.type === 'rejected_custom_brand') {
    return '';
  }

  if (element.type === 'approved_custom_brand') {
    return '';
  }

  if (data_template?.product_name) {
    return `${element?.data_template?.product_name} đã được bán hết. Nhấn để chỉnh sửa số lượng sản phẩm trong kho`;
  }
  switch (data_template.product_status) {
    case ProductStatus.rejected:
      return `Sản phẩm của bạn đã bị từ chối phê duyệt vì lý do: ${element?.data_template?.note_admin}`;
    case ProductStatus.approved:
      return 'Sản phẩm của bạn đã được EMSO duyệt, từ giờ bạn có thể bán sản phẩm trên gian hàng của mình';
    case ProductStatus.warning:
      return `Sản phẩm của bạn đã bị hạn chế hiển thị vì lý do sau: ${element?.data_template?.note_admin}`;
    case ProductStatus.violated:
      return `Sản phẩm của bạn đã bị khoá vì lý do sau: ${element?.data_template?.note_admin}`;
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

export default descriptionNotification;
