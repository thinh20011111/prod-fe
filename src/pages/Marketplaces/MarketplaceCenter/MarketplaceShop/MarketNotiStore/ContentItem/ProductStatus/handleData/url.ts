import { ProductStatus, DataTemplate } from '../interface';

const URLNotification = (element: any, data_template: DataTemplate): string => {
  if (element.type === 'rejected_custom_brand') {
    return `/marketplace/shop/brand?page_id=${element?.page_owner?.id}`;
  }

  if (element.type === 'approved_custom_brand') {
    return `/marketplace/shop/brand?page_id=${element?.page_owner?.id}`;
  }

  if (data_template?.product_name) {
    return `/marketplace/shop/edit_product?page_id=${element?.page_owner?.id}&id_product=${element?.activity_id}`;
  }

  switch (data_template.product_status) {
    case ProductStatus.approved:
      return `/marketplace/shop/product_hosting?page_id=${element?.page_owner?.id}&page=1&type=is_active`;
    case ProductStatus.rejected:
    case ProductStatus.warning:
    case ProductStatus.violated:
      return `/marketplace/shop/product_hosting?page_id=${element?.page_owner?.id}&page=1&type=violet_product`;
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

export default URLNotification;
