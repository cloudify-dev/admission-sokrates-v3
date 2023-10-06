export interface MasterPredicateModel {
  tenant_uuid?: string;
  subject_id?: number;
  min_score_predicate?: number;
  max_score_predicate?: number;
  predicate?: string;
  comment_by?: string;
  comment_type?: string;
  kkm_type?: string;
  kkm?: number;
  preamble?: string;
  penghubung?: string;
  description?: string;
  description2?: string;
  limit?: number;
  is_detail?: boolean;
}
