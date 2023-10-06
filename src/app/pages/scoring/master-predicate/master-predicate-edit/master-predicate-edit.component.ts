import {NbToastrService} from '@nebular/theme';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-master-predicate-edit',
  templateUrl: './master-predicate-edit.component.html',
  styleUrls: ['./master-predicate-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterPredicateEditComponent implements OnInit {

  error = null;

  loading = {
    init: true,
    save: false,
    comment_by: false,
  };

  subscription = {
    comment_by: null,
  };

  commentBy = [];
  commentType = ['High-Low', 'All KD', 'Max', 'Low'];

  subjectId = null;
  competencyName = null;

  form: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private scoringService: ScoringService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
  ) {

    this.form = new FormGroup({
      subject_id: new FormControl(null, Validators.required),

      academic_year: new FormControl(null),
      period_name: new FormControl(null),
      school_location_name: new FormControl(null),
      year_level_name: new FormControl(null),
      subject_name: new FormControl(null),

      //
      competency_name: new FormControl(null, Validators.required),
      comment_by: new FormControl(null, Validators.required),
      comment_type: new FormControl(null, Validators.required),
      kkm: new FormControl(null, Validators.required),
      kkm_type: new FormControl(null, Validators.required),
      limit: new FormControl(null),
      penghubung: new FormControl(null),
      punctuation: new FormControl(null),
      preamble: new FormControl(null),
      is_detail: new FormControl(null),
      predicates: new FormArray([]),
    });

  }

  ngOnInit() {
    this.route.params
      .subscribe(params => {
        this.subjectId = +params.subject_id;
        this.competencyName = params.competency_name;

        this.getSubjectDetail();
        this.getPredicates();
      });
  }

  getSubjectDetail(): void {
    this.academicService
      .schoolSettingSubjectDetail(this.subjectId)
      .subscribe((response: any) => {
        if (response.status) {
          this.form.patchValue({
            academic_year: response.data.academic_year,
            period_name: response.data.period_name,
            school_location_name: response.data.school_location_name,
            year_level_name: response.data.year_level_name,
            subject_name: response.data.subject_name,
          });
          this.getCommentBy();
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  getPredicates(): void {

    this.loading.init = true;

    this.scoringService
      .masterPredicateDetail({
        subject_id: this.subjectId,
        competency_name: this.competencyName,
      })
      .subscribe(response => {
        if (response.status) {

          if (response.data.length === 0) {
            return;
          }

          this.form.patchValue(response.data[0]);

          for (const predicate of response.data[0].predicates) {
            this.getPredicateForm().push(this.addFormArray(predicate));
          }

          this.form.controls['kkm'].disable();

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

  getPredicateForm() {
    return <FormArray>this.form.get('predicates');
  }

  addFormArray(item?: any) {
    return new FormGroup({
      max_score: new FormControl(item ? item.max_score : null),
      min_score: new FormControl(item ? item.min_score : null),
      predicate: new FormControl(item ? item.predicate : null),
      description: new FormControl(item ? item.description : null),
      description_2: new FormControl(item ? item.description_2 : null),
      description_final: new FormControl(item ? item.description_final : null),
    }, Validators.required);
  }

  onClickAddArray(): void {
    this.getPredicateForm().push(this.addFormArray());
  }

  onClickRemoveArray(): void {
    this.getPredicateForm().removeAt(this.getPredicateForm().length - 1);
  }

  onSubmit(): void {
    if (
      this.form.invalid
      || this.loading.save
    ) {
      return;
    }

    this.loading.save = true;
    this.ref.detectChanges();

    this.form.controls['kkm'].enable();

    this.scoringService
      .masterPredicateUpdate(this.form.value)
      .subscribe(response => {
        if (response.status) {
          this.toastr.success('Edit Data Saved', 'Success');
          this.router.navigate(['../../../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
          this.loading.save = false;
          this.form.controls['kkm'].disable();
          this.ref.detectChanges();
        }
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.form.controls['kkm'].disable();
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
          subject_ids: [this.subjectId],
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

}
