import {S3Model} from './s3';

interface FileObject {
  name: string;
  type: string;
}

export interface OtherProductModel {
  checked: boolean;
  other_product_id?: number;
  school_location_ids?: Array<number>;
  school_location_name?: Array<string>;
  school_level_ids?: Array<number>;
  school_level_name?: Array<string>;
  product_name?: string;
  product_code?: string;
  description?: string;
  purchase_price?: number;
  sell_price?: number;
  min_sell?: number;
  max_sell?: number;
  image?: FileObject;
  s3?: S3Model; // attachment
  attachment?: string;
  status?: string;
  school_location_level?: string;
}
