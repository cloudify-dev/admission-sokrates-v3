import {AdmissionCriteriaAssessmentModel} from './admission-criteria-assessment';

export interface AdmissionCriteriaModel {
  criteria_id?: number;
  tenant_uuid?: string;
  batch_id?: number;
  criteria_name?: string;
  criteria_min_score?: string;
  assessments?: Array<AdmissionCriteriaAssessmentModel>;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
}
