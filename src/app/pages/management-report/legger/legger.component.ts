import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ScoringService} from '../../../@core/api/scoring.service';
import {ScrollBoxService} from '../../../@core/utils/scroll-box.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../@core/data/code';

@Component({
  selector: 'skr-legger',
  templateUrl: './legger.component.html',
  styleUrls: ['./legger.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeggerComponent implements OnInit {

  subscription = {
    init: null,
    competency_hover: null,
  };

  loading = {
    init: false,
    competency_hover: false,
  };

  error = {
    competency_hover: null,
  };

  competencyLevel = 1;
  form: FormGroup;
  scrollbarWidth = 0;
  // data = null;
  lowest = null;
  orderBy = 'nis';
  constructor(
    private scoringService: ScoringService,
    private scrollBoxService: ScrollBoxService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {
    this.scrollbarWidth = scrollBoxService.measureScrollbarWidth();
  }

  private static detectHeaderStudentHeight() {
    document
      .getElementById('table-fixed-header-student')
      .style
      .height = (document.getElementById('table-fixed-header').offsetHeight) + 'px';
  }


  ngOnInit(): void {
    this.initForm();
  }
  data = {
    'status': true,
    'version': 'v1',
    'message': 'success',
    'data': {
      'view_only': false,
      'subject': {
        'subject_id': 153065,
        'subject_min_score': 75,
      },
      'students': [
        {
          'student_id': 21213,
          'nis': '0001',
          'student_name': 'Siswa 0001',
          'gender': 'M',
          'religion_id': null,
          'place_of_birth': 'Jakarta',
          'date_of_birth': '2017-07-02T17:00:00.000Z',
          'user_uuid': null,
          'student_nickname': 'Siswa 0001',
          'enroll_school_level_id': '118',
          'enroll_school_location_id': '534',
          'class_member_id': '251517',
          'class_id': 9814,
          'class_name': 'Buruan Kelar',
          'religion_name': null,
          'score': {
            'competency_id': '09Yn-mYn3bThBMT3',
            'score': 90,
          },
        },
        {
          'student_id': 21214,
          'nis': '0002',
          'student_name': 'Siswa 0002',
          'gender': 'M',
          'religion_id': null,
          'place_of_birth': 'Jakarta',
          'date_of_birth': '2017-07-02T17:00:00.000Z',
          'user_uuid': null,
          'student_nickname': 'Siswa 0002',
          'enroll_school_level_id': '118',
          'enroll_school_location_id': '534',
          'class_member_id': '251518',
          'class_id': 9814,
          'class_name': 'Buruan Kelar',
          'religion_name': null,
          'score': {
            'competency_id': '09Yn-mYn3bThBMT3',
            'score': 75,
          },
        },
        {
          'student_id': 21215,
          'nis': '0003',
          'student_name': 'Siswa 0003',
          'gender': 'M',
          'religion_id': null,
          'place_of_birth': 'Jakarta',
          'date_of_birth': '2017-07-02T17:00:00.000Z',
          'user_uuid': null,
          'student_nickname': 'Siswa 0003',
          'enroll_school_level_id': '118',
          'enroll_school_location_id': '534',
          'class_member_id': '251519',
          'class_id': 9814,
          'class_name': 'Buruan Kelar',
          'religion_name': null,
          'score': {
            'competency_id': '09Yn-mYn3bThBMT3',
            'score': null,
          },
        },
        {
          'student_id': 21216,
          'nis': '0004',
          'student_name': 'Siswa 0004',
          'gender': 'M',
          'religion_id': null,
          'place_of_birth': 'Jakarta',
          'date_of_birth': '2017-07-02T17:00:00.000Z',
          'user_uuid': null,
          'student_nickname': 'Siswa 0004',
          'enroll_school_level_id': '118',
          'enroll_school_location_id': '534',
          'class_member_id': '251520',
          'class_id': 9814,
          'class_name': 'Buruan Kelar',
          'religion_name': null,
          'score': {
            'competency_id': '09Yn-mYn3bThBMT3',
            'score': null,
          },
        },
        {
          'student_id': 21217,
          'nis': '0005',
          'student_name': 'Siswa 0005',
          'gender': 'M',
          'religion_id': null,
          'place_of_birth': 'Jakarta',
          'date_of_birth': '2017-07-02T17:00:00.000Z',
          'user_uuid': null,
          'student_nickname': 'Siswa 0005',
          'enroll_school_level_id': '118',
          'enroll_school_location_id': '534',
          'class_member_id': '251521',
          'class_id': 9814,
          'class_name': 'Buruan Kelar',
          'religion_name': null,
          'score': {
            'competency_id': '09Yn-mYn3bThBMT3',
            'score': null,
          },
        },
      ],
      'competency': [
        [
          {
            'subject_id': 153065,
            'parent_id': null,
            'competency_level': 1,
            'competency_id': '09Yn-mYn3bThBMT3',
            'competency_name': 'Keterampilan',
            'competency_min_score': 0,
            'competency_max_score': 100,
            'colspan': 5,
            'rowspan': 1,
          },
        ],
        [
          {
            'subject_id': 153065,
            'parent_id': '09Yn-mYn3bThBMT3',
            'competency_level': 2,
            'competency_id': 'dzCrb3G7bEBYdDMo',
            'competency_name': '4.1',
            'competency_min_score': 0,
            'competency_max_score': 100,
            'colspan': 3,
            'rowspan': 1,
          },
          {
            'subject_id': 153065,
            'parent_id': '09Yn-mYn3bThBMT3',
            'competency_level': 2,
            'competency_id': 'jF4o7gbcMx-bfYOm',
            'competency_name': '4.2',
            'competency_min_score': 0,
            'competency_max_score': 100,
            'colspan': 1,
            'rowspan': 2,
            'has_child': false,
          },
          {
            'subject_id': 153065,
            'parent_id': '09Yn-mYn3bThBMT3',
            'competency_level': 2,
            'competency_id': '1c1RRcadrWhSeicO',
            'competency_name': '4.3',
            'competency_min_score': 0,
            'competency_max_score': 100,
            'colspan': 1,
            'rowspan': 2,
            'has_child': false,
          },
        ],
        [
          {
            'subject_id': 153065,
            'parent_id': 'dzCrb3G7bEBYdDMo',
            'competency_level': 3,
            'competency_id': 'wf-Hjj10mh3dpMvo',
            'competency_name': '4.1.2',
            'competency_min_score': 0,
            'competency_max_score': 100,
            'colspan': 1,
            'rowspan': 1,
            'has_child': false,
          },
          {
            'subject_id': 153065,
            'parent_id': 'dzCrb3G7bEBYdDMo',
            'competency_level': 3,
            'competency_id': 'wyoZFXAhu_wgNvh_',
            'competency_name': '4.1.3',
            'competency_min_score': 0,
            'competency_max_score': 100,
            'colspan': 1,
            'rowspan': 1,
            'has_child': false,
          },
          {
            'subject_id': 153065,
            'parent_id': 'dzCrb3G7bEBYdDMo',
            'competency_level': 3,
            'competency_id': 'r_RL_eKmMDf9SyeY',
            'competency_name': '4.1.4',
            'competency_min_score': 0,
            'competency_max_score': 100,
            'colspan': 1,
            'rowspan': 1,
            'has_child': false,
          },
        ],
      ],
      'competencies_lowest': [
        {
          'subject_id': 153065,
          'competency_level': 3,
          'competency_id': 'wf-Hjj10mh3dpMvo',
          'competency_min_score': 0,
          'competency_max_score': 100,
        },
        {
          'subject_id': 153065,
          'competency_level': 3,
          'competency_id': 'wyoZFXAhu_wgNvh_',
          'competency_min_score': 0,
          'competency_max_score': 100,
        },
        {
          'subject_id': 153065,
          'competency_level': 3,
          'competency_id': 'r_RL_eKmMDf9SyeY',
          'competency_min_score': 0,
          'competency_max_score': 100,
        },
        {
          'subject_id': 153065,
          'competency_level': 2,
          'competency_id': 'jF4o7gbcMx-bfYOm',
          'competency_min_score': 0,
          'competency_max_score': 100,
        },
        {
          'subject_id': 153065,
          'competency_level': 2,
          'competency_id': '1c1RRcadrWhSeicO',
          'competency_min_score': 0,
          'competency_max_score': 100,
        },
      ],
      'student_score': {
        '21213': {
          'wf-Hjj10mh3dpMvo': {
            'student_id': 21213,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'wf-Hjj10mh3dpMvo',
            'is_included': true,
            'score_real': 100,
            'created_by': 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
            'score': 100,
          },
          'wyoZFXAhu_wgNvh_': {
            'student_id': 21213,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'wyoZFXAhu_wgNvh_',
            'is_included': true,
            'score_real': 80,
            'created_by': 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
            'score': 80,
          },
          'r_RL_eKmMDf9SyeY': {
            'student_id': 21213,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'r_RL_eKmMDf9SyeY',
            'score': null,
          },
          'jF4o7gbcMx-bfYOm': {
            'student_id': 21213,
            'subject_id': 153065,
            'competency_level': 2,
            'competency_id': 'jF4o7gbcMx-bfYOm',
            'score': null,
            'is_included': true,
          },
          '1c1RRcadrWhSeicO': {
            'student_id': 21213,
            'subject_id': 153065,
            'competency_level': 2,
            'competency_id': '1c1RRcadrWhSeicO',
            'score': null,
            'is_included': true,
          },
        },
        '21214': {
          'wf-Hjj10mh3dpMvo': {
            'student_id': 21214,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'wf-Hjj10mh3dpMvo',
            'is_included': true,
            'score_real': 80,
            'created_by': 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
            'score': 80,
          },
          'wyoZFXAhu_wgNvh_': {
            'student_id': 21214,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'wyoZFXAhu_wgNvh_',
            'is_included': true,
            'score_real': 70,
            'created_by': 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
            'score': 70,
          },
          'r_RL_eKmMDf9SyeY': {
            'student_id': 21214,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'r_RL_eKmMDf9SyeY',
            'score': null,
          },
          'jF4o7gbcMx-bfYOm': {
            'student_id': 21214,
            'subject_id': 153065,
            'competency_level': 2,
            'competency_id': 'jF4o7gbcMx-bfYOm',
            'score': null,
            'is_included': true,
          },
          '1c1RRcadrWhSeicO': {
            'student_id': 21214,
            'subject_id': 153065,
            'competency_level': 2,
            'competency_id': '1c1RRcadrWhSeicO',
            'score': null,
            'is_included': true,
          },
        },
        '21215': {
          'wf-Hjj10mh3dpMvo': {
            'student_id': 21215,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'wf-Hjj10mh3dpMvo',
            'score': null,
          },
          'wyoZFXAhu_wgNvh_': {
            'student_id': 21215,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'wyoZFXAhu_wgNvh_',
            'score': null,
          },
          'r_RL_eKmMDf9SyeY': {
            'student_id': 21215,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'r_RL_eKmMDf9SyeY',
            'score': null,
          },
          'jF4o7gbcMx-bfYOm': {
            'student_id': 21215,
            'subject_id': 153065,
            'competency_level': 2,
            'competency_id': 'jF4o7gbcMx-bfYOm',
            'score': null,
          },
          '1c1RRcadrWhSeicO': {
            'student_id': 21215,
            'subject_id': 153065,
            'competency_level': 2,
            'competency_id': '1c1RRcadrWhSeicO',
            'score': null,
          },
        },
        '21216': {
          'wf-Hjj10mh3dpMvo': {
            'student_id': 21216,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'wf-Hjj10mh3dpMvo',
            'score': null,
          },
          'wyoZFXAhu_wgNvh_': {
            'student_id': 21216,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'wyoZFXAhu_wgNvh_',
            'score': null,
          },
          'r_RL_eKmMDf9SyeY': {
            'student_id': 21216,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'r_RL_eKmMDf9SyeY',
            'score': null,
          },
          'jF4o7gbcMx-bfYOm': {
            'student_id': 21216,
            'subject_id': 153065,
            'competency_level': 2,
            'competency_id': 'jF4o7gbcMx-bfYOm',
            'score': null,
          },
          '1c1RRcadrWhSeicO': {
            'student_id': 21216,
            'subject_id': 153065,
            'competency_level': 2,
            'competency_id': '1c1RRcadrWhSeicO',
            'score': null,
          },
        },
        '21217': {
          'wf-Hjj10mh3dpMvo': {
            'student_id': 21217,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'wf-Hjj10mh3dpMvo',
            'score': null,
          },
          'wyoZFXAhu_wgNvh_': {
            'student_id': 21217,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'wyoZFXAhu_wgNvh_',
            'score': null,
          },
          'r_RL_eKmMDf9SyeY': {
            'student_id': 21217,
            'subject_id': 153065,
            'competency_level': 3,
            'competency_id': 'r_RL_eKmMDf9SyeY',
            'score': null,
          },
          'jF4o7gbcMx-bfYOm': {
            'student_id': 21217,
            'subject_id': 153065,
            'competency_level': 2,
            'competency_id': 'jF4o7gbcMx-bfYOm',
            'score': null,
          },
          '1c1RRcadrWhSeicO': {
            'student_id': 21217,
            'subject_id': 153065,
            'competency_level': 2,
            'competency_id': '1c1RRcadrWhSeicO',
            'score': null,
          },
        },
      },
    },
    'meta': null,
  };

  onChangeAcademicYear(item: any): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.form.controls['subject_id'].setValue(null);
    this.form.controls['start_date'].setValue(null);
    this.form.controls['end_date'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item: any): void {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.form.controls['subject_id'].setValue(null);
    this.form.controls['start_date'].setValue(null);
    this.form.controls['end_date'].setValue(null);
  }

  onChangeYearLevel(item: any): void {
    this.form.controls['pathway_id'].setValue(item ? item.pathway_id : null);
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.form.controls['class_id'].setValue(null);
    this.form.controls['subject_id'].setValue(null);
    this.form.controls['start_date'].setValue(null);
    this.form.controls['end_date'].setValue(null);
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      pathway_id: new FormControl(null),
      year_level_id: new FormControl(null),
      class_id: new FormControl(null),
      subject_id: new FormControl(null),
      start_date: new FormControl(null),
      end_date: new FormControl(null),
      order_by_1: new FormControl(false),
      order_by_2: new FormControl(false),
    });
  }

  onChangeSubject(item: any): void {
    this.form.controls['subject_id'].setValue(item ? item.subject_id : null);

    this.form.controls['start_date'].setValue(null);
    this.form.controls['end_date'].setValue(null);
  }

  onChangeClass(item: any): void {
    this.form.controls['class_id'].setValue(item ? item.class_id : null);

    this.form.controls['subject_id'].setValue(null);
    this.form.controls['start_date'].setValue(null);
    this.form.controls['end_date'].setValue(null);

    if (item) {
      // this.initData();
    }
  }

  public trackByStudentId(index, item) {
    return item.student_id;
  }

  public trackByCompetencyId(index, item) {
    return item.competency_id;
  }

  increase(): void {
    this.competencyLevel++;
  }

  // private initData() {
  //   if (this.subscription.init && !this.subscription.init.closed) {
  //     this.subscription.init.unsubscribe();
  //   }
  //
  //   this.loading.init = true;
  //
  //   this.ref.markForCheck();
  //   this.data = null;
  //   this.subscription.init = this.scoringService.academicScoreInit(
  //     {
  //       ...this.form,
  //       // order_by: this.orderBy,
  //     },
  //   )
  //     .subscribe(res => {
  //       if (res.status) {
  //         // console.log(res.data);
  //         this.data = res.data;
  //         const lowestCompetencies = this.data.competencies_lowest;
  //         const competencies = Object.entries(this.form).filter(([key]) => key.includes('competency'));
  //         const competencyIds = [];
  //         for (const [, value] of competencies) {
  //           competencyIds.push(...value);
  //         }
  //         this.lowest = Math.max(...lowestCompetencies.map(i => +i.competency_level));
  //         this.loading.init = false;
  //         this.scrollableTable();
  //       } else {
  //         this.loading.init = false;
  //         this.toastr.danger(res.message, code.error.error);
  //       }
  //       this.ref.detectChanges();
  //       this.ref.markForCheck();
  //     }, err => {
  //       this.loading.init = false;
  //       this.toastr.danger(code.error.internal_server_error, code.error.error);
  //       this.ref.markForCheck();
  //       this.ref.detectChanges();
  //     });
  // }

  decrease(): void {
    if (this.competencyLevel === 1) {
      return;
    }
    this.competencyLevel--;
  }

  private scrollableTable() {
    setTimeout(() => {
      LeggerComponent.detectHeaderStudentHeight();
      this.onScrollTableFixedBody();
    });
  }

  private onScrollTableFixedBody() {
    let body, header, sidebar;
    body = document.getElementById('table-fixed-body') as HTMLElement;
    sidebar = document.getElementById('table-fixed-sidebar') as HTMLElement;
    header = document.getElementById('table-fixed-header') as HTMLElement;

    body.onscroll = function () {
      header.scrollLeft = this.scrollLeft;
      sidebar.scrollTop = this.scrollTop;
    };
  }

}
