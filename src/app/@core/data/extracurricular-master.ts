import {ExtracurricularMasterScoreRangeModel} from './extracurricular-master-score-range';
import {ExtracurricularMasterScheduleModel} from './extracurricular-master-schedule';
import {ExtracurricularMasterCoachExculModel} from './extracurricular-master-coach-excul';
import {ExtracurricularMasterSupervisorModel} from './extracurricular-master-supervisor';
import {ExtracurricularMasterParticipantModel} from './extracurricular-master-participant';
import {ExtracurricularMasterYearLevelModel} from './extracurricular-master-year-level';

export interface ExtracurricularMasterModel {
  excul_id?: number;
  schedule?: {
    academic_year?: number;
    extracurricular_name?: string;
    extracurricular_description?: string;
    excul_category_id?: number;
    category_name?: string;
    category_description?: string;
    start_date?: any;
    end_date?: any;
    has_coach?: boolean;
    max_registration_date?: any;
    sessions?: number;
    school_location_id?: number;
    school_location_name?: string;
    school_short_name?: string;
    school_id?: number;
    school_name?: string;
    school_address?: string;
    city?: string;
    province?: string;
    has_supervisor?: boolean;
    activity_start_date?: any;
    activity_end_date?: any;
    activity_schedule_day?: string;
    activity_schedule_time?: string;
    status?: string;
    schedules?: Array<ExtracurricularMasterScheduleModel>;
    coaches?: Array<ExtracurricularMasterCoachExculModel>;
    supervisors?: Array<ExtracurricularMasterSupervisorModel>;
    year_levels?: Array<ExtracurricularMasterYearLevelModel>;
  };
  attendance_and_score?: {
    is_scoring?: boolean;
    is_attendance?: boolean;
    score_ranges?: Array<ExtracurricularMasterScoreRangeModel>;
  };
  activity_and_fee?: {
    equipment_fee?: number;
    venue_fee?: number;
    other_fee?: number;
    total_fee?: number;
    coach_fee?: number;
    participation_fee?: number;
    status?: string;
    mandatory?: boolean;
    excul_mapping_id?: number;
    excul_mixed_id?: number;
    excul_rule_id?: number;
  };
  participant?: {
    participant?: number;
    minimum_participant?: number;
    maximum_participant?: number;
    mandatory?: boolean;
    participants?: Array<ExtracurricularMasterParticipantModel>;
  };
}
