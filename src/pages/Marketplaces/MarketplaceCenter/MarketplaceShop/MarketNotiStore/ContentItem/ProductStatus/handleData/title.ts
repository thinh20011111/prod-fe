import { ProductStatus, DataTemplate } from '../interface';

const titleNotification = (
  element: any,
  data_template: DataTemplate
): string => {
  if (element.type === 'rejected_custom_brand') {
    return 'Thương hiệu của bạn đã được phê duyệt thất bại';
  }

  if (element.type === 'approved_custom_brand') {
    return 'Thương hiệu của bạn đã được phê duyệt thành công';
  }

  if (data_template?.product_name) {
    return 'Sản phẩm đã hết hàng';
  }

  switch (data_template.product_status) {
    case ProductStatus.rejected:
      return 'Sản phẩm đã bị từ chối';
    case ProductStatus.approved:
      return 'Sản phẩm đã được duyệt';
    case ProductStatus.warning:
      return 'Sản phẩm của bạn đã bị hạn chế hiển thị';
    case ProductStatus.violated:
      return 'Sản phẩm đã bị khoá';
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

export default titleNotification;
