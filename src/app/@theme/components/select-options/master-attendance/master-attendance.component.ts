import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input, OnChanges,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'skr-master-attendance-select-options',
  templateUrl: './master-attendance.component.html',
  styleUrls: ['./master-attendance.component.scss'],
})
export class MasterAttendanceSelectOptionsComponent implements OnInit {

  @Input()
  placeholder = '';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'tiny';

  data: any;

  @Input()
  selectedItem = null;


  @Output()
  attendanceChanged = new EventEmitter();

  constructor(
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit() {
    this.data = [
        {
          attendance_id: 1,
          attendance_name: 'PRESENT',
        },
        {
          attendance_id: 2,
          attendance_name: 'SICK',
        },
        {
          attendance_id: 3,
          attendance_name: 'LEAVE',
        },
        {
          attendance_id: 4,
          attendance_name: 'ABSENT',
        },
    ];
  }

  onChangeSelected() {
    this.attendanceChanged.emit(this.selectedItem);
    this.ref.detectChanges();
  }
}
