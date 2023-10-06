export interface SurveyModel {
  checked: boolean;
  user?: any;
  form?: any;
  academic_year?: string;
  tenant_uuid?: string;
  class_name?: string;
  parent_name?: string;
  year_level_description?: string;
  student_name?: string;
  school_level_description?: string;
  nis?: string;
  personnel_id?: string;
  position?: string;
  survey_id?: number;
  start_date?: string;
  start_time?: string;
  end_date?: string;
  end_time?: string;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
  school_level_id?: number;
  survey_title_first_language?: string;
  survey_title_second_language?: string;
  survey_description_first_language?: string;
  survey_description_second_language?: string;
  school_location_id?: number;
  survey_closing_first_language?: string;
  survey_closing_second_language?: string;
  is_mandatory?: boolean;
  sibling_group?: boolean;
  survey_group?: number;
  role_id?: number;
  user_id?: number;
  user_uuid?: string;
  lastSurveyGroupNumber?: number;
  staffs?: string;
  students?: string;
  parents?: string;
  name?: string;
  survey?: any;
  role?: any;
  question?: any;
  form_transaction?: any;
  form_attribute?: any;
  survey_forms?: Array<FormModel>;
}

export interface FormModel {
  survey_form_id?: number;
  survey_form_type_id?: number;
  survey_form_title_first_language?: string;
  survey_form_title_second_language?: string;
  survey_form_description_first_language?: string;
  survey_form_description_second_language?: string;
  max_question?: number;
  survey_question_id?: number;
  question_order?: number;
  question_first_language?: string;
  question_second_language?: string;
  attribute_order?: number;
  score_range_first_language?: string;
  score_range_second_language?: string;
  option_first_language?: string;
  option_second_language?: string;
  row_first_language?: string;
  row_second_language?: string;
  column_first_language?: string;
  column_second_language?: string;
  minimal_score?: number;
  maximal_score?: number;

  // LINEAR SCALE
  linear_first_title?: string;
  linear_second_title?: string;
  linear_first_description?: string;
  linear_second_description?: string;
  linear_minimal_score?: number;
  linear_maximal_score?: number;
  linear_first_minimal_description?: string;
  linear_first_maximal_description?: string;
  linear_second_minimal_description?: string;
  linear_second_maximal_description?: string;
  linear_question_first?: string;
  linear_question_second?: string;

  // MULTIPLE CHOICE
  multiple_first_title?: string;
  multiple_second_title?: string;
  multiple_first_description?: string;
  multiple_second_description?: string;
  multiple_question_first?: string;
  multiple_question_second?: string;
  multiple_option_first?: string;
  multiple_option_second?: string;
  multiple_max_question?: number;

  // MULTIPLE CHOICE GRID
  multiple_grid_first_title?: string;
  multiple_grid_second_title?: string;
  multiple_grid_first_description?: string;
  multiple_grid_second_description?: string;
  multiple_grid_question_first?: string;
  multiple_grid_question_second?: string;
  multiple_grid_option_first?: string;
  multiple_grid_option_second?: string;

  // CHECKBOX CHOICE
  checkbox_first_title?: string;
  checkbox_second_title?: string;
  checkbox_first_description?: string;
  checkbox_second_description?: string;
  checkbox_question_first?: string;
  checkbox_question_second?: string;
  checkbox_option_first?: string;
  checkbox_option_second?: string;
  checkbox_max_question?: number;

  // CHECKBOX CHOICE GRID
  checkbox_grid_first_title?: string;
  checkbox_grid_second_title?: string;
  checkbox_grid_first_description?: string;
  checkbox_grid_second_description?: string;
  checkbox_grid_question_first?: string;
  checkbox_grid_question_second?: string;
  checkbox_grid_option_first?: string;
  checkbox_grid_option_second?: string;

  // PARAGRAPH ANSWER TEXT
  paragraph_first_title?: string;
  paragraph_second_title?: string;
  paragraph_first_description?: string;
  paragraph_second_description?: string;
  paragraph_question_first?: string;
  paragraph_question_second?: string;

  // CHECKBOX AND SHORT ANSWER TEXT
  checkbox_short_first_title?: string;
  checkbox_short_second_title?: string;
  checkbox_short_first_description?: string;
  checkbox_short_second_description?: string;
  checkbox_short_question_first?: string;
  checkbox_short_question_second?: string;
  maximum_answer?: number;

  // RATING SCALE
  rating_first_title?: string;
  rating_second_title?: string;
  rating_first_description?: string;
  rating_second_description?: string;
  rating_question_first?: string;
  rating_question_second?: string;
}

export interface ClassModelSurvey {
  class_name?: string;
}
