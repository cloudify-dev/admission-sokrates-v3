import { ChangeDetectorRef, Component, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {NbContextMenuDirective, NbDialogRef, NbDialogService, NbMenuService, NbToastrService} from '@nebular/theme';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Subscription } from 'rxjs';
import { PersonnelService } from '../../../../@core/api/personnel.service';
import 'rxjs/add/operator/debounceTime';
import { PersonnelModel } from '../../../../@core/data/personnel';
import { PageInfo, PageParam } from '../../../../@core/data/page';
import { filter, map } from 'rxjs/internal/operators';
import { AcademicService } from '../../../../@core/api/academic.service';
import { code } from '../../../../@core/data/code';
import Swal from 'sweetalert2';
import { SchoolLocationModel } from '../../../../@core/data/school-location';
import { saveAs } from 'file-saver';
import { AuthService } from '../../../../@core/api/auth.service';
import { PERMISSION_PERSONNEL_ADD, PERMISSION_PERSONNEL_LIST_VIEW } from '../../../../@core/data/permissions';
import { environment } from '../../../../../environments/environment';
import * as moment from 'moment';

@Component({
  selector: 'skr-personnel-list',
  templateUrl: './personnel-list.component.html',
  styleUrls: ['./personnel-list.component.scss'],
})
export class PersonnelListComponent implements OnInit, OnDestroy {
  @ViewChild('tablePersonnelList') tablePersonnel: any;
  @ViewChild('uploadPersonnelModal') private content;
  @ViewChild(NbContextMenuDirective) contextMenu: NbContextMenuDirective;



  pageParam = new PageParam({
    sorts: [
      { prop: 'staff_name', dir: SortDirection.asc },
      { prop: 'personnel_id', dir: SortDirection.asc },
      { prop: 'position', dir: SortDirection.asc },
    ],
  });

  selectedItem = 15;
  itemsPerPage = 15;
  error: null;
  sortType = SortType;
  cache: Array<boolean>;
  paramForm: FormGroup;
  activeForm: FormGroup;
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  isLoading = 0;
  rows = [];
  form: FormGroup;
  active: '';
  loading = false;
  staffId: any;
  modal: NbDialogRef<any>;
  reason: any;
  closeResult: string;
  schoolLocations: SchoolLocationModel[] = [];

  paramValue = null;
  modalAction = null;

  uploadItems = [
    {title: 'New Staff Data'},
    {title: 'Edit Staff Data'},
  ];

  subscription = {
    upload: null,
  };

