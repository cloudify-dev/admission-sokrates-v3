export interface ExtracurricularModel {
  excul_id?: number;
  academic_year?: string;
  extracurricular_name?: string;
  extracurricular_description?: string;
  excul_category_id?: number;
  start_date?: string;
  end_date?: string;
  is_scoring?: boolean;
  minimum_participant?: number;
  maximum_participant?: number;
  participation_fee?: number;
  is_attendance?: boolean;
  status?: string;
  has_coach?: boolean;
  equipment_fee?: string;
  venue_fee?: string;
  other_fee?: string;
  total_fee?: string;
  sessions?: string;
  coach_fee?: string;
}
