import {
  DataTemplate,
  OrderChildStatus,
  OrderStatus,
  StatusRefundRequest
} from '../interface';

const showTitleRefundRequestStatus = (data_template: DataTemplate): string => {
  switch (data_template.refund_request_status) {
    case StatusRefundRequest.create_refund_request:
      return 'Yêu cầu trả hàng hoàn tiền mới';
    case StatusRefundRequest.new_comment_refund_request:
      return 'Thông tin trao đổi của người mua đã được cập nhật';
    case StatusRefundRequest.emso_approved_refund:
      return 'Khiếu nại trả hàng hoàn tiền của bạn đã được EMSO xét duyệt';
    case StatusRefundRequest.emso_rejected_refund:
      return 'Khiếu nại trả hàng hoàn tiền của bạn bị từ chối';
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

const showTitleByChildStatus = (data_template: DataTemplate): string => {
  switch (data_template.order_child_status) {
    case OrderChildStatus.emso_cancelled:
      return 'Kiện hàng đã bị huỷ bởi EMSO';
    case OrderChildStatus.buyer_cancelled:
      return 'Đã huỷ bởi người mua';
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

const showTitleByStatus = (data_template: DataTemplate): string => {
  switch (data_template.order_status) {
    case OrderStatus.pending:
      return 'Đơn hàng mới';
    case OrderStatus.order_confirmed:
      return 'Đã xác nhận thanh toán COD';
    case OrderStatus.cancelled:
      return showTitleByChildStatus(data_template);
    case OrderStatus.delivery_failed:
    case OrderStatus.shipping:
      return 'Giao hàng thất bại';
    case OrderStatus.finish:
      return 'Đã giao hàng thành công';
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

const titleNotification = (
  element: any,
  data_template: DataTemplate
): string => {
  switch (element.type) {
    case 'update_order_status':
      return showTitleByStatus(data_template);
    case 'status_refund_request':
      return showTitleRefundRequestStatus(data_template);
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

export default titleNotification;
