export interface DataReturnOrderStatus {
  title: string;
  description: string;
  time: string;
  url: string;
}

export enum OrderStatus {
  pending = 'pending',
  order_confirmed = 'order_confirmed',
  wait_shipping_units = 'wait_shipping_units',
  shipping_units_picked_up = 'shipping_units_picked_up',
  shipping = 'shipping',
  delivery_failed = 'delivery_failed',
  delivered = 'delivered',
  finish = 'finish',
  cancelled = 'cancelled',
  return = 'return'
}

export enum OrderChildStatus {
  lost = 'lost', // Hàng bị thất lạc
  waiting_to_return = 'waiting_to_return', // Giao lại cho người mua
  returning = 'returning', //Trả hàng cho người bán

  shipping_to_seller = 'shipping_to_seller', // Đang giao cho người bán
  delivered_to_seller = 'delivered_to_seller', // Đã trả cho người bán
  storage = 'storage', // Lưu kho
  emso_processing = 'emso_processing', // Emso đang xử lý
  request_success = 'request_success', // Yêu cầu thành công
  request_false = 'request_false', // Yêu cầu thất bại

  shop_waiting = 'shop_waiting', // Đang chờ shop xác nhận dùng trong hoàn tiền trả hàng
  shop_processing = 'shop_processing', // Shop đang xử lý
  shop_rejected = 'shop_rejected', // Shop từ chối yêu cầu hoàn tiền

  buyer_cancelled = 'buyer_cancelled', // Người mua hủy đơn hàng
  shop_cancelled = 'shop_cancelled', // Shop hủy đơn hàng
  emso_cancelled = 'emso_cancelled' // Emso hủy đơn hàng
}

export enum StatusRefundRequest {
  create_refund_request = 'create_refund_request', // Có yêu cầu trả hàng hoàn tiền mới
  new_comment_refund_request = 'new_comment_refund_request', // Có bình luận mới từ người mua
  emso_approved_refund = 'emso_approved_refund', // Emso từ chối với yêu cầu người mua
  emso_rejected_refund = 'emso_rejected_refund' // Emso đồng ý với yêu cầu người mua
}

export type RefundRequestStatus = StatusRefundRequest | any;

export enum ShippingMethod {
  COD = 'COD',
  VNPAY = 'VNPAY',
  VTCPAY = 'VTCPAY'
}

export interface DataTemplate {
  order_child_status: OrderChildStatus;
  order_status: OrderStatus;
  refund_request_status: RefundRequestStatus;
  shipping_method_id: ShippingMethod;
}
