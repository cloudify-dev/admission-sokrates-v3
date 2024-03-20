import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../../../@core/data/code';
import { Observable } from 'rxjs';
import { PageInfo, PageParam, PagedData } from '../../../../@core/data/page';
import { DatatableComponent, SortDirection, SortType } from '@swimlane/ngx-datatable';
import { map } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'skr-master-registration-list',
  templateUrl: './master-registration-list.component.html',
  styleUrls: ['./master-registration-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterRegistrationListComponent implements OnInit {

  @ViewChild('registrationFieldTable', { static: false }) registrationFieldTable: DatatableComponent;

  pageParam = new PageParam({
    sorts: [
      {prop: 'field_name', dir: SortDirection.asc},
    ],
  });

  loading = {
    getRegistrationParameters: false,
    createRegistrationParameter: false,
  };

  subscription = {
    getRegistrationParameters: null,
    updateRegistrationParameters: null,
    createRegistrationParameters: null,
    deleteRegistrationParameters: null,
  };

  changeOccured = {
    student: false,
    parent: false,
    subling: false,
  };
  cache = {};
  rows: Array<any> = [];

  currentTab = null;
  sortType = SortType;

  registrationParemeters: null;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.currentTab = 'student';
  }

  onChangeTab(event: any) {
    this.currentTab = event.tabId;
    this.registrationFieldTable.offset = 0;
    this.setPage(null, true);
    this.registrationFieldTable.bodyComponent.offsetY = 10;
  }

  onUpdateMandatory(event: any, fieldId: number) {
    this.updateParameterMandatoryStatus(fieldId, event.target.checked, event.rowIndex);
  }

  onDeleteParameters(fieldId: number) {
    this.deleteRegistrationParameter(fieldId, 1);
  }

  onClickAdd() {
    this.router.navigate(['./create'], {relativeTo: this.route});
  }


  // Api calls

  setPageSort($event: any) {
    if (!$event) return;

    this.pageParam.sorts = $event.sorts;

    this.setPage(null, true);
    this.registrationFieldTable.bodyComponent.offsetY = 10;

  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (!this.currentTab) return;

    if (reset) {
      // reset page
      pageInfo = this.pageParam.resetPage(this.registrationFieldTable.pageSize);
      this.cache = [];
      this.rows = [];
    }

    this.pageParam.fromPageInfo(pageInfo);
    if (this.cache[this.pageParam.page_number]) return;

    this.cache[this.pageParam.page_number] = true;

    this.loading.getRegistrationParameters = true;
    this.ref.detectChanges();

    if (this.subscription.getRegistrationParameters) {
      this.subscription.getRegistrationParameters.unsubscribe();
    }

    this.subscription.getRegistrationParameters = this.getRegistrationParameters()
    .subscribe(pagedData => {
      if (!pagedData) {
        this.loading.getRegistrationParameters = false;
        this.ref.detectChanges() ;
        return;
      }

      this.pageParam.total_elements = pagedData.page.total_elements;

      if (!this.rows || this.rows.length === 0) {
        this.rows = new Array<any>(pagedData.page.total_elements || 0);
      }

      const start = pagedData.page.offset - pagedData.page.size;
      const rows = [...this.rows];

      rows.splice(start, pagedData.page.size, ...pagedData.data);

      this.rows = rows;

      this.loading.getRegistrationParameters = false;
      this.ref.detectChanges();
    }, (e) => {
      this.loading.getRegistrationParameters = false;
      this.ref.detectChanges();
    });

  }

  getRegistrationParameters(): Observable<PagedData<any>> {
    return this.admissionService.getRegistrationParameters({
      ...PageParam.encode(this.pageParam),
      form_type: this.currentTab,
      with_pagination: true,
      })
      .pipe(
        map(i => {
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
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  async updateParameterMandatoryStatus(fieldId: number, isMandatory: boolean, index: number) {
    if (this.subscription.updateRegistrationParameters) {
      this.subscription.updateRegistrationParameters.unsubscribe();
    }

    this.subscription.updateRegistrationParameters = this.admissionService.updateParameterMandatoryStatus(fieldId, {isMandatory: isMandatory}).subscribe((res: any) => {
      if (res.status) {
        this.toastr.success(code.success.data_updated, code.success.success);
      } else {
        this.toastr.danger(code.error.internal_server_error, res.message);
      }
      // this.setPage(null, true);
      this.ref.detectChanges();
    }, (e) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
    });
  }

  async createRegistrationParameter(body: Object) {

    this.loading.createRegistrationParameter = true;

    if (this.subscription.createRegistrationParameters) {
      this.subscription.createRegistrationParameters.unsubscribe();
    }

    this.subscription.createRegistrationParameters = this.admissionService.createRegistrationParameters(body).subscribe((res: any) => {
      if (res.status) {
        this.toastr.success(code.success.data_saved, code.success.success);
      } else {
        this.toastr.danger(code.error.internal_server_error, res.message);
      }
      this.loading.createRegistrationParameter = false;
      this.ref.detectChanges();
    }, (e) => {
      this.loading.createRegistrationParameter = false;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
    });
  }

  async deleteRegistrationParameter(fieldId: number, index: number) {
    if (this.subscription.deleteRegistrationParameters) {
      this.subscription.deleteRegistrationParameters.unsubscribe();
    }

    this.subscription.deleteRegistrationParameters = this.admissionService.deleteRegistrationParameter(fieldId).subscribe((res: any) => {
      if (res.status) {
        this.toastr.success(code.success.data_deleted, code.success.success);
      } else {
        this.toastr.danger(code.error.internal_server_error, res.message);
      }
      this.ref.detectChanges();
    }, (e) => {
      this.setPage(null, true);
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
    });
  }

}
