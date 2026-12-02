import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  ElementRef,
  AfterViewInit,
  NgZone,
} from '@angular/core';
import { NbMenuService, NbTabComponent, NbTabsetComponent, NbToastrService } from '@nebular/theme';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';
import { AdmissionService } from '../../../@core/api/admission.service';
import { code } from '../../../@core/data/code';
import { AuthService } from '../../../@core/api/auth.service';
import { filter } from 'rxjs/operators';
import { map } from 'rxjs/internal/operators';
import { PERMISSION_ADMISSION_INFORMATION, PERMISSION_ADMISSION_PROFILE_VIEW } from '../../../@core/data/permissions';
import { LocalStorageService } from '../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-information-v2',
  templateUrl: './information-v2.component.html',
  styleUrls: ['./information-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2Component implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('tabset') singleProfile: NbTabsetComponent;
  @ViewChild('childrenTab') doubleProfile: NbTabsetComponent;

  localStorageName = 'client.admission_candidate_profile';

  permissions = {
    information: PERMISSION_ADMISSION_INFORMATION,
    profile: PERMISSION_ADMISSION_PROFILE_VIEW,
  };

  menuItems = [{ title: 'Internal' }, { title: 'External' }];

  tabs: any[] = [
    {
      title: 'Profile',
      route: './profile',
      icon: 'person-outline',
      responsive: true,
      disabled: false,
    },
    {
      title: 'Registration',
      route: './registration',
      icon: 'person-done-outline',
      responsive: true,
      disabled: true,
    },
    {
      title: 'Registration Payment',
      route: './registration-payment',
      icon: 'credit-card-outline',
      responsive: true,
      disabled: true,
    },
    {
      title: 'Test Schedule',
      route: './test-schedule',
      icon: 'calendar-outline',
      responsive: true,
      disabled: true,
    },
    {
      title: 'Test Result',
      route: './test-result',
      icon: 'file-text-outline',
      responsive: true,
      disabled: true,
    },
    {
      title: 'Store',
      route: './store',
      icon: 'shopping-cart-outline',
      responsive: true,
      disabled: true,
    },
    {
      title: 'Final Payment',
      route: './final-payment',
      icon: 'credit-card-outline',
      responsive: true,
      disabled: true,
    },
    {
      title: 'Files',
      route: './file',
      icon: 'upload-outline',
      responsive: true,
      disabled: false,
    },
  ];

  steps = {
    registration: false,
    registration_payment: false,
    test_schedule: false,
    test_result: false,
    store: false,
    final_payment: false,
  };

  subscription = {
    step: null,
    siblings: null,
    me: null,
    batch_detail: null,
    waiting_list: null,
    check: null,
  };

  /** Nebular nested/late tabsets need a tick after data is ready or headers stay empty. */
  tabsReady = false;

  loading = {
    step: false,
    siblings: false,
    me: false,
    batch_detail: false,
    waiting_list: false,
    check: false,
  };

  roles = null;
  siblings = [];
  candidateId = null;
  candidate = null;
  notes = null;
  currentStep = null;
  batchDetail = null;

  agreementSteps = null;
  // agreementStepsAll = null;

  isParent = false;
  isSuperadmin = false;
  isCandidate = false;
  isFirstSibling = false;
  tabChangedCounter = 0;
  isRegistrationPaymentFirstStepExist = false;

  isWaitingList = false;
  localTime = null;
  isBatchOpened = false;
  batchDetailStatus = null;
  schedules = null;
  announcementDate = null;
  isFinalPaymentAvailable = true;
  isTestResultAvailable = false;

  maxSiblings = 5;
  // addCandidateLabel = '+';
  private addTabHoverListeners: (() => void)[] = [];
  private addTabObserver: MutationObserver = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private location: Location,
    private nbMenuService: NbMenuService,
    private toastr: NbToastrService,
    public authService: AuthService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private elRef: ElementRef,
    private ngZone: NgZone,
    private translate: TranslateService,
  ) {}

  goBack(): void {
    // Prefer history back so list restore (page + Terakhir di Check) stays intact.
    if (typeof window !== 'undefined' && window.history.length > 1) {
      this.location.back();
      return;
    }
    this.router.navigate(['/pages/admission/candidate-v2']);
  }

  ngOnInit(): void {
    this.check();
    // initContextMenu disabled — replaced by "+" tab in outer tabset
    // this.initContextMenu();
    this.getParams();
  }

  ngAfterViewInit(): void {
    // this.setupAddTabObserver();
  }

  ngOnDestroy(): void {
    // this.cleanupAddTabListeners();
    if (this.addTabObserver) {
      this.addTabObserver.disconnect();
      this.addTabObserver = null;
    }
  }

  // private setupAddTabObserver(): void {
  //   this.ngZone.runOutsideAngular(() => {
  //     this.addTabObserver = new MutationObserver(() => {
  //       this.bindAddTabHoverEvents();
  //     });
  //     const container = this.elRef.nativeElement;
  //     this.addTabObserver.observe(container, { childList: true, subtree: true });
  //     setTimeout(() => this.bindAddTabHoverEvents(), 300);
  //   });
  // }

  // private cleanupAddTabListeners(): void {
  //   this.addTabHoverListeners.forEach((cleanup) => cleanup());
  //   this.addTabHoverListeners = [];
  // }

  // private bindAddTabHoverEvents(): void {
  //   const tabHeaders: NodeListOf<HTMLElement> = this.elRef.nativeElement.querySelectorAll(
  //     'nb-tabset > ul.tabset > li.tab a.tab-link',
  //   );

  //   let addTabHeader: HTMLElement = null;
  //   tabHeaders.forEach((header) => {
  //     const text = header.textContent?.trim();
  //     if (text === '+' || text === this.translate.instant('other.menu_admission.candidate.list.all_candidate.add_candidate')) {
  //       addTabHeader = header.closest('li.tab') as HTMLElement;
  //     }
  //   });

  //   if (!addTabHeader || addTabHeader.dataset.hoverBound === 'true') {
  //     return;
  //   }

  //   addTabHeader.dataset.hoverBound = 'true';
  //   addTabHeader.classList.add('add-candidate-tab');

  //   const onEnter = () => {
  //     this.ngZone.run(() => {
  //       this.addCandidateLabel = this.translate.instant(
  //         'other.menu_admission.candidate.list.all_candidate.add_candidate',
  //       );
  //       this.ref.detectChanges();
  //     });
  //   };

  //   const onLeave = () => {
  //     this.ngZone.run(() => {
  //       this.addCandidateLabel = '+';
  //       this.ref.detectChanges();
  //     });
  //   };

  //   addTabHeader.addEventListener('mouseenter', onEnter);
  //   addTabHeader.addEventListener('mouseleave', onLeave);

  //   this.addTabHoverListeners.push(() => {
  //     addTabHeader.removeEventListener('mouseenter', onEnter);
  //     addTabHeader.removeEventListener('mouseleave', onLeave);
  //   });
  // }

  check(): void {
    this.authService.check('information-v2').subscribe(
      (res) => {
        if (res.status) {
          this.isParent = res.data.roles.includes('ORANGTUA');
          this.isSuperadmin = res.data.roles.includes('SUPERADMIN');
          this.isCandidate = res.data.roles.includes('CANDIDATE');
          if (this.authService.isDummyLocalSession()) {
            this.authService.ensureDummyPermissions();
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  // initContextMenu disabled — replaced by "+" tab in outer tabset
  // initContextMenu(): void {
  //   this.nbMenuService
  //     .onItemClick()
  //     .pipe(
  //       filter(({ tag }) => tag === 'menu'),
  //       map(({ item: { title } }) => title),
  //     )
  //     .subscribe((res) => {
  //       if (res === 'Internal') {
  //         this.router.navigate(['/pages/admission/internal-parent'], { relativeTo: this.route });
  //       } else {
  //         this.router.navigate(['/pages/admission/registration'], { relativeTo: this.route });
  //       }
  //     });
  // }

  // ini bakal selalu jadi data candidate pertama yang diload kalau dilihat berdasarkan ngOnInit
  getParams(): void {
    // candidate_id lives on parent route when loaded via candidate-v2/information-v2/:candidate_id
    const paramSource = this.route.parent || this.route;
    paramSource.params.subscribe((params) => {
      const rawId = params.candidate_id || this.route.snapshot.params.candidate_id;
      this.candidateId = +rawId;
      // di console.log itu hasilnya NaN, jadi tambahin validasi NaN
      if (!isNaN(this.candidateId) && this.candidateId > 0) {
        this.checkSiblings();
        this.getCandidateProfileByCandidateId();
      } else {
        this.getCandidateProfileByUserUuid();
      }
    });
  }

  getCandidateProfileByUserUuid(): void {
    if (this.subscription.step) {
      this.subscription.step.unsubscribe();
    }

    this.loading.step = true;
    this.subscription.step = this.admissionService.candidateMe().subscribe(
      async (res) => {
        if (res.status) {
          this.loading.step = false;

          this.candidate = res.data;

          // dikasih validasi ini karena ada checkTestResult
          if (this.candidate.steps.find((step: any) => step.step_name === 'Test Result')) {
            this.isFinalPaymentAvailable = false;
          }

          this.schedules = res.data.schedules;

          if (this.candidate.status.current_status === 'waiting_list') {
            this.isWaitingList = true;

            this.getBatchStatus(this.candidate.candidate.batch_id);
            this.ref.detectChanges();
          }

          if (this.candidate.status.current_status === 'payment_final_waiting') {
            this.checkTestResult(this.candidate.candidate.candidate_id);
          }

          this.agreementSteps = {};
          // this.agreementStepsAll = {};
          this.candidate.steps.forEach((step) => {
            if (step.agreements && step.agreements.length > 0) {
              if (!this.agreementSteps[step.step_name]) {
                this.agreementSteps[step.step_name] = [];
              }

              // if (!this.agreementStepsAll[step.step_name]) {
              //   this.agreementStepsAll[step.step_name] = [];
              // }

              step.agreements.forEach((agreement) => {
                // this.agreementStepsAll[step.step_name].push(agreement);

                // if (!agreement.is_signed) {
                this.agreementSteps[step.step_name].push(agreement);
                // }
              });
            }
          });

          this.getBatchDetail(this.candidate.candidate.batch_id);

          this.candidateId = this.candidate.candidate.candidate_id;
          this.localStorageService.setItem(this.localStorageName, this.candidateId);

          // kalau ternyata batch step pertamanya itu registration_payment
          // coba cek apakah batchnya punya step registration payment
          const registrationPaymentStepFound = this.candidate.steps.find(
            (registrationStep: any) => registrationStep.step_name === 'Registration Payment',
          );

          if (registrationPaymentStepFound !== undefined) {
            if (+registrationPaymentStepFound.step_order === 1) {
              this.isRegistrationPaymentFirstStepExist = true;
            } else {
              this.isRegistrationPaymentFirstStepExist = false;
            }
          } else {
            this.isRegistrationPaymentFirstStepExist = false;
          }

          // check siblings
          this.checkSiblings();

          if (this.candidate.status.current_status === 'canceled') {
            return;
          }

          const steps = res.data.steps;
          this.notes = res.data.notes;

          this.tabs.forEach((item) => {
            item.disabled = false;
          });

          // filter steps by batch
          this.filterStepsByBatch(steps);
          // disable step by available batch
          this.disableStepsByCandidateStatusAvailable(steps);
          // disable step by candidate current status
          this.disableStepsByCurrentCandidateStatus(steps);

          // pertama cek dulu apakah batchnya punya registration_payment step 1
          if (this.isRegistrationPaymentFirstStepExist) {
            // kalau punya dan statusnya ternyata masih waiting for payment registration, berarti usernya belum bayar.
            // karena step registration payment itu nomor 1, maka harus tunggu bayarnya lunas dulu, yang dimana
            // tab profile dan registration harus didisable karena di tab profile blm ada data + blm bisa ke tab registration
            if (
              this.candidate.status.current_status === 'payment_registration_waiting' ||
              this.candidate.status.current_status === 'payment_registration_confirmation_waiting'
            ) {
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile' || tab.title === 'Registration') {
                  tab.disabled = true;
                }
              });
              this.candidate.candidate.disable_edit_button = true;
            } else if (this.candidate.status.current_status === 'registration_unfilled') {
              // kalau udah lunas dan statusnya itu jadi registration_unfilled, buat tab registration jadi enabled
              // this.tabs[0].disabled = true;
              // this.tabs[1].disabled = false;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile') {
                  tab.disabled = true;
                } else if (tab.title === 'Registration') {
                  tab.disabled = false;
                }
              });

              // edit button di profile dibuat false saja
              this.candidate.candidate.disable_edit_button = false;
            } else if (this.candidate.status.current_status === 'nis_waiting') {
              // kalau statusnya nis_waiting, enable semua tab yang ada tapi disable edit button di profile
              // this.tabs[0].disabled = false;
              // this.tabs[1].disabled = false;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile' || tab.title === 'Registration') {
                  tab.disabled = false;
                }
              });
              this.candidate.candidate.disable_edit_button = true;
            } else {
              // selain syarat di atas berarti dianggap sudah bayar dan sudah mengisi form registrasi. tab profile dan registration dibuat enabled
              // this.tabs[0].disabled = false;
              // this.tabs[1].disabled = false;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile' || tab.title === 'Registration') {
                  tab.disabled = false;
                }
              });

              // edit button di profile dibuat false saja
              this.candidate.candidate.disable_edit_button = false;
            }
          } else {
            // kalau batchnya punya registration_payment tapi bukan step 1 atau bahkan tidak ada registration_payment, nanti masuk ke sini
            // kalau dicek ternyata statusnya blm mengisi form registrasi, tab profile harus didisable dan user diarahkan ke tab registration
            if (this.candidate.status.current_status === 'registration_unfilled') {
              // this.tabs[0].disabled = true;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile') {
                  tab.disabled = true;
                }
              });

              // edit button di profile dibuat false saja
              this.candidate.candidate.disable_edit_button = false;
            } else if (this.candidate.status.current_status === 'nis_waiting') {
              // kalau statusnya nis_waiting, enable semua tab yang ada tapi disable edit button di profile
              // this.tabs[0].disabled = false;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile') {
                  tab.disabled = false;
                }
              });
              this.candidate.candidate.disable_edit_button = true;
            } else {
              // selain syarat di atas, berarti user dianggap sudah mengisi form registrasi
              // this.tabs[0].disabled = false;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile') {
                  tab.disabled = false;
                }
              });

              // edit button di profile dibuat false saja
              this.candidate.candidate.disable_edit_button = false;
            }
          }
        } else {
          this.tabs.forEach((item) => {
            item.disabled = true;
          });
          this.toastr.danger(res.message, code.error.error);
        }

        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.step = false;
        this.ref.detectChanges();
      },
    );
  }

  checkTestResult(candidateId: number): void {
    if (this.subscription.check) {
      this.subscription.check.unsubscribe();
    }

    this.loading.check = true;
    this.subscription.check = this.admissionService.checkTestResult(candidateId).subscribe(
      (res) => {
        if (res.status) {
          if (res.data) {
            this.isTestResultAvailable = true;
          }
          this.announcementDate = res.data?.announcement_date;
          // jika dapat announcement date, maka cek jam browser realtime apakah sudah lebih dari announcement date
          const currentTime = new Date();
          if (this.announcementDate) {
            this.isFinalPaymentAvailable = false;
          } else {
            this.isFinalPaymentAvailable = true;
          }
        }
        this.loading.check = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
        this.loading.check = false;
        this.ref.detectChanges();
      },
    );
  }

  getTabByTitle(title: string): any {
    return this.tabs.find((tab) => tab.title === title);
  }

  getCandidateProfileByCandidateId(): void {
    if (this.subscription.step) {
      this.subscription.step.unsubscribe();
    }

    this.loading.step = true;
    this.subscription.step = this.admissionService.candidateDetail(this.candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.loading.step = false;

          this.candidate = res.data;

          // dikasih validasi ini karena ada checkTestResult
          if (
            this.candidate.steps.find((step: any) => step.step_name === 'Test Result') &&
            (this.candidate.status.current_status === 'test_result_failed' ||
              this.candidate.status.current_status === 'test_result_waiting')
          ) {
            this.isFinalPaymentAvailable = false;
          }

          this.schedules = res.data.schedules;

          if (this.candidate.status.current_status === 'payment_final_waiting') {
            this.checkTestResult(this.candidate.candidate.candidate_id);
          }

          this.agreementSteps = {};
          // this.agreementStepsAll = {};
          this.candidate.steps.forEach((step) => {
            if (step.agreements && step.agreements.length > 0) {
              if (!this.agreementSteps[step.step_name]) {
                this.agreementSteps[step.step_name] = [];
              }

              // if (!this.agreementStepsAll[step.step_name]) {
              //   this.agreementStepsAll[step.step_name] = [];
              // }

              step.agreements.forEach((agreement) => {
                // this.agreementStepsAll[step.step_name].push(agreement);

                // if (!agreement.is_signed) {
                this.agreementSteps[step.step_name].push(agreement);
                // }
              });
            }
          });

          this.getBatchDetail(this.candidate.candidate.batch_id);

          // kalau ternyata batch step pertamanya itu registration_payment
          // coba cek apakah batchnya punya step registration payment
          const registrationPaymentStepFound = this.candidate.steps.find(
            (registrationStep: any) => registrationStep.step_name === 'Registration Payment',
          );

          if (registrationPaymentStepFound !== undefined) {
            if (+registrationPaymentStepFound.step_order === 1) {
              this.isRegistrationPaymentFirstStepExist = true;
            } else {
              this.isRegistrationPaymentFirstStepExist = false;
            }
          } else {
            this.isRegistrationPaymentFirstStepExist = false;
          }

          if (this.candidate.status.current_status === 'canceled') {
            return;
          }

          this.localStorageService.setItem(this.localStorageName, this.candidateId);
          const steps = res.data.steps;
          this.notes = res.data.notes;

          // filter steps by batch
          this.filterStepsByBatch(steps);
          // disable step by available batch
          this.disableStepsByCandidateStatusAvailable(steps);
          // disable step by candidate current status
          this.disableStepsByCurrentCandidateStatus(steps);

          // pertama cek dulu apakah batchnya punya registration_payment step 1
          if (this.isRegistrationPaymentFirstStepExist) {
            // kalau punya dan statusnya ternyata masih waiting for payment registration, berarti usernya belum bayar.
            // karena step registration payment itu nomor 1, maka harus tunggu bayarnya lunas dulu, yang dimana
            // tab profile dan registration harus didisable karena di tab profile blm ada data + blm bisa ke tab registration
            if (
              this.candidate.status.current_status === 'payment_registration_waiting' ||
              this.candidate.status.current_status === 'payment_registration_confirmation_waiting'
            ) {
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile' || tab.title === 'Registration') {
                  tab.disabled = true;
                }
              });
              this.candidate.candidate.disable_edit_button = true;
            } else if (this.candidate.status.current_status === 'registration_unfilled') {
              // kalau udah lunas dan statusnya itu jadi registration_unfilled, buat tab registration jadi enabled
              // this.tabs[0].disabled = true;
              // this.tabs[1].disabled = false;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile') {
                  tab.disabled = true;
                } else if (tab.title === 'Registration') {
                  tab.disabled = false;
                }
              });

              // edit button di profile dibuat false saja
              this.candidate.candidate.disable_edit_button = false;
            } else if (this.candidate.status.current_status === 'nis_waiting') {
              // kalau statusnya nis_waiting, enable semua tab yang ada tapi disable edit button di profile
              // this.tabs[0].disabled = false;
              // this.tabs[1].disabled = false;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile' || tab.title === 'Registration') {
                  tab.disabled = false;
                }
              });
              this.candidate.candidate.disable_edit_button = true;
            } else {
              // selain syarat di atas berarti dianggap sudah bayar dan sudah mengisi form registrasi. tab profile dan registration dibuat enabled
              // this.tabs[0].disabled = false;
              // this.tabs[1].disabled = false;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile' || tab.title === 'Registration') {
                  tab.disabled = false;
                }
              });

              // edit button di profile dibuat false saja
              this.candidate.candidate.disable_edit_button = false;
            }
          } else {
            // kalau batchnya punya registration_payment tapi bukan step 1 atau bahkan tidak ada registration_payment, nanti masuk ke sini
            // kalau dicek ternyata statusnya blm mengisi form registrasi, tab profile harus didisable dan user diarahkan ke tab registration
            if (this.candidate.status.current_status === 'registration_unfilled') {
              // this.tabs[0].disabled = true;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile') {
                  tab.disabled = true;
                }
              });

              // edit button di profile dibuat false saja
              this.candidate.candidate.disable_edit_button = false;
            } else if (this.candidate.status.current_status === 'nis_waiting') {
              // kalau statusnya nis_waiting, enable semua tab yang ada tapi disable edit button di profile
              // this.tabs[0].disabled = false;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile') {
                  tab.disabled = false;
                }
              });
              this.candidate.candidate.disable_edit_button = true;
            } else {
              // selain syarat di atas, berarti user dianggap sudah mengisi form registrasi
              // this.tabs[0].disabled = false;
              // search tab profile berdasarkan title Profile
              this.tabs.forEach((tab) => {
                if (tab.title === 'Profile') {
                  tab.disabled = false;
                }
              });

              // edit button di profile dibuat false saja
              this.candidate.candidate.disable_edit_button = false;
            }
          }
        } else {
          this.tabs.forEach((item) => {
            item.disabled = true;
          });
          this.toastr.danger(res.message, code.error.error);
        }

        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.step = false;
        this.ref.detectChanges();
      },
    );
  }

  getBatchDetail(batchId: number): void {
    if (this.subscription.batch_detail) {
      this.subscription.batch_detail.unsubscribe();
    }

    this.loading.batch_detail = true;
    this.subscription.batch_detail = this.admissionService.batchDetail(batchId).subscribe(
      (response) => {
        if (response.status) {
          this.batchDetail = response.data;
          // Urutkan registration_steps berdasarkan step_order
          this.batchDetail.registration_steps.sort((a, b) => a.step_order - b.step_order);
          // Urutkan tabs berdasarkan registration_steps
          this.sortTabsByRegistrationSteps();

          // handle notes
          if (!this.isWaitingList && this.candidate.status.current_status !== 'canceled') {
            this.batchNotesNotification();
          }
        } else {
          this.toastr.danger(response.message, code.error.error);
        }

        this.loading.batch_detail = false;
        this.revealTabs();
      },
      (error) => {
        this.loading.batch_detail = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  private revealTabs(): void {
    this.tabsReady = false;
    this.ref.detectChanges();
    setTimeout(() => {
      this.tabsReady = true;
      this.ref.detectChanges();
    });
  }

  sortTabsByRegistrationSteps(): void {
    const orderedTabs = [this.tabs[0]]; // Pertahankan tab pada indeks 0
    this.batchDetail.registration_steps.forEach((step) => {
      const tab = this.tabs.find((t) => t.title === step.step_name);
      if (tab) {
        orderedTabs.push(tab);
      }
    });
    // Tambahkan tab yang tidak ada di registration_steps di akhir, kecuali indeks 0 dan 7
    this.tabs.slice(1, -1).forEach((tab) => {
      if (!orderedTabs.includes(tab)) {
        orderedTabs.push(tab);
      }
    });
    orderedTabs.push(this.tabs[7]); // Pertahankan tab pada indeks 7
    this.tabs = orderedTabs;
  }

  isActiveTab(stepName: string): boolean {
    switch (stepName) {
      case 'Registration':
        return this.candidate.status.current_status === 'registration_unfilled';
      case 'Registration Payment':
        return (
          this.candidate.status.current_status === 'payment_registration_waiting' ||
          this.candidate.status.current_status === 'payment_registration_confirmation_waiting'
        );
      case 'Test Schedule':
        return (
          this.candidate.status.current_status === 'test_schedule_none' ||
          this.candidate.status.current_status === 'test_schedule_waiting'
        );
      case 'Test Result':
        return (
          this.candidate.status.current_status === 'test_result_failed' ||
          this.candidate.status.current_status === 'test_result_waiting' ||
          (this.isTestResultAvailable && !this.isFinalPaymentAvailable)
        );
      case 'Final Payment':
        return (
          (this.candidate.status.current_status === 'payment_final_waiting' ||
            this.candidate.status.current_status === 'payment_final_confirmation_waiting') &&
          this.isFinalPaymentAvailable
        );
      default:
        return false;
    }
  }

  checkSiblings(): void {
    if (this.subscription.siblings) {
      this.subscription.siblings.unsubscribe();
    }

    this.loading.siblings = true;
    this.subscription.siblings = this.admissionService.candidateCheckSiblings(this.candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.siblings = res.data || [];
          const currentSibling = this.siblings.find((s) => +s.candidate_id === +this.candidateId);
          this.isFirstSibling = currentSibling ? currentSibling.is_first_sibling === true : false;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.siblings = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.siblings = false;
        this.ref.detectChanges();
      },
    );
  }

  filterStepsByBatch(steps: any): void {
    for (const step of steps) {
      const index = this.tabs
        .filter((tab) => tab.title !== 'Profile' && tab.title !== 'Files')
        .findIndex((tab) => tab.title === step.step_name);
      if (index !== -1) {
        continue;
      }

      this.tabs.splice(index, 1);
    }
  }

  disableStepsByCurrentCandidateStatus(steps: any): void {
    const currentTime = new Date();

    this.tabs.forEach((tab) => {
      const index = steps.findIndex((step: any) => step.step_name === tab.title);
      if (index !== -1) {
        tab.disabled = steps[index].disable;
      }

      if (tab.title === 'Test Schedule') {
        // Check if current time is less than the announcement time
        if (this.schedules && this.schedules.length > 0 && this.schedules[0] !== null) {
          const announcementTime = new Date(this.schedules[0].announcement);
          const localAnnouncementTime = new Date(
            announcementTime.toLocaleString('en-US', { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone }),
          );

          if (currentTime < localAnnouncementTime) {
            const finalPaymentIndex = steps.findIndex((step: any) => step.step_name === 'Final Payment');
            if (finalPaymentIndex !== -1) {
              steps[finalPaymentIndex].disable = true;
            }
          }
        }
      }
    });
  }

  disableStepsByCandidateStatusAvailable(steps: any): void {
    this.tabs.forEach((tab) => {
      const index = steps.findIndex((step: any) => step.step_name === tab.title);
      if (index === -1 && tab.title !== 'Profile' && tab.title !== 'Files') {
        tab.disabled = true;
      }
    });
  }

  batchNotesNotification(): void {
    // Skip noisy note popup during local dummy sessions
    if (this.authService.isDummyLocalSession()) {
      return;
    }

    Swal.fire({
      icon: 'info',
      title: 'Note!',
      html: `<div>Please read the notes carefully on each steps!</div>`, // ini ntar harus ditranslate ke indonesia juga
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'OK',
      allowOutsideClick: false,
      allowEscapeKey: false,
      allowEnterKey: false,
    });
  }

  onChangeParentTab(tab: any): void {
    if (tab.tabId === 'add-candidate') {
      // old redirect:
      // this.router.navigate(['/pages/admission/registration/ppdb'], { relativeTo: this.route });
      this.router.navigate(['/pages/admission/registration/ppdb'], {
        relativeTo: this.route,
        queryParams: { mode: 'add-candidate' },
      });
      return;
    }

    // tambahin counter untuk lihat berapa kali tabnya diganti
    // ini buat validasi biar gk loading 2 kali pas pertama kali load
    this.tabChangedCounter++;

    // tabId -> candidate_id
    const index = this.siblings.findIndex((i) => +i.candidate_id === +tab.tabId);
    this.candidateId = +tab.tabId;

    // kalau baru diganti sekali, yang artinya adalah baru load pertama kali, langsung return aja hasil candidatenya, jgn panggil function getCandidateProfileByCandidateId biar hemat cost api
    if (!tab || index === -1 || this.tabChangedCounter === 1) {
      return;
    }

    this.getCandidateProfileByCandidateId();
  }

  onChangeChildrenTab(tab: any): void {
    this.currentStep = tab.tabTitle;
  }

  async getBatchStatus(batchId: number): Promise<void> {
    if (this.subscription.waiting_list) {
      this.subscription.waiting_list.unsubscribe();
    }
    this.loading.waiting_list = true;
    await this.getLocalTime();
    this.subscription.waiting_list = this.admissionService.batchStatus(batchId, this.localTime).subscribe(
      (res) => {
        if (res.status) {
          this.batchDetailStatus = res.data[0];
          if (this.batchDetailStatus.open_batch) {
            this.isBatchOpened = true;
            Swal.fire({
              title: 'Konfirmasi',
              text: `Anda terdaftar sebagai candidate waiting list di ${this.batchDetailStatus.batch_name}. Apakah Anda ingin melanjutkan?`,
              icon: 'question',
              showCancelButton: true,
              confirmButtonText: 'Ya',
              confirmButtonColor: '#3085d6',
              cancelButtonText: 'Tidak',
              allowOutsideClick: false,
              allowEscapeKey: false,
              allowEnterKey: false,
              reverseButtons: true,
            }).then((result) => {
              if (result.isConfirmed) {
                this.admissionService.continueWaitingList(this.candidateId).subscribe(
                  (res2) => {
                    if (res2.status) {
                      window.location.reload();
                    }
                  },
                  (err2) => {
                    this.toastr.danger(code.error.internal_server_error, code.error.error);
                    this.ref.detectChanges();
                  },
                );
              }
            });
          }
          this.ref.detectChanges();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
      },
      (err) => {
        this.loading.waiting_list = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  async getLocalTime(): Promise<any> {
    const date = new Date();
    this.localTime = date.toLocaleString('id-ID', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZoneName: 'short',
    });

    this.ref.detectChanges();

    return true;
  }
}
