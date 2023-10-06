export interface WorkingExperienceModel {
  staff_working_experience_id: number;
  staff_id: number;
  employer_name: string;
  position?: string;
  location?: string;
  working_period_from?: string;
  working_period_to?: string;
  description?: string;
}
