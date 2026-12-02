import {AdmissionCriteriaModel} from './admission-criteria';
import {AdmissionBatchStepModel} from './admission-batch-step';

export interface AdmissionBatchModel {
  batch_id?: number;
  tenant_uuid?: string;
  academic_year?: string;
  school_location_id?: number;
  batch_name?: string;
  participant_category?: string;
  start_datetime?: string;
  end_datetime?: string;
  final_payment_date?: string;
  final_payment_amount?: string;
  form_code?: string;
  payment_first?: boolean;
  batch_notes?: string;
  final_payments?: Array<any>;
  registration_payment_date?: string;
  registration_payment_amount?: string;
  /** Destination bank account for manual registration transfer */
  registration_payment_bank_account_id?: number;
  /** Destination bank account for manual final transfer */
  final_payment_bank_account_id?: number;
  is_online?: boolean;
  is_offline?: boolean;
  has_required_files?: boolean;
  school_location_name?: string;
  criteria?: Array<AdmissionCriteriaModel>;
  registration_steps?: Array<AdmissionBatchStepModel>;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
  max_register?: string;
  max_accepted?: string;
}
