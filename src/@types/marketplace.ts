export interface TotalPriceCart {
  subtotal: number;
  item_cost_total: number;
  bundle_deal_total: number;
  discount_total: number;
  shop_voucher_discount: number;
}
// data DetailCampaignEmso
export interface CampaignDetail {
  id: string;
  account_id: string;
  title: string;
  start_date: string;
  due_date: string;
  start_registration_date: string;
  end_registration_date: string;
  conditions_participation: string;
  status: 'upcoming' | 'now' | 'past';
  position: number;
  description: string;
  campaign_type: string;
  approval_status: string;
  created_at: string;
  updated_at: string;
  account: {
    id: string;
    username: string;
    display_name: string;
    avatar_static: string;
    gender: string | null;
    earn_money: boolean;
    certified: boolean;
    identity_verification: boolean;
    active: boolean;
    avatar_media: string | null;
    banner: string | null;
  };
  account_approve: any;
  first_banner: {
    id: string;
    type: string;
    url: string;
    meta: {
      original: {
        width: number;
        height: number;
        size: string;
        aspect: number;
        average_color: string;
      };
      small: {
        width: number;
        height: number;
        size: string;
        aspect: number;
        average_color: string;
      };
    };
    preview_url: string;
    remote_url: string | null;
    preview_remote_url: string | null;
    show_url: string;
    status_id: string;
    description: string | null;
    created_at: string;
    frame: string | null;
  };
  second_banner: any;
  third_banner: any;
  campaign_product_variants: any[];
  campaign_products: any[];
  page: any;
  child_campaigns: ChildCampaign[];
  shop_registration_count: number;
}

export interface ProductAttribute {
  id: string;
  name: string;
  code: string;
  data_type: string;
  created_at: string;
  updated_at: string;
  count_values: number;
  list_units: any;
}

export interface ChildCampaign {
  id: string;
  campaign_id: string;
  start_date: string;
  due_date: string;
  child_campaign_promotions: ChildCampaignPromotion[];
}

export interface ChildCampaignPromotion {
  id: string;
  child_campaign_id: string;
  promotion: Promotion;
}

export interface Promotion {
  id: string;
  title: string;
  promotion_type: string;
  from_price: number;
  to_price: number;
  description: string;
  created_at: string;
  updated_at: string;
  product_categories: ProductCategory[];
}

export interface ProductCategory {
  id: string;
  text: string;
  icon: any;
  parent_category_id: string;
  has_children: boolean;
  level: number;
  parent_tree: string[];
  category_attributes: ProductAttribute[];
}
