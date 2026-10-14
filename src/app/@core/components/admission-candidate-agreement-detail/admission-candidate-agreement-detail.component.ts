import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  HostListener,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../data/code';
import { AdmissionService } from '../../api/admission.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PageParam, PageInfo, PagedData } from '../../data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable, Subscription } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'skr-admission-candidate-agreement-detail',
  templateUrl: './admission-candidate-agreement-detail.component.html',
  styleUrls: ['./admission-candidate-agreement-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionCandidateAgreementDetailComponent implements OnInit, OnChanges {
  @ViewChild('modalDetailAgreement') modalDetailAgreement: any;
  @ViewChild('tableAgreementSignatures') tableAgreementSignatures: any;
  @ViewChild('modalRevisionHistory') modalRevisionHistory: any;
  @ViewChild('agreementContentCard') agreementContentCard: any;

  @Input() agreementMasterId: number = null;
  @Input() open = false;

  @Output() close = new EventEmitter();
  @Output() loadingComplete = new EventEmitter<boolean>();

  paramForm: FormGroup;

  pageParamAgreementSignatures = new PageParam({
    sorts: [
      { prop: 'candidate_name', dir: SortDirection.asc },
      { prop: 'batch_name', dir: SortDirection.asc },
      { prop: 'signature_user_name', dir: SortDirection.asc },
      { prop: 'agree_time', dir: SortDirection.asc },
    ],
  });

  loading = {
    view: false,
    page_signature: 0,
  };

  subscription = {
    searchAgreementSignatures: null,
  };

  error = null;
  rowsAgreementSignatures: Array<any> = [];
  cacheAgreementSignatures = [];
  sortType = SortType;
  searchAgreementSignatures: FormControl = new FormControl(null);
  agreementCurrentDetail: any = {};
  agreementSchoolLocations: any[] = [];
  modalRef;
  modalRevisionRef;
  datatableAgreementSignaturesHide = false;
  showScrollIndicator: boolean = false;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) {}

  ngOnInit(): void {
    this.initParamsForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open || changes.agreementMasterId) {
      if (this.open === true && this.agreementMasterId) {
        this.loadAgreementDetail();
      }
    }
  }

  initParamsForm() {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
      batch_id: new FormControl(null),
    });
  }

  onChangeAcademicYear(item: any): void {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['batch_id'].setValue(null);

    this.setPageAgreementSignatures(this.agreementMasterId, null, true);
    this.ref.detectChanges();
  }

  onChangeSchoolLevelAndLocation(item: any): void {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['batch_id'].setValue(null);

    this.setPageAgreementSignatures(this.agreementMasterId, null, true);
  }

  onChangeBatch(item: any): void {
    this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);

    this.setPageAgreementSignatures(this.agreementMasterId, null, true);
  }

  loadAgreementDetail(): void {
    this.loading.view = true;
    this.searchCandidatesAgreementSignatures();
    this.ref.detectChanges();

    this.admissionService.loadAgreementMasterDetail(this.agreementMasterId).subscribe(
      (response) => {
        if (response.status) {
          this.loading.view = false;
          this.agreementCurrentDetail = response.data;
          this.agreementSchoolLocations = (response.data.school_locations || [])
            .slice()
            .sort((a, b) => a.school_location_name.localeCompare(b.school_location_name));
          this.loadingComplete.emit(true);
          this.initModal();
        } else {
          this.loading.view = false;
          this.agreementCurrentDetail = null;
          this.loadingComplete.emit(true);

          if (response.data && response.data.pop_up) {
            Swal.fire({
              title: 'Error!',
              text: response.message,
              icon: 'warning',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
              allowOutsideClick: false,
            });
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
        }

        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.view = false;
        this.loadingComplete.emit(true);
        this.ref.detectChanges();
      },
    );

    this.setPageAgreementSignatures(this.agreementMasterId, null, true);
  }

  initModal(): void {
    this.modalRef = this.modal.open(this.modalDetailAgreement, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
      keyboard: false,
    });

    // Check scroll state after modal is rendered
    setTimeout(() => {
      this.checkScrollState();
    }, 300);
  }

  @HostListener('window:resize')
  checkScrollState(): void {
    const agreementCard = document.querySelector('.agreement-content-card nb-card-body');
    if (agreementCard) {
      const isScrollable = agreementCard.scrollHeight > agreementCard.clientHeight + 5;
      const scrolledToBottom =
        Math.abs(agreementCard.scrollHeight - agreementCard.scrollTop - agreementCard.clientHeight) <= 5;

      if (isScrollable && !scrolledToBottom) {
        this.showScrollIndicator = true;
      } else {
        this.showScrollIndicator = false;
      }
      this.ref.detectChanges();
    }
  }

  onAgreementContentScroll(event: any): void {
    const target = event.target;
    const scrolledToBottom = Math.abs(target.scrollHeight - target.scrollTop - target.clientHeight) <= 5;

    if (scrolledToBottom) {
      this.showScrollIndicator = false;
    } else {
      const isScrollable = target.scrollHeight > target.clientHeight + 5;
      this.showScrollIndicator = isScrollable;
    }

    this.ref.detectChanges();
  }

  closeModal(): void {
    this.modal.dismissAll();
    this.close.emit(true);
  }

  searchCandidatesAgreementSignatures(): void {
    if (this.subscription.searchAgreementSignatures) {
      this.subscription.searchAgreementSignatures.unsubscribe();
    }

    this.subscription.searchAgreementSignatures = this.searchAgreementSignatures.valueChanges
      .pipe(debounceTime(1000))
      .subscribe((res) => {
        this.setPageAgreementSignatures(this.agreementMasterId, null, true);
      });
  }

  toggleExpandRowAgreementSignatures(row) {
    this.tableAgreementSignatures.rowDetail.toggleExpandRow(row);
  }

  getAgreementSignaturesDetail(agreementMasterId: number): Observable<PagedData<any>> {
    try {
      return this.admissionService
        .loadAgreementSignaturesDetail(agreementMasterId, {
          ...PageParam.encode(this.pageParamAgreementSignatures),
          academic_year: this.paramForm.value.academic_year || null,
          school_level_id: this.paramForm.value.school_level_id || null,
          school_location_id: this.paramForm.value.school_location_id || null,
          batch_id: this.paramForm.value.batch_id || null,
          search: this.searchAgreementSignatures.value,
          agreement_master_id: agreementMasterId,
        })
        .pipe(
          map((i) => {
            if (i.status) {
              return {
                data: i.data,
                page: {
                  offset: i.meta.page.offset,
                  size: i.meta.page.size,
                  page_number: i.meta.page.page_number,
                  total_elements: i.meta.page.total_elements,
                },
              };
            } else {
              this.error = i.message;
              this.toastr.danger(i.message, code.error.error);
            }
          }),
        );
    } catch (err) {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
    }
  }

  setPageAgreementSignatures(agreementMasterId: number, pageInfo: PageInfo = null, reset: boolean = false) {
    if (!agreementMasterId) {
      return;
    }

    if (reset) {
      this.datatableAgreementSignaturesHide = true;
      this.loading.page_signature = 0;
      // reset Page
      pageInfo = this.pageParamAgreementSignatures.resetPage(this.tableAgreementSignatures?.pageSize);
      this.rowsAgreementSignatures = [];
      this.cacheAgreementSignatures = [];
    }

    // current page number is determined by last call to setPage
    this.pageParamAgreementSignatures.fromPageInfo(pageInfo);

    const tempRows = this.rowsAgreementSignatures.slice(
      this.pageParamAgreementSignatures.offset,
      this.pageParamAgreementSignatures.size * (this.pageParamAgreementSignatures.page_number + 1),
    );

    if (tempRows.some((value) => !value) && this.loading.page_signature === 0) {
      this.cacheAgreementSignatures[this.pageParamAgreementSignatures.page_number] = false;
    }

    // don't load same data twice
    if (this.cacheAgreementSignatures[this.pageParamAgreementSignatures.page_number]) {
      return;
    }

    this.cacheAgreementSignatures[this.pageParamAgreementSignatures.page_number] = true;

    // counter of pages loading
    this.loading.page_signature++;
    this.ref.detectChanges();

    this.getAgreementSignaturesDetail(agreementMasterId).subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.page_signature--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParamAgreementSignatures.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rowsAgreementSignatures || this.rowsAgreementSignatures.length === 0) {
          // length should be total count
          this.rowsAgreementSignatures = new Array<any>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;
        // add new items in correct position
        const rows = [...this.rowsAgreementSignatures];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rowsAgreementSignatures = rows;

        this.loading.page_signature--;

        this.datatableAgreementSignaturesHide = false;

        // detect changes
        this.ref.detectChanges();
      },
      (error) => {
        this.datatableAgreementSignaturesHide = false;
        this.cacheAgreementSignatures[this.pageParamAgreementSignatures.page_number] = false;
        this.loading.page_signature--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  setPageSortAgreementSignatures($event) {
    if (!$event) {
      return;
    }

    // set sorting
    this.pageParamAgreementSignatures.sorts = $event.sorts;
    // get data & reset page
    this.setPageAgreementSignatures(this.agreementMasterId, null, true);
  }

  scrollToCandidatesAgreed(): void {
    if (this.agreementCurrentDetail.signature_count > 0) {
      const element = document.getElementById('candidatesAgreedSection');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 10);
      }
    }
  }

  scrollToBottomAgreementContent(): void {
    const agreementCard = document.querySelector('.agreement-content-card nb-card-body');
    if (agreementCard) {
      // Scroll to the very bottom of agreement content card
      setTimeout(() => {
        agreementCard.scrollTo({
          top: agreementCard.scrollHeight,
          behavior: 'smooth',
        });

        // After scroll completes, check scroll state to update indicator
        setTimeout(() => {
          this.checkScrollState();
        }, 500);
      }, 10);
    }
  }

  openRevisionHistoryModal(): void {
    this.modalRevisionRef = this.modal.open(this.modalRevisionHistory, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
      keyboard: false,
    });
  }

  getAfterRevisionData(index: number): any {
    // revision_histories is now sorted from smallest to largest
    // So the "after" data is the next revision (index + 1)

    // If this is the last item, the "after" data is the current agreement detail
    if (index === this.agreementCurrentDetail.revision_histories.length - 1) {
      return {
        agreement_title: this.agreementCurrentDetail.agreement_title,
        agreement_content: this.agreementCurrentDetail.agreement_content,
        agreement_active_status: this.agreementCurrentDetail.agreement_active_status,
        updated_at: this.agreementCurrentDetail.updated_at,
        updated_by_name: this.agreementCurrentDetail.updated_by_name,
      };
    }

    // Otherwise, the "after" data is the next revision (index + 1)
    const afterRevision = this.agreementCurrentDetail.revision_histories[index + 1];
    return {
      agreement_title: afterRevision.agreement_title,
      agreement_content: afterRevision.agreement_content,
      agreement_active_status: afterRevision.agreement_active_status,
      updated_at: afterRevision.updated_at,
      updated_by_name: afterRevision.updated_by_name,
    };
  }
}