  permission = {
    view: PERMISSION_PERSONNEL_LIST_VIEW,
    add: PERMISSION_PERSONNEL_ADD,
  };

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private personnelService: PersonnelService,
    private academicService: AcademicService,
    private dialogService: NbDialogService,
    public authService: AuthService,
    private nbMenuService: NbMenuService,
  ) {}

  onExportExcel(content) {
    this.personnelService
      .exportExcel({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        school_location_id: this.paramForm.value.school_location_id || null,
        active: typeof this.active === 'undefined' ? true : this.active,
      })
      .subscribe(
        (res) => {
          saveAs(res, 'staff.xlsx');

          this.ref.markForCheck();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.markForCheck();
        },
      );
  }

  ngOnInit(): void {
    this.initParamForm();
    this.getSchoolLocations();
    this.initUploadContextMenu();
    this.searchSubscription = this.search.valueChanges.debounceTime(1000).subscribe(() => {
      this.setPage(null, true);
    });
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
    });

    this.activeForm = new FormGroup({
      out_date_school: new FormControl(null, Validators.required),
      reason: new FormControl(null, Validators.required),
    });
  }

  initUploadContextMenu(): void {
    this.nbMenuService.onItemClick()
      .pipe(
        filter(({ tag }) => tag === 'upload-staff-data'),
        map(({ item: { title } }) => title),
      )
      .subscribe(res => {
        if (res === 'New Staff Data') {
          this.onUploadStaff('new');
        } else {
          this.onUploadStaff('edit');
        }
      });
  }

  onUploadStaff(tag: string) {
    if (this.subscription.upload) {
      this.subscription.upload.unsubscribe();
    }

    this.contextMenu.hide();
    this.subscription.upload =
      this
        .authService
        .getToken()
        .subscribe(res => {

          const data = {
            token: res,
            // school_location_id: this.paramForm.value.school_location_id,
            back_url: window.location.href,
            school_location_id : null,
            school_level_id : null,
          };


          if (this.paramForm.value.school_location_id) {
            data['school_location_id'] = this.paramForm.value.school_location_id;
          }

          if (this.paramForm.value.school_level_id) {
            data['school_level_id'] = this.paramForm.value.school_level_id;
          }

          const searchParams = new URLSearchParams(data);
          // console.log(searchParams);
          // console.log(data.back_url);
          // console.log(`${environment.spreadsheets.url}/staff-${tag}.html?${searchParams.toString()}`);
          window
            .open(`${environment.spreadsheets.url}/staff-${tag}.html?${searchParams.toString()}`, '_self');
        });
  }


ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  hasCache(pageSize) {
    if (!this.cache || this.cache.length === 0) {
      return false;
    }

    const foundCacheIndex = this.cache
      .slice(this.pageParam.offset, this.pageParam.offset + pageSize - 1)
      .indexOf(false);

    return foundCacheIndex < 0;
  }

  onChangeItemsPerPage(itemsPerPage) {
    this.itemsPerPage = itemsPerPage;
    this.setPage(null, true);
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

  /**
   *
   * @param pageInfo -> property/variable dari ngx-datatable (frontend)
   * @param reset
   */
  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      pageInfo = this.pageParam.resetPage(this.tablePersonnel.pageSize);
      this.rows = [];
      this.cache = [];
    }
    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.hasCache(pageInfo.pageSize)) {
      return;
    }

    if (this.cache) {
      // set cache
      this.cache = this.cache.fill(true, this.pageParam.offset, this.pageParam.offset + this.pageParam.size);
    }

    // counter of pages loading
    this.isLoading++;
    this.loading = true;
    this.ref.detectChanges();

    this.getPersonnelList().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading = false;
          this.isLoading--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<PersonnelModel>(pagedData.page.total_elements || 0);
        }
        // create array to store cache
        if (!this.cache || this.cache.length === 0) {
          this.cache = new Array<boolean>(pagedData.page.total_elements || 0).fill(false);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct positions
        this.rows.splice(start, pagedData.page.size, ...pagedData.data);
        this.isLoading--;
        this.loading = false;

        // detect changes
        this.ref.detectChanges();
      },
      (error) => {
        this.toastr.danger(error);
        this.loading = false;
        this.isLoading--;
      },
    );
  }

  getPersonnelList() {
    return this.personnelService
      .getPersonnelList({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        school_location_id: this.paramForm.value.school_location_id || null,
        active: typeof this.active === 'undefined' ? '' : this.active,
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
          }
        }),
      );
  }

  onChangeStatus(item) {
    this.active = item;
    this.setPage(null, true);
  }

  onChangeActiveDate(item) {
    this.activeForm.controls['out_date_school'].setValue(moment(new Date(item)).toISOString());
  }

  onDetailToggle(event) {}

  toggleExpandRow(row) {
    this.tablePersonnel.rowDetail.toggleExpandRow(row);
  }

  onProfileStaff(item) {
    this.router.navigate([`./${item}/profile`], { relativeTo: this.route });
  }

  onClickDelete($event, value) {
    this.personnelService.deletePersonnel({}, value).subscribe(
      (response: any) => {
        if (response.status) {
          this.toastr.success('personnel removed', 'Saved');
          this.ref.detectChanges();
          this.setPage(null, true);
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      },
      (err) => {
        this.toastr.danger('Internal Server Error', 'Error');
      },
    );
  }

  removePersonnel(status, id) {
    if (status === 'inactive') {
      Swal.fire({
        title: 'Are you sure to active this personnel?',
        text: 'You wont be able to revert this!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes',
      }).then((result) => {
        if (result.value) {
          this.personnelService
            .setActiveInactive({
              status: true,
              staff_id: id,
            })
            .subscribe(
              (response) => {
                if (response.status) {
                  this.toastr.success('[' + 'change status' + '] saved', 'Success');
                  this.setPage(null, true);
                } else {
                  this.toastr.warning(response.message, 'Invalid Response');
                }
              },
              (error) => {
                this.toastr.warning('Cannot access server endpoint!', 'Connection Error');
              },
            );
        } else {
          return;
        }
      });
    } else {
        this.personnelService
          .setActiveInactive({
            status: false,
            staff_id: id,
            reason: this.activeForm.value.reason,
            nonActiveDate: this.activeForm.value.out_date_school,
          })
          .subscribe(
            (response) => {
              if (response.status) {
                this.toastr.success('[' + 'change status' + '] saved', 'Success');
                this.setPage(null, true);
              } else {
                this.toastr.warning(response.message, 'Invalid Response');
              }
            },
            (error) => {
              this.toastr.warning(' Cannot access server endpoint!', 'Connection Error');
            },
          );
    }
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.setPage(null, true);
  }

  openDialog(dialog: TemplateRef<any>, status, staffId) {
    this.dialogService
      .open(dialog, {
        context: 'this is some additional data passed to dialog',
        closeOnBackdropClick: false,
        closeOnEsc: false,
        hasScroll: false,
        autoFocus: true,
        dialogClass: 'modal-full',
      })
      .onClose.subscribe((res) => {
        if (!res) {
          this.activeForm.reset();
          return;
        }
        this.removePersonnel(status, staffId);
        this.activeForm.reset();
      });
  }

  private getDismissReason(reason: any): string {
    if (reason === 1) {
      return 'by pressing ESC';
    } else if (reason === 0) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }

  getSchoolLocations() {
    this.academicService.getSchoolLocations({}).subscribe(
      (res) => {
        if (res.status) {
          this.schoolLocations = res.data;
        }
      },
      (error) => {
        throw Error(error);
      },
    );
  }

  openUploadStaff() {
    this.authService.getToken().subscribe((res) => {
      const data = {
        token: res,
        back_url: window.location.href,
      };

      const searchParams = new URLSearchParams(data);

      window.open(`${environment.spreadsheets.url}/staff.html?${searchParams.toString()}`, '_self');
    });
  }

  onProfilePersonnel(item: any) {
    this.router.navigate([`./${item}/profile`], { relativeTo: this.route });
  }
}
