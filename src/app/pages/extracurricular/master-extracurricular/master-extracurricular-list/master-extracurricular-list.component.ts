import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  ViewChild,
} from '@angular/core';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {FormArray, FormControl, FormGroup} from '@angular/forms';
import {Observable} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {NbContextMenuDirective, NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {ExtracurricularMasterModel} from '../../../../@core/data/extracurricular-master';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {debounceTime, map} from 'rxjs/operators';
import {ExtracurricularMasterParticipantModel} from '../../../../@core/data/extracurricular-master-participant';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {
  PERMISSION_MASTER_EXTRACURRICULAR_ADD,
  PERMISSION_MASTER_EXTRACURRICULAR_COPY_EXISTING,
  PERMISSION_MASTER_EXTRACURRICULAR_DELETE,
  PERMISSION_MASTER_EXTRACURRICULAR_EDIT,
  PERMISSION_MASTER_EXTRACURRICULAR_EXPORT_EXCEL,
  PERMISSION_MASTER_EXTRACURRICULAR_UPLOAD,
  PERMISSION_MASTER_EXTRACURRICULAR_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import { saveAs } from 'file-saver';
import {DateService} from '../../../../@core/api/date.service';
import * as moment from 'moment/moment';
import {environment} from '../../../../../environments/environment';

@Component({
  selector: 'skr-master-extracurricular-list',
  templateUrl: './master-extracurricular-list.component.html',
  styleUrls: ['./master-extracurricular-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterExtracurricularListComponent implements OnInit {

  @ViewChild('tableMasterExtracurricularList') table: any;
  @ViewChild('modalChangeExculStatus') modalChangeExculStatus: any;
  @ViewChild('modalViewParticipant') modalViewParticipant: any;
  @ViewChild('modalViewExcul') modalViewExcul: any;
  @ViewChild(NbContextMenuDirective) contextMenu: NbContextMenuDirective;

  error = null;

  pageParam = new PageParam({
    sorts: [{prop: 'extracurricular_name', dir: SortDirection.asc}],
  });

  sortType = SortType;
  rows: Array<any>;
  cache = {};

  search: FormControl = new FormControl(null);
  status: FormControl = new FormControl(null);

  participantRows: Array<ExtracurricularMasterParticipantModel> = [];
  extracurricular_participant = 0;
  extracurricular_name = null;

  modalRef = null;
  formView: FormGroup;
  formParticipantView: FormGroup;
  paramForm: FormGroup;

  day: string;
  exculId = null;

  totalRowCoachAndSupervisor = 0;
  schooldays = [];

  excul_status = [
    {status: 'Active'},
    {status: 'Inactive'},
    {status: 'Hold'},
  ];

  subscriber = {
    get_excul_detail: null,
    export_excel: null,
    delete: null,
    status: null,
    participant: null,
    export_excel_participant: null,
    get_list: null,
    search: null,
    schooldays: null,
  };

  loading = {
    view: false,
    buttonDelete: {},
    table: 0,
    status: {},
    export_excel: false,
    export_excel_participant: false,
    schooldays: false,
  };

  permissions = {
    add: PERMISSION_MASTER_EXTRACURRICULAR_ADD,
    view: PERMISSION_MASTER_EXTRACURRICULAR_VIEW,
    upload: PERMISSION_MASTER_EXTRACURRICULAR_UPLOAD,
    edit: PERMISSION_MASTER_EXTRACURRICULAR_EDIT,
    export_excel: PERMISSION_MASTER_EXTRACURRICULAR_EXPORT_EXCEL,
    delete: PERMISSION_MASTER_EXTRACURRICULAR_DELETE,
    copy_existing: PERMISSION_MASTER_EXTRACURRICULAR_COPY_EXISTING,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private exculService: ExtracurricularService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private modal: NgbModal,
    private dateService: DateService,
    public authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.initParamForm();
    this.initSearchSubscription();
    this.initFormView();
    this.getSchooldays();
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null),
      'period_id': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_level_id': new FormControl(null),
    });
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? +item.period_id : null);

    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_location_id'].setValue(null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.setPage(null, true);
  }

  initSearchSubscription(): void {
    if (this.subscriber.search) {
      this.subscriber.search.unsubscribe();
    }

    this.subscriber.search =
      this
        .search
        .valueChanges
        .pipe(debounceTime(1000))
        .subscribe(res => {
          this.setPage(null, true);
        });
  }

  initFormView(): void {
    this.formView = new FormGroup({
      academic_year: new FormControl(null),
      category_name: new FormControl(null),
      extracurricular_name: new FormControl(null),
      extracurricular_description: new FormControl(null),
      extracurricular_score: new FormControl('Predicate Only'),
      extracurricular_attendance: new FormControl('No'),
      score_ranges: new FormArray([]),
      minimum_participant: new FormControl('-'),
      maximum_participant: new FormControl('-'),
      schedules: new FormArray([]),
      coaches: new FormArray([]),
      supervisors: new FormArray([]),
      coach_and_assistant_fee: new FormControl(0),
      equipment_fee: new FormControl(0),
      venue_fee: new FormControl(0),
      other_fee: new FormControl(0),
      total_fee: new FormControl(0),
      status: new FormControl(null),
      sessions: new FormControl(0),
      participants: new FormArray([]),
      school_location_name: new FormControl(null),
      city: new FormControl(null),
      school_name: new FormControl(null),
      year_levels: new FormArray([]),
    });
    this.formParticipantView = new FormGroup({
      participants: new FormArray([]),
    });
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

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.table++;
    this.ref.detectChanges();

    if (this.subscriber.get_list) {
      this.subscriber.get_list.unsubscribe();
    }

    this.subscriber.get_list =
      this
        .getExtracurricularMasters()
        .subscribe(pagedData => {

          if (!pagedData) {
            this.loading.table = 0;
            this.ref.detectChanges();
            return;
          }

          // update total count
          this.pageParam.total_elements = pagedData.page.total_elements;
          // create array to store data if missing
          if (!this.rows || this.rows.length === 0) {
            // length should be total count
            this.rows = new Array<ExtracurricularMasterModel>(pagedData.page.total_elements || 0);
          }

          // calc starting index
          const start = pagedData.page.offset - pagedData.page.size;

          // add new items in correct position
          const rows = [...this.rows];
          // Insert new rows into correct position
          rows.splice(start, pagedData.page.size, ...pagedData.data);
          // Set rows to our new rows for display
          this.rows = rows;

          this.loading.table = 0;

          // detect changes
          this.ref.detectChanges();
        }, error => {
          this.loading.table = 0;
          this.ref.detectChanges();
        });
  }

  getExtracurricularMasters(): Observable<PagedData<ExtracurricularMasterModel>> {
    return this.exculService.masterExtracurricularList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      academic_year: this.paramForm.value.academic_year,
      school_location_id: this.paramForm.value.school_location_id,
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

  onClickEdit(value): void {
    this.router.navigate([`./${value}/edit`], {relativeTo: this.route});
  }

  onStatusDialog(value, index): void {
    this.exculId = this.rows[index].excul_id;
    this.status.patchValue(value);
    this.modalRef = this.modal.open(this.modalChangeExculStatus, {
      centered: true,
    });
  }

  onStatusChange(): void {

    if (this.subscriber.status) {
      this.subscriber.status.unsubscribe();
    }

    this.subscriber.status =
      this
        .exculService
        .masterExtracurricularStatusUpdate(
          +this.exculId,
          this.status.value,
        ).subscribe(response => {
        if (response.status) {
          const index = this.rows.findIndex(i => +i.excul_id === +this.exculId);
          if (index !== -1) {
            this.rows[index].status = this.status.value;
          }
          this.status = new FormControl(null);
          this.toastr.success(`Extracurricular Status changed`, code.success.success);
          this.modal.dismissAll();
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.ref.detectChanges();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onClickDelete(event: Boolean, value): void {
    if (event) {

      if (this.subscriber.delete) {
        this.subscriber.delete.unsubscribe();
      }

      this.loading.buttonDelete[value] = true;
      this.subscriber.delete =
        this
          .exculService
          .masterExtracurricularDelete(value)
          .subscribe(response => {
            if (response.status) {
              const exculIdx = this.rows.findIndex(i => {
                return i.excul_id === value;
              });
              if (exculIdx !== -1) {
                this.rows.splice(exculIdx, 1);
              }
              this.toastr.success('Delete Success', 'Success');
            } else {
              this.error = response.message;
              this.toastr.danger(response.message);
            }
            this.loading.buttonDelete[value] = false;
          }, error => {
            this.error = code.error.internal_server_error;
            this.toastr.danger(code.error.internal_server_error);
            this.loading.buttonDelete[value] = false;
          });
    }
  }

  onExportExcel(): void {
    if (this.subscriber.export_excel && !this.subscriber.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscriber.export_excel = this.exculService.masterExtracurricularExportExcel({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      academic_year: this.paramForm.value.academic_year,
      school_location_id: this.paramForm.value.school_location_id,
    })
      .subscribe(res => {
        saveAs(res, 'master-extracurricular.xlsx');

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);

        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }

  onExportExcelParticipant(exculId): void {
    if (this.subscriber.export_excel_participant && !this.subscriber.export_excel_participant.closed) {
      return;
    }

    this.loading.export_excel_participant = true;
    this.subscriber.export_excel = this.exculService
      .masterExtracurricularParticipantExportExcel({
        excul_id: exculId,
      })
      .subscribe(res => {
        saveAs(res, 'extracurricular-participant.xlsx');

        this.loading.export_excel_participant = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel_participant = false;
        this.ref.markForCheck();
      });
  }

  onClickViewExcul(value): void {
    this.onGetViewExculDetail(value);
    this.modalRef = this.modal.open(this.modalViewExcul, {
      size: 'lg',
      scrollable: true,
    });
  }

  resetForm(): void {
    this.onGetExculCoaches().clear();
    this.onGetExculRanges().clear();
    this.onGetExculSupervisors().clear();
    this.onGetExculYearLevels().clear();
    this.onGetExculSchedules().clear();
    this.formView.reset();
  }

  onGetViewExculDetail(value): void {
    this.resetForm();
    if (this.subscriber.get_excul_detail) {
      this.subscriber.get_excul_detail.unsubscribe();
    }

    this.loading.view = true;
    this.subscriber.get_excul_detail =
      this
        .exculService
        .masterExtracurricularDetail(+value)
        .subscribe(response => {
          if (response.status) {
            const data = response.data;
            if (data.attendance_and_score.is_scoring) {
              this.formView.controls['extracurricular_score'] = new FormControl('Predicate and Score');
            }
            if (data.attendance_and_score.is_attendance) {
              this.formView.controls['extracurricular_attendance'] = new FormControl('Yes');
            }
            let rangeIdx = 0;
            this.formView.patchValue({
              academic_year: data.schedule.academic_year,
              category_name: data.schedule.category_name,
              extracurricular_name: data.schedule.extracurricular_name,
              extracurricular_description: data.schedule.extracurricular_description,
              minimum_participant: data.participant.minimum_participant,
              maximum_participant: data.participant.maximum_participant,
              coach_and_assistant_fee: data.activity_and_fee.coach_fee,
              equipment_fee: data.activity_and_fee.equipment_fee,
              venue_fee: data.activity_and_fee.venue_fee,
              other_fee: data.activity_and_fee.other_fee,
              total_fee: data.activity_and_fee.total_fee,
              status: data.schedule.status,
              sessions: data.schedule.sessions,
              school_location_name: data.schedule.school_location_name,
              city: data.schedule.city,
              school_name: data.schedule.school_name,
            });
            data.attendance_and_score.score_ranges.forEach(range => {
              this.onPushExculRanges(range);
              range.score_details.forEach(detail => this.onPushExculScoreDetails(rangeIdx, detail));
              rangeIdx++;
            });
            data.schedule.schedules ? data.schedule.schedules : data.schedule.schedules = [];
            if (data.schedule.schedules.length > 0) {
              data.schedule.schedules.forEach(schedule => this.onPushExculSchedules(schedule));
            }
            if (data.schedule.year_levels) {
              data.schedule.year_levels.forEach(yearLevel => this.onPushExculYearLevels(yearLevel));
            }
            if (data.schedule.has_coach) {
              data.schedule.coaches.forEach(coach => {
                this.onPushExculCoaches(coach);
                this.totalRowCoachAndSupervisor++;
              });
            }

            if (data.schedule.has_supervisor) {
              data.schedule.supervisors.forEach(supervisor => {
                this.onPushExculSupervisors(supervisor);
              });
            }
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.view = false;
          this.ref.detectChanges();
        }, error => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.view = false;
          this.ref.detectChanges();
        });
  }

  onUploadExcel(): void  {
    this.authService
      .getToken()
      .subscribe(res => {

        const data = {
          token: res,
          back_url: window.location.href,
          academic_year: this.paramForm.controls['academic_year'].value,
          school_level_id: this.paramForm.controls['school_level_id'].value,
          school_location_id: this.paramForm.controls['school_location_id'].value,
        };

        const searchParams = new URLSearchParams(data);

        window
          .open(`${environment.spreadsheets.url}/master-extracurricular.html?${searchParams.toString()}`, '_self');

        // window
        //   .open(`http://localhost:3000/master-extracurricular.html?${searchParams.toString()}`, '_self');
      });
  }

  onGetExculRanges(): FormArray {
    return (this.formView.controls['score_ranges']) as FormArray;
  }

  onNewExculRanges(range: any = null): FormGroup {
    return new FormGroup({
      'score_name': new FormControl(range ? range.score_name : null),
      'score_details': new FormArray([]),
    });
  }

  onPushExculRanges(range: any = null): void {
    this.onGetExculRanges().push(
      this.onNewExculRanges(range),
    );
  }

  onNewExculScoreDetails(score: any = null): FormGroup {
    return new FormGroup({
      'min_score': new FormControl(score ? score.min_score : '-'),
      'max_score': new FormControl(score ? score.max_score : '-'),
      'predicate': new FormControl(score ? score.predicate : '-'),
      'description': new FormControl(score ? score.description : '-'),
    });
  }

  onGetExculScoreDetails(index): FormArray {
    return (this.onGetExculRanges().at(index).get('score_details')) as FormArray;
  }

  onPushExculScoreDetails(index, score: any = null): void {
    this.onGetExculScoreDetails(index).push(this.onNewExculScoreDetails(score));
  }

  onNewExculSchedules(schedule: any = null): FormGroup {
    const index = this.schooldays.findIndex(i => +i.schoolday_id === +schedule.schoolday_id);
    return new FormGroup({
      'schoolday_name': new FormControl(this.schooldays[index].schoolday_name || '-'),
      'start_time': new FormControl(moment(new Date(schedule.start_time)).format('HH:mm') || '-'),
      'end_time': new FormControl(moment(new Date(schedule.end_time)).format('HH:mm') || '-'),
      'venue': new FormControl(schedule.venue || '-'),
      'equipment': new FormControl(schedule.equipment || '-'),
    });
  }

  onGetExculSchedules(): FormArray {
    return (this.formView.controls['schedules']) as FormArray;
  }

  onPushExculSchedules(schedule: any = null): void {
    this.onGetExculSchedules().push(this.onNewExculSchedules(schedule));
  }

  onNewExculCoaches(coach: any = null): FormGroup {
    return new FormGroup({
      'name': new FormControl(coach ? coach.name : '-'),
      'position': new FormControl(coach ? coach.position : '-'),
    });
  }

  onGetExculCoaches(): FormArray {
    return (this.formView.controls['coaches']) as FormArray;
  }

  onPushExculCoaches(coach: any = null): void {
    this.onGetExculCoaches().push(this.onNewExculCoaches(coach));
  }

  onNewExculSupervisors(supervisor: any = null): FormGroup {
    return new FormGroup({
      'name': new FormControl(supervisor ? supervisor.staff_id : '-'),
      'position': new FormControl(supervisor ? supervisor.position : '-'),
    });
  }

  onGetExculSupervisors(): FormArray {
    return (this.formView.controls['supervisors']) as FormArray;
  }

  onPushExculSupervisors(supervisor: any = null): void {
    this.onGetExculSupervisors().push(this.onNewExculSupervisors(supervisor));
  }

  onNewExculYearLevels(yearLevel: any = null): FormGroup {
    return new FormGroup({
      'year_level_name': new FormControl(yearLevel ? yearLevel.year_level_name : null),
      'year_level_description': new FormControl(yearLevel ? yearLevel.year_level_description : null),
    });
  }

  onGetExculYearLevels(): FormArray {
    return (this.formView.controls['year_levels']) as FormArray;
  }

  onPushExculYearLevels(yearLevel: any = null): void {
    this.onGetExculYearLevels().push(this.onNewExculYearLevels(yearLevel));
  }

  onCloseViewExcul() {
    this.formView.reset();
    this.initFormView();
    this.totalRowCoachAndSupervisor = 0;
    this.onGetExculRanges().clear();
    this.onGetExculSchedules().clear();
    this.onGetExculCoaches().clear();
    this.onGetExculSupervisors().clear();
    this.modalRef.close();
  }

  onClickViewParticipant(index) {
    this.formParticipantView.reset();
    this.onGetParticipantDetailList().clear();
    this.onGetViewParticipantDetail(this.rows[index].excul_id);
    this.exculId = this.rows[index].excul_id;
    this.modalRef = this.modal.open(this.modalViewParticipant, {
      size: 'lg',
      scrollable: true,
    });
  }

  onGetViewParticipantDetail(value) {
    this.rows.findIndex(row => {
      if (row?.excul_id === value) {
        this.extracurricular_participant = row.participant;
        this.extracurricular_name = row.extracurricular_name;
        this.onGetParticipantList(value);
      }
    });
  }

  onGetParticipantList(exculID: number) {
    if (this.subscriber.participant) {
      this.subscriber.participant.unsubscribe();
    }

    this.loading.view = true;
    this.subscriber.participant =
      this
        .exculService
        .masterExtracurricularParticipantList(exculID)
        .subscribe(response => {
          if (response.status) {
            this.participantRows = response.data;
            this.participantRows.forEach(participant => {
              this.onPushParticipant(participant);
            });
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.view = false;
          this.ref.detectChanges();
        }, error => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.view = false;
          this.ref.detectChanges();
        });
  }

  onGetParticipantDetailList(): FormArray {
    return (this.formParticipantView.controls['participants']) as FormArray;
  }

  onNewParticipant(participant: any = null): FormGroup {
    return new FormGroup({
      'excul_registration_id': new FormControl(participant ? participant.excul_registration_id : null),
      'excul_id': new FormControl(participant ? participant.excul_id : null),
      'student_id': new FormControl(participant ? participant.student_id : null),
      'nis': new FormControl(participant ? participant.nis : null),
      'student_name': new FormControl(participant ? participant.student_name : null),
      'class_name': new FormControl(participant ? participant.class_name : null),
    });
  }

  onPushParticipant(participant: any = null): void {
    this.onGetParticipantDetailList().push(this.onNewParticipant(participant));
  }

  getSchooldays(): void {
    if (this.subscriber.schooldays) {
      this.subscriber.schooldays.unsubscribe();
    }

    this.loading.schooldays = true;
    this.subscriber.schooldays =
      this
        .dateService
        .getSchoolDays()
        .subscribe(res => {
          if (res.status) {
            this.schooldays = res.data;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.schooldays = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.schooldays = false;
          this.ref.detectChanges();
        });
  }

}
