import {FormControl, FormGroup, Validators} from '@angular/forms';

export interface Student {
  student_id?: number | null;
  student_name?: string | null;
  nis?: string | null;
  is_loading?: boolean | false;
  class_id?: number | null;
  class_name?: string | null;
  class_member_id?: number | null;
  academic_year?: string | null;
  religion_name?: string | null;
  active?: boolean | false;
  period_id?: number | null;
  period_name?: string | null;
  school_level_name?: string | null;
  year_level_name?: string | null;
  nisn?: string | null;
  date_of_birth?: string | null;
  address_line_1?: string | null;
  unpaid_school_fee?: boolean | null;
  is_approved_confirmation?: boolean | null;
  selected?: boolean;
  enroll_school_location_id?: number | null;
  enroll_school_level_id?: number | null;
  enroll_year_level_id?: number | null;
  gender?: string | null;
  place_of_birth?: string | null;
  father_name?: string | null;
  father_cellular_number?: string | null;
  mother_name?: string | null;
  mother_cellular_number?: string | null;
  guardian_name?: string | null;
  guardian_cellular_number?: string | null;
}


export class StudentFormGroup extends FormGroup {

  constructor() {
    super({
      student_name: new FormControl(null, Validators.required),
      student_nickname: new FormControl(null, Validators.required),
      gender: new FormControl(null, Validators.required),
      religion_id: new FormControl(null),
      nationality_id: new FormControl(109),
      join_date_school: new FormControl(null, Validators.required),
      enroll_school_level_id: new FormControl(null, Validators.required),
      enroll_school_location_id: new FormControl(null, Validators.required),
      enroll_year_level_id: new FormControl(null, Validators.required),
      place_of_birth: new FormControl(null, Validators.required),
      date_of_birth: new FormControl(null, Validators.required),
      address_line1: new FormControl(null, Validators.required),
      //
      nis: new FormControl(null),
      nisn: new FormControl(null),
      enrollment_status: new FormControl(null, Validators.required),
      admission_form_id: new FormControl(null),
      child_status: new FormControl(null),
      passport_no: new FormControl(null),
      passport_expired_date: new FormControl(null),
      identification_number: new FormControl(null),
      phone_number: new FormControl(null),
      cellular_number: new FormControl(null),
      email_address: new FormControl(null, Validators.required),
      alternative_email_address: new FormControl(null),
      //
      country_id: new FormControl(null),
      province_id: new FormControl(null),
      city: new FormControl(null),
      districts: new FormControl(null),
      sub_district: new FormControl(null),
      village: new FormControl(null),
      postal_code: new FormControl(null),
      distance_to_school: new FormControl(null),
      transport_to_school: new FormControl(null),
      living_with: new FormControl(null),
      //
      current_country_id: new FormControl(null),
      current_province_id: new FormControl(null),
      current_city: new FormControl(null),
      current_districts: new FormControl(null),
      current_sub_district: new FormControl(null),
      current_village: new FormControl(null),
      current_address_line1: new FormControl(null),
      current_postal_code: new FormControl(null),
      //
      mailing_country_id: new FormControl(null),
      mailing_province_id: new FormControl(null),
      mailing_city: new FormControl(null),
      mailing_districts: new FormControl(null),
      mailing_sub_district: new FormControl(null),
      mailing_village: new FormControl(null),
      mailing_address_line1: new FormControl(null),
      mailing_postal_code: new FormControl(null),
      //
      student_photo_pathfile: new FormControl(null),
      //
      active_status: new FormControl(null),
      non_active_datetime: new FormControl(null),
      reason: new FormControl(null),
      kitas_no: new FormControl(null),
      kitas_expired_date: new FormControl(null),
    });
  }
}
