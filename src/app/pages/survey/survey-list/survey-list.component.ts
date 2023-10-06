import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {SurveyService} from '../../../@core/api/survey.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {PagedData, PageInfo, PageParam} from '../../../@core/data/page';
import {SurveyModel} from '../../../@core/data/survey';
import {Observable} from 'rxjs';
import {debounceTime, map} from 'rxjs/operators';
import {code} from '../../../@core/data/code';

@Component({
  selector: 'skr-survey-list',
  templateUrl: './survey-list.component.html',
  styleUrls: ['./survey-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyListComponent implements OnInit {

  @ViewChild('surveyList') table;
  @ViewChild('surveyPreview') modalSurvey;

  error = null;
  rows: SurveyModel[] = [];
  cache = {};

  sortType = SortType;
  paramForm: FormGroup;

  pageParam = new PageParam({
    sorts: [
      {prop: 'school_location_id', dir: SortDirection.asc},
    ],
  });

  subscriber = {
    survey_list: null,
    school_filter: null,
    search: null,
  };

  loading = {
    table_loading : 0,
    delete: false,
    get_detail: false,
  };

  modalRef = null;

  search = new FormControl(null);

  data: SurveyModel;

  surveyPreviewId = null;

  constructor(
    private surveyService: SurveyService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) { }

  ngOnInit(): void {
    this.initParamForm();
    this.initSearchSubscription();
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      academic_year: new FormControl('2021-2022'),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
    });
  }

  initSearchSubscription(): void {
    this.subscriber.search = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null );
    this.paramForm.get('school_location_id').setValue(null);
    this.paramForm.get('school_level_id').setValue(null);

    this.setPage(null, true);
  }

  onChangeSchool(item) {
    this.paramForm.get('school_location_id').setValue(item ? item.school_location_id : null);
    this.paramForm.get('school_level_id').setValue(item ? item.school_level_id : null);

    this.setPage(null, true);
  }

  setPageSort($event): void {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false): void {

    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.rows = [];
      this.cache = {};
    }

    this.ref.detectChanges();

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.table_loading++;
    this.ref.detectChanges();

    if (this.subscriber.survey_list) {
      this.subscriber.survey_list.unsubscribe();
    }

    this.subscriber.survey_list =
      this
        .getSurveyList()
        .subscribe(pagedData => {

          this.ref.detectChanges();

          if (!pagedData) {
            this.loading.table_loading = 0;
            this.ref.detectChanges();
            return;
          }

          // update total count
          this.pageParam.total_elements = pagedData.page.total_elements;
          // create array to store data if missing
          if (!this.rows || this.rows.length === 0) {
            // length should be total count
            this.rows = new Array<SurveyModel>(pagedData.page.total_elements || 0);
          }

          // calc starting index
          const start = pagedData.page.offset - pagedData.page.size;

          this.rows.splice(start, pagedData.page.size, ...pagedData.data);

          // add new items in correct position
          const rows = [...this.rows];
          // Insert new rows into correct position
          rows.splice(start, pagedData.page.size, ...pagedData.data);
          // Set rows to our new rows for display
          this.rows = rows;

          this.loading.table_loading = 0;

          // detect changes
          this.ref.detectChanges();
        }, (error) => {
          this.loading.table_loading = 0;
          this.ref.detectChanges();
        });
  }


  getSurveyList(): Observable<PagedData<SurveyModel>> {
    return this.surveyService.surveyList({
      ...PageParam.encode(this.pageParam),
      academic_year: this.paramForm.get('academic_year').value,
      school_location_id: this.paramForm.get('school_location_id').value,
      school_level_id: this.paramForm.get('school_level_id').value,
      search: this.search.value,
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
            this.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onDeleteSurvey(id) {
    this.loading.delete = true;
    this.surveyService.surveyDelete(id)
      .subscribe(response => {
        if (response.status) {
          const index = this.rows.findIndex(i => i.survey_id === id);
          if (index !== -1) {
            this.rows.splice(index, 1);
            this.toastr.success('Survey has been deleted', 'Success');
          } else {
            this.toastr.danger(response.message, 'Error');
          }
          this.setPage(null, true);
          this.loading.delete = false;
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading.delete = false;
      });
  }

  getDetail(surveyId) {
    this.loading.get_detail = true;
    this.surveyService
      .surveyDetail(surveyId)
      .subscribe( res => {
          if (res.status) {
            this.data = res.data;
          } else {
            this.toastr.danger(res.message, 'Error');
          }
          this.loading.get_detail = false;
        },
        (error) => {
          this.loading.get_detail = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, 'Error');
        });
  }

  onClickView(surveyId): void {
    this.surveyPreviewId = surveyId;

    this.modalRef = this.modal.open(this.modalSurvey, {
      size: 'lg',
      backdrop: 'static',
      keyboard: false,
      centered: true,
    });
  }

  onCloseModal(): void {
    this.surveyPreviewId = null;
    this.modal.dismissAll();
  }

  onClickEdit(id): void {
    this.router.navigate([`./survey-edit/${id}`], { relativeTo: this.route });
  }


}
