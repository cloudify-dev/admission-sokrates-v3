export interface SchoolLevelRelationModel {
  school_id?: number;
  school_name?: string;
  school_locations?: Array<{
    school_id?: number;
    school_level_id?: number;
    school_location_id?: number;
    school_short_name?: string;
  }>;
}
