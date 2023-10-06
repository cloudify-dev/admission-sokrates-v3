export interface OthersDataModel {
  // Student Additional Category
  tenant_uuid?: string;
  student_additional_category_id?: number;
  category_code?: string;
  category_description?: string;
  category_order?: number;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;

  // Student Additional Data
  student_additional_data_id?: number;
  student_id?: number;
  school_level_id?: number;
  additional_description?: string;
}
