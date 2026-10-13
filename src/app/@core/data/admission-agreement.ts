export interface AdmissionAgreementModel {
  agreement_master_id?: number;
  tenant_uuid?: string;
  agreement_title?: string;
  agreement_content?: Text;
  agreement_active_status?: string;
  school_location_ids?: number[];
  school_location_names?: string;
  created_by?: string;
  created_by_name?: string;
  updated_by?: string;
  updated_by_name?: string;
  deleted_by?: string;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
}
