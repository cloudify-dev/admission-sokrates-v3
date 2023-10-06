import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild} from '@angular/core';
import {
  PERMISSION_EVENT_CALENDAR_ADD,
  PERMISSION_EVENT_CALENDAR_EDIT,
  PERMISSION_EVENT_CALENDAR_REMOVE,
  PERMISSION_EVENT_CALENDAR_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {
  startOfDay,
  subDays,
  addDays,
} from 'date-fns';
import {
  CalendarEvent,
  CalendarEventTimesChangedEvent,
  CalendarView,
} from 'angular-calendar';
import {Observable, Subject} from 'rxjs';
import {DateService} from '../../../../@core/api/date.service';
import {code} from '../../../../@core/data/code';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {map} from 'rxjs/internal/operators';
import 'rxjs-compat/add/operator/debounceTime';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {environment} from '../../../../../environments/environment';

@Component({
  selector: 'skr-event-calendar-list',
  templateUrl: './event-calendar-list.component.html',
  styleUrls: ['./event-calendar-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCalendarListComponent implements OnInit {

  @ViewChild('tableEventCalendarList') table: any;
  @ViewChild('uploadEventCalendarData') modal: any;

  pageParam = new PageParam({
    sorts: [
      { prop: '', dir: SortDirection.asc },
    ],
  });

  subscriber = {
    page: null,
    list: null,
    delete: null,
  };

  viewDate: Date = new Date();
  refresh: Subject<any> = new Subject();
  activeDayIsOpen: boolean = true;

  view: CalendarView = CalendarView.Month;

  events: CalendarEvent[] = [];

  error = null;

  rows = [];
  row = [];

  calendars = [];
  dayEvents: any = [];

  sortType = SortType;
  cache = {};

  form: FormGroup;

  permissions = {
    add: PERMISSION_EVENT_CALENDAR_ADD,
    view: PERMISSION_EVENT_CALENDAR_VIEW,
    edit: PERMISSION_EVENT_CALENDAR_EDIT,
    delete: PERMISSION_EVENT_CALENDAR_REMOVE,
  };

  loading = {
    export_pdf: false,
    delete: {},
    table: 0,
    calendar: false,
  };

  hide = {
    detail: true,
    selected: false,
  };

  selectedData: any = {};

  constructor(
    public authService: AuthService,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private dialogService: NbDialogService,
    private dateService: DateService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getEventCalendars();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      period_name: new FormControl(null),
      school_id: new FormControl(null),
      school_name: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      year_level_id: new FormControl(null),
      year_level_name: new FormControl(null),
    });
  }

  getEventCalendars(): void {
    if (this.subscriber.list) {
      this.subscriber.list.unsubscribe();
    }

    this.loading.calendar = true;
    this.subscriber.list =
      this
        .dateService
        .getEventCalendars()
        .subscribe(res => {
          if (res.status) {
            this.calendars = res.data;
            this.generateCalendarData();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.calendar = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.calendar = false;
          this.ref.detectChanges();
        });
  }

  generateCalendarData(): void {
    for (const calendar of this.calendars) {

      const color: any = {
        primary: calendar.rgb_hex,
        secondary: calendar.rgb_hex,
      };

      const actions = [];

      actions.push({
        label: calendar.event_name,
        onClick: ({ event }: { event: CalendarEvent }): void => {
          this.handleEvent('Clicked', event);
        },
      });

      if (calendar.event_start_date === calendar.event_end_date) {

        this.events.push({
          id: calendar.sk,
          start: subDays(startOfDay(new Date(calendar.event_start_date)), 0),
          end: addDays(new Date(calendar.event_start_date), 0),
          title: calendar.event_name,
          color,
          actions: actions,
        });

      } else {

        this.events.push({
          id: calendar.sk,
          start: subDays(startOfDay(new Date(calendar.event_start_date)), 0),
          end: addDays(new Date(calendar.event_end_date), 0),
          title: calendar.event_name,
          color,
          actions: actions,
        });

      }
    }
    this.refresh.next();
  }

  getEventCalendarsFiltered(): Observable<PagedData<any>> {
    return this.dateService.getEventCalendarsFiltered({
      filter: JSON.stringify({
        academic_year: this.form.value.academic_year,
        period_id: this.form.value.period_id,
        school_level_id: this.form.value.school_level_id,
        school_location_id: this.form.value.school_location_id,
        year_level_id: this.form.value.year_level_id,
      }),
      ...PageParam.encode(this.pageParam),
    })
      .pipe(
        map(i => {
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
            this.toastr.danger(i.message, code.error.error);
          }
        }),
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


  setPage(pageInfo: PageInfo = null, reset: boolean = false) {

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

    if (this.subscriber.page) {
      this.subscriber.page.unsubscribe();
    }

    this.subscriber.page =

      this
        .getEventCalendarsFiltered()
        .subscribe(pagedData => {

          if (!pagedData) {
            this.loading.table =  0;
            this.ref.detectChanges();
            return;
          }

          // update total count
          this.pageParam.total_elements = pagedData.page.total_elements;

          // create array to store data if missing
          if (!this.rows || this.rows.length === 0) {
            // length should be total count
            this.rows = new Array<any>(pagedData.page.total_elements || 0);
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
          // detect changes
          this.ref.detectChanges();
        });
  }

  onChangeAcademicYear(item): void {
    if (!item) {
      this.form.get('school_id').setValue(null);
      this.form.get('school_name').setValue(null);
      this.form.get('school_level_id').setValue(null);
      this.form.get('school_level_name').setValue(null);
      this.form.get('school_location_id').setValue(null);
      this.form.get('school_location_name').setValue(null);
      this.form.get('year_level_id').setValue(null);
      this.form.get('year_level_name').setValue(null);
    }

    this.form.get('academic_year').setValue(item ? item.academic_year : null);
    this.form.get('period_id').setValue(item ? item.period_id : null);
    this.form.get('period_name').setValue(item ? item.period_name : null);
    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item): void {
    if (!item) {
      this.form.get('year_level_id').setValue(null);
      this.form.get('year_level_name').setValue(null);
    }

    this.form.get('school_id').setValue(item ? item.school_id : null);
    this.form.get('school_name').setValue(item ? item.school_name : null);
    this.form.get('school_level_id').setValue(item ? item.school_level_id : null);
    this.form.get('school_level_name').setValue(item ? item.school_level_name : null);
    this.form.get('school_location_id').setValue(item ? item.school_location_id : null);
    this.form.get('school_location_name').setValue(item ? item.school_location_name : null);
    this.setPage(null, true);
  }

  onChangeYearLevel(item): void {
    this.form.get('year_level_id').setValue(item ? item.year_level_id : null);
    this.form.get('year_level_name').setValue(item ? item.year_level_name : null);
    this.setPage(null, true);
  }

  exportPdf(): void {

  }

  onClickEdit(item): void {
    const row = this.rows[item];
    this.router.navigate([`./${row['event_calendar_id']}/edit`], {relativeTo: this.route});
  }

  onClickDelete(index: number): void {
    if (this.subscriber.delete) {
      this.subscriber.delete.unsubscribe();
    }

    this.loading.delete[index] = true;
    this.subscriber.delete =
      this
        .dateService
        .deleteEventCalendar(this.rows[index].event_calendar_id)
        .subscribe(res => {
          if (res.status) {
            this.rows.splice(index, 1);
            this.toastr.success(code.success.data_deleted, code.success.success);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.delete[index] = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.delete[index] = false;
          this.ref.detectChanges();
        });
  }

  eventTimesChanged({
                      event,
                      newStart,
                      newEnd,
                    }: CalendarEventTimesChangedEvent): void {
    this.events = this.events.map((iEvent) => {
      if (iEvent === event) {
        return {
          ...event,
          start: newStart,
          end: newEnd,
        };
      }
      return iEvent;
    });
    this.handleEvent('Dropped or resized', event);
  }

  onClickDay(item): void {
    if (item.events.length > 0) {
      this.dayEvents = [];
      this.hide.detail = false;
      const eventCalendarIds = item.events.map(i => i.id);

      for (const data of eventCalendarIds) {
        const index = this.calendars.findIndex(i => i.sk === data);
        if (index < 0) {
          continue;
        }

        this.dayEvents.push({
          sk: this.calendars[index].sk,
          event_start_date: this.calendars[index].event_start_date,
          event_end_date: this.calendars[index].event_end_date,
          event_name: this.calendars[index].event_name,
          event_category_name: this.calendars[index].event_category_name,
          year_level_name: this.calendars[index].year_level_name,
        });
      }
      return;
    }

    this.hide.detail = true;
    this.hide.selected = false;
  }

  onClickDetailRow(index: number): void {
    this.hide.selected = true;

    const selectedEvent = this.dayEvents[index];

    const data = this.calendars.find(i => i.sk === selectedEvent.sk);

    this.selectedData.event_name = data.event_name;
    this.selectedData.event_calendar = data.event_calendar;
    this.selectedData.event_category_name = data.event_category_name;
    this.selectedData.event_description = data.event_description;
    this.selectedData.school_level_name = data.school_level_name;
    this.selectedData.year_level_name = data.year_level_name;
    this.selectedData.school_name = data.school_short_name;
    this.selectedData.school_location_name = data.school_location_name;
    this.selectedData.participant = data.participant;
    this.selectedData.is_school_attendance = data.school_attendance;
    this.selectedData.is_excul_attendance = data.excul_attendance;
  }

  handleEvent(action: string, event: CalendarEvent): void {
    // console.log(action, event);
  }

  closeOpenMonthViewDay() {
    this.activeDayIsOpen = false;
  }

  onUploadData(): void {

    this.authService
      .getToken()
      .subscribe(res => {

        const data = {
          token: res,
          back_url: window.location.href,
          academic_year: this.form.value.academic_year,
          period_id: this.form.value.period_id,
          period_name: this.form.value.period_name,
          school_id: this.form.value.school_id,
          school_name: this.form.value.school_name,
          school_level_id: this.form.value.school_level_id,
          school_level_name: this.form.value.school_level_name,
          school_location_id: this.form.value.school_location_id,
          school_location_name: this.form.value.school_location_name,
          year_level_id: this.form.value.year_level_id,
          year_level_name: this.form.value.year_level_id,
        };

        const searchParams = new URLSearchParams(data);

        window
          .open(`${environment.spreadsheets.url}/event-calendar.html?${searchParams.toString()}`, '_self');

        // window
        //   .open(`http://localhost:3000/event-calendar.html?${searchParams.toString()}`, '_self');
      });
  }

}
