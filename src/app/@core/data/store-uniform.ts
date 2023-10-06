import {S3Model} from './s3';

export interface UniformModel {
  checked: boolean;
  s3: S3Model;
  uniform_id?: number;
  school_level_ids?: Array<number>;
  school_level_name?: Array<string>;
  school_location_ids?: Array<number>;
  school_location_name?: Array<string>;
  product_name?: string;
  gender?: string;
  min_sell?: number;
  max_sell?: number;
  image?: any; // attachment
  attachment?: string;
  status?: string;

  uniform_type_id?: number;
  uniform_type?: string;

  uniform_sizes?: Array<UniformSizePriceModel>;

  measurement_categories?: Array<UniformSizeMeasurementModel>;

  school_location_level?: string;
  uniform_type_product_name?: string;
}

export interface UniformTypeModel {
  uniform_type_id?: number;
  uniform_type?: string;
}

export interface UniformSizeMeasurementModel {
  uniform_size_measurement_id?: number;
  size?: string;
  size_in_number?: number;
  measurement_category?: string;
  measurement_in_number?: number;

  uniform_id?: number;
}

export interface UniformSizePriceModel {
  uniform_size_price_id?: number;
  size?: string;
  size_in_number?: number;
  price?: number;

  uniform_id?: number;
}
