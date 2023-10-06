export interface SchoolSettingSubjectDetailModel {
  subject_master_id?: number;
  academic_year?: string;
  school_level_relation_id?: number;
  period_id?: number;
  period_name?: string;
  school_location_id?: number;
  school_location_name?: string;
  school_level_id?: number;
  year_level_id?: number;
  year_level_name?: string;
  subject_category?: string;
  subject_code?: string;
  subject_name?: string;
  pathway_id?: number;
  subject_description?: string;
  subject_schedule?: string;
  subject_report_card_mid?: string;
  subject_report_card_sem?: string;
  subject_order_mid?: string;
  subject_order_sem?: string;
  subject_min_score?: number;
  is_multi_teacher?: boolean;
}
