import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../@core/api/academic.service';

@Component({
  selector: 'skr-school-setting-subject-edit',
  templateUrl: './school-setting-subject-edit.component.html',
  styleUrls: ['./school-setting-subject-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolSettingSubjectEditComponent implements OnInit {

  subjectID: number;
  schoolLevelRelationID: number;
  academicYear: string;
  form: FormGroup;
  error = null;

  loading = {
    init: false,
    save: false,
    pathway: false,
  };

  subscriber = {
    init: null,
    save: null,
    pathway: null,
  };
  subjectCategoryName: string;
  pathways = [];
  subjectCategories: Array<any> = ['CORE', 'SPECIAL'];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private academicService: AcademicService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getParams();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      academic_year_label: new FormControl({value: null, disabled: true}, Validators.required),
      period_id: new FormControl(null, Validators.required),
      period_name: new FormControl(null, Validators.required),
      period_name_label: new FormControl({value: null, disabled: true}, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_location_name: new FormControl(null, Validators.required),
      school_location_name_label: new FormControl({value: null, disabled: true}, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      year_level_name: new FormControl(null, Validators.required),
      year_level_name_label: new FormControl({value: null, disabled: true}, Validators.required),
      previous_subject_category: new FormControl(null, Validators.required),
      subject_category: new FormControl(null, Validators.required),
      subject_code: new FormControl(null, Validators.required),
      subject_code_label: new FormControl({value: null, disabled: true}, Validators.required),
      subject_name: new FormControl(null, Validators.required),
      subject_name_label: new FormControl({value: null, disabled: true}, Validators.required),
      pathway_id: new FormControl(null, Validators.required),
      subject_description: new FormControl(null, Validators.required),
      subject_schedule: new FormControl(null),
      subject_report_card_mid: new FormControl(null, Validators.required),
      subject_report_card_sem: new FormControl(null, Validators.required),
      subject_order_mid: new FormControl(null),
      subject_order_sem: new FormControl(null),
      subject_min_score: new FormControl(null, Validators.required),
      is_multi_teacher: new FormControl(false),
      sessions_per_week: new FormControl(null, Validators.required),
    });
  }

  getParams(): void {
    this.route.params
      .subscribe(params => {
        this.subjectID = +params.subject_id;
        this.getSubjectDetail(this.subjectID);
      });
  }

  onCheckPathway(checked, id) {
    let pathway: number = null;
    this.pathways.find(i => i.pathway_id === id).checked = checked;
    for (let i = 0; i < this.pathways.length; i++) {
      if (this.pathways[i].pathway_id !== id) {
        this.pathways[i].checked = false;
      } else if (this.pathways[i].pathway_id === id && this.pathways[i].checked) {
        pathway = id;
      }
    }

    this.form.controls['pathway_id'].markAsTouched();
    this.form.controls['pathway_id'].setValue(pathway);
  }

  getSubjectDetail(subject_id: number): void {
    if (this.subscriber.init) {
      this.subscriber.init.unsubscribe();
    }
    this.loading.init = true;
    this.subscriber.init =
      this
        .academicService
        .schoolSettingSubjectDetail(subject_id)
        .subscribe(response => {
          if (response.status) {
            const subjectData = response.data;
            this.subjectCategoryName = subjectData.subject_category;
            this.schoolLevelRelationID = subjectData.school_level_relation_id;
            this.academicYear = subjectData.academic_year;
            if (this.subjectCategoryName !== 'SPECIAL') {
              this.form.controls['pathway_id'].clearValidators();
              this.form.controls['pathway_id'].updateValueAndValidity();
              this.getPathways(subjectData);
            }
            this.onPatchForm(subjectData);
          } else {
            this.error = response.message;
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.init = false;
          this.ref.detectChanges();
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.init = false;
          this.ref.detectChanges();
        });
  }

  getPathways(data, init = true): void {
    if (this.subscriber.pathway) {
      this.subscriber.pathway.unsubscribe();
    }

    this.loading.pathway = true;
    this.subscriber.pathway =
      this
        .academicService
        .getFilteredPathways({
          academic_year: data.academic_year,
          period_id: data.period_id,
          school_level_id: data.school_level_id,
          school_location_id: data.school_location_id,
          year_level_id: data.year_level_id,
        })
        .subscribe(response => {
          if (response.status) {
            this.pathways = response.data;
            if (init) {
              this.pathways.forEach((item, i) => {
                if (this.pathways[i].pathway_id !== this.form.controls['pathway_id'].value) {
                  this.pathways[i].checked = false;
                } else if (this.pathways[i].pathway_id === this.form.controls['pathway_id'].value) {
                  this.pathways[i].checked = true;
                }
              });
            }
          } else {
            this.error = response.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.pathway = false;
          this.ref.detectChanges();
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.pathway = false;
          this.ref.detectChanges();
        });
  }

  onPatchForm(subjectData): void {
    this.form.patchValue({
      'subject_master_id': subjectData.subject_master_id,
      'academic_year': subjectData.academic_year,
      'academic_year_label': subjectData.academic_year,
      'period_id': subjectData.period_id,
      'period_name': subjectData.period_name,
      'period_name_label': subjectData.period_name,
      'school_location_id': subjectData.school_location_id,
      'school_location_name': subjectData.school_location_name,
      'school_location_name_label': subjectData.school_location_name,
      'school_level_id': subjectData.school_level_id,
      'year_level_id': subjectData.year_level_id,
      'year_level_name': subjectData.year_level_name,
      'year_level_name_label': subjectData.year_level_name,
      'pathway_id': subjectData.pathway_id,
      'subject_category': subjectData.subject_category,
      'subject_code': subjectData.subject_code,
      'subject_code_label': subjectData.subject_code,
      'subject_name': subjectData.subject_name,
      'subject_name_label': subjectData.subject_name,
      'subject_description': subjectData.subject_description,
      'subject_schedule': subjectData.subject_schedule,
      'subject_report_card_mid': subjectData.subject_report_card_mid,
      'subject_report_card_sem': subjectData.subject_report_card_sem,
      'subject_order_mid': subjectData.subject_order_mid,
      'subject_order_sem': subjectData.subject_order_sem,
      'subject_min_score': subjectData.subject_min_score,
      'is_multi_teacher': subjectData.is_multi_teacher,
      'sessions_per_week': subjectData.sessions_per_week,
      'previous_subject_category': subjectData.subject_category,
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.error = 'Error';
      this.toastr.danger('Form Invalid');
      return;
    }

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .academicService
        .schoolSettingSubjectUpdate(
          this.subjectID,
          this.form.value,
        ).subscribe(response => {
        if (response.status) {
          this.toastr.success('Data updated', 'Success');
          this.onCancel();
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save = false;
        this.ref.detectChanges();
      });
  }

  validateSession(): void {
    const sessions = this.form.controls['sessions_per_week'].value;
    if (sessions < 0) {
      this.form.controls['sessions_per_week'].setValue(null);
    }
  }

  onCancel(): void {
    this.router.navigate(['../../list/subject'], {relativeTo: this.route});
  }

  onChangeSubjectCategory(item: any): void {
    if (item) {
      if (item === 'CORE') {
        this.getPathways(this.form.value, false);
      }
    }
  }
}
