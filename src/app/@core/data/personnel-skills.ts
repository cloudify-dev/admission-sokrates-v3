
export interface PersonnelSkillModel {
  staff_skill_id: number;
  staff_id: number;
  certification_training: string;
  institution_vendor?: string;
  learning_period_from?: string;
  learning_period_to?: string;
  description?: string;
}
