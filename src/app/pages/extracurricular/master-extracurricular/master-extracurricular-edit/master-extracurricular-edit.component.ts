import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-master-extracurricular-edit',
  templateUrl: './master-extracurricular-edit.component.html',
  styleUrls: ['./master-extracurricular-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterExtracurricularEditComponent implements OnInit {

  @ViewChild('stepper') stepper: NbStepperComponent;

  loading = {
    details: false,
    update: false,
  };

  subscriber = {
    details: null,
    update: null,
  };

  error = null;
  exculId = null;

  paramForm: FormGroup;

  schedule = null;
  attendanceAndScore = null;
  activityAndFee = null;
  participant = null;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private fb: FormBuilder,
    private exculService: ExtracurricularService,
  ) {
  }

  ngOnInit(): void {
    this.initParamForm();
    this.route.params.subscribe(params => {
      this.exculId = +params.id;
      this.getExculData(this.exculId);
    });
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_ids: new FormControl([]),
      coaches: new FormControl([]),
    });
  }

  getExculData(exculId: number): void {
    if (this.subscriber.details) {
      this.subscriber.details.unsubscribe();
    }

    this.loading.details = true;
    this.subscriber.details =
      this
        .exculService
        .masterExtracurricularDetail(exculId)
        .subscribe(response => {
          if (response.status) {
            this.schedule = response.data.schedule;
            this.attendanceAndScore = response.data.attendance_and_score;
            this.activityAndFee = response.data.activity_and_fee;
            this.paramForm.patchValue({
              academic_year: this.schedule.academic_year,
              school_level_id: +this.activityAndFee.school_level_id,
              school_location_id: +this.schedule.school_location_id,
            });
            this.paramForm.controls['school_level_id'].setValue(+this.activityAndFee.school_level_id);
            this.participant = response.data.participant;
          } else {
            this.error = response.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.details = false;
          this.ref.detectChanges();
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
          this.loading.details = false;
          this.ref.detectChanges();
        });
  }

  onClickNext(data: any, step: string): void {
    switch (step) {
      case 'schedule':
        this.schedule = data;
        this.stepper.next();
        break;
      case 'attendance_and_score':
        this.attendanceAndScore = data;
        this.stepper.next();
        break;
      case 'activity_and_fee':
        this.activityAndFee = data;
        this.paramForm.controls['year_level_ids'].setValue(data.year_level_ids);
        this.stepper.next();
        break;
      case 'participant':
        this.participant = data;
        this.onSubmit();
        break;
    }
  }

  isIsoDate(str): boolean {
    if (!/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z/.test(str)) return false;
    const d = new Date(str);
    return d.toISOString() === str;
  }

  onClickPrev(): void {
    this.stepper.previous();
  }



  onSubmit(): void {

    if (
      !this.schedule
      || !this.participant
      || !this.activityAndFee
      || !this.attendanceAndScore
    ) {
      return;
    }

    if (this.subscriber.update) {
      this.subscriber.update.unsubscribe();
    }

    this.schedule.start_date = new Date(this.schedule.start_date).toISOString();
    this.schedule.end_date = new Date(this.schedule.end_date).toISOString();
    this.schedule.max_registration_date = new Date(this.schedule.max_registration_date).toISOString();

    for (const schedule of this.schedule.schedules) {
      if (!this.isIsoDate(schedule.start_time)) {
        const d = schedule.start_time.split(':');
        schedule.start_time = new Date(null, null, null, d[0], d[1]).toISOString();
      } else {
        schedule.start_time = new Date(schedule.start_time).toISOString();
      }

      if (!this.isIsoDate(schedule.end_time)) {
        const d = schedule.end_time.split(':');
        schedule.end_time = new Date(null, null, null, d[0], d[1]).toISOString();
      } else {
        schedule.end_time = new Date(schedule.end_time).toISOString();
      }
    }

    const data = {
      schedule: this.schedule,
      attendance_and_score: this.attendanceAndScore,
      activity_and_fee: this.activityAndFee,
      participant: this.participant,
    };

    this.loading.update = true;
    this.subscriber.update =
      this
        .exculService
        .masterExtracurricularUpdate(
          this.exculId,
          data,
        ).subscribe(response => {
        if (response.status) {
          this.toastr.success('Update Extracurricular Success', 'Success');
          this.router.navigate(['../../'], {relativeTo: this.route});
        } else {
          this.error = response.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.update = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.update = false;
        this.ref.detectChanges();
      });
  }
}
