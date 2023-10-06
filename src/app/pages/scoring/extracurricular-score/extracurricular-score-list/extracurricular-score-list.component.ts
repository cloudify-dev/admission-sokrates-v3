import {Component, OnInit} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup} from '@angular/forms';
import {AcademicYearModel} from '../../../../@core/data/academic-year';
import {SchoolLevelModel} from '../../../../@core/data/school-level';
import {ExtracurricularStudentScoreModel} from '../../../../@core/data/extracurricular-student-score';
import {ExtracurricularStudentScoreDetailModel} from '../../../../@core/data/extracurricular-student-score-detail';

@Component({
  selector: 'skr-extracurricular-score-list',
  templateUrl: './extracurricular-score-list.component.html',
  styleUrls: ['./extracurricular-score-list.component.scss'],
})
export class ExtracurricularScoreListComponent implements OnInit {

  form: FormGroup;
  error = false;
  loading = {
    init: true,
    save: false,
  };
  mode = {
    input_score: true,
    upload_score: false,
  };
  selectedAcademicYear: AcademicYearModel = null;
  selectedLevel: SchoolLevelModel = null;
  selectedExcul: any;
  file: File;
  scoreLegend = [
    {
      excul_id: 1,
      is_scoring: false,
      excul_score_range_id: 1,
      score_name: 'Vocabulary',
      score_detail: [
        {
          predicate: 'A',
          desc: 'Sangat Baik',
        },
        {
          predicate: 'B',
          desc: 'Baik',
        },
        {
          predicate: 'C',
          desc: 'Cukup',
        },
        {
          predicate: 'D',
          desc: 'Buruk',
        },
      ],
    },
    {
      excul_id: 1,
      is_scoring: false,
      excul_score_range_id: 2,
      score_name: 'Pronunciation',
      score_detail: [
        {
          predicate: 'A',
          desc: 'Sangat Baik',
        },
        {
          predicate: 'B',
          desc: 'Baik',
        },
        {
          predicate: 'C',
          desc: 'Cukup',
        },
      ],
    },
    {
      excul_id: 1,
      is_scoring: false,
      excul_score_range_id: 3,
      score_name: 'Understanding',
      score_detail: [
        {
          predicate: 'A',
          desc: 'Sangat Baik',
        },
        {
          predicate: 'B',
          desc: 'Baik',
        },
        {
          predicate: 'C',
          desc: 'Cukup',
        },
        {
          predicate: 'D',
          desc: 'Buruk',
        },
      ],
    },
  ];
  scoreLegend2 = [
    {
      excul_id: 1,
      is_scoring: true,
      excul_score_range_id: 1,
      score_name: 'Vocabulary',
      score_detail: [
        {
          min: 76,
          max: 100,
          predicate: 'A',
          desc: 'Sangat Baik',
        },
        {
          min: 51,
          max: 75,
          predicate: 'B',
          desc: 'Baik',
        },
        {
          min: 25,
          max: 50,
          predicate: 'C',
          desc: 'Cukup',
        },
        {
          min: 0,
          max: 24,
          predicate: 'D',
          desc: 'Buruk',
        },
      ],
    },
    {
      excul_id: 1,
      is_scoring: true,
      excul_score_range_id: 2,
      score_name: 'Pronunciation',
      score_detail: [
        {
          min: 71,
          max: 100,
          predicate: 'A',
          desc: 'Sangat Baik',
        },
        {
          min: 41,
          max: 70,
          predicate: 'B',
          desc: 'Baik',
        },
        {
          min: 0,
          max: 40,
          predicate: 'C',
          desc: 'Cukup',
        },
      ],
    },
    {
      excul_id: 1,
      is_scoring: true,
      excul_score_range_id: 3,
      score_name: 'Understanding',
      score_detail: [
        {
          min: 76,
          max: 100,
          predicate: 'A',
          desc: 'Sangat Baik',
        },
        {
          min: 51,
          max: 75,
          predicate: 'B',
          desc: 'Baik',
        },
        {
          min: 25,
          max: 50,
          predicate: 'C',
          desc: 'Cukup',
        },
        {
          min: 0,
          max: 24,
          predicate: 'D',
          desc: 'Buruk',
        },
      ],
    },
  ];
  rows: Array<ExtracurricularStudentScoreModel> = [
    {
      excul_id: 1,
      class: 'TKB2',
      student_id: '4287',
      excul_student_score_id: 1,
      student_name: 'Abdee Pitulungan Gusti',
      score_detail: [
        {
          excul_score_range_id: 1,
          score_name: 'Vocabulary',
          student_score: 85,
          student_predicate: 'A',
        },
        {
          excul_score_range_id: 2,
          score_name: 'Pronunciation',
          student_score: 70,
          student_predicate: 'B',
        },
        {
          excul_score_range_id: 3,
          score_name: 'Understanding',
          student_score: 90,
          student_predicate: 'A',
        },
      ],
      student_comment: 'Tingkatkan!',
    },
    {
      excul_id: 1,
      class: 'TKB2',
      student_id: '4288',
      excul_student_score_id: 2,
      student_name: 'Putu Gede',
      score_detail: [
        {
          excul_score_range_id: 1,
          score_name: 'Vocabulary',
          student_score: 60,
          student_predicate: 'B',
        },
        {
          excul_score_range_id: 2,
          score_name: 'Pronunciation',
          student_score: 50,
          student_predicate: 'B',
        },
        {
          excul_score_range_id: 3,
          score_name: 'Understanding',
          student_score: 96,
          student_predicate: 'A',
        },
      ],
      student_comment: 'Belajar yang benar!!',
    },
  ];
  files: File;

  constructor(
    private fb: FormBuilder,
  ) {
  }

  ngOnInit(): void {
    this.form = new FormGroup({
      'excul_score': this.fb.array([]),
    });
    this.setDataToForm();
  }

  onNewExculScore(score: ExtracurricularStudentScoreModel) {
    const exculScore = this.fb.group({
      'class': new FormControl(score ? score.class : null),
      'student_id': new FormControl(score ? score.student_id : null),
      'student_name': new FormControl(score ? score.student_name : null),
      'score_details': this.fb.array([]),
      'student_comment': new FormControl(score ? score.student_comment : null),
    });
    (this.form.get('excul_score') as FormArray).push(exculScore);

    score.score_detail.forEach(value => {
      this.onNewExculScoreDetails(exculScore.get('score_details') as FormArray, value);
    });
  }

  onNewExculScoreDetails(scoreDetailsForm: FormArray, scoreDetail: ExtracurricularStudentScoreDetailModel) {
    const detail = new FormGroup({
      'excul_score_range_id': new FormControl(scoreDetail ? scoreDetail.excul_score_range_id : null),
      'score_name': new FormControl(scoreDetail ? scoreDetail.score_name : null),
      'student_score': new FormControl(scoreDetail ? scoreDetail.student_score : null),
      'student_predicate': new FormControl(scoreDetail ? scoreDetail.student_predicate : null),
    });
    scoreDetailsForm.push(detail);
  }

  onClickInsertOrUpdate() {
    if (this.mode.input_score) {
      this.mode.input_score = false;
      this.mode.upload_score = true;
    } else {
      this.mode.input_score = true;
      this.mode.upload_score = false;
    }
  }

  onChangeSchoolLevel($event: any) {
  }

  onClickSave() {
    this.loading.save = true;
    // console.log(this.form.value);
    this.loading.save = false;
  }

  setDataToForm() {
    if (this.rows) {
      this.rows.forEach(value => {
        this.onNewExculScore(value);
      });
    }
  }

  onSelect($event) {
  }
}
