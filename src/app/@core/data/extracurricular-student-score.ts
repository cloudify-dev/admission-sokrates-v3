import {ExtracurricularStudentScoreDetailModel} from './extracurricular-student-score-detail';

export interface ExtracurricularStudentScoreModel {
  excul_id?: number;
  student_id?: string;
  excul_student_score_id?: number;
  class?: string;
  student_name?: string;
  score_detail?: Array<ExtracurricularStudentScoreDetailModel>;
  student_comment?: string;
}
