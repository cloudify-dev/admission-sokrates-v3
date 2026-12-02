import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { LocalStorageService } from '../../../../@core/utils/local-storage.service';
import { StepTipDockService } from '../../../../@core/utils/step-tip-dock.service';
import {
  readAdmissionActiveTab,
  saveAdmissionActiveTab,
} from '../../../../@core/utils/admission-list-state';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import { NbToastrService } from '@nebular/theme';
import { AdmissionBatchStepModel } from '../../../../@core/data/admission-batch-step';
import { PERMISSION_ADMISSION_CANDIDATE_VIEW } from '../../../../@core/data/permissions';
import { AuthService } from '../../../../@core/api/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'skr-candidate-v2-list',
  templateUrl: './candidate-v2-list.component.html',
  styleUrls: ['./candidate-v2-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CandidateV2ListComponent implements OnInit, OnDestroy {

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
  activeTabId = readAdmissionActiveTab() || 'all';
  profile = null;
  isParent = false;
  isSuperadmin = false;
  showStepTip = true;

  private stepTipFlyCleanup: ReturnType<typeof setTimeout> | null = null;
  private tabPersistReady = false;
  private readonly destroy$ = new Subject<void>();
  private readonly stepTipDismissedKey = 'skr_candidate_step_tip_dismissed';

  assetType: FormControl = new FormControl(null);

  constructor(
    private localStorageService: LocalStorageService,
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    public authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private stepTipDock: StepTipDockService,
  ) { }

  ngOnInit(): void {
    this.initParamForm();
    this.check();

    if (this.isStepTipDismissed()) {
      this.showStepTip = false;
      this.stepTipDock.dock();
    } else {
      this.openStepTip();
    }

    this.stepTipDock.openRequest$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.openStepTip());
  }

  private isStepTipDismissed(): boolean {
    try {
      return localStorage.getItem(this.stepTipDismissedKey) === '1';
    } catch {
      return false;
    }
  }

  private persistStepTipDismissed(): void {
    try {
      localStorage.setItem(this.stepTipDismissedKey, '1');
    } catch {
      // ignore quota / private mode
    }
  }

  ngOnDestroy(): void {
    this.clearStepTipFly();
    this.stepTipDock.undock();
    this.destroy$.next();
    this.destroy$.complete();
  }

  check(): void {
    this.loading.me = true;

    if (this.subscriber.me) {
      this.subscriber.me.unsubscribe();
    }

    this.subscriber.me = this.authService.check('candidate-v2-list').subscribe(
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
          this.router.navigate(['/pages/admission/registration/ppdb/parent-v2'], { relativeTo: this.route });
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
    this.paramForm.controls['school_location_name'].setValue(item ? (item.school_location_name || item.school_short_name) : null);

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
          this.enableTabPersistSoon();
        }, error => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.batch_step = false;
          this.ref.detectChanges();
          this.enableTabPersistSoon();
        });
  }

  private enableTabPersistSoon(): void {
    // Ignore Nebular's initial changeTab (often fires "all") so restored tab survives.
    setTimeout(() => {
      this.tabPersistReady = true;
    }, 0);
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
    if (this.tabPersistReady) {
      saveAdmissionActiveTab(item.tabId);
    }
    this.ref.markForCheck();
  }

  onCloseStepTip(): void {
    this.dismissStepTipWithFly();
  }

  private openStepTip(): void {
    this.clearStepTipFly();
    this.stepTipDock.undock();
    this.showStepTip = true;
    this.ref.markForCheck();
  }

  private dismissStepTipWithFly(): void {
    this.persistStepTipDismissed();

    const art = document.querySelector('.skr-step-tip__art') as HTMLImageElement | null;
    const dateEl = document.querySelector('.skr-page-bar__date') as HTMLElement | null;
    const trailing = document.querySelector('.skr-page-bar__trailing') as HTMLElement | null;
    const dateRect = dateEl?.getBoundingClientRect();
    const target =
      dateEl && dateRect && dateRect.width > 0 && dateRect.height > 0 ? dateEl : trailing;

    if (!art || !target) {
      this.showStepTip = false;
      this.stepTipDock.dock();
      this.ref.markForCheck();
      return;
    }

    const from = art.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const dockSize = 36;
    const clone = art.cloneNode(true) as HTMLImageElement;
    clone.className = 'skr-step-tip-fly';
    clone.removeAttribute('width');
    clone.removeAttribute('height');
    Object.assign(clone.style, {
      position: 'fixed',
      left: `${from.left}px`,
      top: `${from.top}px`,
      width: `${from.width}px`,
      height: `${from.height}px`,
      margin: '0',
      zIndex: '10000',
      pointerEvents: 'none',
      objectFit: 'contain',
      filter: 'drop-shadow(0 8px 16px rgba(14, 51, 71, 0.22))',
      transition:
        'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), width 0.75s cubic-bezier(0.22, 1, 0.36, 1), height 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.15s ease 0.6s',
      willChange: 'transform, width, height, opacity',
    } as Partial<CSSStyleDeclaration>);

    document.body.appendChild(clone);
    this.showStepTip = false;
    this.ref.markForCheck();

    // Land just left of the calendar pill (or trailing cluster on narrow viewports)
    const landLeft =
      target === dateEl ? to.left - dockSize - 10 : to.left + Math.max(0, (to.width - dockSize) / 2);
    const landTop = to.top + (to.height - dockSize) / 2;
    const landX = landLeft - from.left;
    const landY = landTop - from.top;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        clone.style.width = `${dockSize}px`;
        clone.style.height = `${dockSize}px`;
        clone.style.transform = `translate(${landX}px, ${landY}px) scale(0.92)`;
        clone.style.opacity = '0.2';
      });
    });

    this.stepTipFlyCleanup = setTimeout(() => {
      clone.remove();
      this.stepTipFlyCleanup = null;
      this.stepTipDock.dock();
    }, 760);
  }

  private clearStepTipFly(): void {
    if (this.stepTipFlyCleanup) {
      clearTimeout(this.stepTipFlyCleanup);
      this.stepTipFlyCleanup = null;
    }
    document.querySelectorAll('.skr-step-tip-fly').forEach((node) => node.remove());
  }

}
