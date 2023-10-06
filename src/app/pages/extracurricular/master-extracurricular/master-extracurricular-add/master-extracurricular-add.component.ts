import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';

@Component({
  selector: 'skr-master-extracurricular-add',
  templateUrl: './master-extracurricular-add.component.html',
  styleUrls: ['./master-extracurricular-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterExtracurricularAddComponent implements OnInit {

  @ViewChild('stepper') stepper: NbStepperComponent;

  subscriber = {
    save: null,
  };

  loading = {
    save: false,
  };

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
    private exculService: ExtracurricularService,
  ) {
  }

  ngOnInit(): void {
    this.initParamForm();
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      coaches: new FormControl([]),
    });
  }

  onClickNext(data, step): void {
    switch (step) {
      case 'schedule':
        this.schedule = data;
        this.paramForm.patchValue({
          academic_year: data.academic_year,
          school_level_id: data.school_level_id,
          school_location_id: data.school_location_id,
          coaches: data.coaches,
        });
        this.stepper.next();
        break;
      case 'attendance_and_score':
        this.attendanceAndScore = data;
        this.stepper.next();
        break;
      case 'activity_and_fee':
        this.activityAndFee = data;
        this.stepper.next();
        break;
      case 'participant':
        this.participant = data;
        this.onSubmit();
        break;
    }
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
      this.toastr.warning('Please Complete The Required Form!', code.warning.warning);
      return;
    }

    this.schedule.start_date = new Date(this.schedule.start_date).toISOString();
    this.schedule.end_date = new Date(this.schedule.end_date).toISOString();
    this.schedule.max_registration_date = new Date(this.schedule.max_registration_date).toISOString();

    for (const schedule of this.schedule.schedules) {
      schedule.start_time = new Date(schedule.start_time).toISOString();
      schedule.end_time = new Date(schedule.end_time).toISOString();
    }

    const data = {
      schedule: this.schedule,
      attendance_and_score: this.attendanceAndScore,
      activity_and_fee: this.activityAndFee,
      participant: this.participant,
    };

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .exculService
        .masterExtracurricularCreate(data)
        .subscribe(response => {
          if (response.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.router.navigate(['../'], {relativeTo: this.route});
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
}

