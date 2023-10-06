import {S3Model} from './s3';

export interface StationeryModel {
  checked: boolean;
  s3: S3Model;
  stationery_id?: number;
  school_location_ids?: Array<number>;
  school_location_name?: Array<string>;
  school_level_ids?: Array<number>;
  school_level_name?: Array<string>;
  product_name?: string;
  product_code?: string;
  brand?: string;
  description?: string;
  purchase_price?: number;
  sell_price?: number;
  min_sell?: number;
  max_sell?: number;
  image?: any; // attachment
  attachment?: string;
  status?: string;

  stationery_type_id?: number;
  stationery_type?: string;

  school_location_level?: string;
  brand_product_name?: string;
}

export interface StationeryTypeModel {
  stationery_type_id?: number;
  stationery_type?: string;
}
