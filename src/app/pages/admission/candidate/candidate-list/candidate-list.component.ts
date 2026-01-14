import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { LocalStorageService } from '../../../../@core/utils/local-storage.service';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import { NbMediaBreakpointsService, NbThemeService, NbToastrService } from '@nebular/theme';
import { AdmissionBatchStepModel } from '../../../../@core/data/admission-batch-step';
import { PERMISSION_ADMISSION_CANDIDATE_VIEW } from '../../../../@core/data/permissions';
import { AuthService } from '../../../../@core/api/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'skr-candidate-list',
  templateUrl: './candidate-list.component.html',
  styleUrls: ['./candidate-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CandidateListComponent implements OnInit {

  loading = {
    batch_step: false,
    me: false,
  };

  subscriber = {
    step: null,
    me: null,
  };

  error = {
    academic_year: 'Please select Academic Year',
  };

  activeTab = {
    '1': true,
    '2': false,
    '3': false,
    '4': false,
    '5': false,
    '6': false,
    '7': false,
    '8': true,
    '9': true,
  };

  permissions = {
    view: PERMISSION_ADMISSION_CANDIDATE_VIEW,
  };

  batchStep: Array<AdmissionBatchStepModel> = [];

  init = false;
  paramForm: FormGroup;
  activeTabId = null;
  profile = null;
  isParent = false;
  isSuperadmin = false;

  assetType: FormControl = new FormControl(null);
  isMobile: boolean = false;

  constructor(
    private localStorageService: LocalStorageService,
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    public authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private breakpointService: NbMediaBreakpointsService,
    private themeService: NbThemeService,
  ) { }

  ngOnInit(): void {
    this.initParamForm();
    this.check();

    const breakpoints = this.breakpointService.getBreakpointsMap();
    this.themeService.onMediaQueryChange().subscribe(([oldBreakpoint, newBreakpoint]) => {
      this.isMobile = newBreakpoint.width < breakpoints.md;
      this.ref.detectChanges();
    });
  }

  check(): void {
    this.loading.me = true;

    if (this.subscriber.me) {
      this.subscriber.me.unsubscribe();
    }

    this.subscriber.me = this.authService.check('candidate-list').subscribe(
      (res) => {
        if (res.status) {
          this.profile = res.data;
          // sementara ini asumsinya kalo ga ada roles ya berarti parent
          this.isParent = !res.data.roles || res.data.roles.includes('ORANGTUA');
          this.isSuperadmin = res.data.roles.includes('SUPERADMIN');
        } else {
          this.toastr.danger(res.message, code.error.error);
        }

        if (this.isParent) {
          this.router.navigate(['/pages/admission/registration/ppdb/parent'], { relativeTo: this.route });
        }

        this.loading.me = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.loading.me = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      batch_id: new FormControl(null),
      batch_name: new FormControl(null),
    });
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['batch_name'].setValue(null);

    this.onClearTabActive();
    this.onGetBatchStep();
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_location_name'].setValue(item ? item.school_short_name : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['batch_name'].setValue(null);

    this.onClearTabActive();
    this.onGetBatchStep();
  }

  onChangeBatch(item): void {
    this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
    this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);
  }

  onGetBatchStep(): void {
    if (!this.paramForm.value.academic_year) {
      return;
    }

    if (this.subscriber.step) {
      this.subscriber.step.unsubscribe();
    }

    this.loading.batch_step = true;
    this.subscriber.step =
      this
        .admissionService
        .batchSteps({
          academic_year: this.paramForm.value.academic_year,
          school_location_id: this.paramForm.value.school_location_id,
          school_level_id: this.paramForm.value.school_level_id,
          batch_id: this.paramForm.value.batch_id,
        })
        .subscribe(response => {
          if (response.status) {
            this.batchStep = response.data;
            this.batchStep.forEach((step: any) => {
              if (step === 'Registration') {
                this.activeTab['2'] = true;
              }
              if (step === 'Registration Payment') {
                this.activeTab['3'] = true;
              }
              if (step === 'Test Schedule') {
                this.activeTab['4'] = true;
              }
              if (step === 'Test Result') {
                this.activeTab['5'] = true;
              }
              if (step === 'Store') {
                this.activeTab['6'] = true;
              }
              if (step === 'Final Payment') {
                this.activeTab['7'] = true;
              }
            });
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.batch_step = false;
          this.ref.detectChanges();
        }, error => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.batch_step = false;
          this.ref.detectChanges();
        });
  }

  onClearTabActive(): void {
    this.activeTab['2'] = false;
    this.activeTab['3'] = false;
    this.activeTab['4'] = false;
    this.activeTab['5'] = false;
    this.activeTab['6'] = false;
  }

  onChangeTab(item: any): void {
    this.activeTabId = item.tabId;
  }

}
