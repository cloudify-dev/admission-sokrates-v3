import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../api/store.service';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-store-stationery-type',
  templateUrl: './select-store-stationery-type.component.html',
  styleUrls: ['./select-store-stationery-type.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectStoreStationeryTypeComponent implements OnInit {

  @Input()
  isDisabled = false;

  @Input()
  stationeryTypeId = null;

  @Input()
  mandatory = false;

  @Output()
  stationeryTypeChanged = new EventEmitter();

  loading = {
    get_stationery_types: false,
  };

  subscriber = {
    get_stationery_types: null,
  };

  stationeryTypes = [];
  stationeryType = null;

  constructor(
    private toastr: NbToastrService,
    private storeService: StoreService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.getStationeryTypes();
  }

  getStationeryTypes(): void {
    this.loading.get_stationery_types = true;

    if (this.subscriber.get_stationery_types) {
      this.subscriber.get_stationery_types.unsubscribe();
    }

    this.subscriber.get_stationery_types = this.storeService.getStationeryTypeList(null).subscribe(response => {
      if (response.status) {
        this.stationeryTypes = response.data;
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.get_stationery_types = false;
      this.ref.detectChanges();
    }, error => {
      this.loading.get_stationery_types = false;
      this.ref.detectChanges();
    });
  }

  onChangeStationeryType(item): void {
    if (!item) {
      this.stationeryType = null;
      this.stationeryTypeChanged.emit(null);
      return;
    }
    this.stationeryType = item;
    this.stationeryTypeChanged.emit(item);
  }
}
