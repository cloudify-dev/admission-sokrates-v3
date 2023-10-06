import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild, TemplateRef} from '@angular/core';
import {Subject} from 'rxjs';
import {CalendarEvent, CalendarEventTimesChangedEvent, CalendarView} from 'angular-calendar';
import {AuthService} from '../../../../@core/api/auth.service';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {PERMISSION_SCHOOL_CALENDAR_VIEW} from '../../../../@core/data/permissions';
import {DateService} from '../../../../@core/api/date.service';
import {code} from '../../../../@core/data/code';
import {addDays, isSameDay, isSameMonth, startOfDay, subDays} from 'date-fns';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import * as moment from 'moment';

@Component({
  selector: 'skr-school-calendar-view',
  templateUrl: './school-calendar-view.component.html',
  styleUrls: ['./school-calendar-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolCalendarViewComponent implements OnInit {

  @ViewChild('modalSelectedEvent') modalSelectedEvent: TemplateRef<any>;

  loading = {
    calendar: false,
  };

  subscriber = {
    list: null,
  };

  permission = {
    view: PERMISSION_SCHOOL_CALENDAR_VIEW,
  };

  viewDate: Date = new Date();
  refresh: Subject<any> = new Subject();
  activeDayIsOpen: boolean = true;
  view: CalendarView = CalendarView.Month;
  events: CalendarEvent[] = [];
  calendars = [];
  dayEvents = [];
  selectedData: any = {};
  error = null;
  modalRef = null;
  date = null;
  isClicked = false;

  constructor(
    public authService: AuthService,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private dateService: DateService,
    private modal: NgbModal,
  ) { }

  ngOnInit(): void {
    this.getSchoolCalendars();
  }

  getSchoolCalendars(): void {
    if (this.subscriber.list) {
      this.subscriber.list.unsubscribe();
    }

    this.loading.calendar = true;
    this.subscriber.list =
      this
        .dateService
        .getSchoolCalendars()
        .subscribe(res => {
          if (res.status) {
            this.calendars = res.data.slice();
            this.generateCalendars();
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

  generateCalendars(): void {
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
          color: color,
          actions: actions,
        });

      } else {

        this.events.push({
          id: calendar.sk,
          start: subDays(startOfDay(new Date(calendar.event_start_date)), 0),
          end: addDays(new Date(calendar.event_end_date), 0),
          title: calendar.event_name,
          color: color,
          actions: actions,
        });

      }

    }
    this.refresh.next();
  }

  closeOpenMonthViewDay() {
    this.activeDayIsOpen = false;
  }

  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    if (isSameMonth(date, this.viewDate)) {
      if (
        (isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) ||
        events.length === 0
      ) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
        this.date = moment(new Date(date)).format('dddd, DD MMMM DD YYYY');
        this.openDetailModal(date, events);
      }
      this.viewDate = date;
    }
  }

  openDetailModal(date, events) {
    this.dayEvents = [];
    this.generateDetailInformation(date, events);
    this.modalRef = this.modal.open(this.modalSelectedEvent, {
      size: 'xl',
      scrollable: true,
      backdrop: 'static',
      keyboard: false,
    });
  }

  close(): void {
    this.isClicked = false;
  }

  generateDetailInformation(date, events): void {
    const eventCalendarIds = events.map(i => i.id);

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
  }

  onClickDetailRow(index: number) {
    this.isClicked = true;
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

}
