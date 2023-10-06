export interface ExtracurricularRuleModel {
  rule_id?: number;
  rule_description?: string;
  excul_mixed_id?: number;
  minimum_excul_selection?: number;
  maximum_excul_selection?: number;
  school_level_id?: number;
  school_level_name?: string;
  order_number?: number;
  year_level_id?: number;
  year_level_name?: string;
  year_level_description?: string;
  year_level?: [ExtracurricularRuleModel];
  school_location?: string;
  status?: boolean;
  can_be_deleted?: boolean;

  deleted_excul_mixed_year_level?: any;
  excul_mixed_year_level?: any;

  // school location
  school_location_id?: number;
  school_id?: number;
  school_short_name?: string;
  school_location_name?: string;
}
