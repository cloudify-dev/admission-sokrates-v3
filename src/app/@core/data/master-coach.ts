import { MasterCoachHistoryModel } from './master-coach-history';
import {S3Model} from './s3';

export interface MasterCoachModel {

  coach_profile?: {
    coach_id?: number;
    school_location_id?: number;
    position?: string;
    name?: string;
    gender?: string;
    religion_id?: number;
    religion_name?: string;
    place_of_birth?: string;
    date_of_birth?: Date;
    marital_status?: string;
    nationality_id?: number;
    nationality_name?: string;
    nationality_id_type?: number;
    nationality_id_number?: string;
    npwp?: string;
    phone_number?: string;
    cellular_number?: string;
    email_address?: string;
    alternative_email_address?: string;
    country_id?: number;
    country_name?: string;
    province_id?: number;
    province_name?: string;
    city?: string;
    full_address?: string;
    postal_code?: string;
    coach_fee?: string;
    bank_account?: string;
    account_number?: string;
    account_holder_name?: string;
    bank_office_branch?: string;
    institute_name?: string;
    institute_office_number?: string;
    institute_email_address?: string;
    institute_address?: string;
    coach_id_number?: string;
    coach_photo_pathfile?: string;
    coach_remarks?: string;
    s3: S3Model;
  };
  coach_history?: [MasterCoachHistoryModel];
}
