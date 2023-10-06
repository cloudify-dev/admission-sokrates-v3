import {SubjectModel} from './subjects';

export interface CompetencyModel {
  subject_id?: number;
  competency_level?: number;
  competency_id?: any;
  competency_name?: string;
  competency_description?: string;
  competency_calculation?: string;
  competency_weight?: number;
  competency_min_score?: number;
  competency_max_score?: number;

  parent_id?: any;

  colspan?: number;
  rowspan?: number;

  children?: Array<CompetencyModel>;
  has_child?: boolean;

  mode_edit?: boolean;
  is_new?: boolean;
}

export interface AcademicScoreParamModel {
  academic_year?: string;
  period_id?: number;

  subject_id?: number;
  class_id?: number;
  class_name?: string;
  staff_id?: number;
}

interface StudentModel {
  student_id: number;
  student_name: string;
  nis: string;
  class_name: string;

  score?: ScoreModel;
}

export interface ScoreUpdateModel extends ScoreModel {
  update_id?: number;
  update_score?: number;
  update_note?: string;
  previous_score?: number;
}

export interface ScoreUpdateHistoryModel extends ScoreUpdateModel {
  history_id?: number;
  status?: 'REJECTED' | 'APPROVED';
  reason?: string;
}

export interface ScoreRemedialModel extends ScoreModel {
  remedial_id?: number;
  is_latest_remedial?: boolean;
  remedial_idx?: number;
}

export interface ScoreModel {
  student_id?: number;
  subject_id?: number;
  competency_level?: number;
  competency_id?: number;

  score?: number;
  score_real?: number;

  score_temp?: number;

  is_input?: boolean;
  is_loading?: boolean;
  is_included?: boolean;
  is_remedial?: boolean;

  update_score?: number;
  update_note?: string;

  created_at?: string;

  histories?: Array<ScoreUpdateHistoryModel>;
  remedials?: Array<ScoreRemedialModel>;
}

export interface StudentScoreModel {
  [key: number]: {
    [key: number]: ScoreModel,
  };
}

export interface AcademicScoreTableModel {
  subject: SubjectModel;
  students: Array<StudentModel>;
  competency: { [key: number]: Array<CompetencyModel> };
  competencies_lowest: Array<CompetencyModel>;
  student_score: StudentScoreModel;
  view_only: boolean;
}


export function scoreInputValidator(model, minScore, maxScore) {
  if (model === -1 || model === -2 || model === -3) {
    return model;
  }

  if (model < minScore && model !== -1) {
    return null;
  }

  if (model > maxScore) {
    return maxScore;
  }

  const truncateTo2Decimals = (unRouned, nrOfDecimals = 2) => {
    const parts = String(unRouned).split('.');
    if (parts.length !== 2) {
      return unRouned;
    }
    const newDecimals = parts[1].slice(0, nrOfDecimals),
      newString = `${parts[0]}.${newDecimals}`;

    return Number(newString);
  };

  return truncateTo2Decimals(model);
}
