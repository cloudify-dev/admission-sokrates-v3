export interface YearLevelGroupModel {
  pathway_id?: number;
  pathway_name?: string;
  year_levels?: Array<{
    school_level_id?: number;
    school_location_id?: number;
    school_level_relation_id?: number;
    order_number?: number;
    pathway_id?: number;
    pathway_name?: string;
    year_level_id?: number;
    year_level_name?: string;
    year_level_description?: string;
  }>;
}
