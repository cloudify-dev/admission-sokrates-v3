import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  Input,
  OnChanges, SimpleChanges,
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {AdmissionService} from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-information-test-schedule',
  templateUrl: './information-test-schedule.component.html',
  styleUrls: ['./information-test-schedule.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationTestScheduleComponent implements OnInit, OnChanges {

  @ViewChild('qrCode') modalQrCode;
  @Input() candidate = null;
  @Input() currentStep = null;

  subscription = {
    schedules: null,
    profile: null,
    me: null,
  };

  loading = {
    profile: false,
    schedules: false,
  };

  code = null;

  error = null;
  data = null;
  profile = null;
  schedules = [];

  modalRef;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.me();
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me =
      this
        .authService
        .check()
        .subscribe(res => {
          if (res.status) {
            this.profile = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.candidate) {
      return;
    }
    if (
      changes.candidate
      || changes.currentStep
      || this.candidate
    ) {
      this.processNextStep();
    }
  }

  processNextStep(): void {
    const currentStep = this.candidate.steps.findIndex(i => i.step_name === 'Test Schedule');
    if (this.candidate.steps[currentStep] !== undefined && this.candidate.steps[currentStep].disable) {
      this.router.navigate(['./'], {relativeTo: this.route});
    } else {
      if (this.currentStep === 'Test Schedule') {
        this.getTestSchedules(+this.candidate.candidate.candidate_id);
      }
    }
  }

  getTestSchedules(candidateId: number): void {
    if (this.subscription.schedules) {
      this.subscription.schedules.unsubscribe();
    }

    this.loading.schedules = true;
    this.subscription.schedules =
      this
        .admissionService
        .candidateTestSchedules(candidateId)
        .subscribe(res => {
          if (res.status) {
            this.data = res.data;
            this.schedules = this.data ? this.data.schedules : [];
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.schedules = false;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.schedules = false;
          this.ref.detectChanges();
        });
  }

  onClickQrCode(schedule: any): void {
    this.code = `${schedule.schedule_participant_id}#${schedule.schedule_criteria_id}#${schedule.criteria_id}#${schedule.test_date}`;
    this.modalRef = this.modal.open(this.modalQrCode, {
      centered: true,
    });
  }

}
