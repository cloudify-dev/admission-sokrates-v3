export interface PersonnelEducationModel {
  staff_education_id: number;
  staff_id: number;
  institution_name: string;
  enrolled_from?: string;
  enrolled_to?: string;
  graduated?: string;
  degree?: string;
  field_of_study?: string;
  grade?: string;
}
