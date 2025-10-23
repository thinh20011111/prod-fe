import { DataTemplate, OrderStatus, StatusRefundRequest } from '../interface';

const URLByRefundRequest = (
  element: any,
  data_template: DataTemplate
): string => {
  switch (data_template.refund_request_status) {
    case StatusRefundRequest.create_refund_request:
    case StatusRefundRequest.new_comment_refund_request:
    case StatusRefundRequest.emso_approved_refund:
    case StatusRefundRequest.emso_rejected_refund:
      return `/products/return_for_refund/${element?.activity_id}`;
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

const URLByOrder = (element: any, data_template: DataTemplate): string => {
  switch (data_template.order_status) {
    case OrderStatus.pending:
    case OrderStatus.cancelled:
    case OrderStatus.shipping:
    case OrderStatus.delivery_failed:
    case OrderStatus.finish:
      return `/marketplace/shop/product_order/${element?.activity_id}?page_id=${element?.page_owner?.id}`;
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

const URLNotification = (element: any, data_template: DataTemplate): string => {
  switch (element.type) {
    case 'update_order_status':
      return URLByOrder(element, data_template);
    case 'status_refund_request':
      return URLByRefundRequest(element, data_template);
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

export default URLNotification;
