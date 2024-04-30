import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import { AuthService } from '../../../../@core/api/auth.service';
import { TenantService } from '../../../../@core/api/tenant.service';
import { switchMap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { HttpClient, HttpHeaders } from '@angular/common/http';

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
  @Input() batchDetail = null;

  hostname = {
    tenant_uuid: null,
  };

  subscription = {
    schedules: null,
    profile: null,
    me: null,
    tenant_products: null,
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
  tenantProducts = null;
  stepDetail = null;

  modalRef;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
    private authService: AuthService,
    private tenantService: TenantService,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    this.me();
    this.getCurrentStep();
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.authService.check().subscribe((res) => {
      if (res.status) {
        this.profile = res.data;
        this.getTenantProductList();
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.ref.detectChanges();
    });
  }

  getCurrentStep() {
    this.stepDetail = this.batchDetail.registration_steps.find((step: any) => step.step_name === 'Test Schedule');

    // strip html tags buat step_notes
    if (this.stepDetail) {
      if (this.stepDetail.step_notes) {
        this.stepDetail.step_notes = this.stepDetail.step_notes.replace(/<\/?[^>]+(>|$)/g, '');
      }
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.candidate) {
      return;
    }
    if (changes.candidate || changes.currentStep || this.candidate) {
      this.processNextStep();
    }
  }

  processNextStep(): void {
    const currentStep = this.candidate.steps.findIndex((i) => i.step_name === 'Test Schedule');
    if (this.candidate.steps[currentStep] !== undefined && this.candidate.steps[currentStep].disable) {
      this.router.navigate(['./'], { relativeTo: this.route });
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
    this.subscription.schedules = this.admissionService.candidateTestSchedules(candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.data = res.data;
          this.schedules = this.data ? this.data.schedules : [];
          this.schedules.forEach(function (part, index) {
            part.start_time = new Date(part.start_date).toLocaleTimeString('it-IT');
            part.end_time = new Date(part.end_date).toLocaleTimeString('it-IT');
          }, this.schedules);
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.schedules = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.schedules = false;
        this.ref.detectChanges();
      },
    );
  }

  getTenantProductList(): void {
    if (this.subscription.tenant_products) {
      this.subscription.tenant_products.unsubscribe();
    }

    this.subscription.tenant_products = this.tenantService.getTenantProducts(this.profile.tenant_uuid).subscribe(
      (res) => {
        if (res.status) {
          this.tenantProducts = res.data;
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }

        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onClickQrCode(schedule: any): void {
    this.code = `${schedule.schedule_participant_id}#${schedule.schedule_criteria_id}#${schedule.criteria_id}#${schedule.schedule_id}#${schedule.start_date}#${schedule.end_date}`;
    this.modalRef = this.modal.open(this.modalQrCode, {
      centered: true,
    });
  }

  async onClickDoQuiz() {
    const lmsTeacherProduct = this.tenantProducts.find((product: any) => +product.product_id === 4);
    const token = await this.authService.getToken().toPromise();

    // console.log('lmsTeacherProduct', lmsTeacherProduct);
    // console.log('token', token);

    const url = `${lmsTeacherProduct.url}/auth/login?token=${token}&source=auth`;
    // const url = `http://localhost:50514/auth/login?token=${token}&source=auth`;
    window.open(url, '_blank');
  }
}
