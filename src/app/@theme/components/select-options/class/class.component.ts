import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-class-select-options',
  templateUrl: './class.component.html',
  styleUrls: ['./class.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassSelectOptionsComponent implements OnInit, OnChanges {

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  status = 'basic';

  @Input()
  academicYear = null;

  @Input()
  periodId = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  yearLevelId = null;

  @Input()
  classId = null;

  @Input()
  isDisabled = false;

  @Input()
  multiple = false;

  @Output()
  classChanged = new EventEmitter();

  selectedItem = null;
  items = null;
  loading = false;

  constructor(
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
  ) {
  }

  ngOnInit() {
    this.items = [
      {
        class_id: 1,
        class_name: 'Class 1',
        students: [
          {
            class_member_id: 1,
            student_id: 1,
            student_name: 'Name 1',
            class_name: 'Class 1',
            gender: 'No Data',
            religion_id: 1,
            religion_name: 'Religion 1',
          },
          {
            class_member_id: 2,
            student_id: 2,
            student_name: 'Name 2',
            class_name: 'Class 1',
            gender: 'No Data',
            religion_id: 1,
            religion_name: 'Religion 1',
          },
        ],
      },
      {
        class_id: 2,
        class_name: 'Class 2',
        students: [
          {
            class_member_id: 3,
            student_id: 3,
            student_name: 'Name 3',
            class_name: 'Class 2',
            gender: 'No Data',
            religion_id: 1,
            religion_name: 'Religion 1',
          },
          {
            class_member_id: 4,
            student_id: 4,
            student_name: 'Name 4',
            class_name: 'Class 2',
            gender: 'No Data',
            religion_id: 1,
            religion_name: 'Religion 1',
          },
        ],
      },
    ];
    // this.getClasses();
  }

  onChangeSelected() {
    if (!this.selectedItem) {
      this.classChanged.emit(null);
      return;
    }
    this.classChanged.emit(this.selectedItem);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.selectedItem = null;
    this.items = null;

    if (
      changes.academicYear ||
      changes.periodId ||
      changes.schoolLelvelId ||
      changes.schoolLocationId ||
      changes.yearLevelId ||
      changes.classId
    ) {
      // this.getClasses();
    }
  }

}
