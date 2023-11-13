import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {code} from '../../../../@core/data/code';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'skr-select-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentComponent implements OnInit, OnChanges {

  localStorageName = 'client.select_student';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Student Name';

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
  pathwayId = null;

  @Input()
  classId = null;

  @Input()
  isDisabled = false;

  @Input()
  isFiltered = false;

  @Input()
  usingLocalStorage = true;

  @Input()
  isSibling = false;

  @Input()
  excludeStudentId = null;

  @Input()
  studentId = null;

  @Output()
  studentChanged = new EventEmitter();

  @Output()
  open = new EventEmitter<any>();

  selectedItem = null;
  container = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private admissionService: AdmissionService,
  ) { }

  ngOnInit(): void {
    this.getStudent();
  }

  onChangeSelected(item) {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.studentChanged.emit(null);
      return;
    }

    this.studentChanged.emit(item);
    this.onSaveLocalStorage(item);
  }

  getStudent() {
    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.admissionService.studentSelectOption({
      academic_year: this.academicYear,
      period_id: this.periodId,
      school_level_id: this.schoolLevelId,
      school_location_id: this.schoolLocationId,
      year_level_id: this.yearLevelId,
      pathway_id: this.pathwayId,
      class_id: this.classId,
      is_filtered: this.isFiltered,
      is_sibling: this.isSibling,
      student_id: this.studentId,
    })
      .subscribe(response => {
        if (response.status) {
          this.items = response.data || [];
          if (this.excludeStudentId) {
            const index = this.items.findIndex(i => +i.student_id === +this.excludeStudentId);
            if (index !== -1) {
              this.items.splice(index, 1);
            }
          }
          this.onCheckLocalStorage();
        } else {
          if (this.isSibling === true) {
            this.isDisabled = true;
          }
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, error => {
        this.loading = false;
        this.toastr.danger(error);
        this.ref.detectChanges();
      });
  }

  onCheckLocalStorage(): void {
    if (!this.usingLocalStorage) {
      return;
    }
    this.localStorageService.getItem(this.localStorageName)
      .subscribe(response => {
        if (!response) {
          return;
        }
        this.container = response;
        this.selectedItem = response;
        this.ref.detectChanges();
      }, error => {
        this.toastr.danger(error);
        this.ref.detectChanges();
      });
  }

  onSaveLocalStorage(item) {
    if (!this.selectedItem) {
      return;
    }
    this.localStorageService.setItem(this.localStorageName,
      {
        student_id: item.student_id,
        student_name: item.student_name,
      }).subscribe(response => {}, error => {
      this.toastr.danger(error);
      this.ref.detectChanges();
    });
  }

  onOpen() {
    if (this.selectedItem) {
      const keys = Object.keys(this.selectedItem);
      this.open.emit(keys);
    }
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

    if (changes.academicYear
      || changes.periodId
      || changes.schoolLevelId
      || changes.schoolLocationId
      || changes.yearLevelId
      || changes.pathwayId
      || changes.classId
      || changes.isDisabled
      || changes.usingLocalStorage
      || changes.isFiltered
      || changes.excludeStudentId
    ) {
      this.getStudent();
    }
  }
}
