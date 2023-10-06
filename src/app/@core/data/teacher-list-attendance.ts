export interface TeacherListAttendanceData {
  personnel_name: string;
  personnel_id?: number;
  staff_id?: number;
  attendance_id?: number;
  late?: boolean;
  tap_in?: string;
  tap_out?: string;
  note?: string;
}
