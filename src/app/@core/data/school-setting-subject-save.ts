export interface SchoolSettingSubjectSaveModel {
  subject_master_id?: number;
  academic_year?: string;
  period_id?: number;
  school_location_id?: number;
  school_level_id?: number;
  year_level_id?: number;
  subject_category?: string;
  subject_code?: string;
  subject_name?: string;
  pathway_id?: Array<number>;
  subject_description?: string;
  subject_name_on_schedule?: string;
  subject_name_on_mid_report_card?: string;
  subject_name_on_semester_report_card?: string;
  subject_order_on_mid_report_card?: string;
  subject_order_on_semester_report_card?: string;
  passing_grade?: number;
  sessions_per_week?: number;
  multi_teacher?: boolean;
}
