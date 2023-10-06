import {ExtracurricularMasterCoachModel} from './extracurricular-master-coach';

export interface ExtracurricularMasterCoachExculModel {
  excul_coach_id?: number;
  excul_id?: number;
  coach_id?: number;
  name?: string;
  position?: string;
  coach_fee?: string;
  coaches?: Array<ExtracurricularMasterCoachModel>;
}
