import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { CKEditor5 } from '../../../../@core/utils/plugins/ckeditor5-angular';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../@core/api/auth.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../../../@core/data/code';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AdmissionAgreementModel } from '../../../../@core/data/admission-agreement';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable, Subscription } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {
  PERMISSION_ADMISSION_AGREEMENT_ADD,
  PERMISSION_ADMISSION_AGREEMENT_EDIT,
  PERMISSION_ADMISSION_AGREEMENT_REMOVE,
  PERMISSION_ADMISSION_AGREEMENT_VIEW,
} from '../../../../@core/data/permissions';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { CkeditorService } from '../../../../@core/utils/ckeditor.service';

@Component({
  selector: 'skr-agreement-list',
  templateUrl: './agreement-list.component.html',
  styleUrls: ['./agreement-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgreementListComponent implements OnInit {
  @ViewChild('modalAddNewAgreement') modalAddNewAgreement: any;
  @ViewChild('modalEditAgreement') modalEditAgreement: any;
  @ViewChild('tableAgreementList') table: any;
  @ViewChild('editor') editorRef: any;

  pageParam = new PageParam({
    sorts: [
      { prop: 'agreement_title', dir: SortDirection.asc },
      { prop: 'agreement_active_status', dir: SortDirection.asc },
      { prop: 'created_at', dir: SortDirection.asc },
      { prop: 'created_by', dir: SortDirection.asc },
    ],
  });

  loading = {
    view: false,
    submit: false,
    delete: {},
    page: 0,
    buttonStatus: {},
    buttonEdit: {},
    edit: {},
    detail: {},
  };

  tagging = [];

  subscription = {
    list: null,
    delete: null,
    check: null,
    search: null,
  };

  permissions = {
    add: PERMISSION_ADMISSION_AGREEMENT_ADD,
    edit: PERMISSION_ADMISSION_AGREEMENT_EDIT,
    delete: PERMISSION_ADMISSION_AGREEMENT_REMOVE,
    view: PERMISSION_ADMISSION_AGREEMENT_VIEW,
  };

  error = null;
  rows: Array<any> = [];
  cache = [];
  sortType = SortType;
  search: FormControl = new FormControl(null);
  paramForm: FormGroup;
  agreementForm: FormGroup;
  addNewAgreementForm: FormGroup;
  editAgreementForm: FormGroup;
  editTempValueForm: FormGroup;
  modalRef;
  modalMentionRef;
  participants: Array<any>;

  ngbModalOptions: NgbModalOptions = {
    backdrop: 'static',
    keyboard: false,
    size: 'xl',
    centered: true,
  };

  open = {
    edit_master: false,
  };

  agreementMasterId = null;
  agreementCurrentContent = null;
  openAgreementSignatureModal = false;

  datatableHide = false;

  constructor(
    public auth: AuthService,
    private modal: NgbModal,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    public ckeditorService: CkeditorService,
  ) {}

  ngOnInit(): void {
    this.initParamForm();
    this.initAgreementForm();
    this.initAddNewForm();
    this.initEditForm();
    this.searchAgreementList();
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

  initAddNewForm() {
    this.addNewAgreementForm = new FormGroup({
      title: new FormControl(null),
      agreement_content: new FormControl(null),
    });
  }

  initEditForm() {
    this.editAgreementForm = new FormGroup({
      title: new FormControl(null),
      agreement_content: new FormControl(null),
    });

    this.editTempValueForm = new FormGroup({
      title: new FormControl(null),
      agreement_content: new FormControl(null),
    });
  }

  initAgreementForm() {
    this.agreementForm = new FormGroup({
      batch_id: new FormControl(null),
      academic_year: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      agreement_title: new FormControl(null),
      agreement_status: new FormControl(null),
      agreement_content: new FormControl(null),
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

    // this.setPage(null, true);
    this.ref.detectChanges();
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['batch_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeBatch(item): void {
    this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
    this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);

    this.setPage(null, true);
  }

  searchAgreementList(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      this.setPage(null, true);
    });
  }

  getAgreements(): Observable<PagedData<AdmissionAgreementModel>> {
    try {
      return this.admissionService
        .agreementList({
          ...PageParam.encode(this.pageParam),
          search: this.search.value,
          academic_year: this.paramForm.value.academic_year || null,
          school_level_id: this.paramForm.value.school_level_id || null,
          school_location_id: this.paramForm.value.school_location_id || null,
          batch_id: this.paramForm.value.batch_id || null,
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

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      this.datatableHide = true;
      this.loading.page = 0;
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table?.pageSize);
      this.rows = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    const tempRows = this.rows.slice(this.pageParam.offset, this.pageParam.size * (this.pageParam.page_number + 1));
    if (tempRows.some((value) => !value) && this.loading.page === 0) {
      this.cache[this.pageParam.page_number] = false;
    }

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.page++;
    this.ref.detectChanges();

    this.getAgreements().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.page--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<AdmissionAgreementModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;
        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.page--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();
      },
      (error) => {
        this.datatableHide = false;
        this.cache[this.pageParam.page_number] = false;
        this.loading.page--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onClickDetail(agreementMasterId: number): void {
    this.loading.detail[agreementMasterId] = true;
    this.agreementMasterId = agreementMasterId;
    this.openAgreementSignatureModal = true;
    this.ref.detectChanges();
  }

  onAgreementSignatureLoadingComplete(completed: boolean): void {
    if (completed && this.agreementMasterId) {
      this.loading.detail[this.agreementMasterId] = false;
      this.ref.detectChanges();
    }
  }

  onCloseAgreementSignatureModal(): void {
    this.openAgreementSignatureModal = false;
    this.agreementMasterId = null;
    this.ref.detectChanges();
  }

  onClickDelete(id: number): void {
    try {
      this.loading.delete = true;
      this.ref.detectChanges();
      Swal.fire({
        title: 'Confirmation',
        text: 'Are you sure want to delete this data ?',
        icon: 'warning',
        showCancelButton: true,
        showCloseButton: false,
        cancelButtonColor: '#cc8800',
        confirmButtonColor: '#3085d6',
        cancelButtonText: 'Cancel',
        confirmButtonText: 'OK',
        allowOutsideClick: false,
        reverseButtons: true,
      }).then((res) => {
        if (res.isConfirmed) {
          this.admissionService.deleteAgreementById(id).subscribe(
            (response) => {
              if (response.status) {
                Swal.fire({
                  title: 'Information!',
                  text: 'Data deleted successfully',
                  icon: 'success',
                  confirmButtonColor: '#3085d6',
                  confirmButtonText: 'OK',
                  allowOutsideClick: false,
                }).then((res2) => {
                  if (res2.isConfirmed) {
                    this.setPage(null, true);
                  }
                });
              } else {
                this.loading.delete = false;
                this.toastr.danger(response.message, code.error.error);
              }
              this.ref.detectChanges();
            },
            (err) => {
              this.toastr.danger(code.error.internal_server_error, code.error.error);
              this.ref.detectChanges();
            },
          );
        }
      });
    } catch (err) {
      console.error(err);
      this.toastr.danger(code.error.internal_server_error, code.error.error);
    }
  }

  onClickAddAgreement(): void {
    this.loading.submit = false;
    this.ref.detectChanges();
    this.addNewAgreementForm.reset();
    this.modalRef = this.modal.open(this.modalAddNewAgreement, {
      size: 'xl',
    });
  }

  openModalEditAgreement(id: number): void {
    this.loading.edit[id] = true;
    this.agreementMasterId = id;
    this.ref.detectChanges();

    this.admissionService.loadAgreementMasterDetail(this.agreementMasterId).subscribe(
      (response) => {
        if (response.status) {
          this.editAgreementForm.controls['title'].setValue(response.data.agreement_title);
          this.editAgreementForm.controls['agreement_content'].setValue(response.data.agreement_content);

          this.editTempValueForm.controls['title'].setValue(response.data.agreement_title);
          this.editTempValueForm.controls['agreement_content'].setValue(response.data.agreement_content);

          this.modalRef = this.modal.open(this.modalEditAgreement, this.ngbModalOptions);
        } else {
          this.loading.submit = false;
          this.loading.edit[id] = false;
          this.agreementMasterId = null;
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
        this.loading.submit = false;
        this.loading.edit[id] = false;
        this.agreementMasterId = null;
        this.ref.detectChanges();
      },
    );
  }

  submitAddNewAgreement(): void {
    this.loading.submit = true;
    this.ref.detectChanges();

    this.admissionService.addNewAgreement(this.addNewAgreementForm.value).subscribe(
      (response) => {
        if (response.status) {
          this.modal.dismissAll();
          Swal.fire({
            title: 'Information!',
            text: 'Data inserted successfully',
            icon: 'success',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
          }).then((res2) => {
            if (res2.isConfirmed) {
              this.setPage(null, true);
            }
          });
        } else {
          this.loading.submit = false;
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
        this.loading.submit = false;
        this.ref.detectChanges();
      },
    );
  }

  submitEditAgreement(): void {
    this.loading.submit = true;
    this.ref.detectChanges();

    if (
      this.editTempValueForm.controls['title'].value === this.editAgreementForm.controls['title'].value &&
      this.editTempValueForm.controls['agreement_content'].value ===
        this.editAgreementForm.controls['agreement_content'].value
    ) {
      // kalo nilainya sama ga ada yang berubah, mending jangan hit API. takut nyepam. rugi dong
      Swal.fire({
        title: 'Information!',
        text: 'No changes detected. Skip to update data.',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
        allowOutsideClick: false,
      });
      this.loading.submit = false;
      this.ref.detectChanges();
    } else {
      this.admissionService.submitEditAgreement(this.agreementMasterId, this.editAgreementForm.value).subscribe(
        (response) => {
          if (response.status) {
            this.modal.dismissAll();
            Swal.fire({
              title: 'Information!',
              text: 'Data updated successfully',
              icon: 'success',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
              allowOutsideClick: false,
            }).then((res2) => {
              if (res2.isConfirmed) {
                this.loading.edit[this.agreementMasterId] = false;
                this.loading.submit = false;
                this.agreementMasterId = null;
                this.open.edit_master = null;
                this.modal.dismissAll();

                this.setPage(null, true);
              }
            });
          } else {
            this.loading.submit = false;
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
          this.loading.submit = false;
          this.ref.detectChanges();
        },
      );
    }
  }

  closeModal(tag: string, item: any) {
    if (tag === 'edit_master') {
      this.loading.edit[item] = false;
      this.agreementMasterId = null;
      this.open.edit_master = !item;
      this.modal.dismissAll();
    } else if (tag === 'modal_mention') {
      this.modalMentionRef.dismiss();
    }

    this.ref.detectChanges();
  }

  openModal(tag: string, id = null): void {
    if (tag === 'edit_master') {
      this.agreementMasterId = id;
      this.open.edit_master = !this.open.edit_master;
    }
  }

  confirmed(item): void {
    this.setPage(null, true);
    this.ref.detectChanges();
  }

  onInputChange(event: CKEditor5.Editor) {
    if (event.data && event.data === '@') {
      this.admissionService.getAgreementTemplateTagging().subscribe(
        (response) => {
          if (response.status) {
            this.tagging = response.data;
          }
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
    }

    this.agreementCurrentContent = event;

    this.ref.detectChanges();
    return event;
  }

  onChangeTagging(event) {
    if (!event.target.value) {
      return null;
    }

    const editor = this.agreementCurrentContent.srcElement.ckeditorInstance; // Pastikan Anda memiliki akses ke instance editor CKEditor
    const model = editor.model;
    const selection = model.document.selection;
    const insertPosition = selection.getFirstPosition(); // Mendapatkan posisi kursor saat ini

    model.change((writer) => {
      // Menghapus seleksi saat ini jika ada
      if (!selection.isCollapsed) {
        writer.remove(selection.getFirstRange());
      }
      // Menambahkan teks dari opsi yang dipilih ke posisi kursor
      writer.insertText(event.target.value, insertPosition);
    });

    this.tagging = [];

    this.ref.detectChanges();
  }
}
