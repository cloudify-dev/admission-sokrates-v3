import {ExtracurricularMasterScoreDetailModel} from './extracurricular-master-score-detail';

export interface ExtracurricularMasterScoreRangeModel {
  excul_score_range_id?: number;
  excul_id?: number;
  score_name?: string;
  details?: number;
  score_details?: Array<ExtracurricularMasterScoreDetailModel>;
}
