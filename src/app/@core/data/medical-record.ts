export interface MedicalRecordModel {
    student_id?: number;
    student_name?: string;
    nis?: number;
    pathway_name?: string;
    year_level_name?: string;
    subject_name?: string;
    class_name?: string;

    // Medical Record Status
    medical_record_status_id?: number;
    visit_date?: string;
    status?: string;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string;

    // Medical Visit Category
    student_medical_visit_category_id?: number;
    category_name?: string;
    priority?: boolean;
    is_radio?: boolean;

    categoryList?: [MedicalRecordModel];
  }
