export interface DataReturnProductStatus {
  title: string;
  description: string;
  time: string;
  url: string;
}

export interface DataTemplate {
  note_admin: null | undefined | string;
  product_status: undefined | ProductStatus;
  product_name: undefined | string; // trường hợp sản phẩm hết hàng chỉ có 1 key product_name
}

export enum ProductStatus {
  rejected = 'rejected',
  approved = 'approved',
  warning = 'warning',
  violated = 'violated'
}
