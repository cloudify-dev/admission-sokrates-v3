import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { AcademicService } from '../../../../@core/api/academic.service';
import { code } from '../../../../@core/data/code';
import { LocalStorageService } from '../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-class-get-student',
  templateUrl: './class-get-student.component.html',
  styleUrls: ['./class-get-student.component.scss'],
})
export class ClassGetStudentComponent implements OnInit, OnChanges {

  localStorageName = 'client.select_student';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Student';

  @Input()
  isDisabled = false;

  @Input()
  classId = null;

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
    private academicService: AcademicService,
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
    this.subscriber = this.academicService.classGetStudents(this.classId)
      .subscribe(response => {
        if (response.status) {
          this.items = response.data;
          this.onCheckLocalStorage();
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading = false;
      }, error => {
        this.loading = false;
        this.toastr.danger(error);
      });
  }

  onCheckLocalStorage() {
    this.localStorageService.getItem(this.localStorageName)
      .subscribe(response => {
        if (!response) {
          return;
        }
        this.container = response;
        this.selectedItem = response;
      }, error => {
        this.toastr.danger(error);
      });
  }

  onSaveLocalStorage(item) {
    if (!this.selectedItem) {
      return;
    }
    this.localStorageService.setItem(this.localStorageName,
      {
        staff_id: item.staff_id,
        staff_name: item.staff_name,
      }).subscribe(response => {}, error => {
      this.toastr.danger(error);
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

    if (changes.classId) {
      this.getStudent();
    }
  }
}
