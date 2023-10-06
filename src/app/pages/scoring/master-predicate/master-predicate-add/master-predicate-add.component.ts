import {ScoringService} from '../../../../@core/api/scoring.service';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-master-predicate-add',
  templateUrl: './master-predicate-add.component.html',
  styleUrls: ['./master-predicate-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterPredicateAddComponent implements OnInit {

  form: FormGroup;
  formVisible = false;

  kkmType = ['KKM Satuan Pendidikan', 'KKM Subject'];
  commentBy = [];
  commentType = ['High-Low', 'All KD', 'Max', 'Low'];

  subscription = {
    subjects: null,
    save: null,
    competencies: null,
    comment_by: null,
    parent: null,
  };

  loading = {
    subjects: false,
    save: false,
    competencies: false,
    comment_by: false,
    parent: false,
  };

  items = {
    subjects: [],
    subject_ids: [],
    competencies: [],
  };

  model = {
    kkm: null,
    subjects_before: [],
    subjects: [],
    competencies: [],
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private scoringService: ScoringService,
  ) {

    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      angkatan: new FormControl(null),
      school_location_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      pathway_id: new FormControl(null, Validators.required),
      subjects: new FormControl(null, Validators.required),
      //
      kkm_type: new FormControl(null, Validators.required),
      kkm: new FormControl(75, Validators.required),
      competency_name: new FormControl(null, Validators.required),
      comment_by: new FormControl(null, Validators.required),
      comment_type: new FormControl(null, Validators.required),
      limit: new FormControl(0),
      preamble: new FormControl(null),
      predicates: new FormArray([]),
      punctuation: new FormControl(null),
      penghubung: new FormControl(null),
      is_detail: new FormControl(null),
    });

  }

  ngOnInit() {
  }

  onChangeAcademicYear(item) {

    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);
    this.form.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['subjects'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['subjects'].setValue(null);
  }

  onChangeYearLevel(item) {
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.form.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.form.controls['subjects'].setValue(null);
  }

  onChangeSubject(items) {
    if (this.model.subjects_before.length > 0) {
      // findNewKKM
      const newItems = items.filter(i => !this.model.subjects_before.map(j => j.subject_id).includes(i.subject_id));

      if (newItems.length > 0) {

        this.model.kkm = newItems[0].subject_min_score;
        items = items
          .filter(i => i.subject_min_score === this.model.kkm);
        this.model.subjects = items;
      }
    }

    this.form.controls['subjects'].setValue(items.map(i => {
      return {
        subject_id: i.subject_id,
        kkm: i.subject_min_score,
      };
    }));

    this.model.subjects_before = items;
    if (this.model.subjects_before.length > 0) {
      this.model.kkm = items[0].subject_min_score;
    }

    this.items.subject_ids = items.length > 0 ? items.map(i => +i.subject_id) : [];

    if (this.items.subject_ids.length > 0) {
      this.getCompetencyLevel1();
      this.getCommentBy();
    }

    this.ref.detectChanges();
  }

  onChangeCompetency(item) {
    this.form.controls['competency_name'].setValue(item || null);
  }

  getSubjects() {
    if (!this.form.controls['year_level_id'].value) {
      this.items.subjects = [];
      this.model.subjects = [];
      return;
    }

    if (this.subscription.subjects && !this.subscription.subjects.closed) {
      this.subscription.subjects.unsubscribe();
    }

    this.loading.subjects = true;
    this.items.subjects = [];
    this.model.subjects = [];

    this.subscription.subjects = this.academicService.subjectSelectOption({
      academic_year: this.form.controls['academic_year'].value,
      period_id: this.form.controls['period_id'].value,
      school_location_id: this.form.controls['school_location_id'].value,
      school_level_id: this.form.controls['school_level_id'].value,
      year_level_id: this.form.controls['year_level_id'].value,
      pathway_id: this.form.controls['pathway_id'].value,
    })
      .subscribe(res => {
        if (res.status) {
          this.items.subjects = res.data;
          if (this.form.controls['kkm_type'].value !== 'KKM Subject') {
            // kalo kkm pendidikan, auto select semua subject
            this.model.subjects = this.items.subjects;
            this.onChangeSubject(this.model.subjects);
          }
        } else {
          this.toastr.danger(res.message || code.error.internal_server_error, code.error.error);
        }

        this.loading.subjects = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(err.message || code.error.internal_server_error, code.error.error);
        this.loading.subjects = false;
      });
  }

  getPredicateForm() {
    return <FormArray>this.form.get('predicates');
  }

  AddFormArray() {
    return new FormGroup({
      max_score: new FormControl(null),
      min_score: new FormControl(null),
      predicate: new FormControl(null),
      description: new FormControl(null),
      description_2: new FormControl(null),
      description_final: new FormControl(null),
    });
  }

  AddFormArrayValue(max, min, predicate) {
    return new FormGroup({
      max_score: new FormControl(max),
      min_score: new FormControl(min),
      predicate: new FormControl(predicate),
      description: new FormControl(null),
      description_2: new FormControl(null),
      description_final: new FormControl(null),
    });
  }

  onClickAddArray(): void {
    this.getPredicateForm().push(this.AddFormArray());
  }

  onClickRemoveArray(): void {
    this.getPredicateForm().removeAt(this.getPredicateForm().length - 1);
  }

  onClickGenerate() {
    if (!this.form.get('subjects').value || this.form.get('subjects').value.length === 0) {
      return;
    }

    this.getPredicateForm().clear();
    let kkm = 0;

    if (this.form.controls['kkm_type'].value === 'KKM Satuan Pendidikan') {
      kkm = this.form.get('kkm').value;
    }

    if (this.form.controls['kkm_type'].value === 'KKM Subject') {
      kkm = this.form.get('subjects').value[0].kkm;
    }

    let division = Math.round((100 - kkm) / 3);
    let max = 100;
    const predicates = ['A', 'B', 'C', 'D'];

    for (let i = 0; i < 4; i++) {
      const min = max - division;
      if (i < 3 && i !== 2) {
        this.getPredicateForm().push(this.AddFormArrayValue(max, (min < 0) ? 0 : min, predicates[i]));
        max = min - 1;
      } else if (i === 2) {
        this.getPredicateForm().push(this.AddFormArrayValue(max, (kkm) ? kkm : 0, predicates[i]));
        max = kkm - 1;
      } else {
        this.getPredicateForm().push(this.AddFormArrayValue((max < 0) ? 0 : max, 0, predicates[i]));
      }
      if (i === 0) {
        division -= 1;
      }
    }

    this.formVisible = true;
  }

  getExistingSubjects() {
    if (this.items.subject_ids.length === 0) {
      return;
    }

    if (this.subscription.competencies && !this.subscription.competencies.closed) {
      this.subscription.competencies.unsubscribe();
    }

    this.loading.competencies = true;
    this.subscription.competencies =
      this
        .scoringService
        .masterPredicateValidate({
          subject_ids: this.items.subject_ids,
          competency_name: this.form.controls['competency_name'].value,
        })
        .subscribe(res => {
          if (res.status) {
            const data = res.data || [];
            if (data.length > 0) {
              swal.fire({
                title: 'Warning!',
                text: `[${this.form.controls['competency_name'].value}] - is not available in all subjects!`,
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
              });
              return;
            }
            this.onSubmit();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.competencies = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.competencies = false;
          this.ref.detectChanges();
        });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }

    const value = this.form.value;

    if (value.kkm_type === 'KKM Satuan Pendidikan') {
      value.subjects.forEach(i => {
        i.kkm = value.kkm;
      });
    }

    delete value.kkm;

    this.loading.save = true;
    this.ref.detectChanges();
    this.scoringService.masterPredicateSave(this.form.value).subscribe(response => {
      if (response.status) {
        this.toastr.success(code.success.data_saved, code.success.success);
        this.router.navigate(['../'], {relativeTo: this.route});
      } else {
        this.toastr.danger(response.message, code.error.error);
        this.loading.save = false;
        this.ref.detectChanges();
      }
    }, error => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
      this.ref.detectChanges();
    });

  }

  getCommentBy(): void {
    if (this.subscription.comment_by) {
      this.subscription.comment_by.unsubscribe();
    }
    this.loading.comment_by = true;
    this.subscription.comment_by =
      this
        .scoringService
        .competencyMax({
          subject_ids: this.items.subject_ids,
          competency_name: this.form.controls['competency_name'].value,
        })
        .subscribe(res => {
          if (res.status) {
            this.commentBy = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.comment_by = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.comment_by = false;
          this.ref.detectChanges();
        });
  }

  getCompetencyLevel1(): void {
    if (this.subscription.parent) {
      this.subscription.parent.unsubscribe();
    }
    this.loading.parent = true;
    this.subscription.parent =
      this
        .scoringService
        .competencyLevel1({
          subject_ids: this.items.subject_ids,
        })
        .subscribe(res => {
          if (res.status) {
            this.items.competencies = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.parent = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.parent = false;
          this.ref.detectChanges();
        });
  }

}
