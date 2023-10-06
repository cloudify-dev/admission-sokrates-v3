export interface SettingSchoolFee {
  academic_year?: string;
  category?: string;
  school_fee_name?: string;
  description?: string;
  school_fee_status?: string;
  // If periodic, read paymentsPeriodic. If not periodic, read payments Monthly
  periodic: boolean;
  paymentsPeriodic?: {
    total_fee: number;
    fee_name: string;
    start_date: Date;
    end_date: Date;
    total_payment: number;
  }[];
  paymentsMonthly?: {
    total_fee: number;
    start_date: number;
    due_date: number;
    months:
      {
        month_name: string;
        month_index: number;
      }[]

  };


  // Reference periodicTable in payload.json file
  deposit?: number | null;


  // Student Section
  students?:
    {
      student_id: number;
      class_id: number;

    }[];
  // Discount section
  hasDiscount?: boolean;

  discount?: {
    discount_description: string;
    discount_type: 'NOMINAL'| 'PERCENTAGE';
    discount_amount?: number;
  }[];

  // Fine Section
  fine?: number | null;

  // Approvers
  user_id_approver_1?: number | null;
  user_id_approver_2?: number | null;
}

export interface SettingSchoolFeeDataBase {
  tenant_uuid?: string;
  student_id?: number;
  class_id?: number;
  academic_year?: string;
  school_fee_name?: string;
  description?: string;
  fine?: number;
  periodic?: boolean;
  fee_name?: string;
  total_fee?: number;
  total_payment?: number;
  school_fee_status?: 'Submitted'| 'Approved 1' | 'Accept' | 'Rejected' | 'Revised';
  user_id_approver_1?: number | null;
  user_id_approver_2?: number | null;
  approver_1_status?: boolean;
  approver_2_status?: boolean;
  approver_1_date?: Date | null;
  approver_2_date?: Date | null;
  start_date?: Date;
  due_date?: Date;
  deposit?: number;
  category?: string;

  hasDiscount?: boolean;
  discount_type?: 'Percentage'| 'Nominal';
  discount_description?: string;
  discount_amount?: number;

  created_at?: Date;
  updated_at?: Date | null;
  deleted_at?: Date | null;
}

export interface ListFilterQuery {
  academic_year?: string | undefined;
  school_level_id?:  number | undefined;
  year_level_id?: number | undefined;
  class_id?: number | undefined;
  category?: string | undefined;
  school_fee_status?: string | undefined;
  period_id: number | undefined;
}
