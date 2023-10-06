export interface PersonnelEmploymentModel {
  staff_employment_id: number;
  staff_id: number;
  department: string;
  teaching_role: string;
  class: string;
  position: string;
  subject: string;
  employment_type: string;
  employment_period_from?: string;
  employment_period_to?: string;

}
