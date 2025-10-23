import {
  DataTemplate,
  OrderChildStatus,
  OrderStatus,
  StatusRefundRequest
} from '../interface';

const showDescriptionRefundRequestStatus = (
  element: any,
  data_template: DataTemplate
): string => {
  switch (data_template.refund_request_status) {
    case StatusRefundRequest.create_refund_request:
      return `Bạn có 1 yêu cầu trả hàng hoàn tiền mới ${element.activity_id}.`;
    case StatusRefundRequest.new_comment_refund_request:
      return `Người mua của bạn đã cập nhật phản hồi tại đơn trả hàng ${element.activity_id}, vui lòng chọn xem chi tiết để xem thông tin.`;
    case StatusRefundRequest.emso_approved_refund:
      return 'Khiếu nại trả hàng hoàn tiền của bạn đã được EMSO xét duyệt. Số dư từ đơn hàng của bạn sẽ được giữ nguyên.';
    case StatusRefundRequest.emso_rejected_refund:
      return `Khiếu nại trả hàng hoàn tiền của bạn đã bị EMSO từ chối với lý do: ${
        false || 'Không có dữ liệu'
      }`;
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

const showDescriptionByChildStatus = (
  element: any,
  data_template: DataTemplate
): string => {
  switch (data_template.order_child_status) {
    case OrderChildStatus.emso_cancelled:
      return `Đơn hàng ${element.activity_id} đã bị hủy vì bạn không gửi hàng cho đơn vị vận chuyển đúng thời gian quy định.`;
    case OrderChildStatus.buyer_cancelled:
      return `Đơn hàng ${element.activity_id} đã được hủy bởi Người mua ${element.account.display_name}. Vui lòng không gửi hàng cho đơn vị vận chuyển.`;
    case OrderChildStatus.lost:
      return `Đơn hàng ${element.activity_id} giao thất bại lần do đơn vị vận chuyển làm thất lạc sản phẩm. Số tiền thanh toán bồi thường đang được hoàn lại vào tài khoản của bạn.`;
    case OrderChildStatus.waiting_to_return:
      return `Đơn hàng ${element.activity_id} giao thất bại do người mua không nhận hàng. Đơn vị vận chuyển đang tiến hành quy trình giao lại.`;
    case OrderChildStatus.returning:
      return `Đơn hàng ${element?.activity_id} giao thất bại người mua không nhận hàng. Đơn vị vận chuyển đang tiến hành quy trình trả hàng cho người bán.`;
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

const showDescriptionByStatus = (
  element: any,
  data_template: DataTemplate
): string => {
  switch (data_template.order_status) {
    case OrderStatus.pending:
      return `${element.account.display_name} đã đặt một đơn hàng ${data_template.shipping_method_id} ${element.activity_id}. Vui lòng không giao hàng cho đến khi Mã vận đơn được cập nhật trong chi tiết đơn hàng.`;
    case OrderStatus.order_confirmed:
      return 'Đã xác nhận thanh toán COD';
    case OrderStatus.cancelled:
    case OrderStatus.shipping:
    case OrderStatus.delivery_failed:
      return showDescriptionByChildStatus(element, data_template);
    case OrderStatus.finish:
      return `Đơn hàng ${element?.activity_id} đã được giao thành công cho người mua. Số tiền thanh toán đã được chuyển vào tài khoản EMSO của bạn.`;
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

const descriptionNotification = (
  element: any,
  data_template: DataTemplate
): string => {
  switch (element.type) {
    case 'update_order_status':
      return showDescriptionByStatus(element, data_template);
    case 'status_refund_request':
      return showDescriptionRefundRequestStatus(element, data_template);
    default:
      return 'Dữ liệu khác với bản BA';
  }
};

export default descriptionNotification;
