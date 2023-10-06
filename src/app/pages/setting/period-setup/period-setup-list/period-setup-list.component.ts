import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {SettingService} from '../../../../@core/api/setting.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {code} from '../../../../@core/data/code';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {FormControl, FormGroup} from '@angular/forms';

@Component({
  selector: 'skr-period-setup-list',
  templateUrl: './period-setup-list.component.html',
  styleUrls: ['./period-setup-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PeriodSetupListComponent implements OnInit {

  @ViewChild('tablePeriodSetup') get_periods;
  pageParam = new PageParam({
    sorts: [
      { prop: 'school_name', dir: SortDirection.asc },
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'academic_year', dir: SortDirection.asc },
      { prop: 'period_name', dir: SortDirection.asc },
      { prop: 'module_name', dir: SortDirection.asc },
      { prop: 'year_level_name', dir: SortDirection.asc },
      { prop: 'date_start', dir: SortDirection.asc },
      { prop: 'date_end', dir: SortDirection.asc },
    ],
  });
  cache = {};
  loading = {
    get_period_setup_list: 0,
    delete_period_setup: {},
  };
  subscriber = {
    get_academic: null,
    get_school_level: null,
    get_period_setup: null,
    get_period_setup_list: null,
    edit_period_setup: null,
    delete_period_setup: null,
  };
  error = null;

  list = [];
  deleteData = [];
  academic_year: string;
  period_id: number;
  school_level_id: number;
  period_setup_id: number;

  form: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toaster: NbToastrService,
    private cd: ChangeDetectorRef,
    private modal: NgbModal,
    private settingService: SettingService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      period_setup_id: new FormControl(null),
    });
  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    this.pageParam.sorts = $event.sorts;
    this.setPage(null, true);
  }


  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.get_periods.pageSize);
      this.list = [];
      this.cache = {};
    }
    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.get_period_setup_list++;
    this.cd.detectChanges();

    if (this.subscriber.get_period_setup_list) {
      this.subscriber.get_period_setup_list.unsubscribe();
    }

    this.subscriber.get_period_setup_list = this.getLocationList().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.get_period_setup_list = 0;
          this.cd.detectChanges();
          return;
        }
        this.pageParam.total_elements = pagedData.page.total_elements;
        if (!this.list || this.list.length === 0) {
          this.list = new Array<any>(pagedData.page.total_elements || 0);
        }

        const start = pagedData.page.offset - pagedData.page.size;
        const data = [...this.list];
        data.splice(start, pagedData.page.size, ...pagedData.data);
        this.list = data;
        this.loading.get_period_setup_list = 0;
        this.cd.detectChanges();
      },
      (error) => {
        this.loading.get_period_setup_list = 0;
      },
    );
  }

  getLocationList(): Observable<PagedData<any>> {
    return this.settingService.periodSetupList({
      ...PageParam.encode(this.pageParam),
      ...this.form.value,
    })
      .pipe(
        map((i) => {
          if (i.status) {
            return {
              data: i.data,
              page: {
                offset: i.meta.offset,
                size: i.meta.size,
                page_number: i.meta.page_number,
                total_elements: i.meta.total_elements,
              },
            };
          } else {
            this.error = i.message;
            this.toaster.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onChangeAcademicYear(item): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
  }

  onChangeSchoolLevel(item): void {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    if (item) {
      this.setPage(null, true);
    }
  }
  onChangePeriodSetup(item): void {
    this.form.controls['period_setup_id'].setValue(item ? item.period_setup_id : null);

    this.setPage(null, true);
  }

  deletePeriodSetup(item): void {
    if (this.subscriber.delete_period_setup) {
      this.subscriber.delete_period_setup.unsubscribe();
    }
    this.loading.delete_period_setup[item] = true;
    this.subscriber.delete_period_setup =
      this.settingService
        .periodSetupDelete(item)
        .subscribe((res) => {
          if (res.status) {
            this.deleteData = res.data;
            this.setPage(null, true);
            this.cd.detectChanges();
          } else {
            this.toaster.danger(res.message, code.error.error);
          }
          this.loading.delete_period_setup[item] = false;
          this.cd.detectChanges();
        }, () => {
          this.toaster.danger(code.error.internal_server_error, code.error.error);
          this.loading.delete_period_setup[item] = false;
          this.cd.detectChanges();
        });
  }

  onClickEdit(id: number) {
    this.router.navigate([`./edit/${id}`], {relativeTo: this.route});
  }



}
