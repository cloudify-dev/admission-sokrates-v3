import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../@core/api/academic.service';
import {code} from '../../../@core/data/code';
import {TranslateService} from '@ngx-translate/core';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-school-setting-subject-add',
  templateUrl: './school-setting-subject-add.component.html',
  styleUrls: ['./school-setting-subject-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolSettingSubjectAddComponent implements OnInit {

  loading = {
    pathway: false,
    save: false,
    subjects: false,
    check: false,
  };

  subscriber = {
    pathway: null,
    save: null,
    subjects: null,
    check: null,
  };

  subjectCategories: Array<any> = [
    {
      subject_category_id: 1,
      subject_category_name: 'CORE',
    },
    {
      subject_category_id: 2,
      subject_category_name: 'SPECIAL',
    },
  ];

  pathways = [];
  subjects = [];
  form: FormGroup;

  allPathwaysChecked = false;
  disablePathways = false;

  error = null;
  toggleChecked = 'No';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private academicService: AcademicService,
    private translateService: TranslateService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getSubjects();
  }

  initForm(): void {
    this.form = new FormGroup({
      subject_master_id: new FormControl(null, Validators.required),
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null),
      subject_category: new FormControl(null, Validators.required),
      subject_code: new FormControl(null, Validators.required),
      subject_name: new FormControl(null, Validators.required),
      pathway_id: new FormControl(this.pathways),
      subject_description_label: new FormControl({value: null, disabled: true}, Validators.required),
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

  getPathways(): void {
    if (!this.form.controls['school_level_id'].value) {
      return;
    }

    if (this.subscriber.pathway) {
      this.subscriber.pathway.unsubscribe();
    }

    this.loading.pathway = true;
    this.subscriber.pathway =
      this
        .academicService
        .getPathwaysFiltered({
          academic_year: this.form.controls['academic_year'].value,
          period_id: this.form.controls['period_id'].value,
          school_level_id: this.form.controls['school_level_id'].value,
          school_location_id: this.form.controls['school_location_id'].value,
          year_level_id: this.form.controls['year_level_id'].value,
        })
        .subscribe(response => {
          if (response.status) {
            this.pathways = response.data || [];
            for (let i = 0; i < this.pathways.length; i++) {
              this.pathways[i].checked = false;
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

  getSubjects(): void {
    if (this.subscriber.subjects) {
      this.subscriber.subjects.unsubscribe();
    }
    this.loading.subjects = true;
    this.subscriber.subjects =
      this
        .academicService
        .schoolSettingMasterSubjectsList()
        .subscribe(response => {
          if (response.status) {
            this.subjects = response.data;
          } else {
            this.error = response.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.subjects = false;
          this.ref.detectChanges();
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.subjects = false;
          this.ref.detectChanges();
        });
  }

  onChangeAcademicYear(value): void {
    this.form.controls['academic_year'].markAsTouched();
    this.form.controls['academic_year'].setValue(value ? value.academic_year : null);

    this.form.controls['period_id'].markAsTouched();
    this.form.controls['period_id'].setValue(value ? value.period_id : null);

    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);

    this.pathways = [];
    this.allPathwaysChecked = false;
  }

  onChangeSchoolLevelAndLocation(value): void {
    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(value ? value.school_location_id : null);

    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(value ? value.school_level_id : null);

    this.form.controls['year_level_id'].setValue(null);
  }

  onChangeYearLevel(value): void {
    this.form.controls['year_level_id'].markAsTouched();
    this.form.controls['year_level_id'].setValue(value ? value.year_level_id : null);
    this.pathways = [];
    this.allPathwaysChecked = false;
    this.getPathways();
  }

  onChangeSubjectCategory(value): void {
    if (value.subject_category_name === 'SPECIAL') {
      this.pathways.forEach(i => i.checked = false);
      this.disablePathways = true;
      this.form.controls['pathway_id'].setValue([]);
      this.allPathwaysChecked = false;
      this.form.controls['pathway_id'].setValidators(Validators.required);
    }
    if (value.subject_category_name === 'CORE') {
      this.pathways.forEach(i => i.checked = false);
      this.disablePathways = false;
      this.form.controls['pathway_id'].setValue([]);
      this.form.controls['pathway_id'].clearValidators();
    }
    this.form.controls['subject_category'].setValue(value.subject_category_name);
  }

  onCheckAllPathways(checked): void {
    this.pathways.forEach(i => i.checked = checked);
    this.validateCheckedPathways();
  }

  onCheckPathway(checked, id): void {
    this.pathways.find(i => i.pathway_id === id).checked = checked;
    this.validateCheckedPathways();
  }

  validateCheckedPathways(): void {
    this.allPathwaysChecked = !this.pathways.find(i => !i.checked);
    this.form.controls['pathway_id'].markAsTouched();
    this.form.controls['pathway_id'].setValue(this.pathways.filter(i => i.checked === true));
  }

  onChangeSubject(value): void {
    // this.form.controls['subject_description'].setValue(value ? value.subject_name : null);
    this.form.controls['subject_master_id'].setValue(value ? value.subject_master_id : null);
    this.form.controls['subject_code'].setValue(value ? value.subject_code : null);
    this.form.controls['subject_name'].setValue(value ? value.subject_name : null);
    this.form.controls['subject_description_label'].setValue(value ? value.subject_name : null);
    this.form.controls['subject_description'].setValue(value ? value.subject_name : null);
  }

  onChangeMultiTeacher(value): void {
    this.form.controls['is_multi_teacher'].setValue(value);
    this.toggleChecked = value ? 'Yes' : 'No';
  }

  checkSubject(): void {
    if (this.subscriber.check) {
      this.subscriber.check.unsubscribe();
    }

    this.loading.check = true;
    this.subscriber.check =
      this
        .academicService
        .checkSubject({
          academic_year: this.form.controls['academic_year'].value,
          period_id: this.form.controls['period_id'].value,
          school_level_id: this.form.controls['school_level_id'].value,
          school_location_id: this.form.controls['school_location_id'].value,
          year_level_id: this.form.controls['year_level_id'].value,
          pathway_ids: this.form.controls['pathway_id'].value.map(i => i.pathway_id) || [],
          subject_code: this.form.controls['subject_code'].value,
        })
        .subscribe(res => {
          if (res.status) {
            const data = res.data || [];
            if (data.length > 0) {
              swal.fire({
                text: 'Subject Already Exists!',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
              });
            } else {
              this.onSubmit();
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.check = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.check = false;
          this.ref.detectChanges();
        });
  }

  onSubmit(): void {
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    const params = {
      ...this.form.value,
      subject_description: this.form.controls['subject_description'].value,
    };

    this.loading.save = true;
    this.subscriber.save =
      this
        .academicService
        .schoolSettingSubjectSave(params)
        .subscribe(response => {
        if (response.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
          this.onCancel();
        } else {
          this.error = response.message;
          if (response.message === 'data_duplicate') {
            this.translateService.get(code.error.data_duplicate)
              .subscribe(text => {
                this.toastr.danger(text, code.error.error);
              });
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }
      }, error => {
        this.error = code.error.internal_server_error;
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
    this.router.navigate(['../list/subject'], {relativeTo: this.route});
  }
}
