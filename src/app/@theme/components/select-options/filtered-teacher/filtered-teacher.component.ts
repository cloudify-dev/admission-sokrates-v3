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
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-filtered-select-teacher',
  templateUrl: './filtered-teacher.component.html',
  styleUrls: ['./filtered-teacher.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeacherComponent implements OnInit, OnChanges {

  localStorageName = 'client.filtered_select_teacher';
  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Teacher';

  @Input()
  isDisabled = false;

  @Input() schoolLocationId = null;
  @Input() schoolLocationIds = [];

  @Input()
  staffId = null;

  @Input()
  usingLocalStorage = true;

  @Output()
  teacherChanged = new EventEmitter();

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
    private teacherService: AcademicService,
  ) { }

  ngOnInit(): void {
    this.getTeacher();
  }

  onChangeSelected(item) {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.teacherChanged.emit(null);
      return;
    }
    this.teacherChanged.emit(item);
    this.onSaveLocalStorage(item);
  }

  getTeacher() {

    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.teacherService.filteredTeacherSelectOption({
      school_location_id: this.schoolLocationId,
      school_location_ids: this.schoolLocationIds,
    })
      .subscribe(response => {
        if (response.status) {
          this.items = response.data;
          if (this.staffId) {
            const selectedStaff = this.items.find(i => +i.staff_id === +this.staffId);
            if (selectedStaff) {
              this.selectedItem = selectedStaff;
            }
          } else {
            this.onCheckLocalStorage();
          }
        } else {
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

  onCheckLocalStorage() {
    if (!this.localStorageName || !this.usingLocalStorage) {
      return;
    }

    this.localStorageService.getItem(this.localStorageName)
      .subscribe(response => {
        if (!response) {
          return;
        }

        this.container = response;
        this.selectedItem = this.items.find(i => +i.staff_id === +this.container.staff_id);

        if (!this.selectedItem) {
          this.loading = false;
          this.ref.detectChanges();
          return;
        }

        this.onChangeSelected(this.selectedItem);
        this.teacherChanged.emit(this.selectedItem);
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onSaveLocalStorage(item) {
    if (!this.selectedItem || !this.usingLocalStorage) {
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

    if (
      changes.staffId
      || changes.isDisabled
      || changes.schoolLocationIds
    ) {
      this.getTeacher();
    }
  }
}
