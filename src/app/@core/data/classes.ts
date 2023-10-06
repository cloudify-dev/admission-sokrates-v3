export interface ClassModel {
  class_id?: number;
  academic_calendar_id?: number;
  academic_year?: string;
  period_id?: number;
  period_name?: string;
  school_level_id?: number;
  school_level_name?: string;
  pathway_id?: number;
  school_level_relation_id?: number;
  order_number?: number;
  school_location_id?: number;
  school_short_name?: string;
  year_level_id?: number;
  year_level_name?: string;
  class_name: string;
  room_id?: number;
  staff_id?: number;
  staff_name?: string;
  co_staff_id?: number;
  co_staff_name?: string;
  students?: Array<Object>;
  total_class_member?: number;
}
