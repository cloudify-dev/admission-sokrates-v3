export interface ExculAttendanceDetail {
  academic_year?: string;
  excul_name?: string;
  category_name?: string;
  participant_fee?: number;
  minimum_participant?: number;
  maximum_participant?: number;
  is_attendance?: boolean;
  sessions?: number;
  students?: number;
  start_date?: string;
  end_date?: string;
  start_time?: string;
  end_time?: string;
}
