import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter, SimpleChanges, OnChanges,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {AssetService} from '../../api/asset.service';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-equipment',
  templateUrl: './select-equipment.component.html',
  styleUrls: ['./select-equipment.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectEquipmentComponent implements OnInit, OnChanges {

  @Input()
  placeholder = 'Select Equipment';

  @Input()
  isDisabled = false;

  @Input()
  equipmentId = null;

  @Output()
  equipmentChange = new EventEmitter();

  loading = false;

  item = null;
  items = null;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private assetService: AssetService,
  ) { }

  ngOnInit(): void {
    this.getEquipments();
  }

  getEquipments(): void {
    this.loading = true;
    this.assetService.equipmentList(null)
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
          if (this.equipmentId) {
            this.item = this.items.find(i => +i.equipment_id === +this.equipmentId);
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

  onChangeEquipment(item): void {
    this.equipmentChange.emit(item);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = null;

    if (changes.equipmentId || changes.isDisabled) {
      this.getEquipments();
    }
  }


}
