import {ExtracurricularMasterSupervisorModel} from './extracurricular-master-supervisor';

export interface ExtracurricularMasterSupervisorExculModel {
  excul_supervisor_id?: number;
  excul_id?: number;
  staff_id?: number;
  personnel_id?: number;
  school_name?: string;
  email?: string;
  position?: string;
  supervisors?: Array<ExtracurricularMasterSupervisorModel>;
}
