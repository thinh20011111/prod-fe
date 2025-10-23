export const listStatusTimeShop = [
  { text: `Tất cả`, id: 'all' },
  {
    text: `Đang diễn ra`,
    id: 'now'
  },
  {
    text: `Sắp diễn ra`,
    id: 'upcoming'
  },
  {
    text: `Đã kết thúc`,
    id: 'past'
  }
] as const;

export const listMenuManageProduct = [
  { text: `Tất cả`, id: 'all' },
  {
    text: `Đang hoạt động `,
    id: 'is_active'
  },
  // {
  //   text: `Hết hàng`,
  //   id: 'out_product'
  // },
  {
    text: 'Chờ duyệt',
    id: 'product_waiting'
  },
  // {
  //   text: 'Trả lại',
  //   id: 'rejected'
  // },
  {
    text: 'Nháp',
    id: 'product_draft'
  },
  {
    text: `Vi phạm`,
    id: 'violet_product'
  },
  {
    text: `Đã ẩn`,
    id: 'visibility'
  }
];

export const listMenuOrder = [
  {
    text: 'Tất cả',
    id: 'all',
    status: null
  },
  {
    text: 'Chờ xác nhận',
    id: 'pending',
    status: ['pending']
  },
  {
    text: 'Chờ lấy hàng',
    id: 'waiting_for_delivery',
    status: [
      'order_confirmed',
      'wait_shipping_units',
      'shipping_units_picked_up'
    ],
    child_status: [
      {
        text: 'Tất cả',
        id: 'all',
        status: [
          'order_confirmed',
          'wait_shipping_units',
          'shipping_units_picked_up'
        ]
      },
      {
        text: 'Đã xác nhận',
        id: 'order_confirmed',
        status: ['order_confirmed']
      },
      {
        text: 'Chờ ĐVVC đến lấy hàng',
        id: 'wait_shipping_units',
        status: ['wait_shipping_units']
      },
      {
        text: 'ĐVVC đã lấy hàng',
        id: 'shipping_units_picked_up',
        status: ['shipping_units_picked_up']
      }
    ]
  },
  {
    text: 'Đang giao',
    id: 'shipping',
    status: ['shipping']
  },
  {
    text: 'Đã giao',
    id: 'delivered',
    status: ['delivered']
  },
  {
    text: 'Đơn hủy',
    id: 'cancelled',
    status: ['cancelled']
  },
  {
    text: 'Trả hàng/hoàn tiền',
    id: 'return',
    status: ['return'],
    child_status: [
      { text: 'Tất cả', id: 'return', status: ['return'] },
      { text: 'Xác nhận yêu cầu', id: 'shop_waiting', status: 'shop_waiting' },
      { text: 'Đang xử lý', id: 'shop_processing', status: 'shop_processing' },
      {
        text: 'EMSO đang xử lý',
        id: 'emso_processing',
        status: 'emso_processing'
      },
      { text: 'Hoàn tiền thành công', id: 'request_success', status: 'request_success' },
      { text: 'Hoàn tiền thất bại', id: 'request_false', status: 'request_false' }
    ]
  },
  {
    text: 'Đơn giao không thành công',
    id: 'delivery_failed',
    status: ['delivery_failed'],
    child_status: [
      { text: 'Tất cả', id: 'delivery_failed', status: ['delivery_failed'] },
      {
        text: 'Đang trả hàng',
        id: 'shipping_to_seller',
        status: 'shipping_to_seller'
      },
      {
        text: 'Đã trả hàng',
        id: 'delivered_to_seller',
        status: 'delivered_to_seller'
      },
      { text: 'Lưu kho', id: 'storage', status: 'storage' },
      {
        text: 'EMSO đang xử lý',
        id: 'emso_processing',
        status: 'emso_processing'
      },
      { text: 'Thành công', id: 'request_success', status: 'request_success' },
      { text: 'Thất bại', id: 'request_false', status: 'request_false' }
    ]
  }
] as const;
