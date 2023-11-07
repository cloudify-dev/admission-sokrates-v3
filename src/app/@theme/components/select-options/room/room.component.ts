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
import {AdmissionService} from '../../../../@core/api/admission.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-select-room',
  templateUrl: './room.component.html',
  styleUrls: ['./room.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoomComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Room';

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  roomId = null;

  @Input()
  schoolLevelId = null;

  @Output()
  roomChanged = new EventEmitter();

  items = [];
  selectedItem = null;
  loading = false;

  constructor(
    private assetService: AdmissionService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.getRooms();
  }

  getRooms(): void {
    if (this.isDisabled) {
      return;
    }

    this.loading = true;
    this.assetService.getAdmissionRoomList({
      school_level_id: this.schoolLevelId,
    })
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
          if (this.roomId) {
            this.selectedItem = this.items.find(i => +i.room_id === +this.roomId);
            this.roomChanged.emit(this.selectedItem);
            this.ref.detectChanges();
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.loading = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onChangeSelected(item) {
    this.selectedItem = item;
    this.roomChanged.emit(item);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.selectedItem = null;
    this.items = null;

    if (
      changes.schoolLevelId
      || changes.roomId
      || changes.isDisabled
    ) {
      this.getRooms();
    }
  }
}
