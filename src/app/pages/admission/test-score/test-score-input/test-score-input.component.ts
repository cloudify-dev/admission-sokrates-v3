import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup} from '@angular/forms';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {code} from '../../../../@core/data/code';
import {TranslateService} from '@ngx-translate/core';
import {ProgressBarModule} from 'angular-progress-bar';

@Component({
  selector: 'skr-test-score-input',
  templateUrl: './test-score-input.component.html',
  styleUrls: ['./test-score-input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestScoreInputComponent implements OnInit {

  error = {
    test_input_score: 'No Candidate Found',
  };

  loading = {
    participant: false,
    save: false,
  };

  subscription = {
    participant: null,
    save: null,
  };

  form: FormGroup;
  status = [{label: 'PASS', value: true}, {label: 'NOT PASS', value: false}];
  data = [
    {
      candidate_id: 1,
      candidate_name: 'Ahmad',
      batch_id: 123,
      scores: [
        {
          candidate_id: 1,
          schedule_participant_id: 1,
          schedule_criteria_id: 1,
          assessment_id: 138,
          result_id: 1,
          test_result: false,
          score_id: 1,
          test_score: 70,
        },
      ],
    },
  ];
  rows = [];
  columns = [];
  scores = [];
  batchData = [];
  percentage = 0;
  disabled = false;
  acceptedCount = 0;

  constructor(
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private translate: TranslateService,
    private progressBar: ProgressBarModule,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      angkatan: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      batch_id: new FormControl(null),
    });
  }

  onChangeAcademicYear(item): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['batch_id'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.form.controls['batch_id'].setValue(null);
  }

  onChangeBatch(item): void {
    this.form.controls['batch_id'].setValue(item ? item.batch_id : null);
    this.getParticipants();
  }

  onChangeScore(item, candidateIndex, scoreIndex): void {
    this.rows[candidateIndex].scores[scoreIndex].test_score = item;
  }

  onChangeResult(item, candidateIndex): void {
    const previousValue = this.rows[candidateIndex].test_result;

    if (!item && previousValue === false) {
      return;
    }

    this.rows[candidateIndex].test_result = item ? item.value : null;

    if (this.batchData[0].max_accepted === null && this.batchData[0].max_register === null) {
      return;
    } else if (this.batchData[0].max_accepted === null && this.batchData[0].max_register !== null && this.batchData[0].max_register > 0) {
      return;
    }

    if (typeof item === 'undefined') {
      this.acceptedCount--;
      this.percentage = (this.acceptedCount / this.batchData[0].max_accepted) * 100;
      this.rows[candidateIndex].test_result = false;
      return;
    }

    const afterValue = this.rows[candidateIndex].test_result;

    if ((previousValue === false && afterValue === null) || (previousValue === null && afterValue === false)) {
      return;
    } else {
      if (item && item.value === true) {
        this.acceptedCount++;
      } else {
        if (this.acceptedCount > 0) {
          this.acceptedCount--;
        }
      }

      this.percentage = (this.acceptedCount / this.batchData[0].max_accepted) * 100;
    }
  }

  getParticipants(): void {
    if (!this.form.controls['batch_id'].value) {
      return;
    }

    if (this.subscription.participant) {
      this.subscription.participant.unsubscribe();
    }
    this.loading.participant = true;
    this.subscription.participant =
      this
        .admissionService
        .scoreParticipants(this.form.value)
        .subscribe(res => {
          if (res.status) {
            this.batchData = res.data?.batchData || [];

            if (this.batchData[0].max_accepted !== null && this.batchData[0].max_accepted > 0) {
              this.acceptedCount = this.batchData[0].accepted;
              this.percentage = (this.acceptedCount / this.batchData[0].max_accepted) * 100;
            }
            this.rows = res.data?.rows || [];
            // this.rows = this.data;
            this.columns = res.data?.columns || [];
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.participant = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.participant = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }

  onSave(): void {
    let isAllowed = true;
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.loading.save = true;

    if (this.batchData[0].max_accepted !== null && this.batchData[0].max_accepted > 0) {
      if (this.acceptedCount > this.batchData[0].max_accepted) {
        isAllowed = false;
        this.toastr.danger('Max. Accepted Quota exceeds', code.error.error);
        this.loading.save = false;
      }
    }

    if (isAllowed) {
    this.subscription.save =
      this
        .admissionService
        .saveScore({
          ...this.form.value,
          participants: this.rows,
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.save = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
      }
  }

}
