import { FormControl, FormGroup, Validators } from '@angular/forms';

export interface PersonnelModel {
  tenant_uuid: string;
  staff_id: number;
  staff_name?: string;
  user_id?: string;
  personnel_id?: string;
  position?: string;
  teaching_role?: string;
  supervisor?: number;
  supervisor_name?: string;
  join_date_to_school?: string;
  gender?: string;
  religion_id?: number;
  religion_name?: string;
  place_of_birth?: string;
  date_of_birth?: string;
  marital_status?: string;
  nationality_id?: number;
  nationality_name?: string;
  identification_number?: string;
  passport_no?: string;
  passport_expired_date?: string;
  kitas_no?: string;
  kitas_expired_date?: string;
  phone_number?: string;
  cellular_number?: string;
  email?: string;
  address_line1?: string;
  city?: string;
  postal_code?: string;
  province_id?: number;
  province_name?: string;
  country_id?: number;
  country_name?: string;
  mailing_address_line1?: string;
  mailing_city?: string;
  mailing_postal_code?: string;
  mailing_province_id?: number;
  mailing_province_name?: string;
  mailing_country_id?: number;
  mailing_country_name?: string;
  current_address_line1?: string;
  current_city?: string;
  current_postal_code?: string;
  current_province_id?: number;
  current_province_name?: string;
  current_country_id?: number;
  current_country_name?: string;
  employment_type?: string;
  teacher_photo_pathfile?: any;
  teaching_load?: number;
  teaching_save?: number;
  active: boolean;
  department?: string;
  non_active_datetime?: string;
  user_uuid?: string;
  reason?: string;
  digital_signature?: string;
  school_name?: string;
  school_id?: number;
  school_level_id?: number;
  school_level_name?: string;
  school_location_id?: number;
  school_location_name?: string;
  role_id?: number;
  role_name?: string;
  s3?: any;
}

export class PersonnelFormGroup extends FormGroup {
  constructor() {
    super({
      staff_name: new FormControl(null, Validators.required),
      personnel_id: new FormControl(null, Validators.required),
      position: new FormControl(null, Validators.required),
      role_id: new FormControl(385, Validators.required),
      teaching_role: new FormControl('Guru', Validators.required),
      supervisor: new FormControl(null),
      join_date_to_school: new FormControl(null, Validators.required),
      gender: new FormControl(null, Validators.required),
      religion_id: new FormControl(null, Validators.required),
      place_of_birth: new FormControl(null, Validators.required),
      date_of_birth: new FormControl(null, Validators.required),
      marital_status: new FormControl(null),
      nationality_id: new FormControl(109, Validators.required),
      identification_number: new FormControl(null),
      passport_no: new FormControl(null),
      passport_expired_date: new FormControl(null),
      kitas_no: new FormControl(null),
      kitas_expired_date: new FormControl(null),
      phone_number: new FormControl(null),
      cellular_number: new FormControl(null, Validators.required),
      email: new FormControl(null, Validators.required),
      address_line1: new FormControl(null),
      city: new FormControl(null),
      postal_code: new FormControl(null),
      province_id: new FormControl(null),
      country_id: new FormControl(109),
      mailing_address_line1: new FormControl(null),
      mailing_city: new FormControl(null),
      mailing_postal_code: new FormControl(null),
      mailing_province_id: new FormControl(null),
      mailing_country_id: new FormControl(109),
      current_address_line1: new FormControl(null),
      current_city: new FormControl(null),
      current_postal_code: new FormControl(null),
      current_province_id: new FormControl(null),
      current_country_id: new FormControl(109),
      employment_type: new FormControl(null, Validators.required),
      teacher_photo_pathfile: new FormControl(null),
      department: new FormControl(null),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      is_set_mailing_address: new FormControl(false),
      is_set_current_address: new FormControl(false),
    });
  }
}
