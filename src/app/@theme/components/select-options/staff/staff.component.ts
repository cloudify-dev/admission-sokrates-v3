import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {PersonnelService} from '../../../../@core/api/personnel.service';

@Component({
  selector: 'skr-select-staff',
  templateUrl: './staff.component.html',
  styleUrls: ['./staff.component.scss'],
})
export class StaffComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Staff';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  schoolLocationId = null;

  @Input()
  staffId = null;

  @Output()
  staffChanged = new EventEmitter();

  selectedItem = null;

  items = [];

  loading = false;

  constructor(
    private personnelService: PersonnelService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.getStaffList();
  }

  getStaffList() {
    this.loading = true;
    this.personnelService.getStaffList({
      school_location_id: this.schoolLocationId,
    })
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
          if (this.staffId) {
            this.selectedItem = this.items.find(i => +i.staff_id === +this.staffId);
          }
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.loading = false;
        this.ref.detectChanges();
      });
  }

  onChangeSelected(item) {
    if (!this.selectedItem) {
      this.staffChanged.emit(null);
      return;
    }

    this.selectedItem = item;
    this.staffChanged.emit(item);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.selectedItem = null;
    this.items = null;

    if (changes.schoolLocationId || changes.staffId) {
      this.getStaffList();
    }
  }
}
